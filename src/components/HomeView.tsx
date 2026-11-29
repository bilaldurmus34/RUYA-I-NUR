import React, { useState, useMemo } from 'react';
import { Search, Sparkles, BookOpen, Compass, Moon, ChevronRight } from 'lucide-react';
import { DreamEntry, DreamCategory } from '../types/dream';

interface HomeViewProps {
  dreams: DreamEntry[];
  categories: DreamCategory[];
  onSelectDream: (dream: DreamEntry) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  dreams,
  categories,
  onSelectDream,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDreams = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return [];
    return dreams.filter(
      (dream) =>
        dream.title.toLocaleLowerCase('tr-TR').includes(q) ||
        dream.synonyms.some((s) => s.toLocaleLowerCase('tr-TR').includes(q)) ||
        dream.summary.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [dreams, searchQuery]);

  const popularDreams = useMemo(
    () => dreams.filter((dream) => dream.isPopular),
    [dreams]
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Üst Karşılama ve Arama Alanı */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 p-6 sm:p-10 text-white shadow-2xl">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-300 border border-amber-400/25">
            <Moon className="h-3.5 w-3.5 text-amber-300" />
            <span>Klasik İslami Tabir Kaynakları</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-50 leading-tight">
            Rüyanızdaki Sembollerin Hikmetini Keşfedin
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Abdulgani en-Nablusi, İbn Şâhîn ve klasik tabir geleneğinden derlenen güvenilir açıklamalarla rüya sembollerini inceleyin.
          </p>

          {/* Arama Çubuğu */}
          <div className="pt-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rüyada ne gördünüz? (Örn: Deniz, Yılan, Uçmak, Kur'an...)"
                className="w-full rounded-2xl border border-slate-700/80 bg-slate-900/90 py-3.5 pl-12 pr-4 text-sm sm:text-base text-stone-100 placeholder:text-slate-400 shadow-lg focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Arama Sonuçları */}
      {searchQuery.trim() !== '' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-stone-100">
              Arama Sonuçları ({filteredDreams.length})
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-amber-400 hover:underline"
            >
              Aramayı Temizle
            </button>
          </div>

          {filteredDreams.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center">
              <p className="text-stone-200 font-medium">
                "{searchQuery}" ile eşleşen bir rüya tabiri bulunamadı.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Farklı bir anahtar kelime deneyebilir veya aşağıdaki kategorilere göz atabilirsiniz.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredDreams.map((dream) => (
                <button
                  key={dream.id}
                  onClick={() => onSelectDream(dream)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-left shadow-sm transition hover:border-amber-500/40 hover:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-stone-100 group-hover:text-amber-300">
                        {dream.title}
                      </h3>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-amber-300" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-400 leading-relaxed">
                      {dream.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dream.synonyms.slice(0, 3).map((syn) => (
                      <span
                        key={syn}
                        className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {syn}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Kategoriler */}
      {searchQuery.trim() === '' && (
        <>
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-bold text-stone-100">Rüya Kategorileri</h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  className="group flex flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/75 p-4 text-left shadow-sm transition hover:border-amber-500/40 hover:bg-slate-900"
                >
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/20 group-hover:bg-amber-500/20">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="font-semibold text-sm text-stone-100 group-hover:text-amber-200">
                    {category.name}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {category.description}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Sık Aranan Tabirler */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-bold text-stone-100">Sık Aranan Tabirler</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {popularDreams.map((dream) => (
                <button
                  key={dream.id}
                  onClick={() => onSelectDream(dream)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-5 text-left shadow-sm transition hover:border-amber-500/40 hover:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                        <BookOpen className="h-3.5 w-3.5" />
                        {dream.scholarInterpretations.length} Klasik Kaynak
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" />
                    </div>

                    <h3 className="mt-2 text-base font-bold text-stone-100 group-hover:text-amber-300">
                      {dream.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {dream.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{dream.contextVariations.length} farklı bağlam</span>
                    <span className="font-medium text-amber-400">Tabiri Oku →</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default HomeView;
