export interface Division {
  id: string;
  name: string;
}

export interface League {
  id: string;
  name: string;
  divisions: Division[];
}

export interface Sport {
  id: string;
  name: string;
  icon: string;
  leagues: League[];
}

export const sportsData: Sport[] = [
  {
    id: 'football',
    name: 'Football',
    icon: '⚽',
    leagues: [
      {
        id: 'premier-league',
        name: 'English Premier League',
        divisions: [
          { id: 'epl', name: 'Premier League' },
        ],
      },
      {
        id: 'english-football-league',
        name: 'English Football League',
        divisions: [
          { id: 'championship', name: 'Championship' },
          { id: 'league-one', name: 'League One' },
          { id: 'league-two', name: 'League Two' },
        ],
      },
      {
        id: 'la-liga',
        name: 'La Liga',
        divisions: [
          { id: 'la-liga-santander', name: 'La Liga Santander' },
          { id: 'la-liga-smartbank', name: 'La Liga SmartBank' },
        ],
      },
      {
        id: 'bundesliga',
        name: 'Bundesliga',
        divisions: [
          { id: 'bundesliga-1', name: 'Bundesliga' },
          { id: 'bundesliga-2', name: '2. Bundesliga' },
        ],
      },
      {
        id: 'serie-a',
        name: 'Serie A',
        divisions: [
          { id: 'serie-a', name: 'Serie A' },
          { id: 'serie-b', name: 'Serie B' },
        ],
      },
      {
        id: 'ligue-1',
        name: 'Ligue 1',
        divisions: [
          { id: 'ligue-1', name: 'Ligue 1' },
          { id: 'ligue-2', name: 'Ligue 2' },
        ],
      },
      {
        id: 'mls',
        name: 'Major League Soccer (MLS)',
        divisions: [
          { id: 'mls-eastern', name: 'Eastern Conference' },
          { id: 'mls-western', name: 'Western Conference' },
        ],
      },
      {
        id: 'amateur',
        name: 'Amateur/Youth League',
        divisions: [
          { id: 'u18', name: 'Under 18' },
          { id: 'u16', name: 'Under 16' },
          { id: 'u14', name: 'Under 14' },
          { id: 'adult-amateur', name: 'Adult Amateur' },
        ],
      },
    ],
  },
  {
    id: 'basketball',
    name: 'Basketball',
    icon: '🏀',
    leagues: [
      {
        id: 'nba',
        name: 'NBA',
        divisions: [
          { id: 'atlantic', name: 'Atlantic Division' },
          { id: 'central', name: 'Central Division' },
          { id: 'southeast', name: 'Southeast Division' },
          { id: 'northwest', name: 'Northwest Division' },
          { id: 'pacific', name: 'Pacific Division' },
          { id: 'southwest', name: 'Southwest Division' },
        ],
      },
      {
        id: 'euroleague',
        name: 'EuroLeague',
        divisions: [
          { id: 'euroleague', name: 'EuroLeague' },
        ],
      },
      {
        id: 'ncaa',
        name: 'NCAA Basketball',
        divisions: [
          { id: 'division-1', name: 'Division I' },
          { id: 'division-2', name: 'Division II' },
          { id: 'division-3', name: 'Division III' },
        ],
      },
      {
        id: 'fiba',
        name: 'FIBA Competitions',
        divisions: [
          { id: 'fiba-world', name: 'FIBA World Cup' },
          { id: 'fiba-regional', name: 'Regional Championships' },
        ],
      },
    ],
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    icon: '🏐',
    leagues: [
      {
        id: 'fivb',
        name: 'FIVB Volleyball',
        divisions: [
          { id: 'world-league', name: 'World League' },
          { id: 'grand-prix', name: 'Grand Prix' },
        ],
      },
      {
        id: 'ncaa-volleyball',
        name: 'NCAA Volleyball',
        divisions: [
          { id: 'division-1', name: 'Division I' },
          { id: 'division-2', name: 'Division II' },
          { id: 'division-3', name: 'Division III' },
        ],
      },
      {
        id: 'professional',
        name: 'Professional Volleyball',
        divisions: [
          { id: 'indoor', name: 'Indoor Volleyball' },
          { id: 'beach', name: 'Beach Volleyball' },
        ],
      },
    ],
  },
  {
    id: 'handball',
    name: 'Handball',
    icon: '🤾',
    leagues: [
      {
        id: 'ehf',
        name: 'EHF Champions League',
        divisions: [
          { id: 'champions-league', name: 'Champions League' },
          { id: 'cup', name: 'EHF Cup' },
        ],
      },
      {
        id: 'bundesliga-handball',
        name: 'Handball-Bundesliga',
        divisions: [
          { id: 'bundesliga', name: 'Bundesliga' },
          { id: '2-bundesliga', name: '2. Bundesliga' },
        ],
      },
      {
        id: 'lnh',
        name: 'French Handball League',
        divisions: [
          { id: 'starligue', name: 'Starligue' },
          { id: 'proligue', name: 'ProLigue' },
        ],
      },
    ],
  },
  {
    id: 'rugby',
    name: 'Rugby',
    icon: '🏉',
    leagues: [
      {
        id: 'premiership',
        name: 'Premiership Rugby',
        divisions: [
          { id: 'premiership', name: 'Premiership' },
          { id: 'championship', name: 'Championship' },
        ],
      },
      {
        id: 'top-14',
        name: 'Top 14',
        divisions: [
          { id: 'top-14', name: 'Top 14' },
          { id: 'pro-d2', name: 'Pro D2' },
        ],
      },
      {
        id: 'super-rugby',
        name: 'Super Rugby',
        divisions: [
          { id: 'super-rugby', name: 'Super Rugby' },
        ],
      },
      {
        id: 'nrl',
        name: 'National Rugby League',
        divisions: [
          { id: 'nrl', name: 'NRL' },
        ],
      },
    ],
  },
  {
    id: 'athletics',
    name: 'Athletics',
    icon: '🏃',
    leagues: [
      {
        id: 'iaaf',
        name: 'World Athletics',
        divisions: [
          { id: 'diamond-league', name: 'Diamond League' },
          { id: 'world-championships', name: 'World Championships' },
        ],
      },
      {
        id: 'ncaa-track',
        name: 'NCAA Track & Field',
        divisions: [
          { id: 'division-1', name: 'Division I' },
          { id: 'division-2', name: 'Division II' },
          { id: 'division-3', name: 'Division III' },
        ],
      },
      {
        id: 'national',
        name: 'National Athletics',
        divisions: [
          { id: 'senior', name: 'Senior' },
          { id: 'junior', name: 'Junior' },
          { id: 'youth', name: 'Youth' },
        ],
      },
    ],
  },
];

export const getSportById = (sportId: string): Sport | undefined => {
  return sportsData.find((sport) => sport.id === sportId);
};

export const getLeaguesBySport = (sportId: string): League[] => {
  const sport = getSportById(sportId);
  return sport ? sport.leagues : [];
};

export const getDivisionsByLeague = (sportId: string, leagueId: string): Division[] => {
  const sport = getSportById(sportId);
  if (!sport) return [];

  const league = sport.leagues.find((l) => l.id === leagueId);
  return league ? league.divisions : [];
};
