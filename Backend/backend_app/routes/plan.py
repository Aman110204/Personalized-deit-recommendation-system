from fastapi import APIRouter
from backend_app.models.schemas import PlanRequest, PlanResponse
from backend_app.services.recommender import FoodRecommender

router = APIRouter(prefix="/plan", tags=["Meal Plan"])

recommender = FoodRecommender()

@router.post("/generate", response_model=PlanResponse)
def generate_plan(req: PlanRequest):
    plan = recommender.recommend(req)
    return plan
