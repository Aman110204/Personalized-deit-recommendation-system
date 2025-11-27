import os
import numpy as np
import pandas as pd
import tensorflow as tf

MODEL_DIR = os.path.join(os.path.dirname(__file__), "store")
MODEL_PATH = os.path.join(MODEL_DIR, "meal_ranker.keras")

os.makedirs(MODEL_DIR, exist_ok=True)

def _build_model(input_dim: int) -> tf.keras.Model:
    model = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(input_dim,)),
        tf.keras.layers.Normalization(),
        tf.keras.layers.Dense(64, activation="relu"),
        tf.keras.layers.Dense(32, activation="relu"),
        tf.keras.layers.Dense(1, activation="sigmoid")
    ])
    model.compile(optimizer="adam", loss="mse")
    return model

def _make_training_frame(nutrition_df: pd.DataFrame) -> pd.DataFrame:
    df = nutrition_df.copy()
    for col in ["Calories","Carbohydrates","Protein","Proteins","Fats","Fat"]:
        if col not in df.columns:
            df[col] = np.nan
    # normalize common column names
    if "Protein" in df.columns and "Proteins" not in df.columns:
        df["Proteins"] = df["Protein"]
    if "Fat" in df.columns and "Fats" not in df.columns:
        df["Fats"] = df["Fat"]

    num = df[["Calories","Carbohydrates","Proteins","Fats"]].apply(pd.to_numeric, errors="coerce").fillna(0.0)
    # synthetic preference score: higher protein, moderate carbs, lower fat, calories around 400
    target = (
        0.40 * (num["Proteins"] / (num["Proteins"].max() or 1)) +
        0.35 * (1 - (abs(num["Calories"] - 400) / (num["Calories"].max() or 1)).clip(0, 1)) +
        0.15 * (num["Carbohydrates"] / (num["Carbohydrates"].max() or 1)) +
        0.10 * (1 - (num["Fats"] / (num["Fats"].max() or 1)))
    ).clip(0, 1)

    X = num.to_numpy(dtype=np.float32)
    y = target.to_numpy(dtype=np.float32).reshape(-1, 1)
    return X, y

def train_or_load(nutrition_df: pd.DataFrame) -> tf.keras.Model:
    # try load
    if os.path.exists(MODEL_PATH):
        try:
            return tf.keras.models.load_model(MODEL_PATH)
        except Exception:
            pass
    # train
    X, y = _make_training_frame(nutrition_df)
    model = _build_model(X.shape[1])
    # set Normalization layer state
    norm: tf.keras.layers.Normalization = model.layers[0]
    norm.adapt(X)
    model.fit(X, y, epochs=8, batch_size=32, verbose=0)
    model.save(MODEL_PATH)
    return model

def score_foods(model: tf.keras.Model, foods_df: pd.DataFrame) -> np.ndarray:
    num = foods_df[["Calories","Carbohydrates","Proteins","Fats"]].apply(pd.to_numeric, errors="coerce").fillna(0.0)
    X = num.to_numpy(dtype=np.float32)
    preds = model.predict(X, verbose=0).reshape(-1)
    return preds
