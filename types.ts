
export enum Position {
  Goalkeeper = 'Goalkeeper',
  Defender = 'Defender',
  Midfielder = 'Midfielder',
  Forward = 'Forward'
}

export enum InjuryHistory {
  None = 'None',
  Minor = 'Minor',
  Moderate = 'Moderate',
  Major = 'Major'
}

export enum PerformanceCategory {
  Low = 'Low',
  Average = 'Average',
  High = 'High',
  Star = 'Star'
}

export interface FeatureImportance {
  feature: string;
  impact: number; // -10 to +10
  description: string;
}

export interface Player {
  id: string;
  username: string;
  password?: string;
  fullName: string;
  age: number;
  country: string;
  club: string;
  position: Position;
  // Performance stats
  matchesPlayed: number;
  minutesPlayed: number;
  goals: number;
  assists: number;
  totalShots: number;
  shotsOnTarget: number;
  passAccuracy: number;
  tackles: number;
  yellowCards: number;
  redCards: number;
  // Goalkeeper specific
  cleanSheets: number;
  saves: number;
  savePercentage: number;
  penaltySaves: number;
  highClaims: number;
  // Legacy/Optional stats for AI context
  dribblesPerMatch?: number;
  interceptionsPerMatch?: number;
  sprintSpeed?: number;
  stamina?: number;
  injuryHistory: InjuryHistory;
  registeredAt: string;
}

export interface Prediction {
  id: string;
  playerId?: string;
  playerName: string;
  timestamp: string;
  stats: Partial<Player>;
  predictedScore: number;
  category: PerformanceCategory;
  explanation: string;
  confidence: number;
  featureImportance: FeatureImportance[];
}

export interface AuthState {
  isAdmin: boolean;
  user: Player | null;
}
