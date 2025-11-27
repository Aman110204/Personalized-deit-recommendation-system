// Get Diet Plan Logic

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;

    const dietPlanForm = document.getElementById('dietPlanForm');
    if (dietPlanForm) {
        // Pre-fill form with user data
        const user = getCurrentUser();
        if (user) {
            document.getElementById('age').value = user.age || '';
            document.getElementById('gender').value = user.gender || '';
            document.getElementById('weight').value = user.weight || '';
            document.getElementById('height').value = user.height || '';
            document.getElementById('activityLevel').value = user.activityLevel || '';
            
            // Check diet type radio
            const dietTypeRadio = document.querySelector(`input[name="dietType"][value="${user.dietType}"]`);
            if (dietTypeRadio) {
                dietTypeRadio.checked = true;
            }
        }

        dietPlanForm.addEventListener('submit', handleGeneratePlan);
    }

    // Handle "none" checkbox exclusive selection
    const diseaseCheckboxes = document.querySelectorAll('input[name="diseases"]');
    const noneCheckbox = document.querySelector('input[name="diseases"][value="none"]');
    
    diseaseCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox === noneCheckbox && checkbox.checked) {
                diseaseCheckboxes.forEach(cb => {
                    if (cb !== noneCheckbox) cb.checked = false;
                });
            } else if (checkbox !== noneCheckbox && checkbox.checked) {
                noneCheckbox.checked = false;
            }
        });
    });
});

