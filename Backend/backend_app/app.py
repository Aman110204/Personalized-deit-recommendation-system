# path: app.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# NEW recommendation route
from backend_app.routes.plan import router as plan_router

app = FastAPI(title="Personalized Diet Recommendation API")

# CORS (allow frontend to call API)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # If React runs on localhost:5173, it will be allowed
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "status": "API Running ✅",
        "message": "Personalized Diet Recommendation System (FastAPI)"
    }

# Register our routes properly
app.include_router(plan_router)
