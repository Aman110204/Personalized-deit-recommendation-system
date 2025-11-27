import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Target, Calendar } from 'lucide-react';

interface ProgressDashboardProps {
  darkMode: boolean;
}

export default function ProgressDashboard({ darkMode }: ProgressDashboardProps) {
  const weightData = [
    { date: 'Week 1', weight: 75 },
    { date: 'Week 2', weight: 74.5 },
    { date: 'Week 3', weight: 73.8 },
    { date: 'Week 4', weight: 73.2 },
    { date: 'Week 5', weight: 72.5 },
    { date: 'Week 6', weight: 72 },
    { date: 'Week 7', weight: 71.5 },
    { date: 'Week 8', weight: 71 }
  ];

  const calorieData = [
    { day: 'Mon', calories: 2100, target: 2500 },
    { day: 'Tue', calories: 2300, target: 2500 },
    { day: 'Wed', calories: 2400, target: 2500 },
    { day: 'Thu', calories: 2200, target: 2500 },
    { day: 'Fri', calories: 2350, target: 2500 },
    { day: 'Sat', calories: 2450, target: 2500 },
    { day: 'Sun', calories: 2280, target: 2500 }
  ];

  const stats = [
    {
      label: 'Weight Lost',
      value: '4.0 kg',
      change: '-5.3%',
      icon: TrendingDown,
      color: 'from-green-400 to-green-600',
      positive: true
    },
    {
      label: 'Avg. Daily Calories',
      value: '2,298',
      change: '+2.1%',
      icon: TrendingUp,
      color: 'from-blue-400 to-blue-600',
      positive: false
    },
    {
      label: 'Days on Track',
      value: '48/56',
      change: '85.7%',
      icon: Target,
      color: 'from-purple-400 to-purple-600',
      positive: true
    },
    {
      label: 'Streak',
      value: '12 days',
      change: 'Active',
      icon: Calendar,
      color: 'from-orange-400 to-orange-600',
      positive: true
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="mb-6">
        <h2 className={darkMode ? 'text-white' : 'text-gray-900'}>
          Progress Dashboard
        </h2>
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          Track your health journey and achievements
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`rounded-[20px] p-6 backdrop-blur-lg border ${
                darkMode
                  ? 'bg-gray-800/60 border-gray-700'
                  : 'bg-white/60 border-white/60 shadow-lg'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-[16px] bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`px-2 py-1 rounded-[8px] text-sm ${
                  stat.positive
                    ? darkMode
                      ? 'bg-green-900/50 text-green-400'
                      : 'bg-green-100 text-green-700'
                    : darkMode
                      ? 'bg-orange-900/50 text-orange-400'
                      : 'bg-orange-100 text-orange-700'
                }`}>
                  {stat.change}
                </div>
              </div>
              <div className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {stat.label}
              </div>
              <div className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Weight Progress Chart */}
      <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
        darkMode
          ? 'bg-gray-800/60 border-gray-700'
          : 'bg-white/60 border-white/60 shadow-lg'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Weight Progress
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#E5E7EB'} />
              <XAxis 
                dataKey="date" 
                stroke={darkMode ? '#9CA3AF' : '#6B7280'}
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke={darkMode ? '#9CA3AF' : '#6B7280'}
                style={{ fontSize: '12px' }}
                domain={[70, 76]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                  border: `1px solid ${darkMode ? '#374151' : '#E5E7EB'}`,
                  borderRadius: '12px',
                  color: darkMode ? '#FFFFFF' : '#000000'
                }}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Calorie Trend Chart */}
      <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
        darkMode
          ? 'bg-gray-800/60 border-gray-700'
          : 'bg-white/60 border-white/60 shadow-lg'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Weekly Calorie Intake
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={calorieData}>
              <defs>
                <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6B7280" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6B7280" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#E5E7EB'} />
              <XAxis 
                dataKey="day" 
                stroke={darkMode ? '#9CA3AF' : '#6B7280'}
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke={darkMode ? '#9CA3AF' : '#6B7280'}
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                  border: `1px solid ${darkMode ? '#374151' : '#E5E7EB'}`,
                  borderRadius: '12px',
                  color: darkMode ? '#FFFFFF' : '#000000'
                }}
              />
              <Area
                type="monotone"
                dataKey="target"
                stroke="#6B7280"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorTarget)"
                strokeDasharray="5 5"
              />
              <Area
                type="monotone"
                dataKey="calories"
                stroke="#10B981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCalories)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Achievements */}
      <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
        darkMode
          ? 'bg-gradient-to-r from-purple-900/40 to-pink-900/40 border-purple-800/50'
          : 'bg-gradient-to-r from-purple-50/60 to-pink-50/60 border-purple-200'
      }`}>
        <h3 className={`mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          🏆 Recent Achievements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-[16px] ${
            darkMode ? 'bg-gray-800/60' : 'bg-white/60'
          }`}>
            <div className="text-3xl mb-2">🔥</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>
              12-Day Streak
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Keep up the great work!
            </div>
          </div>
          <div className={`p-4 rounded-[16px] ${
            darkMode ? 'bg-gray-800/60' : 'bg-white/60'
          }`}>
            <div className="text-3xl mb-2">⭐</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>
              5kg Milestone
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Weight loss goal achieved
            </div>
          </div>
          <div className={`p-4 rounded-[16px] ${
            darkMode ? 'bg-gray-800/60' : 'bg-white/60'
          }`}>
            <div className="text-3xl mb-2">💪</div>
            <div className={darkMode ? 'text-white' : 'text-gray-900'}>
              Consistent Logger
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              30 days of meal tracking
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
