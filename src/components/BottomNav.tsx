import React from 'react';
import { Home, LayoutGrid, Wallet, User, PlusCircle } from 'lucide-react';
import { cn } from '../utils';

export type ViewType = 'HOME' | 'MANUAL' | 'BANCAS' | 'PROFILE' | 'ADMIN';

interface BottomNavProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const BottomNav = ({ activeView, onViewChange }: BottomNavProps) => {
  const navItems = [
    { id: 'HOME', icon: Home, label: 'Início' },
    { id: 'MANUAL', icon: PlusCircle, label: 'Analisar' },
    { id: 'BANCAS', icon: Wallet, label: 'Bancas' },
    { id: 'PROFILE', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-bg/80 backdrop-blur-xl border-t border-white/5 px-4 py-2 flex justify-around items-center z-50 safe-area-bottom">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={cn(
              "flex flex-col items-center gap-1 p-2 transition-all duration-300 relative group",
              isActive ? "text-brand" : "text-gray-500 hover:text-gray-300"
            )}
          >
            {isActive && (
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-brand rounded-full blur-[2px]" />
            )}
            <Icon 
              size={20} 
              className={cn("transition-transform duration-300", isActive && "scale-110")}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span className={cn(
              "text-[9px] font-black uppercase tracking-widest transition-opacity duration-300",
              isActive ? "opacity-100" : "opacity-60"
            )}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
