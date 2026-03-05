import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, Plus, ArrowUpRight, ArrowDownLeft, TrendingUp, 
  ShieldCheck, CreditCard, ChevronRight, History, 
  MoreHorizontal, AlertCircle, Sparkles, BarChart3,
  PieChart, Target, Zap, Crown, Award, Gem, Trash2
} from 'lucide-react';
import { cn } from '../utils';
import { toast } from 'sonner';
import { Modal } from './Modal';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Banca {
  id: string;
  name: string;
  balance: number;
  currency: string;
  color: string;
  icon: string;
  profit: number;
}

interface BancasViewProps {
  bancas: Banca[];
  setBancas: React.Dispatch<React.SetStateAction<Banca[]>>;
}

const CHART_DATA = [
  { name: 'Sem 1', profit: 400 },
  { name: 'Sem 2', profit: 300 },
  { name: 'Sem 3', profit: 900 },
  { name: 'Sem 4', profit: 1250 },
];

export const BancasView = ({ bancas, setBancas }: BancasViewProps) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [selectedBanca, setSelectedBanca] = useState<Banca | null>(null);
  const [actionType, setActionType] = useState<'DEPOSIT' | 'WITHDRAW'>('DEPOSIT');
  const [amount, setAmount] = useState('');
  const [newBancaName, setNewBancaName] = useState('');

  const totalBalance = bancas.reduce((acc, b) => acc + b.balance, 0);

  const handleAction = () => {
    if (!selectedBanca || !amount) return;
    const val = parseFloat(amount);
    if (isNaN(val)) return;

    setBancas(prev => prev.map(b => {
      if (b.id === selectedBanca.id) {
        return {
          ...b,
          balance: actionType === 'DEPOSIT' ? b.balance + val : b.balance - val
        };
      }
      return b;
    }));

    toast.success(`${actionType === 'DEPOSIT' ? 'Depósito' : 'Saque'} de R$ ${val.toFixed(2)} realizado na ${selectedBanca.name}`);
    setIsActionModalOpen(false);
    setAmount('');
  };

  const handleAddBanca = () => {
    if (!newBancaName) return;
    const newBanca: Banca = {
      id: Date.now().toString(),
      name: newBancaName,
      balance: 0,
      currency: 'R$',
      color: '#brand',
      icon: `https://www.google.com/s2/favicons?domain=${newBancaName.toLowerCase()}.com&sz=64`,
      profit: 0
    };
    setBancas(prev => [...prev, newBanca]);
    toast.success(`Banca ${newBancaName} adicionada com sucesso!`);
    setIsAddModalOpen(false);
    setNewBancaName('');
  };

  const handleDeleteBanca = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBancas(prev => prev.filter(b => b.id !== id));
    toast.info('Banca removida');
  };

  return (
    <div className="p-4 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Gestão de Bancas</h2>
          <div className="bg-brand/20 text-brand text-[8px] font-black px-1.5 py-0.5 rounded-full border border-brand/30 flex items-center gap-1">
            <Crown size={8} />
            <span>PRO</span>
          </div>
        </div>
        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Controle total do seu capital</p>
      </div>

      {/* Main Balance Card */}
      <div className="bg-brand/10 border border-brand/20 rounded-[2.5rem] p-8 flex flex-col items-center gap-6 relative overflow-hidden group shadow-2xl shadow-brand/5">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <TrendingUp size={160} />
        </div>
        
        <div className="flex flex-col items-center gap-1 relative z-10">
          <span className="text-[10px] font-black text-brand uppercase tracking-[0.4em]">Saldo Total Consolidado</span>
          <h3 className="text-5xl font-black text-white tracking-tighter flex items-start gap-1">
            <span className="text-lg mt-2 text-brand">R$</span>
            {totalBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h3>
        </div>

        <div className="flex gap-3 w-full relative z-10">
          <button 
            onClick={() => {
              setActionType('DEPOSIT');
              setSelectedBanca(bancas[0]);
              setIsActionModalOpen(true);
            }}
            className="flex-1 bg-brand text-black font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,255,153,0.3)] active:scale-95 transition-all"
          >
            <ArrowUpRight size={16} />
            <span>Depositar</span>
          </button>
          <button 
            onClick={() => {
              setActionType('WITHDRAW');
              setSelectedBanca(bancas[0]);
              setIsActionModalOpen(true);
            }}
            className="flex-1 bg-white/5 border border-white/10 text-white font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/10 active:scale-95 transition-all"
          >
            <ArrowDownLeft size={16} />
            <span>Sacar</span>
          </button>
        </div>
      </div>

      {/* ROI Chart */}
      <div className="bg-surface-light border border-white/5 p-6 rounded-[2rem] flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-brand" />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">Evolução de Lucro</span>
          </div>
          <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">+R$ 1.250,00</span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={CHART_DATA}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff99" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00ff99" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="profit" stroke="#00ff99" fillOpacity={1} fill="url(#colorProfit)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bancas List */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Wallet size={16} className="text-gray-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Minhas Casas</span>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="text-brand text-[10px] font-black uppercase tracking-widest flex items-center gap-1 hover:underline"
          >
            <Plus size={14} />
            <span>Nova Banca</span>
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {bancas.map((banca) => (
            <div 
              key={banca.id} 
              onClick={() => {
                setSelectedBanca(banca);
                setActionType('DEPOSIT');
                setIsActionModalOpen(true);
              }}
              className="bg-surface-light border border-white/5 p-4 rounded-3xl flex items-center justify-between group hover:border-brand/30 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-black/30 flex items-center justify-center overflow-hidden border border-white/5 group-hover:scale-105 transition-transform">
                  <img src={banca.icon} alt={banca.name} className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-black text-sm uppercase tracking-tight">{banca.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">Saldo</span>
                    <div className={cn(
                      "text-[8px] font-black px-1.5 py-0.5 rounded",
                      banca.profit >= 0 ? "bg-emerald-400/10 text-emerald-400" : "bg-red-400/10 text-red-400"
                    )}>
                      {banca.profit >= 0 ? '+' : ''}{banca.profit}%
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 relative z-10">
                <div className="flex flex-col items-end gap-1">
                  <span className="text-white font-black text-base">{banca.currency} {banca.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => handleDeleteBanca(banca.id, e)}
                      className="p-1.5 bg-white/5 rounded-lg text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                    <ChevronRight size={14} className="text-gray-700 group-hover:text-brand transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Nova Banca">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Nome da Casa</label>
            <input 
              value={newBancaName}
              onChange={(e) => setNewBancaName(e.target.value)}
              className="bg-black/30 border border-white/5 rounded-xl p-4 text-white focus:border-brand/50 outline-none" 
              placeholder="Ex: Bet365, Betano..." 
            />
          </div>
          <button 
            onClick={handleAddBanca}
            className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs"
          >
            Adicionar Banca
          </button>
        </div>
      </Modal>

      <Modal isOpen={isActionModalOpen} onClose={() => setIsActionModalOpen(false)} title={actionType === 'DEPOSIT' ? 'Depositar' : 'Sacar'}>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl">
            <img src={selectedBanca?.icon} className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
            <div className="flex flex-col">
              <span className="text-white font-black text-sm uppercase tracking-tight">{selectedBanca?.name}</span>
              <span className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">Saldo Atual: R$ {selectedBanca?.balance.toLocaleString('pt-BR')}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Valor (R$)</label>
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-black/30 border border-white/5 rounded-xl p-4 text-white text-xl font-black focus:border-brand/50 outline-none" 
              placeholder="0,00" 
            />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[10, 50, 100, 500].map(v => (
              <button 
                key={v}
                onClick={() => setAmount(v.toString())}
                className="bg-white/5 border border-white/5 py-2 rounded-xl text-[10px] font-black text-white hover:bg-brand/20 hover:text-brand transition-all"
              >
                +R$ {v}
              </button>
            ))}
          </div>

          <button 
            onClick={handleAction}
            className="w-full bg-brand text-black font-black py-4 rounded-2xl uppercase tracking-widest text-xs"
          >
            Confirmar {actionType === 'DEPOSIT' ? 'Depósito' : 'Saque'}
          </button>
        </div>
      </Modal>

      <div className="bg-surface-light/30 border border-white/5 p-5 rounded-3xl flex items-center gap-4 text-gray-500 group hover:border-white/10 transition-colors">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
          <AlertCircle size={20} />
        </div>
        <p className="text-[9px] font-bold uppercase tracking-widest leading-relaxed">
          Dados protegidos com criptografia militar AES-256. Suas informações de banca são 100% privadas e seguras.
        </p>
      </div>
    </div>
  );
};
