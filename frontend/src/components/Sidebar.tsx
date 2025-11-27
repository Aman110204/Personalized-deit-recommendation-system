import { LucideIcon } from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface SidebarProps {
  menuItems: MenuItem[];
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
}

export default function Sidebar({ menuItems, currentPage, onNavigate, darkMode }: SidebarProps) {
  return (
    <aside className={`w-64 min-h-screen border-r ${
      darkMode 
        ? 'bg-gray-800/50 border-gray-700 backdrop-blur-lg' 
        : 'bg-white/50 border-green-100 backdrop-blur-lg'
    }`}>
      <div className="p-6">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-[18px] transition-all ${
                  isActive
                    ? darkMode
                      ? 'bg-green-600 text-white shadow-lg shadow-green-600/20'
                      : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30'
                    : darkMode
                      ? 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
