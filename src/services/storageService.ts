import { JournalEntry } from '../types/dream';

const KEYS = {
  FAVORITES: 'ruya_i_nur_favorites_v1',
  RECENT_DREAMS: 'ruya_i_nur_recent_v1',
  SEARCH_HISTORY: 'ruya_i_nur_search_history_v1',
  JOURNAL: 'ruya_i_nur_journal_v1',
  THEME: 'ruya_i_nur_theme_v1',
};

export const storageService = {
  // Favoriler
  getFavorites(): string[] {
    try {
      return JSON.parse(localStorage.getItem(KEYS.FAVORITES) || '[]');
    } catch {
      return [];
    }
  },
  toggleFavorite(dreamId: string): string[] {
    const current = this.getFavorites();
    const updated = current.includes(dreamId)
      ? current.filter((id) => id !== dreamId)
      : [dreamId, ...current];
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(updated));
    return updated;
  },

  // Son Görüntülenenler
  getRecentDreams(): string[] {
    try {
      return JSON.parse(localStorage.getItem(KEYS.RECENT_DREAMS) || '[]');
    } catch {
      return [];
    }
  },
  addRecentDream(dreamId: string): string[] {
    const current = this.getRecentDreams().filter((id) => id !== dreamId);
    const updated = [dreamId, ...current].slice(0, 8);
    localStorage.setItem(KEYS.RECENT_DREAMS, JSON.stringify(updated));
    return updated;
  },

  // Arama Geçmişi
  getSearchHistory(): string[] {
    try {
      return JSON.parse(localStorage.getItem(KEYS.SEARCH_HISTORY) || '[]');
    } catch {
      return [];
    }
  },
  addSearchHistory(query: string): string[] {
    const clean = query.trim();
    if (!clean) return this.getSearchHistory();
    const current = this.getSearchHistory().filter(
      (item) => item.toLocaleLowerCase('tr-TR') !== clean.toLocaleLowerCase('tr-TR')
    );
    const updated = [clean, ...current].slice(0, 10);
    localStorage.setItem(KEYS.SEARCH_HISTORY, JSON.stringify(updated));
    return updated;
  },
  clearSearchHistory(): void {
    localStorage.removeItem(KEYS.SEARCH_HISTORY);
  },

  // Kişisel Rüya Defteri (CRUD)
  getJournalEntries(): JournalEntry[] {
    try {
      return JSON.parse(localStorage.getItem(KEYS.JOURNAL) || '[]');
    } catch {
      return [];
    }
  },
  saveJournalEntry(entry: JournalEntry): JournalEntry[] {
    const current = this.getJournalEntries();
    const existsIndex = current.findIndex((item) => item.id === entry.id);
    let updated: JournalEntry[];
    if (existsIndex > -1) {
      updated = [...current];
      updated[existsIndex] = entry;
    } else {
      updated = [entry, ...current];
    }
    localStorage.setItem(KEYS.JOURNAL, JSON.stringify(updated));
    return updated;
  },
  deleteJournalEntry(id: string): JournalEntry[] {
    const updated = this.getJournalEntries().filter((item) => item.id !== id);
    localStorage.setItem(KEYS.JOURNAL, JSON.stringify(updated));
    return updated;
  },

  // Veri Dışa Aktarma ve Sıfırlama
  exportAllUserData(): string {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        app: 'RÜYA-İ NUR',
        favorites: this.getFavorites(),
        journalEntries: this.getJournalEntries(),
        searchHistory: this.getSearchHistory(),
      },
      null,
      2
    );
  },
  clearAllUserData(): void {
    Object.values(KEYS).forEach((key) => {
      if (key !== KEYS.THEME) localStorage.removeItem(key);
    });
  },

  // Tema
  getTheme(): 'light' | 'dark' {
    const saved = localStorage.getItem(KEYS.THEME);
    return saved === 'dark' ? 'dark' : 'light';
  },
  setTheme(theme: 'light' | 'dark'): void {
    localStorage.setItem(KEYS.THEME, theme);
  },
};
