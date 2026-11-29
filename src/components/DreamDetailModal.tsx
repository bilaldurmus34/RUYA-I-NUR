import React from 'react';
import { X, Heart, Share2, BookOpen, ShieldCheck, AlertCircle, Layers } from 'lucide-react';
import { DreamEntry } from '../types/dream';
import { DREAM_CATEGORIES } from '../data/categories';

interface DreamDetailModalProps {
  dream: DreamEntry | null;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onSearchSymbol: (symbol: string) => void;
}

export const DreamDetailModal: React.FC<DreamDetailModalProps> = ({
  dream,
  isFavorite,
  onToggleFavorite,
  onClose,
  onSearchSymbol,
}) => {
  if (!dream) return null;

  const category = DREAM_CATEGORIES.find((c) => c.id === dream.categoryId);

  const handleShare = async () => {
    const shareText = `RÜYA-İ NUR — Rüyada ${dream.title}\n\n${dream.summary}`;
    if (navigator.share) {
      await navigator.share({ title: `Rüyada ${dream.title}`, text: shareText });
    } else {
      await navigator.clipboard.writeText(shareText);
      alert('Tabir özeti panoya kopyalandı.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl border border-goldAccent/35 bg-creamBg dark:bg-nightCard shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Üst Başlık */}
        <div className="p-6 bg-emeraldDeep text-creamBg islamic-pattern border-b border-goldAccent/30 flex items-start justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-goldAccent/20 text-goldLight border border-goldAccent/30 mb-2">
              {category?.name}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-goldLight">
              Rüyada {dream.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(dream.id)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-goldLight transition"
              title="Favorilere ekle"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-goldLight transition"
              title="Paylaş"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
              title="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* İçerik */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Genel Açıklama */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-goldAccent mb-2">
              Genel Değerlendirme
            </h3>
            <p className="text-base leading-relaxed text-emeraldDeep/90 dark:text-creamBg/90">
              {dream.summary}
            </p>
          </section>

          {/* Bağlama Göre Değişen Yorumlar */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-goldAccent mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" /> Bağlama Göre Değişen Yorumlar
            </h3>
            <div className="grid gap-3">
              {dream.contextVariations.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-goldAccent/20 bg-white/80 dark:bg-nightBg/60"
                >
                  <p className="font-semibold text-sm text-emeraldDeep dark:text-goldLight mb-1">
                    • {item.context}
                  </p>
                  <p className="text-sm text-emeraldDeep/80 dark:text-creamBg/80">{item.meaning}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Klasik İslam Kaynakları ve Âlim Yorumları */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-goldAccent mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Klasik İslam Kaynaklarındaki Yaklaşımlar
            </h3>
            <div className="space-y-3">
              {dream.scholarInterpretations.map((scholar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-emeraldDeep/15 dark:border-goldAccent/25 bg-emeraldDeep/[0.03] dark:bg-white/[0.03]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-bold text-emeraldDeep dark:text-goldLight">
                        {scholar.scholar}
                      </h4>
                      <p className="text-xs text-emeraldDeep/65 dark:text-creamBg/65">
                        Eser: <span className="italic">{scholar.workTitle}</span> ({scholar.sectionOrNote})
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                        scholar.verificationStatus === 'verified'
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {scholar.verificationStatus === 'verified'
                        ? 'Kaynak Eser Özeti'
                        : 'Geleneksel Atıf (İhtiyatlı)'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-emeraldDeep/85 dark:text-creamBg/85">
                    {scholar.interpretation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* İlişkili Semboller */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-goldAccent mb-2">
              İlişkili Semboller
            </h3>
            <div className="flex flex-wrap gap-2">
              {dream.relatedSymbols.map((sym) => (
                <button
                  key={sym}
                  onClick={() => {
                    onClose();
                    onSearchSymbol(sym);
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium border border-goldAccent/30 hover:bg-goldAccent/15 text-emeraldDeep dark:text-goldLight transition"
                >
                  {sym}
                </button>
              ))}
            </div>
          </section>

          {/* İslami Hassasiyet ve Kaynak Notu */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3 text-xs text-emeraldDeep/85 dark:text-creamBg/85">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">Tabir İlkesi ve Kaynak Notu</p>
              <p>{dream.verificationNote} Rüyalar kesin gelecek bilgisi değildir ve dinî hüküm kaynağı oluşturmaz.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
