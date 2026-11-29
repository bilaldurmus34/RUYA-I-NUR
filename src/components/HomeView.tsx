import React, { useState } from 'react';
import { Search, Sparkles, Compass, Heart, History, ArrowRight, BookOpenCheck } from 'lucide-react';
import { ActiveTab, DreamEntry } from '../types/dream';
import { DREAM_CATEGORIES } from '../data/categories';
import { DAILY_VERIFIED_QUOTES } from '../data/islamicGuide';
import { DreamCard } from './DreamCard';

interface HomeViewProps {
  dreams: DreamEntry[];
  favorites: string[];
  recentIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectDream: (dream: DreamEntry) => void;
  onQuickSearch: (query: string) => void;
  onSelectCategory: (categoryId: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  dreams,
  favorites,
  recentIds,
  onToggleFavorite,
  onSelectDream,
  onQuickSearch,
  onSelectCategory,
  setActiveTab,
}) => {
  const [heroSearch, setHeroSearch] = useState('');
  const dailyQuote = DAILY_VERIFIED_QUOTES[0];

  const popularDreams = dreams.filter((d) => d.isPopular).slice(0, 4);
  const recentDreams = recentIds
    .map((id) => dreams.find((d) => d.id === id))
    .filter((d): d is DreamEntry => Boolean(d))
    .slice(0, 3);
  const favoriteDreams = favorites
    .map((id) => dreams.find((d) => d.id === id))
    .filter((d): d is DreamEntry => Boolean(d))
    .slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      onQuickSearch(heroSearch.trim());
    }
  };

  return (
    <div className="space-y-10 pb-24 md:pb-12">
      {/* Hero Bölümü */}
      <section className="relative overflow-hidden rounded-3xl bg-emeraldDeep text-creamBg islamic-pattern border border-goldAccent/35 p-6 sm:p-10 shadow-xl">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-goldAccent/20 border border-goldAccent/40 text-goldLight text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Güvenilir Klasik Kaynaklar & İslami Hassasiyet
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-goldLight leading-tight mb-3">
            Rüyanızın Hikmetini Klasik Eserlerde Arayın
          </h1>
          <p className="text-sm sm:text-base text-creamBg/80 mb-6 leading-relaxed">
            İbn Sîrîn geleneği, Abdülganî en-Nablusî ve İbn Şâhîn gibi klasik literatür ışığında
            bağlama duyarlı, sahih ve ihtiyatlı rüya tabiri kütüphanesi.
          </p>

          <form onSubmit={handleSubmit} className="relative flex items-center">
            <Search className="w-5 h-5 text-goldAccent absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder="Rüyanızda ne gördünüz? (Örn: Denizde yüzmek, yağmur, Kâbe...)"
              className="w-full pl-12 pr-28 py-4 rounded-2xl bg-creamBg text-emeraldDeep placeholder:text-emeraldDeep/50 font-medium text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-goldAccent shadow-lg"
            />
            <button
              type="submit"
              className="absolute right-2 px-5 py-2.5 rounded-xl bg-emeraldDeep hover:bg-emeraldRich text-goldLight font-semibold text-sm transition"
            >
              Tabir Ara
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-creamBg/75">
            <span>Hızlı Aramalar:</span>
            {['Denizde yüzmek', 'Yılan görmek', 'Yağmur yağması', 'Altın bulmak'].map((item) => (
              <button
                key={item}
                onClick={() => onQuickSearch(item)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-goldAccent/25 text-goldLight transition"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Kaynağı Doğrulanmış Günün Bilgisi */}
      <section className="rounded-2xl border border-goldAccent/30 bg-creamCard dark:bg-nightCard p-6 shadow-sm">
        <div className="flex items-center gap-2 text-goldAccent font-bold text-xs uppercase tracking-wider mb-2">
          <BookOpenCheck className="w-4 h-4" /> Kaynağı Doğrulanmış Günün Bilgisi
        </div>
        <blockquote className="font-serif text-lg sm:text-xl text-emeraldDeep dark:text-creamBg leading-relaxed mb-2">
          {dailyQuote.text}
        </blockquote>
        <p className="text-xs font-medium text-emeraldRich dark:text-goldLight">
          — {dailyQuote.source}
        </p>
      </section>

      {/* Öne Çıkan Kategoriler */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl font-bold text-emeraldDeep dark:text-goldLight">
            Rüya Kategorileri (30 Ana Bölüm)
          </h2>
          <button
            onClick={() => setActiveTab('categories')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-goldAccent hover:underline"
          >
            Tümünü Gör <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {DREAM_CATEGORIES.slice(0, 10).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="p-4 rounded-2xl border border-goldAccent/20 bg-creamCard dark:bg-nightCard hover:border-goldAccent text-left transition group"
            >
              <p className="font-semibold text-sm text-emeraldDeep dark:text-goldLight group-hover:text-goldAccent transition">
                {cat.name}
              </p>
              <p className="text-xs text-emeraldDeep/60 dark:text-creamBg/60 line-clamp-1 mt-1">
                {cat.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* En Çok Aranan Rüyalar */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl font-bold text-emeraldDeep dark:text-goldLight">
            En Çok İncelenen Tabirler
          </h2>
          <button
            onClick={() => setActiveTab('search')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-goldAccent hover:underline"
          >
            Kütüphaneye Git <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {popularDreams.map((dream) => (
            <DreamCard
              key={dream.id}
              dream={dream}
              isFavorite={favorites.includes(dream.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectDream}
            />
          ))}
        </div>
      </section>

      {/* Son Görüntülenenler ve Favorilerim */}
      {(recentDreams.length > 0 || favoriteDreams.length > 0) && (
        <section className="grid md:grid-cols-2 gap-6">
          {recentDreams.length > 0 && (
            <div className="rounded-2xl border border-goldAccent/20 bg-creamCard dark:bg-nightCard p-5">
              <h3 className="font-serif text-xl font-bold text-emeraldDeep dark:text-goldLight flex items-center gap-2 mb-3">
                <History className="w-5 h-5 text-goldAccent" /> Son Görüntülenen Rüyalar
              </h3>
              <div className="space-y-2">
                {recentDreams.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => onSelectDream(d)}
                    className="w-full text-left p-3 rounded-xl hover:bg-goldAccent/10 flex items-center justify-between transition"
                  >
                    <span className="font-medium text-sm">Rüyada {d.title}</span>
                    <ArrowRight className="w-4 h-4 text-goldAccent" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {favoriteDreams.length > 0 && (
            <div className="rounded-2xl border border-goldAccent/20 bg-creamCard dark:bg-nightCard p-5">
              <h3 className="font-serif text-xl font-bold text-emeraldDeep dark:text-goldLight flex items-center gap-2 mb-3">
                <Heart className="w-5 h-5 text-red-500" /> Favorilerim
              </h3>
              <div className="space-y-2">
                {favoriteDreams.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => onSelectDream(d)}
                    className="w-full text-left p-3 rounded-xl hover:bg-goldAccent/10 flex items-center justify-between transition"
                  >
                    <span className="font-medium text-sm">Rüyada {d.title}</span>
                    <ArrowRight className="w-4 h-4 text-goldAccent" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* İslami Rüya Adabı Çağrısı */}
      <section className="rounded-2xl bg-emeraldRich text-creamBg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Compass className="w-7 h-7 text-goldLight shrink-0 mt-1" />
          <div>
            <h3 className="font-serif text-xl font-bold text-goldLight">
              İslam’da Rüya Adabı ve Salih Rüya Rehberi
            </h3>
            <p className="text-sm text-creamBg/80 mt-1">
              Rahmanî, nefsanî ve şeytanî rüya ayrımı ile korkutucu rüya görüldüğünde yapılacak sünnetleri inceleyin.
            </p>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('guide')}
