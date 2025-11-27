import { generateDietPlan } from "./api.js";

document.getElementById("generateBtn").addEventListener("click", async () => {
  const data = {
    age: Number(document.getElementById("age").value),
    height: Number(document.getElementById("height").value),
    weight: Number(document.getElementById("weight").value),
    activity: document.getElementById("activity").value,
    diet_type: document.getElementById("diet").value,
    meals_per_day: Number(document.getElementById("meals").value)
  };

  const result = await generateDietPlan(data);

  document.getElementById("output").innerText =
      JSON.stringify(result, null, 2);
});
