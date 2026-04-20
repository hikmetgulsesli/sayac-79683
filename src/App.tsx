import { useState, useEffect } from 'react';
import { CounterState, HistoryEntry, Theme } from './types';
import { loadCounterState, saveCounterState, loadTheme, saveTheme } from './utils/storage';
import { formatTimestamp, generateId } from './utils/time';

function App() {
  const [counterState, setCounterState] = useState<CounterState>(() => loadCounterState());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [activeTab, setActiveTab] = useState<'counter' | 'history' | 'settings'>('counter');

  useEffect(() => {
    saveCounterState(counterState);
  }, [counterState]);

  useEffect(() => {
    saveTheme(theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const addHistoryEntry = (type: 'increment' | 'decrement' | 'reset', previousValue: number, newValue: number) => {
    const entry: HistoryEntry = {
      id: generateId(),
      type,
      previousValue,
      newValue,
      timestamp: new Date(),
    };
    setCounterState(prev => ({
      ...prev,
      history: [entry, ...prev.history].slice(0, 10),
    }));
  };

  const increment = () => {
    const prev = counterState.value;
    setCounterState(prev => ({ ...prev, value: prev.value + 1 }));
    addHistoryEntry('increment', prev, prev + 1);
  };

  const decrement = () => {
    const prev = counterState.value;
    setCounterState(prev => ({ ...prev, value: prev.value - 1 }));
    addHistoryEntry('decrement', prev, prev - 1);
  };

  const reset = () => {
    const prev = counterState.value;
    setCounterState(prev => ({ ...prev, value: 0 }));
    addHistoryEntry('reset', prev, 0);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const getHistoryLabel = (type: 'increment' | 'decrement' | 'reset') => {
    switch (type) {
      case 'increment': return 'Arttirildi (+1)';
      case 'decrement': return 'Azaltildi (-1)';
      case 'reset': return 'Sifirlandi';
    }
  };

  const getHistoryIcon = (type: 'increment' | 'decrement' | 'reset') => {
    switch (type) {
      case 'increment': return 'add';
      case 'decrement': return 'remove';
      case 'reset': return 'refresh';
    }
  };

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-primary selection:text-on-primary bg-background text-on-background">
      {/* TopNavBar */}
      <header className="bg-surface-bright/80 backdrop-blur-md sticky top-0 z-50 dark:bg-surface/80">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto font-headline tracking-tight">
          <div className="text-xl font-bold tracking-tighter text-on-surface">
            Sayac-79683
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              aria-label="Tema Degistir"
              className="p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">
                {theme === 'light' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-start px-6 pt-12 pb-32 max-w-7xl mx-auto w-full gap-16 relative">
        {/* Tab Content */}
        {activeTab === 'counter' && (
          <>
            {/* Hero Counter Section */}
            <section className="flex flex-col items-center justify-center w-full max-w-2xl relative">
              {/* Subtle background texture */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-surface-container-lowest)_0%,transparent_70%)] opacity-50 -z-10 blur-3xl pointer-events-none w-[150%] h-[150%] left-[-25%] top-[-25%]"></div>
              <div className="text-center relative">
                <h1 className="font-headline text-[8rem] sm:text-[12rem] font-bold text-on-surface leading-none tracking-[-0.04em] drop-shadow-[0_16px_32px_rgba(17,28,45,0.04)] mb-8 select-none dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.2)]">
                  {counterState.value}
                </h1>
                {/* Controls */}
                <div className="flex items-center justify-center gap-6 z-10">
                  {/* Minus Button */}
                  <button
                    onClick={decrement}
                    aria-label="Azalt"
                    className="w-16 h-16 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center hover:bg-surface-container-highest transition-colors active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'wght' 600" }}>remove</span>
                  </button>
                  {/* Reset Button */}
                  <button
                    onClick={reset}
                    aria-label="Sifirla"
                    className="w-14 h-14 rounded-full border border-outline-variant/15 text-on-surface flex items-center justify-center hover:bg-surface-container-low transition-colors active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-2xl text-tertiary" style={{ fontVariationSettings: "'wght' 600" }}>refresh</span>
                  </button>
                  {/* Plus Button (Primary) */}
                  <button
                    onClick={increment}
                    aria-label="Arttir"
                    className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center hover:shadow-[0_0_0_2px_var(--color-surface-tint)] transition-all active:scale-105 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'wght' 600" }}>add</span>
                  </button>
                </div>
              </div>
            </section>

            {/* History Section */}
            <section className="w-full max-w-2xl flex flex-col gap-6">
              <h2 className="font-headline text-2xl font-bold text-on-surface tracking-tight">Islem Gecmisi</h2>
              <div className="flex flex-col gap-6">
                {counterState.history.length === 0 ? (
                  <div className="bg-surface-container-lowest p-6 rounded-lg text-center text-on-surface-variant">
                    Henuz islem yapilmadi
                  </div>
                ) : (
                  counterState.history.map((entry, index) => (
                    <div
                      key={entry.id}
                      className={`p-6 rounded-lg flex items-center justify-between group ${
                        index % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-surface-container-low'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          entry.type === 'increment' ? 'bg-primary-container/20 text-primary' : 'bg-surface-variant text-on-surface'
                        }`}>
                          <span className="material-symbols-outlined text-xl">{getHistoryIcon(entry.type)}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-body font-medium text-lg text-on-surface">{getHistoryLabel(entry.type)}</span>
                          <span className="font-label text-sm text-on-surface-variant">{formatTimestamp(entry.timestamp)}</span>
                        </div>
                      </div>
                      <div className="font-headline font-bold text-xl text-on-surface">
                        <span className="text-on-surface-variant">{entry.previousValue}</span>
                        <span className="material-symbols-outlined text-sm align-middle mx-1">arrow_forward</span>
                        <span>{entry.newValue}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </>
        )}

        {activeTab === 'history' && (
          <section className="w-full max-w-2xl flex flex-col gap-6">
            <h2 className="font-headline text-2xl font-bold text-on-surface tracking-tight">Islem Gecmisi</h2>
            <div className="flex flex-col gap-6">
              {counterState.history.length === 0 ? (
                <div className="bg-surface-container-lowest p-6 rounded-lg text-center text-on-surface-variant">
                  Henüz işlem yapılmadı
                </div>
              ) : (
                counterState.history.map((entry, index) => (
                  <div
                    key={entry.id}
                    className={`p-6 rounded-lg flex items-center justify-between group ${
                      index % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        entry.type === 'increment' ? 'bg-primary-container/20 text-primary' : 'bg-surface-variant text-on-surface'
                      }`}>
                        <span className="material-symbols-outlined text-xl">{getHistoryIcon(entry.type)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-body font-medium text-lg text-on-surface">{getHistoryLabel(entry.type)}</span>
                        <span className="font-label text-sm text-on-surface-variant">{formatTimestamp(entry.timestamp)}</span>
                      </div>
                    </div>
                    <div className="font-headline font-bold text-xl text-on-surface">
                      <span className="text-on-surface-variant">{entry.previousValue}</span>
                      <span className="material-symbols-outlined text-sm align-middle mx-1">arrow_forward</span>
                      <span>{entry.newValue}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {activeTab === 'settings' && (
          <section className="w-full max-w-2xl flex flex-col gap-6">
            <h2 className="font-headline text-2xl font-bold text-on-surface tracking-tight">Ayarlar</h2>
            <div className="bg-surface-container-lowest p-6 rounded-lg flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-body text-lg text-on-surface">Tema</span>
                <button
                  onClick={toggleTheme}
                  className="px-4 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors cursor-pointer"
                >
                  {theme === 'light' ? 'Acik' : 'Karanlik'}
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-lg text-on-surface">Mevcut Deger</span>
                <span className="font-headline font-bold text-xl text-primary">{counterState.value}</span>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* BottomNavBar (Mobile Shell) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-2xl pb-6 pt-2 px-4 flex justify-around items-center">
        {/* Tab 1: Counter */}
        <button
          onClick={() => setActiveTab('counter')}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-2 transition-all cursor-pointer ${
            activeTab === 'counter'
              ? 'bg-primary-fixed/40 text-primary scale-110'
              : 'text-outline hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: activeTab === 'counter' ? "'FILL' 1" : "'FILL' 0" }}>
            add_circle
          </span>
          <span className="font-label text-[10px] font-medium">Sayaç</span>
        </button>
        {/* Tab 2: History */}
        <button
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-2 transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'bg-primary-fixed/40 text-primary scale-110'
              : 'text-outline hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: activeTab === 'history' ? "'FILL' 1" : "'FILL' 0" }}>
            history
          </span>
          <span className="font-label text-[10px] font-medium">Gecmis</span>
        </button>
        {/* Tab 3: Settings */}
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-2 transition-all cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-primary-fixed/40 text-primary scale-110'
              : 'text-outline hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: activeTab === 'settings' ? "'FILL' 1" : "'FILL' 0" }}>
            settings
          </span>
          <span className="font-label text-[10px] font-medium">Ayarlar</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
