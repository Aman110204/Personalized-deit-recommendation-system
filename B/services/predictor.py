"""Predictor module: loads TensorFlow model if available, otherwise falls back to pickle model.
Provides predict_from_features(feature_vector) function.
"""
import pickle
import numpy as np
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]  # backend
MODELS_DIR = BASE_DIR / 'models'
TF_DIR = MODELS_DIR / 'tf'

_model = None
_scaler = None
_use_tf = False

def _load_tf():
    global _model, _scaler, _use_tf
    try:
        import tensorflow as tf
        from tensorflow.keras.models import load_model
    except Exception as e:
        return False, f"TensorFlow import failed: {e}"
    model_path = TF_DIR / 'diet_ml_model.h5'
    scaler_path = TF_DIR / 'feature_scaler.pkl'
    if model_path.exists() and scaler_path.exists():
        _model = load_model(str(model_path))
        with open(scaler_path, 'rb') as f:
            _scaler = pickle.load(f)
        _use_tf = True
        return True, 'tf_loaded'
    return False, 'tf_files_missing'

def _load_pickle():
    global _model, _scaler, _use_tf
    pkl_model = MODELS_DIR / 'diet_model.pkl'
    pkl_scaler = MODELS_DIR / 'scaler.pkl'
    if pkl_model.exists() and pkl_scaler.exists():
        with open(pkl_model, 'rb') as f:
            _model = pickle.load(f)
        with open(pkl_scaler, 'rb') as f:
            _scaler = pickle.load(f)
        _use_tf = False
        return True, 'pkl_loaded'
    return False, 'pkl_files_missing'

tf_ok, tf_msg = _load_tf()
if not tf_ok:
    pkl_ok, pkl_msg = _load_pickle()

def predict_from_features(feature_vector):
    global _model, _scaler, _use_tf
    x = np.array(feature_vector, dtype=float).reshape(1, -1)
    if _scaler is not None:
        try:
            x = _scaler.transform(x)
        except Exception:
            pass
    if _model is None:
        return {'success': False, 'error': 'no model loaded'}
    try:
        pred = _model.predict(x)
    except Exception as e:
        return {'success': False, 'error': f'predict error: {e}'}
    raw = pred.tolist()
    return {'success': True, 'method': 'tf' if _use_tf else 'pkl', 'raw': raw}

if __name__ == '__main__':
    print('predictor loaded', tf_ok, tf_msg)
