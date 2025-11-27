from dataclasses import dataclass
from backend_app.models.schemas import PlanRequest

# Simple BMR/TDEE + macro split helpers (no TensorFlow yet)

@dataclass
class MacroTargets:
    calories: int
    protein_g: float
    carbs_g: float
    fats_g: float

def _bmr_mifflin(gender: str, w: float, h: float, age: int) -> float:
    base = 10 * w + 6.25 * h - 5 * age
    return base + (5 if gender == "male" else -161)

_ACTIVITY = {
    "sedentary": 1.2,
    "light": 1.375,
    "moderate": 1.55,
    "active": 1.725,
    "very_active": 1.9,
}

def calorie_target(req: PlanRequest) -> int:
    bmr = _bmr_mifflin(req.gender, req.weight, req.height, req.age)
    tdee = bmr * _ACTIVITY[req.activity]
    return int(round(tdee))

def macro_split(req: PlanRequest, calories: int) -> MacroTargets:
    # Default: P 25% / C 50% / F 25% (adjustable later by TF/rules)
    p = 0.25 * calories / 4
    c = 0.50 * calories / 4
    f = 0.25 * calories / 9
    return MacroTargets(calories=int(calories), protein_g=p, carbs_g=c, fats_g=f)
