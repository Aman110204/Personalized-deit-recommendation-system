from fastapi import APIRouter
from dataset_loader.loader import loader

router = APIRouter(prefix="/data", tags=["Datasets"])

@router.get("/list")
def list_datasets():
    datasets = loader.load()
    return {"available_datasets": list(datasets.keys())}
