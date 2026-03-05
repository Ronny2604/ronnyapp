import React, { useState, useEffect } from 'react';
import { 
  Key, Plus, Trash2, Copy, CheckCircle2, 
  Clock, Shield, User, Calendar, RefreshCw,
  Search, Filter, Download, ExternalLink,
  Lock, Unlock, AlertTriangle, Zap, Crown
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../utils';

interface KeyData {
  id: number;
  key_value: string;
  plan_type: string;
  duration_days: number;
  status: 'ACTIVE' | 'USED' | 'EXPIRED';
  created_at: string;
  used_at?: string;
  user_email?: string;
}

export const AdminView = () => {
  const [keys, setKeys] = useState<KeyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [planType, setPlanType] = useState('PREMIUM PRO');
  const [duration, setDuration] = useState(30);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchKeys = async () => {
    try {
      const response = await fetch('/api/admin/keys');
      const data = await response.json();
      setKeys(data);
    } catch (error) {
      toast.error('Erro ao carregar chaves');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const response = await fetch('/api/admin/keys/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planType, durationDays: duration })
      });
      const data = await response.json();
      toast.success(`Chave gerada: ${data.key}`);
      fetchKeys();
    } catch (error) {
      toast.error('Erro ao gerar chave');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta chave?')) return;
    
    try {
      await fetch('/api/admin/keys/' + id, { method: 'DELETE' });
      toast.success('Chave excluída');
      fetchKeys();
    } catch (error) {
      toast.error('Erro ao excluir chave');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Chave copiada!');
  };

  const filteredKeys = keys.filter(k => 
    k.key_value.toLowerCase().includes(searchQuery.toLowerCase()) ||
    k.user_email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Painel Admin</h2>
          <div className="bg-red-500/20 text-red-500 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-red-500/30 flex items-center gap-1">
            <Shield size={8} />
            <span>ROOT</span>
          </div>
        </div>
        <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Gerenciamento de Licenças e Clientes</p>
      </div>

      {/* Generator Card */}
      <div className="bg-surface-light border border-white/5 rounded-[2.5rem] p-6 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand/20 flex items-center justify-center text-brand">
            <Plus size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black text-sm uppercase tracking-tight">Gerar Nova Chave</span>
            <span className="text-gray-500 text-[9px] font-black uppercase tracking-widest">Crie licenças para novos clientes</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-[8px] font-black text-gray-500 uppercase tracking-widest ml-1">Plano</label>
            <select 
              value={planType}
              onChange={(e) => setPlanType(e.target.value)}
              className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-xs font-bold text-white outline-none focus:border-brand/50 transition-colors"
            >
              <option value="PREMIUM PRO">PREMIUM PRO</option>
              <option value="VIP ANALISTER">VIP ANALISTER</option>
              <option value="LIFETIME">LIFETIME</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[8px] font-black text-gray-500 uppercase tracking-widest ml-1">Duração (Dias)</label>
            <input 
              type="number"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-xs font-bold text-white outline-none focus:border-brand/50 transition-colors"
            />
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={generating}
          className="w-full bg-brand text-black font-black py-4 rounded-2xl text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {generating ? <RefreshCw className="animate-spin" size={16} /> : <Zap size={16} />}
          Gerar Chave de Acesso
        </button>
      </div>

      {/* Keys List */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Key size={16} className="text-brand" />
            <span className="text-[10px] font-black uppercase tracking-widest text-brand">Chaves Ativas ({filteredKeys.length})</span>
          </div>
          <button onClick={fetchKeys} className="text-gray-500 hover:text-white transition-colors">
            <RefreshCw size={14} />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
          <input 
            type="text"
            placeholder="PESQUISAR CHAVE OU EMAIL..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-light border border-white/5 rounded-2xl pl-10 pr-4 py-3 text-[10px] font-black text-white uppercase tracking-widest outline-none focus:border-brand/30 transition-all"
          />
        </div>

        <div className="flex flex-col gap-3">
          {loading ? (
            <div className="py-10 flex justify-center">
              <RefreshCw className="animate-spin text-brand" size={24} />
            </div>
          ) : filteredKeys.length === 0 ? (
            <div className="bg-surface-light border border-white/5 p-10 rounded-3xl text-center">
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Nenhuma chave encontrada</p>
            </div>
          ) : (
            filteredKeys.map((k) => (
              <div key={k.id} className="bg-surface-light border border-white/5 p-5 rounded-3xl flex flex-col gap-4 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-xl flex items-center justify-center",
                      k.status === 'ACTIVE' ? "bg-emerald-500/10 text-emerald-500" : "bg-gray-500/10 text-gray-500"
                    )}>
                      {k.status === 'ACTIVE' ? <Unlock size={16} /> : <Lock size={16} />}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white font-black text-xs tracking-wider">{k.key_value}</span>
                      <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                        {k.plan_type} • {k.duration_days} DIAS
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => copyToClipboard(k.key_value)}
                      className="p-2 text-gray-500 hover:text-brand transition-colors"
                    >
                      <Copy size={14} />
                    </button>
                    <button 
                      onClick={() => handleDelete(k.id)}
                      className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <Clock size={10} className="text-gray-600" />
                      <span className="text-[7px] font-black text-gray-600 uppercase tracking-widest">
                        {new Date(k.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    {k.user_email && (
                      <div className="flex items-center gap-1.5">
                        <User size={10} className="text-brand" />
                        <span className="text-[7px] font-black text-brand uppercase tracking-widest">
                          {k.user_email}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className={cn(
                    "px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest",
                    k.status === 'ACTIVE' ? "bg-emerald-500/20 text-emerald-500" : "bg-gray-500/20 text-gray-500"
                  )}>
                    {k.status}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-light border border-white/5 p-5 rounded-3xl flex flex-col gap-1">
          <span className="text-gray-500 text-[8px] font-black uppercase tracking-widest">Total de Chaves</span>
          <span className="text-white font-black text-xl">{keys.length}</span>
        </div>
        <div className="bg-surface-light border border-white/5 p-5 rounded-3xl flex flex-col gap-1">
          <span className="text-gray-500 text-[8px] font-black uppercase tracking-widest">Chaves Usadas</span>
          <span className="text-white font-black text-xl">{keys.filter(k => k.status === 'USED').length}</span>
        </div>
      </div>
    </div>
  );
};
