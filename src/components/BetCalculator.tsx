import React, { useState } from 'react';
import { X, Calculator } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BetCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  defaultOdds?: number;
}

export const BetCalculator = ({ isOpen, onClose, defaultOdds = 1.0 }: BetCalculatorProps) => {
  const [stake, setStake] = useState<string>('100');
  const [odds, setOdds] = useState<string>(defaultOdds.toString());

  const profit = (parseFloat(stake) * parseFloat(odds)) - parseFloat(stake);
  const totalReturn = parseFloat(stake) * parseFloat(odds);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div 
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          className="bg-surface-light w-full max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden border border-white/10"
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Calculator className="text-brand" size={20} />
                <h2 className="text-lg font-bold uppercase tracking-tight">Calculadora de Ganhos</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-2 tracking-widest">Valor da Aposta (R$)</label>
                <input 
                  type="number" 
                  value={stake}
                  onChange={(e) => setStake(e.target.value)}
                  className="w-full bg-bg border border-white/5 rounded-xl py-4 px-4 text-white font-bold focus:outline-none focus:border-brand/50"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase mb-2 tracking-widest">Odd do Evento</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={odds}
                  onChange={(e) => setOdds(e.target.value)}
                  className="w-full bg-bg border border-white/5 rounded-xl py-4 px-4 text-white font-bold focus:outline-none focus:border-brand/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-bg/50 p-4 rounded-2xl border border-white/5">
                  <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">Lucro Líquido</p>
                  <p className="text-brand text-xl font-black">R$ {isNaN(profit) ? '0.00' : profit.toFixed(2)}</p>
                </div>
                <div className="bg-brand/10 p-4 rounded-2xl border border-brand/20">
                  <p className="text-[8px] font-black text-brand uppercase tracking-widest mb-1">Retorno Total</p>
                  <p className="text-white text-xl font-black">R$ {isNaN(totalReturn) ? '0.00' : totalReturn.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-brand text-black font-black py-4 rounded-xl mt-8 uppercase tracking-widest text-xs hover:bg-brand/90 transition-colors"
            >
              Fechar Calculadora
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
