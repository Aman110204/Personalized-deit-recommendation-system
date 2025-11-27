import { Flame, Drumstick, Wheat, Droplet } from 'lucide-react';

interface NutritionCardProps {
  darkMode: boolean;
}

export default function NutritionCard({ darkMode }: NutritionCardProps) {
  const nutrients = [
    { label: 'Calories', value: 2360, max: 2500, unit: 'kcal', icon: Flame, color: 'from-red-400 to-red-600' },
    { label: 'Protein', value: 125, max: 150, unit: 'g', icon: Drumstick, color: 'from-green-400 to-green-600' },
    { label: 'Carbs', value: 280, max: 350, unit: 'g', icon: Wheat, color: 'from-yellow-400 to-yellow-600' },
    { label: 'Fats', value: 65, max: 80, unit: 'g', icon: Droplet, color: 'from-blue-400 to-blue-600' }
  ];

  return (
    <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
      darkMode
        ? 'bg-gray-800/60 border-gray-700'
        : 'bg-white/60 border-white/60 shadow-lg'
    }`}>
      <h3 className={`mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        Daily Nutrition Breakdown
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {nutrients.map((nutrient) => {
          const Icon = nutrient.icon;
          const percentage = (nutrient.value / nutrient.max) * 100;
          const circumference = 2 * Math.PI * 45;
          const strokeDashoffset = circumference - (percentage / 100) * circumference;
          
          return (
            <div key={nutrient.label} className="flex flex-col items-center">
              <div className="relative w-32 h-32 mb-3">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="45"
                    stroke={darkMode ? '#374151' : '#E5E7EB'}
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="45"
                    stroke="url(#gradient-${nutrient.label})"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id={`gradient-${nutrient.label}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" className={nutrient.color.split(' ')[0].replace('from-', 'stop-')} />
                      <stop offset="100%" className={nutrient.color.split(' ')[1].replace('to-', 'stop-')} />
                    </linearGradient>
                  </defs>
                </svg>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${nutrient.color} flex items-center justify-center mb-1`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {nutrient.value}
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {nutrient.unit}
                  </div>
                </div>
              </div>
              
              <div className={`text-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {nutrient.label}
              </div>
              <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                {percentage.toFixed(0)}% of daily goal
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
