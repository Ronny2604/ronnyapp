import React, { useState } from 'react';
import { cn } from '../utils';
import { toast } from 'sonner';
import { Globe, ChevronDown } from 'lucide-react';

const filters = ['TODAS', '~2X', '~5X', '~10X', '10X+'];

interface OddsFiltersProps {
  oddsFormat: 'DECIMAL' | 'AMERICAN';
  setOddsFormat: (val: 'DECIMAL' | 'AMERICAN') => void;
}

export const OddsFilters = ({ oddsFormat, setOddsFormat }: OddsFiltersProps) => {
  const [active, setActive] = useState('TODAS');

  const handleFormatToggle = () => {
    const next = oddsFormat === 'DECIMAL' ? 'AMERICAN' : 'DECIMAL';
    setOddsFormat(next);
    toast.success(`Formato: ${next}`);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2 px-4 py-2 overflow-x-auto no-scrollbar">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "px-4 py-1.5 rounded-lg text-[10px] font-black transition-all border uppercase tracking-widest",
              active === f
                ? "border-brand text-brand bg-brand/10"
                : "border-white/5 text-gray-500 bg-surface-light"
            )}
          >
            {f}
          </button>
        ))}
      </div>
      
      <div className="px-4 flex items-center justify-between gap-2">
        <button 
          onClick={handleFormatToggle}
          className="flex-1 bg-surface-light border border-white/5 py-2.5 rounded-xl text-[10px] font-black text-gray-400 hover:text-white transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <span>Odd: {oddsFormat}</span>
          <ChevronDown size={10} />
        </button>
        
        <button 
          onClick={() => toast.info('Selecione uma liga')}
          className="flex-1 bg-surface-light border border-white/5 py-2.5 rounded-xl text-[10px] font-black text-gray-400 hover:text-white transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
        >
          <Globe size={12} className="text-brand" />
          <span>Todas Ligas</span>
          <ChevronDown size={10} />
        </button>
      </div>
    </div>
  );
};
