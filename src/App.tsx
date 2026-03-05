import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Tabs } from './components/Tabs';
import { HighlightCards } from './components/HighlightCards';
import { OddsFilters } from './components/OddsFilters';
import { ControlBar } from './components/ControlBar';
import { PredictionCard } from './components/PredictionCard';
import { MultipleCard } from './components/MultipleCard';
import { BottomNav, ViewType } from './components/BottomNav';
import { SkeletonCard } from './components/SkeletonCard';
import { BetCalculator } from './components/BetCalculator';
import { ManualAnalysisView } from './components/ManualAnalysisView';
import { BancasView } from './components/BancasView';
import { ProfileView } from './components/ProfileView';
import { AdminView } from './components/AdminView';
import { Prediction, Category } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { fetchRealPredictions } from './services/oddsService';
import { 
  Loader2, Search, X, Heart, RefreshCw, Filter, 
  Calculator, ArrowUpDown, Zap, Crown, Star, 
  ShieldCheck, Award, Gem, TrendingUp, Bell
} from 'lucide-react';
import { Toaster, toast } from 'sonner';

const PREMIUM_TICKER_ITEMS = [
  "🔥 NOVO: Algoritmo v4.2 com 84% de assertividade liberado!",
  "💎 Surebet encontrada: Flamengo x Vasco (Lucro 4.2%)",
  "⚡ Live Momentum: Palmeiras pressionando (xG 0.85)",
  "🏆 Tip do Dia: Over 2.5 em Real Madrid x Barcelona",
  "💰 Gestão de Banca: ROI Mensal +18.4% para usuários Pro"
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('HOME');
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'confidence' | 'odds' | 'none'>('none');
  const [timeFilter, setTimeFilter] = useState<'HOJE' | 'TODOS'>('TODOS');
  const [marketFilter, setMarketFilter] = useState<'TODOS' | 'OVER'>('TODOS');
  const [oddsFormat, setOddsFormat] = useState<'DECIMAL' | 'AMERICAN'>('DECIMAL');
  const [tickerIndex, setTickerIndex] = useState(0);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('ronny_analister_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeCategory, setActiveCategory] = useState<Category>(() => {
    const saved = localStorage.getItem('ronny_analister_category');
    return (saved as Category) || 'TODOS';
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % PREMIUM_TICKER_ITEMS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('ronny_analister_category', activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    localStorage.setItem('ronny_analister_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchRealPredictions();
    setPredictions(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(id);
      if (isFav) {
        toast.info('Removido dos favoritos');
        return prev.filter(fid => fid !== id);
      } else {
        toast.success('Adicionado aos favoritos!');
        return [...prev, id];
      }
    });
  };

  const filteredPredictions = useMemo(() => {
    let result = [...predictions];

    if (activeCategory === 'FAVORITOS') {
      result = result.filter(p => favorites.includes(p.id));
    } else if (activeCategory !== 'TODOS') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.league.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (timeFilter === 'HOJE') {
      const today = new Date().toISOString().split('T')[0];
      result = result.filter(p => p.startTime?.startsWith(today));
    }

    if (marketFilter === 'OVER') {
      result = result.filter(p => p.market === 'Gols');
    }

    if (sortBy === 'confidence') {
      result.sort((a, b) => b.confidence - a.confidence);
    } else if (sortBy === 'odds') {
      result.sort((a, b) => b.odds - a.odds);
    }

    return result;
  }, [predictions, activeCategory, searchQuery, favorites, sortBy, timeFilter, marketFilter]);

  const multipleMultiplier = predictions.slice(0, 3).reduce((acc, p) => acc * p.odds, 1);

  const [bancas, setBancas] = useState<any[]>(() => {
    const saved = localStorage.getItem('ronny_analister_bancas');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', name: 'Bet365', balance: 1250.45, currency: 'R$', color: '#007351', icon: 'https://www.google.com/s2/favicons?domain=bet365.com&sz=64', profit: 12.5 },
      { id: '2', name: 'Betano', balance: 840.20, currency: 'R$', color: '#f45b21', icon: 'https://www.google.com/s2/favicons?domain=betano.com&sz=64', profit: -2.4 },
      { id: '3', name: 'Pinnacle', balance: 3200.00, currency: 'R$', color: '#002855', icon: 'https://www.google.com/s2/favicons?domain=pinnacle.com&sz=64', profit: 24.8 },
    ];
  });

  useEffect(() => {
    localStorage.setItem('ronny_analister_bancas', JSON.stringify(bancas));
  }, [bancas]);

  const renderView = () => {
    switch (activeView) {
      case 'MANUAL':
        return <ManualAnalysisView />;
      case 'BANCAS':
        return <BancasView bancas={bancas} setBancas={setBancas} />;
      case 'PROFILE':
        return <ProfileView onAdminClick={() => setActiveView('ADMIN')} />;
      case 'ADMIN':
        return <AdminView />;
      default:
        return (
          <>
            <div className="px-4 mb-4 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input 
                  type="text"
                  placeholder="Pesquisar times ou ligas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-surface-light border border-white/5 rounded-2xl py-3 pl-10 pr-10 text-xs font-medium focus:outline-none focus:border-brand/50 transition-all"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <button 
                onClick={() => setIsCalcOpen(true)}
                className="bg-brand/10 border border-brand/20 p-3 rounded-2xl text-brand hover:bg-brand/20 transition-all active:scale-95"
              >
                <Calculator size={18} />
              </button>
            </div>

            <Tabs active={activeCategory} onChange={setActiveCategory} />
            
            {activeCategory !== 'FAVORITOS' && !searchQuery && <HighlightCards />}
            
            <div className="mt-2">
              <OddsFilters 
                oddsFormat={oddsFormat}
                setOddsFormat={setOddsFormat}
              />
              <ControlBar 
                timeFilter={timeFilter}
                setTimeFilter={setTimeFilter}
                marketFilter={marketFilter}
                setMarketFilter={setMarketFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            </div>

            <div className="mt-6">
              <div className="px-4 py-3 flex items-center justify-between bg-surface-light/30 border-y border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-brand/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                    {activeCategory === 'FAVORITOS' ? 'Meus Favoritos' : 'Análises ao Vivo'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => {
                      if (sortBy === 'none') setSortBy('confidence');
                      else if (sortBy === 'confidence') setSortBy('odds');
                      else setSortBy('none');
                      toast.info(`Ordenando por: ${sortBy === 'none' ? 'Confiança' : sortBy === 'confidence' ? 'Odds' : 'Padrão'}`);
                    }}
                    className={`p-1 transition-colors ${sortBy !== 'none' ? 'text-brand' : 'text-gray-500 hover:text-white'}`}
                  >
                    <ArrowUpDown size={14} />
                  </button>
                  <button 
                    onClick={loadData}
                    disabled={loading}
                    className="p-1 text-gray-500 hover:text-brand transition-colors disabled:opacity-50"
                  >
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                  </button>
                  <span className="bg-brand/10 text-brand text-[10px] font-black px-2 py-0.5 rounded">
                    {filteredPredictions.length} JOGOS
                  </span>
                </div>
              </div>

              <div className="mt-2">
                {loading ? (
                  <div className="flex flex-col">
                    {[1, 2, 3, 4, 5].map(i => <SkeletonCard key={i} />)}
                  </div>
                ) : (
                  <>
                    {activeCategory === 'TODOS' && !searchQuery && predictions.length > 0 && (
                      <MultipleCard predictions={predictions} multiplier={multipleMultiplier} />
                    )}

                    <AnimatePresence mode="popLayout">
                      <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col"
                      >
                        {filteredPredictions.length > 0 ? (
                          filteredPredictions.map((prediction) => (
                            <motion.div
                              layout
                              key={prediction.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <PredictionCard 
                                prediction={{
                                  ...prediction,
                                  isFavorite: favorites.includes(prediction.id)
                                }} 
                                onToggleFavorite={() => toggleFavorite(prediction.id)}
                                oddsFormat={oddsFormat}
                              />
                            </motion.div>
                          ))
                        ) : (
                          <div className="py-20 flex flex-col items-center justify-center gap-4 px-10 text-center">
                            <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center text-gray-600">
                              {activeCategory === 'FAVORITOS' ? <Heart size={32} /> : <Search size={32} />}
                            </div>
                            <div>
                              <p className="text-white text-sm font-bold uppercase mb-1">Nenhum jogo encontrado</p>
                              <p className="text-gray-500 text-xs">Tente ajustar seus filtros ou pesquisar por outro termo.</p>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </>
                )}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg pb-24 selection:bg-brand selection:text-black relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Premium Ticker */}
      <div className="bg-brand/10 border-b border-brand/20 py-2 overflow-hidden relative z-50">
        <AnimatePresence mode="wait">
          <motion.div
            key={tickerIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center gap-2 px-4"
          >
            <Zap size={10} className="text-brand" />
            <span className="text-[9px] font-black text-brand uppercase tracking-widest text-center">
              {PREMIUM_TICKER_ITEMS[tickerIndex]}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <Header onProfileClick={() => setActiveView('PROFILE')} />
      
      <main className="max-w-md mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BetCalculator isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />
      <BottomNav activeView={activeView} onViewChange={setActiveView} />
      <Toaster position="top-center" theme="dark" richColors />
    </div>
  );
}
