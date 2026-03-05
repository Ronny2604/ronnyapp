import { Prediction } from '../types';

export async function fetchRealPredictions(): Promise<Prediction[]> {
  try {
    const sports = [
      'soccer_brazil_campeonato', 
      'soccer_epl', 
      'soccer_spain_la_liga', 
      'soccer_italy_serie_a', 
      'soccer_germany_bundesliga',
      'soccer_uefa_champs_league'
    ];
    
    // Fetch all sports in parallel
    const allData = await Promise.all(
      sports.map(sport => 
        fetch(`/api/odds?sport=${sport}`)
          .then(res => res.ok ? res.json() : [])
          .catch(() => [])
      )
    );

    const predictions: Prediction[] = [];
    const now = new Date();

    allData.flat().forEach((match: any) => {
      if (!match.bookmakers || match.bookmakers.length === 0) return;
      
      const commenceTime = new Date(match.commence_time);
      // Only include matches that haven't started yet or are about to start
      if (commenceTime < now) return;

      const bookmaker = match.bookmakers[0];
      const h2hMarket = bookmaker.markets.find((m: any) => m.key === 'h2h');
      const totalsMarket = bookmaker.markets.find((m: any) => m.key === 'totals');

      // Add H2H prediction (Vencedor)
      if (h2hMarket) {
        // We'll pick the outcome with the best value (simulated logic)
        // Usually, we'd pick the favorite or the one with the best "edge"
        const outcomes = h2hMarket.outcomes;
        outcomes.forEach((outcome: any) => {
          // Only add if it's a reasonable bet (not too high odds for a "prediction")
          if (outcome.price < 5.0) {
            // Simulated confidence: lower odds = higher confidence
            const confidence = Math.min(95, Math.max(60, Math.floor(100 - (outcome.price * 10))));
            const advantage = (100 - confidence) / 5 + (Math.random() * 5);

            predictions.push({
              id: `${match.id}-h2h-${outcome.name}`,
              team: outcome.name === match.home_team ? match.home_team : (outcome.name === 'Draw' ? `${match.home_team} vs ${match.away_team}` : match.away_team),
              league: match.sport_title,
              market: 'Vencedor',
              value: outcome.name === 'Draw' ? 'Empate' : (outcome.name === match.home_team ? 'Casa' : 'Fora'),
              odds: outcome.price,
              advantage: parseFloat(advantage.toFixed(1)),
              confidence: confidence,
              recentStats: Array.from({ length: 7 }, () => Math.floor(Math.random() * 6 + 4)),
              category: 'Vencedor',
              startTime: match.commence_time
            });
          }
        });
      }

      // Add Totals prediction (Gols)
      if (totalsMarket) {
        const overOutcome = totalsMarket.outcomes.find((o: any) => o.name === 'Over');
        if (overOutcome) {
          const confidence = Math.min(92, Math.max(55, Math.floor(95 - (overOutcome.price * 8))));
          const advantage = (100 - confidence) / 4 + (Math.random() * 3);

          predictions.push({
            id: `${match.id}-totals-over`,
            team: `${match.home_team} vs ${match.away_team}`,
            league: match.sport_title,
            market: 'Gols',
            value: `Over ${overOutcome.point}`,
            odds: overOutcome.price,
            advantage: parseFloat(advantage.toFixed(1)),
            confidence: confidence,
            recentStats: Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)),
            category: 'Gols',
            startTime: match.commence_time
          });
        }
      }
    });

    // Sort by confidence by default
    return predictions.sort((a, b) => b.confidence - a.confidence);
  } catch (error) {
    console.error("Error in oddsService:", error);
    return [];
  }
}
