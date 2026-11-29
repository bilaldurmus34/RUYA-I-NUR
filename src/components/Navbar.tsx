import React from 'react';
import { Home, Search, BookMarked, Grid, Compass, User, Moon, Sun, Sparkles } from 'lucide-react';
import { ActiveTab } from '../types/dream';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, theme, toggleTheme }) => {
  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Ana Sayfa', icon: <Home className="w-5 h-5" /> },
    { id: 'search', label: 'Rüya Ara', icon: <Search className="w-5 h-5" /> },
    { id: 'categories', label: 'Kategoriler', icon: <Grid className="w-5 h-5" /> },
    { id: 'journal', label: 'Rüya Defterim', icon: <BookMarked className="w-5 h-5" /> },
    { id: 'guide', label: 'İslami Rehber', icon: <Compass className="w-5 h-5" /> },
    { id: 'profile', label: 'Profil', icon: <User className="w-5 h-5" /> },
  ];

  const mobileItems = navItems.filter((item) => item.id !== 'guide');

  return (
    <>
      {/* Masaüstü Üst Menü */}
      <header className="sticky top-0 z-40 border-b border-goldAccent/20 bg-creamBg/90 dark:bg-nightBg/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-emeraldDeep border border-goldAccent/50 flex items-center justify-center text-goldAccent shadow-sm group-hover:scale-105 transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-wide text-emeraldDeep dark:text-goldLight block leading-none">
                RÜYA-İ NUR
              </span>
              <span className="text-[11px] text-emeraldRich/70 dark:text-creamBg/60">
                Klasik İslami Rüya Kütüphanesi
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-emeraldDeep text-goldLight shadow-sm'
                      : 'text-emeraldDeep/80 dark:text-creamBg/80 hover:bg-goldAccent/10'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('guide')}
              className="md:hidden px-2.5 py-1.5 rounded-lg text-xs font-medium border border-goldAccent/30 text-emeraldDeep dark:text-goldLight"
            >
              Rehber
            </button>
            <button
              onClick={toggleTheme}
              aria-label="Temayı değiştir"
              className="p-2.5 rounded-xl border border-goldAccent/25 bg-white/60 dark:bg-nightCard text-emeraldDeep dark:text-goldLight hover:border-goldAccent transition"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobil Alt Navigasyon */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-goldAccent/25 bg-creamBg/95 dark:bg-nightCard/95 backdrop-blur-md px-1 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {mobileItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium transition ${
                  active
                    ? 'text-emeraldDeep dark:text-goldLight bg-goldAccent/15'
                    : 'text-emeraldDeep/65 dark:text-creamBg/65'
                }`}
              >
                {item.icon}
                <span className="mt-1 truncate max-w-[68px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
