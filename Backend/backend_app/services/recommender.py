# Upgraded recommender that integrates TensorFlow model when available.
import os
from pathlib import Path
import pandas as pd
import numpy as np

try:
    from backend.services.predictor import predict_from_features as _predict_from_features
except Exception:
    def _predict_from_features(x):
        return {'success': False, 'error': 'predict function not loaded'}

class FoodRecommender:
    def __init__(self):
        self.df = None

    def _data_paths(self):
        # Try several known locations (absolute and relative)
        candidates = [
            Path('/mnt/data/c1/c1/backend/data/food_nutrition.csv'),
            Path('/mnt/data/c1/c1/datasets/Indian_Food_Nutrition_Processed.csv'),
            Path('/mnt/data/c1/c1/datasets/final_personalized_diet_dataset_processed.csv'),
            Path('/mnt/data/c1/backend/data/food_nutrition.csv'),
            Path('/mnt/data/c1/datasets/Indian_Food_Nutrition_Processed.csv'),
            Path.cwd() / 'datasets' / 'Indian_Food_Nutrition_Processed.csv',
            Path.cwd() / 'backend' / 'data' / 'food_nutrition.csv'
        ]
        return [p for p in candidates if p.exists()]

    def load_data(self):
        if self.df is not None:
            return self.df
        paths = self._data_paths()
        if not paths:
            self.df = pd.DataFrame(columns=['food','calories','proteins','carbs','fats'])
            return self.df
        df = pd.read_csv(paths[0])
        # Normalize columns
        colmap = {}
        for c in df.columns:
            lc = c.lower()
            if 'dish' in lc or 'food' in lc or 'name' in lc:
                colmap[c] = 'food'
            elif 'calor' in lc:
                colmap[c] = 'calories'
            elif 'protein' in lc:
                colmap[c] = 'proteins'
            elif 'carbo' in lc:
                colmap[c] = 'carbs'
            elif 'fat' in lc:
                colmap[c] = 'fats'
        df = df.rename(columns=colmap)
        for col in ['food','calories','proteins','carbs','fats']:
            if col not in df.columns:
                df[col] = 0
        # Coerce numeric columns
        for col in ['calories','proteins','carbs','fats']:
            df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)
        self.df = df[['food','calories','proteins','carbs','fats']].copy().reset_index(drop=True)
        return self.df

    def recommend(self, req):
        # Convert pydantic model to dict if needed
        try:
            user = req.dict() if hasattr(req, 'dict') else dict(req)
        except Exception:
            user = dict(req)

        meals_per_day = int(user.get('meals_per_day', 4))
        age = float(user.get('age', 30))
        weight = float(user.get('weight', 70))
        height = float(user.get('height', 170))
        activity = user.get('activity', 'light')
        diet = user.get('diet_type', user.get('diet', 'mixed'))

        bmi = weight / ((height/100)**2) if height>0 else 0.0
        gender = user.get('gender', 'male')
        if gender == 'female':
            bmr = 10*weight + 6.25*height - 5*age - 161
        else:
            bmr = 10*weight + 6.25*height - 5*age + 5

        activity_map = {'sedentary':1, 'light':2, 'moderate':3, 'active':4, 'very_active':5}
        level = activity_map.get(activity, 2)
        multipliers = {1:1.2, 2:1.375, 3:1.55, 4:1.725, 5:1.9}
        daily_calories = bmr * multipliers.get(level, 1.375)

        df = self.load_data()
        if df.empty:
            return {'target_calories': int(daily_calories), 'items': [], 'total_calories': 0}

        scored = []
        for _, row in df.iterrows():
            food = {
                'food': row.get('food', 'Unknown'),
                'calories': float(row.get('calories', 0) or 0),
                'proteins': float(row.get('proteins', 0) or 0),
                'carbs': float(row.get('carbs', 0) or 0),
                'fats': float(row.get('fats', 0) or 0)
            }
            diet_pref = 0 if str(diet).lower() in ['veg','vegetarian','eggetarian','egg'] else 1
            feature_vector = [
                age, weight, height, bmi,
                level, diet_pref, daily_calories,
                food['calories'], food['proteins'], food['carbs'], food['fats'],
                0, 0
            ]
            pred = _predict_from_features(feature_vector)
            score = 0.0
            if isinstance(pred, dict) and pred.get('success') and 'raw' in pred:
                try:
                    raw = pred['raw']
                    if isinstance(raw, list):
                        val = raw[0][0] if isinstance(raw[0], list) else raw[0]
                        score = float(val)
                    else:
                        score = float(raw)
                except Exception:
                    score = 0.0
            scored.append((score, food))

        if not scored or all(s[0]==0 for s in scored):
            # fallback: choose random meals
            chosen = df.sample(n=min(meals_per_day, len(df))).reset_index(drop=True)
            items = []
            total_cal = 0
            for _, r in chosen.iterrows():
                items.append({
                    'meal': 'Meal',
                    'food': r.get('food',''),
                    'calories': int(r.get('calories',0)),
                    'proteins': float(r.get('proteins',0) or 0),
                    'carbs': float(r.get('carbs',0) or 0),
                    'fats': float(r.get('fats',0) or 0),
                    'cuisine': None,
                    'servings': 1.0
                })
                total_cal += int(r.get('calories',0))
            return {'target_calories': int(daily_calories), 'items': items, 'total_calories': total_cal}

        scored.sort(key=lambda x: x[0], reverse=True)
        chosen = scored[:meals_per_day]
        items = []
        total_cal = 0
        for score, food in chosen:
            items.append({
                'meal': 'Meal',
                'food': food['food'],
                'calories': int(food['calories']),
                'proteins': float(food['proteins']),
                'carbs': float(food['carbs']),
                'fats': float(food['fats']),
                'cuisine': None,
                'servings': 1.0
            })
            total_cal += int(food['calories'])
        return {'target_calories': int(daily_calories), 'items': items, 'total_calories': total_cal}

if __name__ == '__main__':
    r = FoodRecommender()
    print('available datasets:', r._data_paths())
    print(r.recommend({'age':28,'gender':'male','weight':70,'height':175,'activity':'light','diet_type':'mixed','meals_per_day':3}))
