// Enhanced Form Logic

document.addEventListener('DOMContentLoaded', () => {
    if (!requireAuth()) return;

    // Pre-fill form with user data
    const user = getCurrentUser();
    if (user) {
        const form = document.getElementById('dietPlanFormEnhanced');
        if (form) {
            // Pre-fill basic info
            if (user.age) document.getElementById('age').value = user.age;
            if (user.gender) document.getElementById('gender').value = user.gender;
            if (user.height) document.getElementById('height').value = user.height;
            if (user.weight) document.getElementById('weight').value = user.weight;
            
            // Pre-select activity level
            if (user.activityLevel) {
                const activityInput = document.getElementById(user.activityLevel);
                if (activityInput) activityInput.checked = true;
            }
        }
    }

    // Form submission
    const form = document.getElementById('dietPlanFormEnhanced');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Handle "None" checkbox exclusive behavior
    setupHealthConditionsLogic();
    
    // Add form animations
    animateFormSections();
});

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    // Collect data
    const data = {
        age: parseInt(formData.get('age')),
        gender: formData.get('gender'),
        height: parseInt(formData.get('height')),
        weight: parseFloat(formData.get('weight')),
        activityLevel: formData.get('activityLevel'),
        diseases: formData.getAll('diseases'),
        preferences: formData.getAll('preferences')
    };

    // Validation
    if (!data.age || !data.gender || !data.height || !data.weight || !data.activityLevel) {
        showToast('Incomplete Form', 'Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    const btn = e.target.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `
        <div class="spinner"></div>
        Generating Plan...
    `;
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Calculate plan
        const bmr = calculateBMR(data.weight, data.height, data.age, data.gender);
        const dailyCalories = calculateDailyCalories(bmr, data.activityLevel);
        
        const dietPlan = {
            dailyCalories,
            protein: Math.round(dailyCalories * 0.3 / 4),
            carbs: Math.round(dailyCalories * 0.45 / 4),
            fats: Math.round(dailyCalories * 0.25 / 9),
            bmi: calculateBMI(data.weight, data.height),
            meals: generateMockMealPlan()
        };

        // Save to storage
        Storage.set('currentDietPlan', dietPlan);
        Storage.set('dietPlanData', data);

        // Show success
        showToast('Success!', 'Your personalized diet plan has been generated', 'success');

        // Redirect to results
        setTimeout(() => {
            window.location.href = 'change-diet.html';
        }, 1000);
    }, 2000);
}

function setupHealthConditionsLogic() {
    const diseaseCheckboxes = document.querySelectorAll('input[name="diseases"]');
    const noneCheckbox = document.getElementById('none');

    diseaseCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox === noneCheckbox && checkbox.checked) {
                // Uncheck all others
                diseaseCheckboxes.forEach(cb => {
                    if (cb !== noneCheckbox) cb.checked = false;
                });
            } else if (checkbox !== noneCheckbox && checkbox.checked) {
                // Uncheck "none"
                noneCheckbox.checked = false;
            }
        });
    });
}

function animateFormSections() {
    const sections = document.querySelectorAll('.form-section-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        observer.observe(section);
    });
}

// Sidebar collapse functionality
function toggleSidebarCollapse() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        
        // Save state
        const isCollapsed = sidebar.classList.contains('collapsed');
        Storage.set('sidebarCollapsed', isCollapsed);
        
        // Adjust main content margin
        const content = document.querySelector('.form-page-content');
        if (content && window.innerWidth > 768) {
            content.style.marginLeft = isCollapsed ? '12px' : '48px';
        }
    }
}

// Load sidebar state on page load
window.addEventListener('DOMContentLoaded', () => {
    const isCollapsed = Storage.get('sidebarCollapsed', false);
    const sidebar = document.getElementById('sidebar');
    
    if (sidebar && isCollapsed) {
        sidebar.classList.add('collapsed');
        
        const content = document.querySelector('.form-page-content');
        if (content && window.innerWidth > 768) {
            content.style.marginLeft = '12px';
        }
    }
});
