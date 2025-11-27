import { useState } from 'react';
import { Home, LayoutDashboard, Utensils, TrendingUp, Settings } from 'lucide-react';
import HomePage from './components/HomePage';
import InputFormPage from './components/InputFormPage';
import DietPlanPage from './components/DietPlanPage';
import ProgressDashboard from './components/ProgressDashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { Toaster } from 'sonner@2.0.3';

export type UserData = {
  age: string;
  gender: string;
  height: string;
  weight: string;
  activityLevel: string;
  diseases: string[];
  dietaryPreferences: string[];
};

export type MealPlan = {
  breakfast: string[];
  lunch: string[];
  snacks: string[];
  dinner: string[];
};

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'input' | 'plan' | 'progress'>('home');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'input', label: 'Get Diet Plan', icon: LayoutDashboard },
    { id: 'plan', label: 'Meal Planner', icon: Utensils },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-green-50 via-white to-emerald-50'}`}>
      <Toaster position="top-right" richColors />
      
      <div className="flex">
        <Sidebar 
          menuItems={menuItems}
          currentPage={currentPage}
          onNavigate={(page) => setCurrentPage(page as any)}
          darkMode={darkMode}
        />
        
        <div className="flex-1 min-h-screen">
          <Header 
            darkMode={darkMode} 
            onToggleDarkMode={() => setDarkMode(!darkMode)}
          />
          
          <main className="p-6 md:p-8">
            {currentPage === 'home' && (
              <HomePage 
                onGetStarted={() => setCurrentPage('input')}
                darkMode={darkMode}
              />
            )}
            
            {currentPage === 'input' && (
              <InputFormPage
                onSubmit={(data) => {
                  setUserData(data);
                  // Generate mock meal plan
                  setMealPlan({
                    breakfast: [
                      'Oatmeal with berries and almonds (350 cal)',
                      'Greek yogurt with honey (150 cal)',
                      'Green tea (0 cal)'
                    ],
                    lunch: [
                      'Grilled chicken salad with olive oil (450 cal)',
                      'Quinoa bowl (200 cal)',
                      'Fresh orange juice (110 cal)'
                    ],
                    snacks: [
                      'Apple slices with peanut butter (180 cal)',
                      'Mixed nuts (150 cal)'
                    ],
                    dinner: [
                      'Baked salmon with vegetables (500 cal)',
                      'Brown rice (215 cal)',
                      'Steamed broccoli (55 cal)'
                    ]
                  });
                  setCurrentPage('plan');
                }}
                darkMode={darkMode}
              />
            )}
            
            {currentPage === 'plan' && (
              <DietPlanPage
                userData={userData}
                mealPlan={mealPlan}
                onRegenerateMeal={(mealType) => {
                  // Mock regeneration
                  console.log('Regenerating', mealType);
                }}
                darkMode={darkMode}
              />
            )}
            
            {currentPage === 'progress' && (
              <ProgressDashboard darkMode={darkMode} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
