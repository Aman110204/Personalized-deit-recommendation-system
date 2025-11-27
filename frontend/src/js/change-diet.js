// Change Diet Plan Logic

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;
    
    loadCurrentPlan();
});

function loadCurrentPlan() {
    const mealsList = document.getElementById('mealsList');
    if (!mealsList) return;

    // Get saved plan or generate default
    let dietPlan = Storage.get('currentDietPlan');
    if (!dietPlan) {
        dietPlan = generateMockMealPlan();
    }

    const meals = [
        { id: 'breakfast', name: 'Breakfast', icon: '🌅', time: '7:00 AM - 8:00 AM', color: '#FF6B6B', items: dietPlan.breakfast.items, calories: dietPlan.breakfast.calories },
        { id: 'morningSnack', name: 'Morning Snack', icon: '☕', time: '10:00 AM - 10:30 AM', color: '#F59E0B', items: dietPlan.morningSnack.items, calories: dietPlan.morningSnack.calories },
        { id: 'lunch', name: 'Lunch', icon: '🌞', time: '12:30 PM - 1:30 PM', color: '#3B82F6', items: dietPlan.lunch.items, calories: dietPlan.lunch.calories },
        { id: 'eveningSnack', name: 'Evening Snack', icon: '🍎', time: '4:00 PM - 4:30 PM', color: '#8B5CF6', items: dietPlan.eveningSnack.items, calories: dietPlan.eveningSnack.calories },
        { id: 'dinner', name: 'Dinner', icon: '🌙', time: '7:00 PM - 8:00 PM', color: '#22C55E', items: dietPlan.dinner.items, calories: dietPlan.dinner.calories }
    ];

    mealsList.innerHTML = meals.map(meal => `
        <div class="meal-plan-card" id="meal-${meal.id}">
            <div class="meal-plan-header">
                <div class="meal-plan-title">
                    <div class="meal-plan-icon" style="background: ${meal.color};">${meal.icon}</div>
                    <div class="meal-plan-info">
                        <h3>${meal.name}</h3>
                        <div class="meal-plan-time">${meal.time}</div>
                    </div>
                </div>
                <div class="meal-plan-actions">
                    <button class="btn btn-outline btn-sm" onclick="swapMeal('${meal.id}', '${meal.name}')">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="23 4 23 10 17 10"/>
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                        </svg>
                        Swap
                    </button>
                    <button class="btn btn-text btn-sm" onclick="markComplete('${meal.id}')">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        Complete
                    </button>
                </div>
            </div>
            <div class="meal-plan-content">
                <ul class="meal-items-list">
                    ${meal.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
                <div class="meal-nutrition">
                    <h4>Nutrition</h4>
                    <div class="nutrition-item">
                        <span class="nutrition-item-label">Calories</span>
                        <span class="nutrition-item-value">${meal.calories} kcal</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item-label">Protein</span>
                        <span class="nutrition-item-value">${Math.round(meal.calories * 0.25 / 4)}g</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item-label">Carbs</span>
                        <span class="nutrition-item-value">${Math.round(meal.calories * 0.5 / 4)}g</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item-label">Fats</span>
                        <span class="nutrition-item-value">${Math.round(meal.calories * 0.25 / 9)}g</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function swapMeal(mealId, mealName) {
    // Show swap modal with alternatives
    const modal = document.getElementById('swapMealModal');
    const optionsContainer = document.getElementById('swapMealOptions');
    
    const alternatives = generateMealAlternatives(mealId);
    
    optionsContainer.innerHTML = `
        <p class="modal-description">Choose an alternative for ${mealName}</p>
        <div class="swap-options">
            ${alternatives.map((alt, index) => `
                <div class="swap-option-card" onclick="selectMealAlternative('${mealId}', ${index})">
                    <div class="swap-option-header">
                        <h4>${alt.name}</h4>
                        <span class="swap-calories">${alt.calories} cal</span>
                    </div>
                    <ul class="swap-items">
                        ${alt.items.slice(0, 3).map(item => `<li>${item}</li>`).join('')}
                        ${alt.items.length > 3 ? `<li class="more-items">+${alt.items.length - 3} more items</li>` : ''}
                    </ul>
                    <div class="swap-macros">
                        <span>P: ${Math.round(alt.calories * 0.25 / 4)}g</span>
                        <span>C: ${Math.round(alt.calories * 0.5 / 4)}g</span>
                        <span>F: ${Math.round(alt.calories * 0.25 / 9)}g</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    modal.style.display = 'flex';
}

function generateMealAlternatives(mealId) {
    const alternatives = {
        breakfast: [
            {
                name: 'Protein Breakfast Bowl',
                calories: 420,
                items: ['Greek yogurt with granola', 'Mixed berries', 'Chia seeds', 'Honey drizzle']
            },
            {
                name: 'Healthy Pancakes',
                calories: 380,
                items: ['Whole wheat pancakes', 'Fresh strawberries', 'Maple syrup', 'Almond butter']
            },
            {
                name: 'Avocado Toast Deluxe',
                calories: 350,
                items: ['Whole grain bread', 'Mashed avocado', 'Poached eggs', 'Cherry tomatoes']
            }
        ],
        morningSnack: [
            {
                name: 'Fruit & Nuts',
                calories: 180,
                items: ['Apple slices', 'Cashews', 'Dark chocolate chips']
            },
            {
                name: 'Protein Smoothie',
                calories: 200,
                items: ['Banana', 'Protein powder', 'Almond milk', 'Spinach']
            },
            {
                name: 'Energy Bites',
                calories: 160,
                items: ['Oat energy balls', 'Dates', 'Peanut butter', 'Green tea']
            }
        ],
        lunch: [
            {
                name: 'Mediterranean Bowl',
                calories: 550,
                items: ['Grilled chicken', 'Quinoa', 'Hummus', 'Cucumber salad', 'Olives']
            },
            {
                name: 'Asian Stir-fry',
                calories: 520,
                items: ['Tofu stir-fry', 'Brown rice', 'Mixed vegetables', 'Soy sauce']
            },
            {
                name: 'Power Salad',
                calories: 480,
                items: ['Mixed greens', 'Grilled salmon', 'Avocado', 'Quinoa', 'Lemon dressing']
            }
        ],
        eveningSnack: [
            {
                name: 'Veggie Platter',
                calories: 150,
                items: ['Carrot sticks', 'Celery', 'Bell peppers', 'Hummus dip']
            },
            {
                name: 'Protein Bar & Fruit',
                calories: 220,
                items: ['Protein bar', 'Orange', 'Herbal tea']
            },
            {
                name: 'Yogurt Parfait',
                calories: 180,
                items: ['Greek yogurt', 'Granola', 'Mixed berries', 'Honey']
            }
        ],
        dinner: [
            {
                name: 'Grilled Fish Dinner',
                calories: 520,
                items: ['Grilled tilapia', 'Sweet potato', 'Steamed broccoli', 'Green salad']
            },
            {
                name: 'Vegetarian Curry',
                calories: 480,
                items: ['Chickpea curry', 'Brown rice', 'Naan bread', 'Cucumber raita']
            },
            {
                name: 'Lean Protein Plate',
                calories: 500,
                items: ['Grilled chicken breast', 'Roasted vegetables', 'Quinoa', 'Mixed salad']
            }
        ]
    };

    return alternatives[mealId] || [];
}

function selectMealAlternative(mealId, alternativeIndex) {
    const alternatives = generateMealAlternatives(mealId);
    const selected = alternatives[alternativeIndex];
    
    showToast('Meal Swapped!', `${selected.name} has been added to your plan`, 'success');
    
    // Update the meal in the plan
    const dietPlan = Storage.get('currentDietPlan') || generateMockMealPlan();
    dietPlan[mealId] = selected;
    Storage.set('currentDietPlan', dietPlan);
    
    // Reload the plan
    loadCurrentPlan();
    
    // Close modal
    closeSwapModal();
}

function closeSwapModal() {
    const modal = document.getElementById('swapMealModal');
    modal.style.display = 'none';
}

function markComplete(mealId) {
    showToast('Meal Completed!', 'Great job staying on track!', 'success');
    
    const mealCard = document.getElementById(`meal-${mealId}`);
    if (mealCard) {
        mealCard.style.opacity = '0.6';
        mealCard.style.pointerEvents = 'none';
    }
}

function showRegeneratePlanModal() {
    if (confirm('Are you sure you want to regenerate your entire meal plan? This will replace all current meals.')) {
        showToast('Regenerating Plan', 'Creating a new meal plan for you...', 'info');
        
        setTimeout(() => {
            // Generate new plan
            const newPlan = generateMockMealPlan();
            Storage.set('currentDietPlan', newPlan);
            
            // Reload
            loadCurrentPlan();
            
            showToast('Plan Regenerated!', 'Your new meal plan is ready', 'success');
        }, 1500);
    }
}