function handleGeneratePlan(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    // Get form values
    const planData = {
        age: parseInt(formData.get('age')),
        gender: formData.get('gender'),
        weight: parseFloat(formData.get('weight')),
        height: parseInt(formData.get('height')),
        activityLevel: formData.get('activityLevel'),
        diseases: formData.getAll('diseases'),
        allergies: formData.get('allergies') ? formData.get('allergies').split(',').map(s => s.trim()) : [],
        dietType: formData.get('dietType')
    };

    // Validation
    if (!planData.age || !planData.gender || !planData.weight || !planData.height || !planData.activityLevel || !planData.dietType) {
        showToast('Incomplete Form', 'Please fill in all required fields', 'error');
        return;
    }

    // Show loading
    showToast('Generating Plan', 'Creating your personalized diet plan...', 'info');

    // Simulate API call delay
    setTimeout(() => {
        const dietPlan = generateDietPlan(planData);
        displayDietPlan(dietPlan, planData);
        
        // Save to storage
        Storage.set('currentDietPlan', dietPlan);
        Storage.set('dietPlanData', planData);
        
        showToast('Success!', 'Your personalized diet plan is ready', 'success');
        
        // Scroll to results
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

function generateDietPlan(data) {
    // Calculate BMR and daily calories
    const bmr = calculateBMR(data.weight, data.height, data.age, data.gender);
    const dailyCalories = calculateDailyCalories(bmr, data.activityLevel);
    
    // Calculate macros (example distribution)
    const protein = Math.round(dailyCalories * 0.3 / 4); // 30% of calories, 4 cal/g
    const carbs = Math.round(dailyCalories * 0.45 / 4); // 45% of calories, 4 cal/g
    const fats = Math.round(dailyCalories * 0.25 / 9); // 25% of calories, 9 cal/g

    // Generate meals based on diet type
    const meals = generateMeals(data.dietType, dailyCalories, data.diseases, data.allergies);

    return {
        dailyCalories,
        protein,
        carbs,
        fats,
        bmi: calculateBMI(data.weight, data.height),
        meals
    };
}

function generateMeals(dietType, totalCalories, diseases, allergies) {
    // Meal templates based on diet type
    const mealTemplates = {
        veg: {
            breakfast: [
                { name: 'Oatmeal with fruits and nuts', calories: 350 },
                { name: 'Whole wheat toast with avocado', calories: 200 },
                { name: 'Greek yogurt with honey', calories: 150 },
                { name: 'Fresh fruit juice', calories: 100 },
                { name: 'Green tea', calories: 0 }
            ],
            morningSnack: [
                { name: 'Apple slices', calories: 80 },
                { name: 'Mixed nuts (almonds, walnuts)', calories: 150 },
                { name: 'Herbal tea', calories: 0 }
            ],
            lunch: [
                { name: 'Mixed vegetable curry', calories: 300 },
                { name: 'Brown rice', calories: 250 },
                { name: 'Lentil dal', calories: 200 },
                { name: 'Cucumber raita', calories: 80 },
                { name: 'Whole wheat chapati (2)', calories: 150 }
            ],
            eveningSnack: [
                { name: 'Vegetable soup', calories: 100 },
                { name: 'Multigrain crackers', calories: 120 },
                { name: 'Green tea', calories: 0 }
            ],
            dinner: [
                { name: 'Grilled paneer tikka', calories: 280 },
                { name: 'Quinoa salad', calories: 200 },
                { name: 'Steamed vegetables', calories: 100 },
                { name: 'Tomato soup', calories: 80 }
            ]
        },
        'non-veg': {
            breakfast: [
                { name: 'Scrambled eggs with vegetables', calories: 280 },
                { name: 'Whole wheat toast', calories: 140 },
                { name: 'Turkey sausages', calories: 150 },
                { name: 'Fresh orange juice', calories: 110 },
                { name: 'Coffee/Tea', calories: 20 }
            ],
            morningSnack: [
                { name: 'Protein shake', calories: 200 },
                { name: 'Banana', calories: 105 }
            ],
            lunch: [
                { name: 'Grilled chicken breast', calories: 350 },
                { name: 'Brown rice', calories: 220 },
                { name: 'Mixed vegetables', calories: 100 },
                { name: 'Caesar salad', calories: 180 }
            ],
            eveningSnack: [
                { name: 'Boiled eggs (2)', calories: 140 },
                { name: 'Carrot sticks', calories: 50 },
                { name: 'Hummus', calories: 100 }
            ],
            dinner: [
                { name: 'Baked salmon', calories: 400 },
                { name: 'Quinoa', calories: 180 },
                { name: 'Steamed broccoli', calories: 55 },
                { name: 'Mixed greens salad', calories: 80 }
            ]
        },
        vegan: {
            breakfast: [
                { name: 'Smoothie bowl with berries', calories: 320 },
                { name: 'Chia seed pudding', calories: 180 },
                { name: 'Whole grain toast with almond butter', calories: 200 },
                { name: 'Fresh fruit', calories: 100 }
            ],
            morningSnack: [
                { name: 'Trail mix', calories: 170 },
                { name: 'Apple', calories: 95 }
            ],
            lunch: [
                { name: 'Chickpea curry', calories: 350 },
                { name: 'Brown rice', calories: 220 },
                { name: 'Mixed vegetable salad', calories: 100 },
                { name: 'Tahini dressing', calories: 90 }
            ],
            eveningSnack: [
                { name: 'Roasted chickpeas', calories: 140 },
                { name: 'Vegetable sticks', calories: 50 },
                { name: 'Guacamole', calories: 100 }
            ],
            dinner: [
                { name: 'Tofu stir-fry', calories: 300 },
                { name: 'Quinoa', calories: 180 },
                { name: 'Steamed vegetables', calories: 100 },
                { name: 'Miso soup', calories: 70 }
            ]
        },
        eggetarian: {
            breakfast: [
                { name: 'Boiled eggs (2)', calories: 140 },
                { name: 'Oatmeal with fruits', calories: 280 },
                { name: 'Whole wheat toast', calories: 140 },
                { name: 'Orange juice', calories: 110 }
            ],
            morningSnack: [
                { name: 'Greek yogurt', calories: 150 },
                { name: 'Mixed berries', calories: 85 }
            ],
            lunch: [
                { name: 'Egg curry', calories: 300 },
                { name: 'Brown rice', calories: 220 },
                { name: 'Mixed vegetables', calories: 100 },
                { name: 'Green salad', calories: 80 }
            ],
            eveningSnack: [
                { name: 'Boiled egg', calories: 70 },
                { name: 'Whole grain crackers', calories: 120 },
                { name: 'Herbal tea', calories: 0 }
            ],
            dinner: [
                { name: 'Egg white omelet', calories: 150 },
                { name: 'Quinoa salad', calories: 200 },
                { name: 'Steamed vegetables', calories: 100 },
                { name: 'Vegetable soup', calories: 80 }
            ]
        }
    };

    return mealTemplates[dietType] || mealTemplates.veg;
}

function displayDietPlan(plan, data) {
    const resultSection = document.getElementById('resultSection');
    const formSection = document.getElementById('formSection');
    
    // Hide form, show results
    formSection.classList.add('hidden');
    resultSection.classList.remove('hidden');

    resultSection.innerHTML = `
        <div class="plan-header">
            <h2>Your Personalized Diet Plan</h2>
            <p>Based on your profile and health goals</p>
            <div class="plan-summary">
                <div class="summary-item">
                    <div class="summary-value">${plan.dailyCalories}</div>
                    <div class="summary-label">Daily Calories</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${plan.protein}g</div>
                    <div class="summary-label">Protein</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${plan.carbs}g</div>
                    <div class="summary-label">Carbs</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${plan.fats}g</div>
                    <div class="summary-label">Fats</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${plan.bmi}</div>
                    <div class="summary-label">BMI</div>
                </div>
            </div>
        </div>

        <div class="nutrition-grid">
            ${renderNutritionCircles(plan)}
        </div>

        <div class="meals-section">
            ${renderMeals(plan.meals)}
        </div>

        <div class="action-buttons">
            <button class="btn btn-primary" onclick="saveDietPlan()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                    <polyline points="17 21 17 13 7 13 7 21"/>
                    <polyline points="7 3 7 8 15 8"/>
                </svg>
                Save This Plan
            </button>
            <button class="btn btn-outline" onclick="regeneratePlan()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="23 4 23 10 17 10"/>
                    <polyline points="1 20 1 14 7 14"/>
                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                </svg>
                Generate New Plan
            </button>
            <button class="btn btn-outline" onclick="printPlan()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 6 2 18 2 18 9"/>
                    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
                    <rect x="6" y="14" width="12" height="8"/>
                </svg>
                Print Plan
            </button>
        </div>
    `;
}

function renderNutritionCircles(plan) {
    const nutrients = [
        { label: 'Calories', value: plan.dailyCalories, max: plan.dailyCalories * 1.2, color: '#FF6B6B', unit: 'kcal' },
        { label: 'Protein', value: plan.protein, max: plan.protein * 1.5, color: '#22C55E', unit: 'g' },
        { label: 'Carbs', value: plan.carbs, max: plan.carbs * 1.3, color: '#F59E0B', unit: 'g' },
        { label: 'Fats', value: plan.fats, max: plan.fats * 1.5, color: '#3B82F6', unit: 'g' }
    ];

    return nutrients.map(nutrient => {
        const percentage = (nutrient.value / nutrient.max) * 100;
        const circumference = 2 * Math.PI * 45;
        const strokeDashoffset = circumference - (percentage / 100) * circumference;

        return `
            <div class="nutrition-card">
                <div class="nutrition-circle">
                    <svg width="120" height="120" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="45" fill="none" stroke="#E5E7EB" stroke-width="10"/>
                        <circle cx="60" cy="60" r="45" fill="none" stroke="${nutrient.color}" stroke-width="10"
                            stroke-dasharray="${circumference}" 
                            stroke-dashoffset="${strokeDashoffset}"
                            stroke-linecap="round"
                            style="transition: stroke-dashoffset 1s ease"/>
                    </svg>
                    <div class="nutrition-value">${nutrient.value}</div>
                </div>
                <div class="nutrition-label">${nutrient.label}</div>
                <div class="nutrition-amount">${nutrient.value} ${nutrient.unit}</div>
            </div>
        `;
    }).join('');
}

function renderMeals(meals) {
    const mealTypes = [
        { key: 'breakfast', name: 'Breakfast', icon: '🌅', time: '7:00 AM - 8:00 AM', color: '#FF6B6B' },
        { key: 'morningSnack', name: 'Morning Snack', icon: '☕', time: '10:00 AM - 10:30 AM', color: '#F59E0B' },
        { key: 'lunch', name: 'Lunch', icon: '🌞', time: '12:30 PM - 1:30 PM', color: '#3B82F6' },
        { key: 'eveningSnack', name: 'Evening Snack', icon: '🍎', time: '4:00 PM - 4:30 PM', color: '#8B5CF6' },
        { key: 'dinner', name: 'Dinner', icon: '🌙', time: '7:00 PM - 8:00 PM', color: '#22C55E' }
    ];

    return mealTypes.map(meal => {
        const mealData = meals[meal.key];
        const totalCalories = mealData.reduce((sum, item) => sum + item.calories, 0);
        const protein = Math.round(totalCalories * 0.25 / 4);
        const carbs = Math.round(totalCalories * 0.5 / 4);
        const fats = Math.round(totalCalories * 0.25 / 9);

        return `
            <div class="meal-plan-card">
                <div class="meal-plan-header">
                    <div class="meal-plan-title">
                        <div class="meal-plan-icon" style="background: ${meal.color};">${meal.icon}</div>
                        <div class="meal-plan-info">
                            <h3>${meal.name}</h3>
                            <div class="meal-plan-time">${meal.time}</div>
                        </div>
                    </div>
                    <div class="meal-plan-actions">
                        <button class="btn btn-outline btn-sm" onclick="swapMeal('${meal.key}')">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="23 4 23 10 17 10"/>
                                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                            </svg>
                            Swap
                        </button>
                    </div>
                </div>
                <div class="meal-plan-content">
                    <ul class="meal-items-list">
                        ${mealData.map(item => `<li>${item.name}</li>`).join('')}
                    </ul>
                    <div class="meal-nutrition">
                        <h4>Nutrition</h4>
                        <div class="nutrition-item">
                            <span class="nutrition-item-label">Calories</span>
                            <span class="nutrition-item-value">${totalCalories} kcal</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-item-label">Protein</span>
                            <span class="nutrition-item-value">${protein}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-item-label">Carbs</span>
                            <span class="nutrition-item-value">${carbs}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-item-label">Fats</span>
                            <span class="nutrition-item-value">${fats}g</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function saveDietPlan() {
    showToast('Plan Saved!', 'Your diet plan has been saved successfully', 'success');
    setTimeout(() => {
        window.location.href = 'change-diet.html';
    }, 1000);
}

function regeneratePlan() {
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('formSection').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function printPlan() {
    window.print();
}

function swapMeal(mealType) {
    showToast('Swapping Meal', `Generating alternatives for ${mealType}...`, 'info');
    setTimeout(() => {
        showToast('Meal Swapped!', 'New meal options have been generated', 'success');
    }, 1000);
}
