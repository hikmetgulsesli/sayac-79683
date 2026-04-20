export interface HistoryEntry {
  id: string;
  type: 'increment' | 'decrement' | 'reset';
  previousValue: number;
  newValue: number;
  timestamp: Date;
}

export interface CounterState {
  value: number;
  history: HistoryEntry[];
}

export type Theme = 'light' | 'dark';
