export type TabType = 'generation' | 'stochastic' | 'infra' | 'ai' | 'analytics' | 'maintenance' | 'environment' | 'satellite' | 'maregraph';

export interface User {
  username: string;
  password?: string;
  avatarId: string;
  role: string;
}

export interface KPI {
  label: string;
  value: string;
  unit: string;
  color: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface ChartDataPoint {
  time: string;
  deterministic: number;
  stochastic: number;
  variance?: number;
}
