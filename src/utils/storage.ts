import { CounterState, Theme } from '../types';

const COUNTER_STORAGE_KEY = 'sayac_counter_state';
const THEME_STORAGE_KEY = 'sayac_theme';

export function loadCounterState(): CounterState {
  try {
    const stored = localStorage.getItem(COUNTER_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        history: parsed.history.map((entry: { timestamp: string | number | Date }) => ({
          ...entry,
          timestamp: new Date(entry.timestamp)
        }))
      };
    }
  } catch {
    // Ignore parse errors, return default
  }
  return { value: 0, history: [] };
}

export function saveCounterState(state: CounterState): void {
  try {
    localStorage.setItem(COUNTER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function loadTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore parse errors
  }
  return 'light';
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}
