from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend_app.routes.plan import router as plan_router  # KEEP this exact import

app = FastAPI(title="Personalized Diet Recommendation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"status": "API Running"}

app.include_router(plan_router)
