import numpy as np
import pandas as pd
from dataset_loader.loader import loader
from models.tf_model import train_or_load, score_foods

MEAL_ORDER_4 = ["breakfast", "lunch", "snack", "dinner"]
MEAL_ORDER_5 = ["breakfast", "morning_snack", "lunch", "evening_snack", "dinner"]

def _split_calories(total: int, meals: int):
    if meals == 5:
        ratios = [0.25, 0.10, 0.35, 0.10, 0.20]
    else:
        ratios = [0.25, 0.40, 0.10, 0.25]
    parts = [int(round(total * r)) for r in ratios]
    diff = total - sum(parts)
    for i in range(abs(diff)):
        parts[i % len(parts)] += 1 if diff > 0 else -1
    return parts

def _diet_filter(df: pd.DataFrame, diet_type: str) -> pd.DataFrame:
    n = df.copy()
    bad_nv = ["chicken","mutton","fish","prawn","meat","bacon","ham","beef","pork","tuna","salmon"]
    bad_veg = []  # mixed: allow all
    if diet_type == "veg":
        mask = ~n["Food_items"].str.lower().str.contains("|".join(bad_nv), regex=True, na=False)
        return n[mask]
    if diet_type == "egg":
        mask = ~n["Food_items"].str.lower().str.contains("|".join([x for x in bad_nv if x not in ["egg","omelette","anda"]]), regex=True, na=False)
        return n[mask]
    return n

def _ensure_columns(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    # standardize column names if different
    rename = {}
    if "Dish Name" in df.columns and "Food_items" not in df.columns:
        rename["Dish Name"] = "Food_items"
    if "Carbohydrates (g)" in df.columns and "Carbohydrates" not in df.columns:
        rename["Carbohydrates (g)"] = "Carbohydrates"
    if "Protein (g)" in df.columns and "Proteins" not in df.columns:
        rename["Protein (g)"] = "Proteins"
    if "Fats (g)" in df.columns and "Fats" not in df.columns:
        rename["Fats (g)"] = "Fats"
    if "Calories (kcal)" in df.columns and "Calories" not in df.columns:
        rename["Calories (kcal)"] = "Calories"
    df = df.rename(columns=rename)
    for c in ["Food_items","Calories","Carbohydrates","Proteins","Fats"]:
        if c not in df.columns:
            df[c] = np.nan
    df["Food_items"] = df["Food_items"].astype(str).str.strip()
    return df

def plan_day(user: dict) -> dict:
    # Load datasets and pick the nutrition table
    datasets = loader.load()
    # Prefer Indian_Food_Nutrition_Processed.csv, else first CSV
    key = next((k for k in datasets if "nutrition" in k.lower()), None) or next(iter(datasets.keys()))
    foods = _ensure_columns(datasets[key]).copy()

    meals = int(user.get("meals_per_day", 4))
    meal_names = MEAL_ORDER_5 if meals == 5 else MEAL_ORDER_4
    target_cal = int(user.get("daily_calorie_target", 2000))

    foods = _diet_filter(foods, user.get("diet_type", "mixed"))
    foods = foods.dropna(subset=["Calories"]).reset_index(drop=True)

    # train / load TF model and get scores
    model = train_or_load(foods)
    preds = score_foods(model, foods)

    # penalize by distance to per-meal calorie goal
    used = set()
    plan = []
    for mname, mcal in zip(meal_names, _split_calories(target_cal, meals)):
        # simple heuristic to map meal type (optional)
        cand = foods.copy()
        diff = (cand["Calories"].astype(float) - mcal).abs()
        final = preds - (diff / (mcal if mcal else 1)) * 0.4
        cand["__score"] = final
        cand = cand.sort_values("__score", ascending=False)
        # pick first not used
        chosen = None
        for _, row in cand.iterrows():
            name = str(row["Food_items"])
            if name not in used:
                chosen = row
                used.add(name)
                break
        if chosen is None:
            chosen = cand.iloc[0]
        plan.append({
            "meal": mname,
            "food": str(chosen["Food_items"]),
            "calories": int(float(chosen["Calories"])) if pd.notna(chosen["Calories"]) else 0,
            "carbs": float(chosen.get("Carbohydrates", 0) or 0),
            "protein": float(chosen.get("Proteins", 0) or 0),
            "fats": float(chosen.get("Fats", 0) or 0),
        })

    return {
        "target_calories": target_cal,
        "total_calories": int(sum(p["calories"] for p in plan)),
        "meals": plan
    }
