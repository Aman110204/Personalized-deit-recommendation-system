import { useState } from 'react';
import { User, Activity, Heart, Utensils, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { UserData } from '../App';

interface InputFormPageProps {
  onSubmit: (data: UserData) => void;
  darkMode: boolean;
}

export default function InputFormPage({ onSubmit, darkMode }: InputFormPageProps) {
  const [formData, setFormData] = useState<UserData>({
    age: '',
    gender: '',
    height: '',
    weight: '',
    activityLevel: '',
    diseases: [],
    dietaryPreferences: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.age || !formData.gender || !formData.height || !formData.weight || !formData.activityLevel) {
      toast.error('Missing Information', {
        description: 'Please fill in all required fields to generate your diet plan.'
      });
      return;
    }

    const age = parseInt(formData.age);
    if (age < 10 || age > 100) {
      toast.error('Invalid Age', {
        description: 'Please enter a valid age between 10 and 100 years.'
      });
      return;
    }

    const weight = parseFloat(formData.weight);
    if (weight < 30 || weight > 300) {
      toast.error('Invalid Weight', {
        description: 'Please enter a valid weight between 30 and 300 kg.'
      });
      return;
    }

    toast.success('Diet Plan Generated!', {
      description: 'Your personalized meal plan is ready.'
    });
    
    onSubmit(formData);
  };

  const updateFormData = (field: keyof UserData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: 'diseases' | 'dietaryPreferences', item: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className={darkMode ? 'text-white' : 'text-gray-900'}>
          Create Your Diet Plan
        </h2>
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          Fill in your details to receive a personalized nutrition plan
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
          darkMode
            ? 'bg-gray-800/60 border-gray-700'
            : 'bg-white/60 border-white/60 shadow-lg'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <h3 className={darkMode ? 'text-white' : 'text-gray-900'}>
              Personal Information
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Age *
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => updateFormData('age', e.target.value)}
                className={`w-full px-4 py-3 rounded-[16px] border outline-none transition-all ${
                  darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-500 focus:border-green-500'
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-green-500'
                }`}
                placeholder="Enter your age"
              />
            </div>

            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Gender *
              </label>
              <select
                value={formData.gender}
                onChange={(e) => updateFormData('gender', e.target.value)}
                className={`w-full px-4 py-3 rounded-[16px] border outline-none transition-all ${
                  darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white focus:border-green-500'
                    : 'bg-white border-gray-200 text-gray-900 focus:border-green-500'
                }`}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Height (cm) *
              </label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => updateFormData('height', e.target.value)}
                className={`w-full px-4 py-3 rounded-[16px] border outline-none transition-all ${
                  darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-500 focus:border-green-500'
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-green-500'
                }`}
                placeholder="Enter height"
              />
            </div>

            <div>
              <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Weight (kg) *
              </label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => updateFormData('weight', e.target.value)}
                className={`w-full px-4 py-3 rounded-[16px] border outline-none transition-all ${
                  darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-500 focus:border-green-500'
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-green-500'
                }`}
                placeholder="Enter weight"
              />
            </div>
          </div>
        </div>

        {/* Activity Level */}
        <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
          darkMode
            ? 'bg-gray-800/60 border-gray-700'
            : 'bg-white/60 border-white/60 shadow-lg'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <h3 className={darkMode ? 'text-white' : 'text-gray-900'}>
              Activity Level *
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Sedentary', 'Moderate', 'Active', 'Very Active'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => updateFormData('activityLevel', level)}
                className={`px-4 py-3 rounded-[16px] border transition-all ${
                  formData.activityLevel === level
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-transparent shadow-lg'
                    : darkMode
                      ? 'bg-gray-700/50 border-gray-600 text-gray-300 hover:border-green-500'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-green-500'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Health Conditions */}
        <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
          darkMode
            ? 'bg-gray-800/60 border-gray-700'
            : 'bg-white/60 border-white/60 shadow-lg'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h3 className={darkMode ? 'text-white' : 'text-gray-900'}>
              Health Conditions
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Diabetes', 'Hypertension', 'High Cholesterol', 'Heart Disease', 'Thyroid', 'PCOS', 'None'].map((disease) => (
              <button
                key={disease}
                type="button"
                onClick={() => toggleArrayItem('diseases', disease)}
                className={`px-4 py-2 rounded-[14px] border transition-all ${
                  formData.diseases.includes(disease)
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-transparent'
                    : darkMode
                      ? 'bg-gray-700/50 border-gray-600 text-gray-300 hover:border-green-500'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-green-500'
                }`}
              >
                {disease}
              </button>
            ))}
          </div>
        </div>

        {/* Dietary Preferences */}
        <div className={`rounded-[20px] p-6 backdrop-blur-lg border ${
          darkMode
            ? 'bg-gray-800/60 border-gray-700'
            : 'bg-white/60 border-white/60 shadow-lg'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <h3 className={darkMode ? 'text-white' : 'text-gray-900'}>
              Dietary Preferences
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Gluten-Free', 'Dairy-Free', 'Low-Carb', 'High-Protein'].map((pref) => (
              <button
                key={pref}
                type="button"
                onClick={() => toggleArrayItem('dietaryPreferences', pref)}
                className={`px-4 py-2 rounded-[14px] border transition-all ${
                  formData.dietaryPreferences.includes(pref)
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-transparent'
                    : darkMode
                      ? 'bg-gray-700/50 border-gray-600 text-gray-300 hover:border-green-500'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-green-500'
                }`}
              >
                {pref}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-[18px] shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transition-all flex items-center justify-center gap-2"
        >
          Generate My Diet Plan
          <Activity className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
