import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, Shield, Settings, Bell, CreditCard, LogOut, 
  ChevronRight, HelpCircle, Share2, Star, Zap, Lock, 
  Smartphone, Globe, Mail, Phone, MapPin, Calendar, 
  Clock, Trash2, Edit3, Camera, CheckCircle2, 
  AlertCircle, Sparkles, Crown, Gem, Award, Target,
  BarChart3, PieChart, Activity, Fingerprint, Brain, ShieldCheck, Wallet,
  Key, RefreshCw
} from 'lucide-react';
import { cn } from '../utils';
import { toast } from 'sonner';
import { Modal } from './Modal';

export const ProfileView = ({ onAdminClick }: { onAdminClick: () => void }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [redeemKey, setRedeemKey] = useState('');
  const [redeeming, setRedeeming] = useState(false);

  const user = {
    name: 'Ronny Analister',
    email: 'roongames00@gmail.com',
    plan: 'PREMIUM PRO',
    memberSince: 'Março 2024',
    avatar: 'https://picsum.photos/seed/ronny/200/200'
  };

  const handleRedeem = async () => {
    if (!redeemKey) return toast.error('Insira uma chave');
    setRedeeming(true);
    try {
      const response = await fetch('/api/keys/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: redeemKey, email: user.email })
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Licença ativada com sucesso!');
        setRedeemKey('');
        setActiveModal(null);
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error('Erro ao resgatar chave');
    } finally {
      setRedeeming(false);
    }
  };

  const menuItems = [
    { id: 'security', icon: Shield, label: 'Segurança e Privacidade', desc: 'Gerencie suas senhas e acessos', color: 'text-blue-400' },
    { id: 'notifications', icon: Bell, label: 'Notificações Push', desc: 'Configure alertas de jogos e odds', color: 'text-brand' },
    { id: 'payments', icon: CreditCard, label: 'Métodos de Pagamento', desc: 'Gerencie suas assinaturas e cartões', color: 'text-purple-400' },
    { id: 'referral', icon: Share2, label: 'Indique e Ganhe', desc: 'Ganhe meses grátis indicando amigos', color: 'text-orange-400' },
    { id: 'support', icon: HelpCircle, label: 'Suporte e Ajuda', desc: 'Fale com nossa equipe 24/7', color: 'text-gray-400' },
    { id: 'app', icon: Settings, label: 'Configurações do App', desc: 'Idioma, tema e preferências', color: 'text-gray-400' },
  ];

  const stats = [
    { label: 'Assertividade', value: '84.2%', icon: Zap, color: 'text-brand' },
    { label: 'ROI Médio', value: '+12.5%', icon: Star, color: 'text-yellow-400' },
    { label: 'Jogos Analisados', value: '1,240', icon: CheckCircle2, color: 'text-blue-400' },
  ];

  const handleLogout = () => {
    toast.promise(new Promise(resolve => setTimeout(resolve, 1000)), {
      loading: 'Encerrando sessão...',
      success: 'Sessão encerrada com sucesso!',
      error: 'Erro ao sair.',
    });
  };

  const renderModalContent = () => {
    switch (activeModal) {
      case 'redeem':
        return (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Chave de Acesso</label>
              <input 
                type="text"
                placeholder="RA-XXXX-XXXX-XXXX"
                value={redeemKey}
                onChange={(e) => setRedeemKey(e.target.value.toUpperCase())}
                className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black text-white uppercase tracking-widest outline-none focus:border-brand/50 transition-all"
              />
            </div>
            <button 
              onClick={handleRedeem}
              disabled={redeeming}
              className="w-full bg-brand text-black font-black py-4 rounded-2xl text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {redeeming ? <RefreshCw className="animate-spin" size={16} /> : <CheckCircle2 size={16} />}
              Ativar Licença
            </button>
            <p className="text-[8px] text-gray-500 text-center uppercase font-bold tracking-widest leading-relaxed">
              Ao ativar uma chave, seu plano será atualizado instantaneamente.
            </p>
          </div>
        );
      case 'security':
        return (
          <div className="flex flex-col gap-4">
            <div className="bg-white/5 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Fingerprint className="text-brand" size={20} />
                <span className="text-white font-black text-xs uppercase">Biometria</span>
              </div>
              <div className="w-10 h-5 bg-brand rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
              </div>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="text-brand" size={20} />
                <span className="text-white font-black text-xs uppercase">2FA Ativado</span>
              </div>
              <div className="w-10 h-5 bg-brand rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
              </div>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="flex flex-col gap-4">
            {['Alertas de Gols', 'Novos Palpites', 'Dicas da IA', 'Promoções'].map(item => (
              <div key={item} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between">
                <span className="text-white font-black text-xs uppercase">{item}</span>
                <div className="w-10 h-5 bg-brand rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
                </div>
              </div>
            ))}
          </div>
        );
      default:
        return (
          <div className="text-center py-10 text-gray-500 font-black uppercase text-[10px]">
            Configuração em desenvolvimento
          </div>
        );
    }
  };

  return (
    <div className="p-4 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-6 items-center pt-8 relative">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Crown size={120} className="text-brand" />
        </div>

        <div className="relative group">
          <div className="absolute -inset-2 bg-brand rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
          <div className="w-28 h-28 rounded-full border-4 border-brand/20 p-1.5 bg-bg relative overflow-hidden group-hover:border-brand/40 transition-colors">
            <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
            <button className="absolute bottom-0 right-0 bg-brand text-black p-2 rounded-full border-4 border-bg hover:scale-110 active:scale-95 transition-all shadow-lg">
              <Camera size={16} />
            </button>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2 relative z-10">
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">{user.name}</h2>
          <div className="flex items-center gap-2">
            <div className="bg-brand/10 text-brand text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-brand/20 flex items-center gap-1.5">
              <Crown size={10} />
              <span>{user.plan}</span>
            </div>
            <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
              Membro desde {user.memberSince}
            </span>
          </div>
        </div>
      </div>

      {/* Admin Quick Access (Hidden/Subtle) */}
      <button 
        onClick={onAdminClick}
        className="mx-auto flex items-center gap-2 opacity-20 hover:opacity-100 transition-opacity"
      >
        <Shield size={12} className="text-red-500" />
        <span className="text-[8px] font-black text-white uppercase tracking-[0.3em]">Acesso Administrador</span>
      </button>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface-light border border-white/5 p-4 rounded-3xl flex flex-col items-center gap-2 text-center group hover:border-brand/30 transition-all cursor-pointer">
            <div className={cn("w-10 h-10 rounded-2xl bg-black/20 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform", stat.color)}>
              <stat.icon size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black text-base uppercase tracking-tight">{stat.value}</span>
              <span className="text-gray-500 text-[8px] font-black uppercase tracking-widest leading-none mt-1">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Benefits Card */}
      <div className="bg-brand/5 border border-brand/20 rounded-[2rem] p-6 flex flex-col gap-5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <Gem size={80} />
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand/20 flex items-center justify-center text-brand">
            <Sparkles size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black text-sm uppercase tracking-tight">Vantagens Premium Ativas</span>
            <span className="text-brand text-[9px] font-black uppercase tracking-widest">Plano Vitalício Liberado</span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {[
            { label: 'Acesso a 50+ funções exclusivas', icon: Zap },
            { label: 'Análises de IA ilimitadas', icon: Brain },
            { label: 'Alertas de Surebets em tempo real', icon: ShieldCheck },
            { label: 'Gestão de banca avançada', icon: Wallet }
          ].map((benefit) => (
            <div key={benefit.label} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-brand/20 flex items-center justify-center text-brand">
                <CheckCircle2 size={12} />
              </div>
              <span className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">{benefit.label}</span>
            </div>
          ))}
        </div>
        <button 
          onClick={() => setActiveModal('redeem')}
          className="w-full bg-brand text-black font-black py-3 rounded-2xl text-[10px] uppercase tracking-widest hover:opacity-90 transition-all mt-2 flex items-center justify-center gap-2"
        >
          <Key size={14} />
          Resgatar Nova Chave
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 px-1">
          <Settings size={16} className="text-gray-500" />
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Configurações da Conta</span>
        </div>
        
        <div className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveModal(item.id)}
              className="bg-surface-light border border-white/5 p-5 rounded-3xl flex items-center justify-between group hover:bg-white/5 transition-all active:scale-[0.99] relative overflow-hidden"
            >
              <div className="flex items-center gap-5">
                <div className={cn("w-12 h-12 rounded-2xl bg-black/20 flex items-center justify-center", item.color)}>
                  <item.icon size={22} />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-white font-black text-xs uppercase tracking-tight">{item.label}</span>
                  <span className="text-gray-500 text-[9px] font-bold uppercase tracking-widest">{item.desc}</span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand/20 group-hover:text-brand transition-all">
                <ChevronRight size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button
          onClick={handleLogout}
          className="w-full bg-red-500/10 border border-red-500/20 text-red-500 font-black py-5 rounded-3xl flex items-center justify-center gap-3 hover:bg-red-500/20 transition-all active:scale-[0.98] mt-4"
        >
          <LogOut size={20} />
          <span className="uppercase tracking-widest text-xs">Encerrar Sessão</span>
        </button>
        
        <div className="flex flex-col items-center gap-2 pb-8">
          <p className="text-gray-600 text-[8px] font-black uppercase tracking-[0.3em]">Ronny Analister v4.2.0</p>
          <div className="flex gap-4">
            <button className="text-gray-500 hover:text-white transition-colors"><Globe size={14} /></button>
            <button className="text-gray-500 hover:text-white transition-colors"><Mail size={14} /></button>
            <button className="text-gray-500 hover:text-white transition-colors"><Phone size={14} /></button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
        title={activeModal === 'redeem' ? 'Resgatar Chave' : (menuItems.find(m => m.id === activeModal)?.label || 'Configuração')}
      >
        {renderModalContent()}
      </Modal>
    </div>
  );
};
