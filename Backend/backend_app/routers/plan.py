from fastapi import APIRouter
from recommend.planner import plan_day
from pdf.exporter import generate_pdf
import uuid
import os

router = APIRouter(prefix="/plan", tags=["Plan"])

PDF_DIR = os.path.join(os.path.dirname(__file__), "..", "generated_pdfs")
os.makedirs(PDF_DIR, exist_ok=True)

@router.post("/generate")
def generate_plan(user: dict):
    plan = plan_day(user)
    return plan

@router.post("/pdf")
def get_pdf(user: dict):
    plan = plan_day(user)
    filename = f"plan_{uuid.uuid4().hex}.pdf"
    path = os.path.join(PDF_DIR, filename)
    generate_pdf(plan, path)
    return {"pdf_file": filename, "download_url": f"/plan/download/{filename}"}

@router.get("/download/{filename}")
def download_pdf(filename: str):
    filepath = os.path.join(PDF_DIR, filename)
    if not os.path.exists(filepath):
        return {"error": "File not found"}
    return FileResponse(filepath, media_type="application/pdf", filename=filename)
