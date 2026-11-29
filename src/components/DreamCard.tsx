import React from 'react';
import { Heart, BookOpen, CheckCircle2, Info } from 'lucide-react';
import { DreamEntry } from '../types/dream';
import { DREAM_CATEGORIES } from '../data/categories';

interface DreamCardProps {
  dream: DreamEntry;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (dream: DreamEntry) => void;
}

export const DreamCard: React.FC<DreamCardProps> = ({
  dream,
  isFavorite,
  onToggleFavorite,
  onSelect,
}) => {
  const category = DREAM_CATEGORIES.find((c) => c.id === dream.categoryId);
  const hasVerified = dream.scholarInterpretations.some((s) => s.verificationStatus === 'verified');

  return (
    <div
      onClick={() => onSelect(dream)}
      className="group cursor-pointer rounded-2xl border border-goldAccent/25 bg-creamCard dark:bg-nightCard p-5 shadow-sm hover:shadow-md hover:border-goldAccent transition flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emeraldDeep/10 text-emeraldDeep dark:bg-goldAccent/15 dark:text-goldLight">
            {category?.name || 'Genel'}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(dream.id);
            }}
            aria-label="Favorilere ekle"
            className={`p-2 rounded-full transition ${
              isFavorite
                ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                : 'text-emeraldDeep/40 dark:text-creamBg/40 hover:bg-goldAccent/10'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <h3 className="font-serif text-xl font-bold text-emeraldDeep dark:text-goldLight group-hover:text-emeraldRich dark:group-hover:text-white transition mb-2">
          Rüyada {dream.title}
        </h3>

        <p className="text-sm text-emeraldDeep/80 dark:text-creamBg/75 line-clamp-3 leading-relaxed">
          {dream.summary}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-goldAccent/15 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1 text-emeraldRich dark:text-goldLight/90 font-medium">
          {hasVerified ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Klasik Kaynak Özeti
            </>
          ) : (
            <>
              <Info className="w-3.5 h-3.5 text-amber-600" />
              Geleneksel Atıf
            </>
          )}
        </span>
        <span className="inline-flex items-center gap-1 text-goldAccent font-semibold">
          Tabiri Oku <BookOpen className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
};
