import { ArrowRight, Apple, Activity, Target, TrendingUp } from 'lucide-react';

interface HomePageProps {
  onGetStarted: () => void;
  darkMode: boolean;
}

export default function HomePage({ onGetStarted, darkMode }: HomePageProps) {
  const features = [
    {
      icon: Apple,
      title: 'Personalized Meals',
      description: 'Get custom meal plans based on your health profile and preferences'
    },
    {
      icon: Activity,
      title: 'Activity Tracking',
      description: 'Monitor your daily activity and adjust your diet accordingly'
    },
    {
      icon: Target,
      title: 'Goal Oriented',
      description: 'Set and achieve your health goals with targeted nutrition'
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Track your progress with detailed charts and insights'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className={`rounded-[22px] p-8 md:p-12 mb-8 backdrop-blur-lg border ${
        darkMode
          ? 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border-gray-700'
          : 'bg-white/60 border-white/60 shadow-xl shadow-green-500/10'
      }`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <div className={`inline-block px-4 py-2 rounded-full mb-4 ${
              darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700'
            }`}>
              AI-Powered Nutrition
            </div>
            <h2 className={`mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Transform Your Health with Personalized Nutrition
            </h2>
            <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Get AI-powered diet recommendations tailored to your unique health profile, 
              lifestyle, and goals. Start your journey to a healthier you today.
            </p>
            <button
              onClick={onGetStarted}
              className="group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-[18px] shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transition-all flex items-center gap-2"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="w-full md:w-96 h-64 rounded-[20px] bg-gradient-to-br from-green-400/20 to-emerald-600/20 flex items-center justify-center">
            <div className="relative">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 opacity-20 animate-pulse"></div>
              <Apple className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 ${
                darkMode ? 'text-green-400' : 'text-green-600'
              }`} />
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className={`rounded-[20px] p-6 backdrop-blur-lg border transition-all hover:scale-105 ${
                darkMode
                  ? 'bg-gray-800/60 border-gray-700 hover:bg-gray-800/80'
                  : 'bg-white/60 border-white/60 shadow-lg hover:shadow-xl'
              }`}
            >
              <div className={`w-12 h-12 rounded-[16px] flex items-center justify-center mb-4 ${
                darkMode 
                  ? 'bg-green-900/50 text-green-400' 
                  : 'bg-gradient-to-br from-green-400 to-emerald-600 text-white'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className={`mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {feature.title}
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Stats Section */}
      <div className={`rounded-[22px] p-8 mt-8 backdrop-blur-lg border ${
        darkMode
          ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 border-gray-700'
          : 'bg-gradient-to-r from-green-500/10 to-emerald-600/10 border-green-200'
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className={`text-4xl mb-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              10K+
            </div>
            <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              Happy Users
            </div>
          </div>
          <div>
            <div className={`text-4xl mb-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              50K+
            </div>
            <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              Meal Plans Created
            </div>
          </div>
          <div>
            <div className={`text-4xl mb-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              95%
            </div>
            <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              Success Rate
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
