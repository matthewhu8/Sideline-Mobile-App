// Mock data. In a real app this would come from your odds API.
// Numbers are pulled from the CrazyNinjaOdds Positive EV sample.

export type EvBet = {
  id: string;
  edge: string;        // "your edge" headline, e.g. "4.5%"
  league: string;      // "MLB", "WORLD CUP"
  when: string;        // human time, e.g. "Tomorrow · 6:40 PM"
  bet: string;         // plain-English bet, e.g. "Total Runs — Over 7.5"
  game: string;        // matchup, e.g. "Yankees  @  Tigers"
  odds: string;        // American odds, e.g. "+120"
  payout: string;      // plain-English payout, e.g. "$100 returns $220"
  book: string;        // where to bet, e.g. "Novig"
  fair: string;        // true/fair price, e.g. "+111"
  books: string;       // number of books agreeing, e.g. "10"
};

export const evBets: EvBet[] = [
  {
    id: 'b1', edge: '13.9%', league: 'WORLD CUP', when: 'Thu · 10:00 PM',
    bet: 'Kaku — Over 0.5 Shots on Target', game: 'Australia  @  Paraguay',
    odds: '+160', payout: '$100 returns $260', book: 'theScore Bet', fair: '+128', books: '4',
  },
  {
    id: 'b2', edge: '11.5%', league: 'WORLD CUP', when: 'Tomorrow · 3:00 PM',
    bet: 'T. Oluwaseyi — Over 0.5 Shots on Target', game: 'Canada  @  Switzerland',
    odds: '+100', payout: '$100 returns $200', book: 'theScore Bet', fair: '-126', books: '6',
  },
  {
    id: 'b3', edge: '11.0%', league: 'WORLD CUP', when: 'Tomorrow · 3:00 PM',
    bet: 'A. Jashari — Over 0.5 Shots on Target', game: 'Canada  @  Switzerland',
    odds: '+270', payout: '$50 returns $185', book: 'BetMGM', fair: '+233', books: '4',
  },
  {
    id: 'b4', edge: '10.6%', league: 'WORLD CUP', when: 'Sat · 10:00 PM',
    bet: 'M. Al-Tamari — Over 0.5 Shots on Target', game: 'Argentina  @  Jordan',
    odds: '+140', payout: '$100 returns $240', book: 'Hard Rock', fair: '+117', books: '4',
  },
  {
    id: 'b5', edge: '10.4%', league: 'WORLD CUP', when: 'Tomorrow · 3:00 PM',
    bet: 'T. Oluwaseyi — Over 0.5 Shots on Target', game: 'Canada  @  Switzerland',
    odds: '-102', payout: '$102 returns $202', book: 'BetMGM', fair: '-126', books: '6',
  },
  {
    id: 'b6', edge: '9.7%', league: 'WORLD CUP', when: 'Sat · 10:00 PM',
    bet: 'M. Al-Tamari — Over 0.5 Shots on Target', game: 'Argentina  @  Jordan',
    odds: '+138', payout: '$100 returns $238', book: 'BetRivers', fair: '+117', books: '4',
  },
];

export const filterChips = [
  { id: 'sports', label: 'World Cup', active: true, dropdown: true },
  { id: 'edge', label: 'Edge 2%+', active: true, dropdown: true },
  { id: 'tonight', label: 'Tonight', active: false, dropdown: false },
  { id: 'book', label: 'Any book', active: false, dropdown: true },
];

// ---- Bet tracker ----
export type TrackedStatus = 'pending' | 'won' | 'lost';

export type TrackedBet = {
  id: string;
  status: TrackedStatus;
  game: string;
  bet: string;
  book: string;
  odds: string;
  stake: string;
  result: string;   // "$55" to-win, or "+$35.40" / "-$20.00" settled
  when: string;     // "Starts 6:40 PM" / "Won · yesterday"
};

export const trackerSummary = {
  profit: '+$142.50',
  roi: '+9.4% ROI',
  wagered: '$1,520',
  avgEdge: '3.2%',
  betsPlaced: 38,
  // Sparkline cumulative-profit points (oldest -> newest), arbitrary units.
  trend: [40, 36, 42, 30, 33, 22, 26, 14, 18, 8],
};

export const trackedBets: TrackedBet[] = [
  {
    id: 't1', status: 'pending', game: 'Yankees @ Tigers', bet: 'Total Runs · Over 7.5',
    book: 'Novig', odds: '+120', stake: '$25', result: '$55', when: 'Starts 6:40 PM',
  },
  {
    id: 't2', status: 'pending', game: 'Brewers @ Reds', bet: 'N. Lodolo · Under 15.5 Outs',
    book: 'Novig', odds: '+125', stake: '$20', result: '$45', when: 'Starts 7:10 PM',
  },
  {
    id: 't3', status: 'won', game: 'Phillies @ Nationals', bet: 'Nationals · Run Line +0.5',
    book: 'ProphetX', odds: '+118', stake: '$30', result: '+$35.40', when: 'Won · yesterday',
  },
  {
    id: 't4', status: 'lost', game: 'Cubs @ Mets', bet: "K. Senga · Under 4.5 K's",
    book: 'Novig', odds: '+125', stake: '$20', result: '-$20.00', when: 'Lost · yesterday',
  },
];
