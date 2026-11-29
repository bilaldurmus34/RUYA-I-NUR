import { DreamEntry } from '../types/dream';

export function normalizeTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/['’".,!?-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOP_WORDS = new Set(['ruyada', 'ruyamda', 'gormek', 'gordum', 've', 'ile', 'bir', 'ne', 'demek']);

export function searchDreams(
  dreams: DreamEntry[],
  rawQuery: string,
  categoryId?: string
): { results: DreamEntry[]; matchedTokens: string[] } {
  const normalizedQuery = normalizeTurkish(rawQuery);
  const tokens = normalizedQuery
    .split(' ')
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  let filtered = dreams;
  if (categoryId && categoryId !== 'all') {
    filtered = filtered.filter((d) => d.categoryId === categoryId);
  }

  if (!normalizedQuery) {
    return { results: filtered, matchedTokens: [] };
  }

  const scored = filtered
    .map((dream) => {
      const titleNorm = normalizeTurkish(dream.title);
      const synonymsNorm = dream.synonyms.map(normalizeTurkish);
      const summaryNorm = normalizeTurkish(dream.summary);

      let score = 0;

      if (titleNorm === normalizedQuery) score += 100;
      if (titleNorm.includes(normalizedQuery)) score += 60;
      if (synonymsNorm.some((s) => s.includes(normalizedQuery))) score += 50;

      tokens.forEach((token) => {
        const stem = token.length > 4 ? token.slice(0, token.length - 1) : token;
        if (titleNorm.includes(stem)) score += 30;
        if (synonymsNorm.some((s) => s.includes(stem))) score += 25;
        if (summaryNorm.includes(stem)) score += 10;
      });

      return { dream, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    results: scored.map((s) => s.dream),
    matchedTokens: tokens,
  };
}
