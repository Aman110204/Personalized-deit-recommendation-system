import os
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

def generate_pdf(plan: dict, output_path: str):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    c = canvas.Canvas(output_path, pagesize=A4)
    text = c.beginText(40, 800)
    text.setFont("Helvetica", 12)

    text.textLine("PERSONALIZED DIET PLAN")
    text.textLine("-" * 60)
    text.textLine(f"Daily Calorie Target: {plan['target_calories']}")
    text.textLine(f"Total Approx Calories: {plan['total_calories']}")
    text.textLine("")

    for meal in plan["meals"]:
        text.textLine(f"{meal['meal'].title()}: {meal['food']}")
        text.textLine(f"   Calories: {meal['calories']} | Protein: {meal['protein']}g | Carbs: {meal['carbs']}g | Fats: {meal['fats']}g")
        text.textLine("")

    c.drawText(text)
    c.showPage()
    c.save()
