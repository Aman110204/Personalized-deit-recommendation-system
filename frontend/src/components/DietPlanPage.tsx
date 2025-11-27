import { Coffee, Sun, Cookie, Moon, RefreshCw } from 'lucide-react';
import { UserData, MealPlan } from '../App';
import NutritionCard from './NutritionCard';
import { toast } from 'sonner@2.0.3';

interface DietPlanPageProps {
  userData: UserData | null;
  mealPlan: MealPlan | null;
  onRegenerateMeal: (mealType: string) => void;
  darkMode: boolean;
}

export default function DietPlanPage({ userData, mealPlan, onRegenerateMeal, darkMode }: DietPlanPageProps) {
  if (!userData || !mealPlan) {
    return (
      <div className={`rounded-[20px] p-8 text-center backdrop-blur-lg border ${
        darkMode
          ? 'bg-gray-800/60 border-gray-700'
          : 'bg-white/60 border-white/60 shadow-lg'
      }`}>
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          No diet plan generated yet. Please fill in the form first.
        </p>
      </div>
    );
  }

  const meals = [
    { type: 'breakfast', icon: Coffee, title: 'Breakfast', items: mealPlan.breakfast, color: 'from-orange-400 to-orange-600' },
    { type: 'lunch', icon: Sun, title: 'Lunch', items: mealPlan.lunch, color: 'from-yellow-400 to-yellow-600' },
    { type: 'snacks', icon: Cookie, title: 'Snacks', items: mealPlan.snacks, color: 'from-pink-400 to-pink-600' },
    { type: 'dinner', icon: Moon, title: 'Dinner', items: mealPlan.dinner, color: 'from-blue-400 to-blue-600' }
  ];

  const handleRegenerate = (mealType: string, mealTitle: string) => {
    toast.info(`Regenerating ${mealTitle}`, {
      description: 'Finding new meal options for you...'
    });
    onRegenerateMeal(mealType);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* User Summary */}
      <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
        darkMode
          ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 border-gray-700'
          : 'bg-gradient-to-r from-green-500/10 to-emerald-600/10 border-green-200'
      }`}>
        <h2 className={`mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Your Personalized Diet Plan
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Age</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>{userData.age} years</div>
          </div>
          <div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Weight</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>{userData.weight} kg</div>
          </div>
          <div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Height</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>{userData.height} cm</div>
          </div>
          <div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Activity</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>{userData.activityLevel}</div>
          </div>
        </div>
      </div>

      {/* Nutrition Overview */}
      <NutritionCard darkMode={darkMode} />

      {/* Meal Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {meals.map((meal) => {
          const Icon = meal.icon;
          return (
            <div
              key={meal.type}
              className={`rounded-[20px] p-6 backdrop-blur-lg border ${
                darkMode
                  ? 'bg-gray-800/60 border-gray-700'
                  : 'bg-white/60 border-white/60 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-[16px] bg-gradient-to-br ${meal.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className={darkMode ? 'text-white' : 'text-gray-900'}>
                    {meal.title}
                  </h3>
                </div>
                <button
                  onClick={() => handleRegenerate(meal.type, meal.title)}
                  className={`p-2 rounded-[12px] transition-all ${
                    darkMode
                      ? 'hover:bg-gray-700 text-gray-400 hover:text-green-400'
                      : 'hover:bg-green-50 text-gray-600 hover:text-green-600'
                  }`}
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
              
              <ul className="space-y-2">
                {meal.items.map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                  >
                    <span className="text-green-500 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Tips Section */}
      <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
        darkMode
          ? 'bg-blue-900/30 border-blue-800/50'
          : 'bg-blue-50/60 border-blue-200'
      }`}>
        <h3 className={`mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          💡 Nutrition Tips
        </h3>
        <ul className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          <li>• Drink at least 8 glasses of water throughout the day</li>
          <li>• Try to have your meals at consistent times daily</li>
          <li>• Include a variety of colorful vegetables in your meals</li>
          <li>• Limit processed foods and added sugars</li>
        </ul>
      </div>
    </div>
  );
}
