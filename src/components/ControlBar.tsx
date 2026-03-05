import React from 'react';
import { Calendar, ChevronDown, BarChart3, ArrowUp } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../utils';

interface ControlBarProps {
  timeFilter: 'HOJE' | 'TODOS';
  setTimeFilter: (val: 'HOJE' | 'TODOS') => void;
  marketFilter: 'TODOS' | 'OVER';
  setMarketFilter: (val: 'TODOS' | 'OVER') => void;
  sortBy: 'confidence' | 'odds' | 'none';
  setSortBy: (val: 'confidence' | 'odds' | 'none') => void;
}

export const ControlBar = ({ 
  timeFilter, setTimeFilter, 
  marketFilter, setMarketFilter,
  sortBy, setSortBy
}: ControlBarProps) => {
  
  const toggleTime = () => {
    const next = timeFilter === 'HOJE' ? 'TODOS' : 'HOJE';
    setTimeFilter(next);
    toast.info(`Filtro: ${next === 'HOJE' ? 'Apenas Hoje' : 'Todos os dias'}`);
  };

  const toggleConfidence = () => {
    const next = sortBy === 'confidence' ? 'none' : 'confidence';
    setSortBy(next);
    toast.info(`Ordenação: ${next === 'confidence' ? 'Maior Confiança' : 'Padrão'}`);
  };

  const toggleOver = () => {
    const next = marketFilter === 'OVER' ? 'TODOS' : 'OVER';
    setMarketFilter(next);
    toast.info(`Filtro: ${next === 'OVER' ? 'Apenas Over Gols' : 'Todos Mercados'}`);
  };

  return (
    <div className="grid grid-cols-4 gap-2 px-4 py-4">
      <button 
        onClick={toggleTime}
        className={cn(
          "flex items-center justify-center gap-1.5 border rounded-lg py-2 text-[10px] font-bold active:scale-95 transition-all",
          timeFilter === 'HOJE' ? "bg-brand/10 border-brand text-brand" : "bg-surface-light border-white/5 text-gray-400"
        )}
      >
        <Calendar size={12} className={timeFilter === 'HOJE' ? "text-brand" : "text-gray-500"} />
        <span>HOJE</span>
        <ChevronDown size={10} />
      </button>
      
      <button 
        onClick={toggleConfidence}
        className={cn(
          "flex items-center justify-center gap-1.5 border rounded-lg py-2 text-[10px] font-bold active:scale-95 transition-all",
          sortBy === 'confidence' ? "bg-brand/10 border-brand text-brand" : "bg-surface-light border-white/5 text-gray-400"
        )}
      >
        <ArrowUp size={12} className={sortBy === 'confidence' ? "text-brand" : "text-gray-500"} />
        <span>CONFIANÇA</span>
        <ChevronDown size={10} />
      </button>

      <button 
        onClick={() => toast.info('Gráfico de tendências ativado')}
        className="flex items-center justify-center gap-1.5 bg-surface-light border border-white/5 rounded-lg py-2 text-[10px] font-bold text-gray-400 active:scale-95 transition-transform"
      >
        <BarChart3 size={12} className="text-brand" />
        <span>GRÁFICO</span>
      </button>

      <button 
        onClick={toggleOver}
        className={cn(
          "flex items-center justify-center gap-1.5 border rounded-lg py-2 text-[10px] font-bold active:scale-95 transition-all",
          marketFilter === 'OVER' ? "bg-brand/10 border-brand text-brand" : "bg-surface-light border-white/5 text-gray-400"
        )}
      >
        <ArrowUp size={12} className={marketFilter === 'OVER' ? "text-brand" : "text-gray-500"} />
        <span>OVER</span>
        <ChevronDown size={10} />
      </button>
    </div>
  );
};
