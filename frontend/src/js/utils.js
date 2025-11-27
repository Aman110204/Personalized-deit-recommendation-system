// Utility Functions

// Toast Notification System
function showToast(title, message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
        error: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        warning: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.info}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        </button>
    `;

    toastContainer.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

// Local Storage Helper
const Storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage set error:', e);
            return false;
        }
    },
    
    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Storage get error:', e);
            return defaultValue;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage remove error:', e);
            return false;
        }
    },
    
    clear: () => {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Storage clear error:', e);
            return false;
        }
    }
};

// User Session Management
function getCurrentUser() {
    return Storage.get('currentUser', null);
}

function setCurrentUser(userData) {
    Storage.set('currentUser', userData);
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

function logout() {
    Storage.remove('currentUser');
    showToast('Logged Out', 'You have been logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateForm(formData, rules) {
    const errors = {};
    
    for (const [field, rule] of Object.entries(rules)) {
        const value = formData[field];
        
        if (rule.required && (!value || value.trim() === '')) {
            errors[field] = `${rule.label || field} is required`;
        }
        
        if (rule.email && value && !validateEmail(value)) {
            errors[field] = 'Please enter a valid email address';
        }
        
        if (rule.minLength && value && value.length < rule.minLength) {
            errors[field] = `${rule.label || field} must be at least ${rule.minLength} characters`;
        }
        
        if (rule.match && value !== formData[rule.match]) {
            errors[field] = `${rule.label || field} does not match`;
        }
        
        if (rule.min && value && parseInt(value) < rule.min) {
            errors[field] = `${rule.label || field} must be at least ${rule.min}`;
        }
        
        if (rule.max && value && parseInt(value) > rule.max) {
            errors[field] = `${rule.label || field} must be at most ${rule.max}`;
        }
    }
    
    return errors;
}

// Format Numbers
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function formatCalories(calories) {
    return formatNumber(calories) + ' cal';
}

// Date Helpers
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
}

// Debounce Function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Calculate BMI
function calculateBMI(weight, height) {
    // weight in kg, height in cm
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
}

// Calculate BMR (Basal Metabolic Rate)
function calculateBMR(weight, height, age, gender) {
    // Mifflin-St Jeor Equation
    const bmr = (10 * weight) + (6.25 * height) - (5 * age);
    return gender === 'male' ? bmr + 5 : bmr - 161;
}

// Calculate Daily Calories
function calculateDailyCalories(bmr, activityLevel) {
    const multipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'very-active': 1.9
    };
    return Math.round(bmr * (multipliers[activityLevel] || 1.2));
}

// Mock Data Generator
function generateMockMealPlan() {
    return {
        breakfast: {
            name: 'Healthy Breakfast',
            items: [
                'Oatmeal with berries',
                'Greek yogurt',
                'Scrambled eggs',
                'Whole wheat toast',
                'Orange juice'
            ],
            calories: 450,
            time: '7:00 AM - 8:00 AM'
        },
        morningSnack: {
            name: 'Morning Snack',
            items: [
                'Apple slices',
                'Almonds (handful)',
                'Green tea'
            ],
            calories: 180,
            time: '10:00 AM - 10:30 AM'
        },
        lunch: {
            name: 'Nutritious Lunch',
            items: [
                'Grilled chicken salad',
                'Quinoa bowl',
                'Mixed vegetables',
                'Olive oil dressing'
            ],
            calories: 520,
            time: '12:30 PM - 1:30 PM'
        },
        eveningSnack: {
            name: 'Evening Snack',
            items: [
                'Protein shake',
                'Banana',
                'Peanut butter'
            ],
            calories: 250,
            time: '4:00 PM - 4:30 PM'
        },
        dinner: {
            name: 'Light Dinner',
            items: [
                'Baked salmon',
                'Brown rice',
                'Steamed broccoli',
                'Mixed greens salad'
            ],
            calories: 480,
            time: '7:00 PM - 8:00 PM'
        }
    };
}

// Toggle Sidebar (Mobile)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
        
        // Add overlay
        let overlay = document.querySelector('.sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            overlay.onclick = toggleSidebar;
            document.body.appendChild(overlay);
        }
        overlay.classList.toggle('active');
    }
}

// Toggle User Menu
function toggleUserMenu() {
    // Placeholder for user menu dropdown
    showToast('Profile', 'User menu clicked', 'info');
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    Storage.set('darkMode', isDark);
}

// Initialize Dark Mode
function initDarkMode() {
    const isDark = Storage.get('darkMode', false);
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    
    // Update greeting if element exists
    const greetingElement = document.querySelector('.header-greeting h1');
    if (greetingElement) {
        const user = getCurrentUser();
        if (user) {
            greetingElement.innerHTML = `${getGreeting()}, <span id="userName">${user.name}</span>!`;
        }
    }
    
    // Show admin link if user is admin
    const user = getCurrentUser();
    if (user && user.isAdmin) {
        const adminLink = document.getElementById('adminLink');
        if (adminLink) {
            adminLink.style.display = 'flex';
        }
    }
});

// Add slideOut animation to CSS if not exists
if (!document.querySelector('style[data-animations]')) {
    const style = document.createElement('style');
    style.setAttribute('data-animations', 'true');
    style.textContent = `
        @keyframes slideOut {
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}
