import React from 'react';
import { cn } from '../utils';
import { Category } from '../types';

const categories: Category[] = ['TODOS', 'Gols', 'Escanteios', 'Cartões', 'Vencedor', 'FAVORITOS'];

interface TabsProps {
  active: Category;
  onChange: (cat: Category) => void;
}

export const Tabs = ({ active, onChange }: TabsProps) => {
  return (
    <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar py-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            "px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border border-white/5",
            active === cat 
              ? "bg-brand text-black border-brand" 
              : "bg-surface-light text-gray-400 hover:text-white"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};
