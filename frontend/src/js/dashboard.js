// Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    // Require authentication
    if (!requireAuth()) return;

    const user = getCurrentUser();
    
    // Update user name in greeting
    const userNameElement = document.getElementById('userName');
    if (userNameElement) {
        userNameElement.textContent = user.name.split(' ')[0];
    }

    // Load dashboard data
    loadTodaysMeals();
    loadWeeklyChart();
    loadExercises();
    
    // Update greeting based on time
    updateGreeting();
});

function updateGreeting() {
    const greetingElement = document.querySelector('.header-greeting h1');
    if (greetingElement) {
        const user = getCurrentUser();
        greetingElement.innerHTML = `${getGreeting()}, <span id="userName">${user.name.split(' ')[0]}</span>!`;
    }
}

function loadTodaysMeals() {
    const mealsContainer = document.getElementById('todaysMeals');
    if (!mealsContainer) return;

    const mealPlan = generateMockMealPlan();
    
    const mealsHTML = Object.entries(mealPlan).map(([key, meal]) => {
        const icons = {
            breakfast: '🌅',
            morningSnack: '☕',
            lunch: '🌞',
            eveningSnack: '🍎',
            dinner: '🌙'
        };

        const colors = {
            breakfast: 'linear-gradient(135deg, #FF6B6B 0%, #FF5252 100%)',
            morningSnack: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            lunch: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
            eveningSnack: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
            dinner: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)'
        };

        return `
            <div class="meal-card">
                <div class="meal-header">
                    <div class="meal-icon" style="background: ${colors[key]}">${icons[key]}</div>
                    <div>
                        <div class="meal-title">${meal.name}</div>
                        <div class="meal-time">${meal.time}</div>
                    </div>
                </div>
                <ul class="meal-items">
                    ${meal.items.slice(0, 3).map(item => `<li>${item}</li>`).join('')}
                </ul>
                <div class="meal-calories">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    </svg>
                    ${meal.calories} calories
                </div>
            </div>
        `;
    }).join('');

    mealsContainer.innerHTML = mealsHTML;
}

function loadWeeklyChart() {
    const canvas = document.getElementById('weeklyChart');
    if (!canvas) return;

    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js not loaded, using simple chart');
        renderSimpleChart(canvas);
        return;
    }

    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Calories Consumed',
                data: [2100, 2300, 2400, 2200, 2350, 2450, 2280],
                borderColor: '#22C55E',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#22C55E',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 2000,
                    max: 2600,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function renderSimpleChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    // Simple bar chart
    const data = [2100, 2300, 2400, 2200, 2350, 2450, 2280];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const max = Math.max(...data);
    const barWidth = width / data.length - 10;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    // Draw bars
    data.forEach((value, index) => {
        const barHeight = ((value - 2000) / (max - 2000)) * (height - padding * 2);
        const x = index * (width / data.length) + 5;
        const y = height - barHeight - padding;

        // Gradient
        const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
        gradient.addColorStop(0, '#22C55E');
        gradient.addColorStop(1, '#16A34A');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Label
        ctx.fillStyle = '#6B7280';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barWidth / 2, height - 10);
    });
}

function loadExercises() {
    const exercisesContainer = document.getElementById('exercisesList');
    if (!exercisesContainer) return;

    const exercises = [
        {
            name: 'Morning Walk',
            info: 'Low intensity • 30 mins',
            calories: '150 cal',
            icon: '🚶'
        },
        {
            name: 'Yoga Session',
            info: 'Moderate intensity • 45 mins',
            calories: '200 cal',
            icon: '🧘'
        },
        {
            name: 'Strength Training',
            info: 'High intensity • 40 mins',
            calories: '300 cal',
            icon: '💪'
        },
        {
            name: 'Cycling',
            info: 'Moderate intensity • 30 mins',
            calories: '250 cal',
            icon: '🚴'
        }
    ];

    const exercisesHTML = exercises.map(exercise => `
        <div class="exercise-item">
            <div class="exercise-icon">${exercise.icon}</div>
            <div class="exercise-details">
                <div class="exercise-name">${exercise.name}</div>
                <div class="exercise-info">${exercise.info}</div>
            </div>
            <div class="exercise-calories">${exercise.calories}</div>
        </div>
    `).join('');

    exercisesContainer.innerHTML = exercisesHTML;
}
