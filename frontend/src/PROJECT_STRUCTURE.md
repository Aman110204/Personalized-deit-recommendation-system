# Personalized Diet Recommendation System

## Complete Modern Web Application
Built with HTML, CSS, and JavaScript (No React/JSX)

## 📁 File Structure

```
/
├── index.html                  # Login Page
├── register.html              # Registration Page  
├── dashboard.html             # Main Dashboard
├── get-diet-plan.html         # Generate Diet Plan
├── change-diet.html           # Modify Current Plan (to be created)
├── food-preferences.html      # Manage Preferences (to be created)
├── exercises.html             # Exercise Recommendations (to be created)
├── progress.html              # Progress Tracking (to be created)
├── user-management.html       # Admin Panel (to be created)
├── settings.html              # User Settings (to be created)
│
├── styles/
│   ├── main.css              # Global styles & components
│   ├── auth.css              # Login/Register styles
│   ├── dashboard.css         # Dashboard layout & components
│   └── diet-plan.css         # Diet plan specific styles
│
└── js/
    ├── utils.js              # Utility functions & helpers
    ├── auth.js               # Authentication logic
    ├── dashboard.js          # Dashboard functionality
    ├── get-diet-plan.js      # Diet plan generation
    └── chart.min.js          # Chart library stub
```

## 🎨 Design Features

### Color Scheme
- **Primary Green**: #22C55E
- **Primary Dark**: #16A34A
- **Clean white backgrounds with soft shadows
- **Semi-glass UI effects**
- **Rounded corners**: 18-24px

### UI Components
✅ Modern gradient buttons
✅ Toast notifications system
✅ Card-based layouts
✅ Responsive sidebar navigation
✅ Icon-rich interface (SVG icons)
✅ Smooth animations & transitions
✅ Loading states & skeletons
✅ Form validation with visual feedback

## 📄 Pages Completed

### 1. **Login Page** (index.html)
- Email/password authentication
- Remember me option
- Forgot password link
- Navigate to registration
- Animated decorative background

### 2. **Registration Page** (register.html)
- Complete user profile setup
- Personal details (name, email, password)
- Physical stats (age, gender, height, weight)
- Activity level selection
- Diet type preference
- Form validation

### 3. **Main Dashboard** (dashboard.html)
- Personalized greeting based on time
- Quick stats cards:
  - Daily calories (with progress bar)
  - Weight progress
  - Streak counter
  - Achievements
- Today's meals preview
- Weekly progress chart
- Recommended exercises
- Responsive sidebar navigation

### 4. **Get Diet Plan** (get-diet-plan.html)
- Multi-section form:
  - Personal information
  - Lifestyle & activity
  - Health conditions (checkboxes)
  - Allergies & restrictions
  - Diet type (radio buttons)
- Plan generation with:
  - Calculated daily calories (BMR-based)
  - Macro breakdown (protein, carbs, fats)
  - 5 meals per day (breakfast, snacks, lunch, dinner)
  - Circular nutrition progress indicators
  - Individual meal cards with nutrition info
  - Swap/regenerate options
  - Save/print functionality

## 🔧 Features Implemented

### Authentication System
- Local storage-based user management
- Session persistence
- Password validation (min 6 characters)
- Email format validation
- Auto-login for returning users
- Demo mode (creates user if not exists)

### Data Management
- LocalStorage wrapper with error handling
- User profile storage
- Diet plan storage
- Preferences persistence

### Calculations
- **BMI Calculator**: weight (kg) / height² (m)
- **BMR Calculator**: Mifflin-St Jeor equation
- **Daily Calories**: BMR × activity multiplier
- **Macro Distribution**: 30% protein, 45% carbs, 25% fats

### Meal Generation
- Diet-type specific meal templates:
  - Vegetarian
  - Non-Vegetarian
  - Vegan
  - Eggetarian
- Calorie distribution across 5 meals
- Nutrition breakdown per meal

### UI/UX Features
- Responsive design (mobile, tablet, desktop)
- Dark mode support (toggle function ready)
- Toast notification system (success, error, warning, info)
- Smooth page transitions
- Loading states
- Form auto-fill from user profile
- Mobile-friendly sidebar

## 🚀 Getting Started

### Installation
1. Simply open `index.html` in a modern web browser
2. No build process required
3. No dependencies to install

### Default Login
- **Any email/password** will work (demo mode)
- For admin access: use `admin@diet.com` as email

### User Flow
1. Register new account or login
2. Dashboard shows overview
3. Navigate to "Get Diet Plan"
4. Fill form (auto-populated from profile)
5. Generate personalized plan
6. View nutrition breakdown
7. Save plan to use in other sections

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px  
- **Mobile**: < 768px

## 🎯 Pages To Be Created

The following pages are referenced in navigation but need to be built:

1. **change-diet.html** - Modify current meal plan, swap individual meals
2. **food-preferences.html** - Manage cuisine preferences, allergies
3. **exercises.html** - Exercise recommendations by category
4. **progress.html** - Weight tracking, calorie trends, achievements
5. **user-management.html** - Admin panel for user management
6. **settings.html** - Profile updates, password change, preferences

## 🔐 Security Notes

⚠️ **Important**: This is a frontend-only demo application
- Passwords are stored in localStorage (NOT production-safe)
- No actual backend authentication
- Use for prototyping/demos only
- For production: implement proper backend API with:
  - Encrypted password storage
  - JWT/session tokens
  - HTTPS
  - Server-side validation

## 🎨 Customization

### Changing Colors
Edit CSS variables in `/styles/main.css`:
```css
:root {
    --primary-color: #22C55E;  /* Change main green */
    --primary-dark: #16A34A;    /* Change dark green */
    /* ... other variables */
}
```

### Adding New Pages
1. Create HTML file with same structure as existing pages
2. Include required CSS files
3. Include utils.js for common functions
4. Add navigation link in sidebar
5. Create corresponding JS file if needed

## 📊 Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE11: ❌ Not supported (uses modern CSS/JS)

## 🐛 Known Limitations

- Chart.js not fully integrated (using canvas fallback)
- Images use placeholders (Unsplash URLs)
- No real backend API integration
- LocalStorage has 5-10MB limit
- No data encryption

## 📝 Next Steps

1. Create remaining 6 pages
2. Integrate real Chart.js library
3. Add data export (PDF, CSV)
4. Implement actual backend API
5. Add user-uploaded photos
6. Create mobile app wrapper
7. Add social sharing features
8. Implement meal planning calendar

## 🤝 Integration with Backend

To connect to Python Flask/FastAPI backend:

1. Replace localStorage calls with fetch/axios
2. Add API endpoints for:
   - `/api/auth/login`
   - `/api/auth/register`
   - `/api/diet-plan/generate`
   - `/api/user/profile`
   - `/api/meals/swap`
   - `/api/progress/track`

3. Update JS files to use async/await:
```javascript
async function handleLogin(e) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    // Handle response
}
```

## 📧 Support

For questions or issues, refer to the code comments in each file.

---

**Version**: 1.0.0  
**Last Updated**: November 2025  
**License**: MIT
