import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, Sparkles, History, Trash2, AlertCircle, 
  Calculator, Target, Zap, BarChart3, ShieldCheck,
  ChevronRight, Info, Star, Crown, Gem, Award, Brain,
  ArrowRightLeft, Percent, Layers, RefreshCw, 
  Calendar, Search, Table, Users
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { toast } from 'sonner';
import { cn } from '../utils';
import { Modal } from './Modal';
import { PremiumToolbox } from './PremiumTools';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const PREMIUM_TOOLS = [
  { id: 'surebet', icon: ShieldCheck, label: 'Surebet Finder', desc: 'Lucro garantido em arbitragem', color: 'text-emerald-400' },
  { id: 'value', icon: Target, label: 'Value Bet', desc: 'Encontre odds desajustadas', color: 'text-brand' },
  { id: 'kelly', icon: Calculator, label: 'Critério Kelly', desc: 'Gestão de stake matemática', color: 'text-blue-400' },
  { id: 'poisson', icon: BarChart3, label: 'Distribuição Poisson', desc: 'Probabilidade exata de placar', color: 'text-purple-400' },
  { id: 'converter', icon: ArrowRightLeft, label: 'Conversor Odds', desc: 'Decimal, Americano e Prob.', color: 'text-orange-400' },
  { id: 'dutching', icon: Layers, label: 'Dutching Pro', desc: 'Divida o risco entre seleções', color: 'text-pink-400' },
  { id: 'league', icon: Table, label: 'Tabela IA', desc: 'Classificação atualizada com IA', color: 'text-indigo-400' },
  { id: 'h2h', icon: Users, label: 'H2H Analister', desc: 'Histórico de confrontos direto', color: 'text-yellow-400' },
];

export const ManualAnalysisView = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) {
      toast.error('Por favor, insira os dados dos jogos.');
      return;
    }

    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analise a seguinte grade de jogos de futebol e forneça os melhores palpites (Vencedor, Gols, Ambas Marcam) com base em estatísticas e tendências. Formate a resposta de forma clara e profissional usando markdown: \n\n ${input}`,
      });
      setResult(response.text || 'Não foi possível gerar uma análise.');
      toast.success('Análise concluída com sucesso!');
    } catch (error) {
      console.error(error);
      toast.error('Erro ao processar análise.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Análise Manual</h2>
          <div className="bg-brand/20 text-brand text-[8px] font-black px-1.5 py-0.5 rounded-full border border-brand/30 flex items-center gap-1">
            <Crown size={8} />
            <span>PRO</span>
          </div>
        </div>
        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Inteligência Artificial de Ponta</p>
      </div>

      {/* Premium Tools Grid */}
      <div className="grid grid-cols-2 gap-3">
        {PREMIUM_TOOLS.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className="bg-surface-light border border-white/5 p-3 rounded-2xl flex flex-col gap-2 group hover:border-brand/30 transition-all text-left relative overflow-hidden"
          >
            <div className={cn("w-8 h-8 rounded-xl bg-black/20 flex items-center justify-center", tool.color)}>
              <tool.icon size={18} />
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase tracking-tight">{tool.label}</p>
              <p className="text-gray-500 text-[8px] font-bold uppercase tracking-widest leading-tight">{tool.desc}</p>
            </div>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={12} className="text-brand" />
            </div>
          </button>
        ))}
      </div>

      <div className="bg-surface-light border border-white/5 rounded-3xl p-5 flex flex-col gap-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Brain size={120} className="text-brand" />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand">
            <Sparkles size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">IA Analister Pro v4.2</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Zap size={12} />
            <span className="text-[8px] font-bold uppercase tracking-widest">Ultra Rápido</span>
          </div>
        </div>
        
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ex: Flamengo x Vasco - 20:00&#10;Palmeiras x Santos - 18:00..."
            className="w-full h-40 bg-black/30 border border-white/5 rounded-2xl p-4 text-sm text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/30 transition-all resize-none font-medium leading-relaxed"
          />
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button 
              onClick={() => setInput('')}
              className="p-2 bg-white/5 rounded-lg text-gray-500 hover:text-white transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-brand text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,255,153,0.3)] transition-all disabled:opacity-50 active:scale-[0.98] relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Sparkles size={20} />
            </motion.div>
          ) : (
            <>
              <Zap size={18} />
              <span className="uppercase tracking-widest text-xs">Analisar com IA Premium</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-surface-light border border-brand/20 rounded-3xl p-6 flex flex-col gap-5 shadow-2xl shadow-brand/5 relative"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-black text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
              <Award size={10} />
              <span>Análise Concluída</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-brand">
                <Gem size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Relatório Analister</span>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-white/5 rounded-xl text-gray-500 hover:text-white transition-colors">
                  <Info size={14} />
                </button>
                <button onClick={() => setResult(null)} className="p-2 bg-white/5 rounded-xl text-gray-500 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            
            <div className="prose prose-invert prose-sm max-w-none">
              <div className="text-gray-300 whitespace-pre-wrap leading-relaxed text-sm font-medium bg-black/20 p-4 rounded-2xl border border-white/5">
                {result}
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-brand/5 rounded-xl border border-brand/10">
              <AlertCircle size={16} className="text-brand shrink-0" />
              <p className="text-[9px] text-brand/80 font-bold uppercase tracking-widest leading-tight">
                Atenção: Esta análise é baseada em dados históricos. Aposte com consciência e apenas o que pode perder.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal
        isOpen={!!activeTool}
        onClose={() => setActiveTool(null)}
        title="Ferramenta Premium"
      >
        <PremiumToolbox activeTool={activeTool} onClose={() => setActiveTool(null)} />
      </Modal>

      {/* 50 Functions Teaser Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <History size={16} className="text-gray-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Recursos Exclusivos</span>
          </div>
          <span className="text-[8px] font-black text-brand uppercase tracking-widest">50+ Ativos</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'xG Live', icon: Zap },
            { label: 'Momentum', icon: BarChart3 },
            { label: 'Surebets', icon: ShieldCheck },
            { label: 'Arbitragem', icon: Calculator },
            { label: 'Alertas', icon: Star },
            { label: 'ROI Tracker', icon: Award }
          ].map((item) => (
            <div key={item.label} className="bg-surface-light/50 border border-white/5 p-3 rounded-xl flex items-center gap-2 group hover:bg-white/5 transition-all">
              <item.icon size={12} className="text-brand group-hover:scale-110 transition-transform" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
