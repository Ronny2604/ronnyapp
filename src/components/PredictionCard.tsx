import React, { useState } from 'react';
import { Prediction } from '../types';
import { BarChart, Bar, ResponsiveContainer, Cell } from 'recharts';
import { ChevronRight, Share2, Heart, Sparkles, Clock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { generateMatchInsight } from '../services/aiService';
import { motion } from 'motion/react';

interface PredictionCardProps {
  prediction: Prediction;
  onToggleFavorite?: () => void;
  oddsFormat?: 'DECIMAL' | 'AMERICAN';
}

export const PredictionCard = ({ prediction, onToggleFavorite, oddsFormat = 'DECIMAL' }: PredictionCardProps) => {
  const [showInsight, setShowInsight] = useState(false);
  const [insight, setInsight] = useState(prediction.aiInsight || '');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const formatOdds = (odds: number) => {
    if (oddsFormat === 'AMERICAN') {
      if (odds >= 2.0) {
        return `+${Math.round((odds - 1) * 100)}`;
      } else {
        return `-${Math.round(100 / (odds - 1))}`;
      }
    }
    return odds.toFixed(2);
  };

  const chartData = prediction.recentStats.map((val, i) => ({ value: val, id: i }));

  const handleDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowInsight(!showInsight);
    if (!insight && !loadingInsight) {
      handleGetInsight();
    }
  };

  const handleGetInsight = async () => {
    setLoadingInsight(true);
    const text = await generateMatchInsight(prediction);
    setInsight(text);
    setLoadingInsight(false);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `🔥 Análise Ronny Analister: ${prediction.team} - ${prediction.market} ${prediction.value} @ ${prediction.odds.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    toast.success('Link de análise copiado!');
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.();
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return 'HOJE • 20:00';
    const date = new Date(isoString);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    if (isToday) return `HOJE • ${time}`;
    
    const day = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    return `${day} • ${time}`;
  };

  return (
    <div 
      className="bg-surface-light/50 border-b border-white/5 p-4 hover:bg-surface-light/80 transition-all cursor-pointer group"
      onClick={handleDetails}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-sm text-white group-hover:text-brand transition-colors">{prediction.team}</h3>
            <span className="text-[9px] bg-white/5 px-1.5 py-0.5 rounded text-gray-500 font-black uppercase">{prediction.league}</span>
          </div>
          
          <div className="flex items-center gap-2 mb-2">
            <Clock size={10} className="text-gray-600" />
            <span className="text-[10px] text-gray-500 font-bold">{formatTime(prediction.startTime)}</span>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-brand text-xs font-black uppercase tracking-tighter">↑ {prediction.market}</span>
            <span className="text-white font-black text-xs">{prediction.value}</span>
            <div className="bg-white/5 px-2 py-0.5 rounded">
              <span className="text-gray-400 text-[10px] font-black">{formatOdds(prediction.odds)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleFavorite}
            className={`p-2.5 rounded-xl transition-all active:scale-90 ${prediction.isFavorite ? 'text-red-500 bg-red-500/10' : 'text-gray-600 hover:text-white bg-white/5'}`}
          >
            <Heart size={16} fill={prediction.isFavorite ? 'currentColor' : 'none'} />
          </button>

          <div className="flex items-center gap-4 bg-black/20 p-2 rounded-xl border border-white/5">
            <div className="text-right">
              <p className="text-[7px] text-gray-500 font-black uppercase tracking-widest">Vant</p>
              <p className="text-brand text-[11px] font-black leading-none">{prediction.advantage.toFixed(1)}</p>
            </div>
            <div className="text-right">
              <p className="text-[7px] text-gray-500 font-black uppercase tracking-widest">Conf</p>
              <p className="text-white text-[11px] font-black leading-none">{prediction.confidence}%</p>
            </div>
            
            <div className="w-12 h-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <Bar dataKey="value" radius={[1, 1, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.value > 5 ? '#00FF9D' : '#333'} 
                        fillOpacity={entry.value > 5 ? 1 : 0.3}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {showInsight && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="mt-4 pt-4 border-t border-white/5"
        >
          <div className="bg-brand/5 rounded-xl p-3 border border-brand/10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={12} className="text-brand" />
              <span className="text-[10px] font-black text-brand uppercase tracking-widest">Insight IA</span>
            </div>
            {loadingInsight ? (
              <div className="flex items-center gap-2 py-2">
                <Loader2 size={12} className="text-brand animate-spin" />
                <span className="text-[10px] text-gray-500 font-bold italic">Gerando análise inteligente...</span>
              </div>
            ) : (
              <p className="text-[11px] text-gray-300 leading-relaxed font-medium">
                {insight}
              </p>
            )}
          </div>
        </motion.div>
      )}
      
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleDetails}
            className="flex items-center gap-1.5 text-[10px] text-brand font-black uppercase tracking-widest hover:opacity-80 transition-opacity"
          >
            <Sparkles size={10} />
            {showInsight ? 'Recolher' : 'Análise IA'}
          </button>
          <button 
            onClick={handleShare}
            className="flex items-center gap-1.5 text-[10px] text-gray-500 font-black uppercase tracking-widest hover:text-white transition-colors"
          >
            <Share2 size={10} />
            Compartilhar
          </button>
        </div>
        <div className="flex items-center gap-1 text-gray-700 group-hover:text-brand transition-colors">
          <span className="text-[8px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Detalhes</span>
          <ChevronRight size={14} />
        </div>
      </div>
    </div>
  );
};
