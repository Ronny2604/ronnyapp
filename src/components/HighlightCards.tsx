import React from 'react';
import { Star, Layers, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export const HighlightCards = () => {
  return (
    <div className="flex gap-3 px-4 py-4 overflow-x-auto no-scrollbar">
      <motion.div 
        whileTap={{ scale: 0.98 }}
        className="min-w-[180px] bg-surface-light border border-white/5 rounded-2xl p-4 flex items-center gap-3 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
          <Star className="text-yellow-500 fill-yellow-500" size={20} />
        </div>
        <div>
          <p className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider">Melhor do Dia</p>
          <p className="text-sm font-bold">TOP PICKS</p>
        </div>
      </motion.div>

      <motion.div 
        whileTap={{ scale: 0.98 }}
        className="min-w-[180px] bg-surface-light border border-white/5 rounded-2xl p-4 flex items-center gap-3 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
          <Layers className="text-purple-500" size={20} />
        </div>
        <div>
          <p className="text-[10px] text-purple-500 font-bold uppercase tracking-wider">Múltiplas</p>
          <p className="text-sm font-bold">COMBINADAS</p>
        </div>
      </motion.div>

      <motion.div 
        whileTap={{ scale: 0.98 }}
        className="min-w-[180px] bg-surface-light border border-white/5 rounded-2xl p-4 flex items-center gap-3 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
          <Flame className="text-orange-500 fill-orange-500" size={20} />
        </div>
        <div>
          <p className="text-[10px] text-orange-500 font-bold uppercase tracking-wider">10 Melhores</p>
          <p className="text-sm font-bold">HOT STREAK</p>
        </div>
      </motion.div>
    </div>
  );
};
