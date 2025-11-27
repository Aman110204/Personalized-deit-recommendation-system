const API_BASE = "http://localhost:8000";

export async function generateDietPlan(data) {
  const response = await fetch(`${API_BASE}/plan/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return response.json();
}
