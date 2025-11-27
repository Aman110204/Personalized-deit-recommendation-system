from typing import List, Literal
from pydantic import BaseModel, Field, conint, confloat

Gender = Literal["male", "female"]
Activity = Literal["sedentary", "light", "moderate", "active", "very_active"]
DietType = Literal["veg", "egg", "nonveg", "mixed"]

class PlanRequest(BaseModel):
    age: conint(ge=12, le=90) = Field(..., description="Age in years")
    gender: Gender
    weight: confloat(gt=25, lt=300) = Field(..., description="Weight in kg")
    height: confloat(gt=120, lt=230) = Field(..., description="Height in cm")
    activity: Activity
    diet_type: DietType = "mixed"
    meals_per_day: conint(ge=3, le=6) = 4

class PlanItem(BaseModel):
    meal: str
    food: str
    calories: int
    proteins: float
    carbs: float
    fats: float
    cuisine: str | None = None
    servings: float = 1.0

class PlanResponse(BaseModel):
    target_calories: int
    items: List[PlanItem]
    total_calories: int
