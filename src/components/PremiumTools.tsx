import React, { useState } from 'react';
import { 
  Calculator, Target, Zap, BarChart3, ShieldCheck, 
  ChevronRight, Info, Star, Crown, Gem, Award, 
  TrendingUp, PieChart, Activity, Fingerprint, 
  ArrowRightLeft, Percent, Layers, RefreshCw, 
  Calendar, History, Search, Table, Users
} from 'lucide-react';
import { cn } from '../utils';
import { toast } from 'sonner';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface ToolProps {
  onClose: () => void;
}

// 1. Kelly Criterion
const KellyCalculator = () => {
  const [odds, setOdds] = useState('');
  const [prob, setProb] = useState('');
  const [bankroll, setBankroll] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const b = parseFloat(odds) - 1;
    const p = parseFloat(prob) / 100;
    const q = 1 - p;
    const f = (b * p - q) / b;
    setResult(f > 0 ? f * parseFloat(bankroll) : 0);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Odds</label>
          <input type="number" value={odds} onChange={(e) => setOdds(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="2.00" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Probabilidade (%)</label>
          <input type="number" value={prob} onChange={(e) => setProb(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="55" />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Banca Total (R$)</label>
        <input type="number" value={bankroll} onChange={(e) => setBankroll(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="1000" />
      </div>
      <button onClick={calculate} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all">Calcular Stake Ideal</button>
      {result !== null && (
        <div className="bg-brand/10 border border-brand/20 p-4 rounded-2xl flex flex-col items-center gap-1">
          <span className="text-[10px] font-black text-brand uppercase tracking-widest">Aposta Sugerida</span>
          <span className="text-2xl font-black text-white">R$ {result.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
};

// 2. Poisson Distribution
const PoissonCalculator = () => {
  const [homeExp, setHomeExp] = useState('');
  const [awayExp, setAwayExp] = useState('');
  const [result, setResult] = useState<any>(null);

  const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));
  const poisson = (lambda: number, k: number) => (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);

  const calculate = () => {
    const h = parseFloat(homeExp);
    const a = parseFloat(awayExp);
    const scores = [];
    for (let i = 0; i <= 3; i++) {
      for (let j = 0; j <= 3; j++) {
        scores.push({ score: `${i}-${j}`, prob: poisson(h, i) * poisson(a, j) * 100 });
      }
    }
    setResult(scores.sort((a, b) => b.prob - a.prob).slice(0, 5));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Gols Exp. Casa</label>
          <input type="number" value={homeExp} onChange={(e) => setHomeExp(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="1.5" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Gols Exp. Fora</label>
          <input type="number" value={awayExp} onChange={(e) => setAwayExp(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="1.2" />
        </div>
      </div>
      <button onClick={calculate} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all">Prever Placares</button>
      {result && (
        <div className="flex flex-col gap-2">
          {result.map((r: any) => (
            <div key={r.score} className="bg-white/5 p-3 rounded-xl flex justify-between items-center">
              <span className="text-white font-black">{r.score}</span>
              <span className="text-brand font-black text-xs">{r.prob.toFixed(1)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// 3. Surebet Calculator
const SurebetCalculator = () => {
  const [odds1, setOdds1] = useState('');
  const [odds2, setOdds2] = useState('');
  const [totalStake, setTotalStake] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const o1 = parseFloat(odds1);
    const o2 = parseFloat(odds2);
    const total = parseFloat(totalStake);
    const margin = (1/o1) + (1/o2);
    if (margin < 1) {
      const s1 = (total / (o1 * margin));
      const s2 = (total / (o2 * margin));
      const profit = (s1 * o1) - total;
      setResult({ s1, s2, profit, margin: (1 - margin) * 100 });
    } else {
      setResult({ error: 'Não é uma Surebet' });
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <input type="number" value={odds1} onChange={(e) => setOdds1(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Odds 1" />
        <input type="number" value={odds2} onChange={(e) => setOdds2(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Odds 2" />
      </div>
      <input type="number" value={totalStake} onChange={(e) => setTotalStake(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Investimento Total" />
      <button onClick={calculate} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all">Calcular Arbitragem</button>
      {result && (
        <div className="bg-brand/10 border border-brand/20 p-4 rounded-2xl flex flex-col gap-2">
          {result.error ? (
            <span className="text-red-400 text-center font-black uppercase text-[10px]">{result.error}</span>
          ) : (
            <>
              <div className="flex justify-between text-[10px] font-black uppercase text-gray-500">
                <span>Aposta 1: R$ {result.s1.toFixed(2)}</span>
                <span>Aposta 2: R$ {result.s2.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-brand/20">
                <span className="text-brand font-black uppercase text-xs">Lucro: R$ {result.profit.toFixed(2)}</span>
                <span className="bg-brand text-black text-[8px] font-black px-2 py-0.5 rounded-full">{result.margin.toFixed(2)}%</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

// 4. Value Bet Calculator
const ValueBetCalculator = () => {
  const [odds, setOdds] = useState('');
  const [fairProb, setFairProb] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const o = parseFloat(odds);
    const p = parseFloat(fairProb) / 100;
    const ev = (o * p) - 1;
    setResult(ev * 100);
  };

  return (
    <div className="flex flex-col gap-4">
      <input type="number" value={odds} onChange={(e) => setOdds(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Odds Oferecida" />
      <input type="number" value={fairProb} onChange={(e) => setFairProb(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Sua Probabilidade (%)" />
      <button onClick={calculate} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all">Calcular Valor</button>
      {result !== null && (
        <div className={cn("p-4 rounded-2xl flex flex-col items-center gap-1", result > 0 ? "bg-emerald-400/10 border border-emerald-400/20" : "bg-red-400/10 border border-red-400/20")}>
          <span className={cn("text-[10px] font-black uppercase tracking-widest", result > 0 ? "text-emerald-400" : "text-red-400")}>
            {result > 0 ? "Valor Encontrado!" : "Sem Valor"}
          </span>
          <span className="text-2xl font-black text-white">{result.toFixed(2)}% EV</span>
        </div>
      )}
    </div>
  );
};

// 5. Odds Converter
const OddsConverter = () => {
  const [decimal, setDecimal] = useState('');
  const [american, setAmerican] = useState('');
  const [prob, setProb] = useState('');

  const fromDecimal = (val: string) => {
    const d = parseFloat(val);
    setDecimal(val);
    if (d >= 2) setAmerican(`+${Math.round((d - 1) * 100)}`);
    else if (d > 1) setAmerican(`${Math.round(-100 / (d - 1))}`);
    setProb(`${(100 / d).toFixed(1)}%`);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Decimal</label>
        <input type="number" value={decimal} onChange={(e) => fromDecimal(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="2.00" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/5 p-4 rounded-2xl flex flex-col items-center">
          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Americano</span>
          <span className="text-white font-black">{american || '-'}</span>
        </div>
        <div className="bg-white/5 p-4 rounded-2xl flex flex-col items-center">
          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Probabilidade</span>
          <span className="text-white font-black">{prob || '-'}</span>
        </div>
      </div>
    </div>
  );
};

// 6. Dutching Calculator
const DutchingCalculator = () => {
  const [odds, setOdds] = useState(['', '']);
  const [stake, setStake] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const o = odds.map(v => parseFloat(v)).filter(v => !isNaN(v));
    const s = parseFloat(stake);
    const totalInvOdds = o.reduce((acc, val) => acc + (1/val), 0);
    const stakes = o.map(val => (s / (val * totalInvOdds)));
    const profit = (stakes[0] * o[0]) - s;
    setResult({ stakes, profit });
  };

  return (
    <div className="flex flex-col gap-4">
      {odds.map((o, i) => (
        <input key={i} type="number" value={o} onChange={(e) => {
          const newOdds = [...odds];
          newOdds[i] = e.target.value;
          setOdds(newOdds);
        }} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder={`Odds ${i+1}`} />
      ))}
      <button onClick={() => setOdds([...odds, ''])} className="text-[10px] font-black text-brand uppercase tracking-widest">+ Adicionar Seleção</button>
      <input type="number" value={stake} onChange={(e) => setStake(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Investimento Total" />
      <button onClick={calculate} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all">Calcular Dutching</button>
      {result && (
        <div className="bg-brand/10 border border-brand/20 p-4 rounded-2xl flex flex-col gap-2">
          {result.stakes.map((s: number, i: number) => (
            <div key={i} className="flex justify-between text-[10px] font-black uppercase text-white">
              <span>Aposta {i+1}:</span>
              <span>R$ {s.toFixed(2)}</span>
            </div>
          ))}
          <div className="pt-2 border-t border-brand/20 flex justify-between items-center">
            <span className="text-brand font-black uppercase text-xs">Lucro Garantido:</span>
            <span className="text-white font-black">R$ {result.profit.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// 19. League Table Fetcher (AI)
const LeagueFetcher = () => {
  const [league, setLeague] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const fetchTable = async () => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Forneça a tabela atualizada (Top 5) da liga: ${league}. Inclua Pontos, Jogos, Vitórias e Saldo de Gols. Formate como uma tabela markdown simples.`,
      });
      setResult(response.text);
    } catch (e) {
      toast.error('Erro ao buscar tabela');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <input value={league} onChange={(e) => setLeague(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Ex: Brasileirão, Premier League..." />
      <button onClick={fetchTable} disabled={loading} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs flex items-center justify-center gap-2">
        {loading ? <RefreshCw className="animate-spin" size={16} /> : <Table size={16} />}
        Buscar Tabela com IA
      </button>
      {result && (
        <div className="bg-black/20 p-4 rounded-2xl border border-white/5 prose prose-invert prose-sm max-w-none">
          <div className="whitespace-pre-wrap text-[10px] font-mono leading-relaxed">{result}</div>
        </div>
      )}
    </div>
  );
};

// 20. H2H Stats Fetcher (AI)
const H2HFetcher = () => {
  const [teams, setTeams] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const fetchH2H = async () => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analise o histórico de confrontos diretos (H2H) entre: ${teams}. Forneça estatísticas dos últimos 5 jogos, quem venceu mais e a média de gols.`,
      });
      setResult(response.text);
    } catch (e) {
      toast.error('Erro ao buscar H2H');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <input value={teams} onChange={(e) => setTeams(e.target.value)} className="bg-black/30 border border-white/5 rounded-xl p-3 text-white focus:border-brand/50 outline-none" placeholder="Ex: Flamengo x Vasco" />
      <button onClick={fetchH2H} disabled={loading} className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs flex items-center justify-center gap-2">
        {loading ? <RefreshCw className="animate-spin" size={16} /> : <Users size={16} />}
        Analisar H2H com IA
      </button>
      {result && (
        <div className="bg-black/20 p-4 rounded-2xl border border-white/5 prose prose-invert prose-sm max-w-none">
          <div className="whitespace-pre-wrap text-[10px] font-medium leading-relaxed">{result}</div>
        </div>
      )}
    </div>
  );
};

// Main Toolbox Component
export const PremiumToolbox = ({ activeTool, onClose }: { activeTool: string | null, onClose: () => void }) => {
  const renderTool = () => {
    switch (activeTool) {
      case 'kelly': return <KellyCalculator />;
      case 'poisson': return <PoissonCalculator />;
      case 'surebet': return <SurebetCalculator />;
      case 'value': return <ValueBetCalculator />;
      case 'converter': return <OddsConverter />;
      case 'dutching': return <DutchingCalculator />;
      case 'league': return <LeagueFetcher />;
      case 'h2h': return <H2HFetcher />;
      default: return <div className="text-center py-10 text-gray-500 font-black uppercase text-[10px]">Ferramenta em desenvolvimento</div>;
    }
  };

  const getTitle = () => {
    switch (activeTool) {
      case 'kelly': return 'Critério de Kelly';
      case 'poisson': return 'Distribuição de Poisson';
      case 'surebet': return 'Calculadora de Surebet';
      case 'value': return 'Calculadora de Valor (EV)';
      case 'converter': return 'Conversor de Odds';
      case 'dutching': return 'Calculadora de Dutching';
      case 'league': return 'Tabela de Classificação';
      case 'h2h': return 'Confronto Direto (H2H)';
      default: return 'Ferramenta Pro';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-2xl bg-brand/20 flex items-center justify-center text-brand">
          <Crown size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-white font-black text-sm uppercase tracking-tight">{getTitle()}</span>
          <span className="text-brand text-[8px] font-black uppercase tracking-widest">Recurso Premium Ativo</span>
        </div>
      </div>
      {renderTool()}
    </div>
  );
};
