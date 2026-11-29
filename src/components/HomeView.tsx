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
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 p-6 sm:p-10 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-800/60 px-3.5 py-1.5 text-xs font-medium text-emerald-100 border border-emerald-700/50">
            <Moon className="h-3.5 w-3.5 text-amber-300" />
            <span>Klasik İslami Tabir Kaynakları</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Rüyanızdaki Sembollerin Hikmetini Keşfedin
          </h1>

          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            Abdulgani en-Nablusi, İbn Şâhîn ve klasik tabir geleneğinden derlenen güvenilir açıklamalarla rüya sembollerini inceleyin.
          </p>

          {/* Arama Çubuğu */}
          <div className="pt-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-700" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rüyada ne gördünüz? (Örn: Deniz, Yılan, Uçmak, Kur'an...)"
                className="w-full rounded-2xl bg-white py-3.5 pl-12 pr-4 text-sm sm:text-base text-stone-900 placeholder:text-stone-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Arama Sonuçları */}
      {searchQuery.trim() !== '' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-stone-900">
              Arama Sonuçları ({filteredDreams.length})
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-emerald-700 hover:underline"
            >
              Aramayı Temizle
            </button>
          </div>

          {filteredDreams.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
              <p className="text-stone-600 font-medium">
                "{searchQuery}" ile eşleşen bir rüya tabiri bulunamadı.
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Farklı bir anahtar kelime deneyebilir veya aşağıdaki kategorilere göz atabilirsiniz.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredDreams.map((dream) => (
                <button
                  key={dream.id}
                  onClick={() => onSelectDream(dream)}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-stone-900 group-hover:text-emerald-800">
                        {dream.title}
                      </h3>
                      <ChevronRight className="h-4 w-4 text-stone-400 group-hover:text-emerald-700" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-stone-600 leading-relaxed">
                      {dream.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {dream.synonyms.slice(0, 3).map((syn) => (
                      <span
                        key={syn}
                        className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] text-stone-600"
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
              <Compass className="h-5 w-5 text-emerald-700" />
              <h2 className="text-lg font-bold text-stone-900">Rüya Kategorileri</h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  className="flex flex-col items-start rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/40"
                >
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="font-semibold text-sm text-stone-900">
                    {category.name}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs text-stone-500">
                    {category.description}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Sık Aranan Tabirler */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-bold text-stone-900">Sık Aranan Tabirler</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {popularDreams.map((dream) => (
                <button
                  key={dream.id}
                  onClick={() => onSelectDream(dream)}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <BookOpen className="h-3.5 w-3.5" />
                        {dream.scholarInterpretations.length} Klasik Kaynak
                      </span>
                      <ChevronRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
                    </div>

                    <h3 className="mt-2 text-base font-bold text-stone-900 group-hover:text-emerald-800">
                      {dream.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {dream.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span>{dream.contextVariations.length} farklı bağlam</span>
                    <span className="font-medium text-emerald-700">Tabiri Oku →</span>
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
