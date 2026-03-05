import React from 'react';
import { Prediction } from '../types';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { Share2, Copy } from 'lucide-react';

interface MultipleCardProps {
  predictions: Prediction[];
  multiplier: number;
}

export const MultipleCard = ({ predictions, multiplier }: MultipleCardProps) => {
  const handleCopy = () => {
    toast.success('Múltipla copiada para a área de transferência!');
  };

  const handleShare = () => {
    toast.info('Gerando link de compartilhamento...');
  };

  return (
    <div className="mx-4 mb-6 bg-surface-light rounded-2xl overflow-hidden border border-white/5 shadow-xl">
      <div className="bg-brand/10 px-4 py-3 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-brand flex items-center justify-center">
            <span className="text-[10px] text-black font-black">M</span>
          </div>
          <h3 className="text-xs font-bold uppercase tracking-widest">Múltipla do Dia</h3>
        </div>
        <div className="bg-brand text-black text-xs font-black px-3 py-1 rounded-full">
          {multiplier.toFixed(2)}x
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        {predictions.slice(0, 3).map((p, i) => (
          <div key={p.id} className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold">{p.team}</p>
              <p className="text-[10px] text-brand font-bold uppercase">↑ {p.market} {p.value}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 font-bold">{p.odds.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex border-t border-white/5">
        <button 
          onClick={handleCopy}
          className="flex-1 py-3 bg-brand/5 hover:bg-brand/10 text-brand text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
        >
          <Copy size={12} />
          Copiar
        </button>
        <div className="w-[1px] bg-white/5" />
        <button 
          onClick={handleShare}
          className="flex-1 py-3 bg-transparent hover:bg-white/5 text-gray-400 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
        >
          <Share2 size={12} />
          Compartilhar
        </button>
      </div>
    </div>
  );
};
