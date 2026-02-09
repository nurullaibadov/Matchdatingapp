
import React from 'react';
import { Compass, Play, MessageSquare, Bot, User } from 'lucide-react';
import { AppRoute, Translation } from '../types';

interface NavigationProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  t: Translation;
}

const Navigation: React.FC<NavigationProps> = ({ currentRoute, setRoute, t }) => {
  const items = [
    { route: AppRoute.DISCOVER, icon: Compass, label: t.discover },
    { route: AppRoute.STORIES, icon: Play, label: 'Highlights' },
    { route: AppRoute.AI_COACH, icon: Bot, label: 'Wingman' },
    { route: AppRoute.MESSAGES, icon: MessageSquare, label: t.messages },
    { route: AppRoute.PROFILE, icon: User, label: t.profile },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-zinc-800/50 pb-safe shadow-2xl z-50">
      <div className="flex justify-around items-center h-16 px-2 max-w-md mx-auto">
        {items.map(({ route, icon: Icon, label }) => {
          const isActive = currentRoute === route;
          return (
            <button
              key={route}
              onClick={() => setRoute(route)}
              className={`flex flex-col items-center justify-center w-full space-y-1 transition-all duration-300 ${
                isActive ? 'text-rose-500 scale-110' : 'text-gray-400 dark:text-zinc-500'
              }`}
            >
              <div className={`p-1 rounded-xl transition-colors ${isActive ? 'bg-rose-50 dark:bg-rose-950/30' : ''}`}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-tighter ${isActive ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
