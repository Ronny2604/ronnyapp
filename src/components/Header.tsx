import React from 'react';
import { Search, Bell, User, Wallet, Trophy, Zap, Crown, Star } from 'lucide-react';
import { toast } from 'sonner';

export const Header = ({ onProfileClick }: { onProfileClick: () => void }) => {
  const handleClick = (action: string) => {
    toast.info(`Ação: ${action}`);
  };

  return (
    <header className="sticky top-0 bg-bg/80 backdrop-blur-xl z-50 border-b border-white/5">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-brand rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,255,153,0.4)] relative overflow-hidden">
              <span className="text-black font-black text-sm relative z-10">RA</span>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-brand rounded-full animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-black tracking-tighter uppercase leading-none text-white">Ronny Analister</h1>
              <div className="bg-brand/20 text-brand text-[7px] font-black px-1 py-0.5 rounded border border-brand/30 flex items-center gap-0.5">
                <Crown size={6} />
                <span>PRO</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-brand shadow-[0_0_8px_rgba(0,255,153,0.5)]" />
                </div>
                <span className="text-[7px] font-black text-brand uppercase tracking-widest">Nível 12</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-700" />
              <div className="flex items-center gap-0.5 text-[7px] font-black text-gray-500 uppercase tracking-widest">
                <Star size={6} className="text-yellow-400" />
                <span>4.9</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div 
            onClick={() => handleClick('Banca')}
            className="flex items-center gap-2 bg-surface-light border border-white/5 px-3 py-2 rounded-2xl cursor-pointer hover:bg-white/5 hover:border-brand/30 transition-all group"
          >
            <Wallet size={12} className="text-brand group-hover:scale-110 transition-transform" />
            <div className="flex flex-col">
              <span className="text-[6px] font-black text-gray-500 uppercase tracking-widest leading-none">Saldo</span>
              <span className="text-[10px] font-black text-white mt-0.5">R$ 1.250,00</span>
            </div>
          </div>
          
          <button 
            onClick={() => handleClick('Notificações')}
            className="p-2.5 text-gray-400 hover:text-brand transition-all bg-surface-light border border-white/5 rounded-2xl hover:border-brand/30 relative group"
          >
            <Bell size={16} className="group-hover:rotate-12 transition-transform" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-surface-light rounded-full" />
          </button>
          
          <div 
            onClick={onProfileClick}
            className="w-10 h-10 rounded-2xl bg-surface-light border border-white/5 overflow-hidden cursor-pointer p-0.5 hover:border-brand/30 transition-all group"
          >
            <img src="https://picsum.photos/seed/user/100/100" alt="Profile" className="w-full h-full rounded-2xl object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </header>
  );
};
