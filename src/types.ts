export interface Prediction {
  id: string;
  team: string;
  league: string;
  market: string;
  value: string;
  odds: number;
  advantage: number;
  confidence: number;
  recentStats: number[];
  category: 'Gols' | 'Escanteios' | 'Cartões' | 'Vencedor';
  isFavorite?: boolean;
  aiInsight?: string;
  startTime?: string;
}

export type Category = 'TODOS' | 'Gols' | 'Escanteios' | 'Cartões' | 'Vencedor' | 'FAVORITOS';
