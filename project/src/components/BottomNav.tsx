import { Home, Search, ScrollText, MessageCircle, User } from 'lucide-react';
import { Page } from '../types';

interface BottomNavProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onProfileClick: () => void;
}

export default function BottomNav({ currentPage, onPageChange, onProfileClick }: BottomNavProps) {
  const navItems: { id: Page; icon: typeof Home; label: string }[] = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'history', icon: ScrollText, label: 'History' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button
          onClick={onProfileClick}
          className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-all duration-300 hover:scale-110"
        >
          <User className="w-6 h-6 text-blue-400" />
        </button>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }`}
                  title={item.label}
                >
                  <Icon className="w-6 h-6" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
