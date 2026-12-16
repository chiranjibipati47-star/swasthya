import { beautyTopics, diseases } from './content';
import type { BeautyTopic, Disease } from './types';

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Smooths over common spelling differences in Hindi words typed in English
 * letters, e.g. "khoon"/"khun", "bawaseer"/"bavasir", "dama"/"damma".
 */
function phonetic(word: string): string {
  return word
    .replace(/ee|ii/g, 'i')
    .replace(/oo|uu/g, 'u')
    .replace(/aa/g, 'a')
    .replace(/w/g, 'v')
    .replace(/ph/g, 'f')
    .replace(/([bcdgjkpt])h/g, '$1')
    .replace(/sh/g, 's')
    .replace(/z/g, 'j')
    .replace(/(.)\1+/g, '$1');
}

/** Number of single-letter edits (insert, delete, change, swap) between two words. */
function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** How far the typed word is from the closest word in the text, or Infinity if none is close. */
function fuzzyWordScore(typed: string, text: string): number {
  if (typed.length < 3) return Infinity;
  const t = phonetic(typed);
  const allowed = t.length <= 3 ? 0 : t.length <= 4 ? 1 : t.length <= 7 ? 2 : 3;
  let best = Infinity;
  for (const w of norm(text).split(' ')) {
    if (w.length < 3) continue;
    const p = phonetic(w);
    if (p === t || p.startsWith(t)) return 0;
    // Also compare with the start of longer words, so "diabet" finds "diabetes".
    if (p.length > t.length && editDistance(t, p.slice(0, t.length)) <= Math.min(1, allowed)) best = Math.min(best, 1);
    if (Math.abs(p.length - t.length) > allowed) continue;
    const dist = editDistance(t, p);
    if (dist <= allowed) best = Math.min(best, dist);
  }
  return best;
}

/** Total distance of all typed words from the text, or Infinity if any word is not close. */
function fuzzyScore(words: string[], text: string): number {
  return words.reduce((sum, w) => sum + fuzzyWordScore(w, text), 0);
}

export interface SearchResult {
  disease: Disease;
  /** Why it matched, shown under the name. */
  reason: string;
}

export function search(query: string): { byName: SearchResult[]; bySymptom: SearchResult[]; close: SearchResult[] } {
  const q = norm(query);
  if (q.length < 2) return { byName: [], bySymptom: [], close: [] };
  const byName: SearchResult[] = [];
  const bySymptom: SearchResult[] = [];
  const close: (SearchResult & { score: number })[] = [];
  const words = q.split(' ').filter((w) => w.length >= 3);
  for (const d of diseases) {
    const names = [d.name, ...d.aliases];
    const nameHit = names.find((n) => norm(n).includes(q));
    if (nameHit) {
      byName.push({ disease: d, reason: norm(nameHit) === norm(d.name) ? d.summary : `Also called "${nameHit}"` });
      continue;
    }
    const symptomTexts = [...d.symptomTags, ...d.sections.symptoms.map((f) => f.text), ...d.sections.emergency.map((f) => f.text)];
    const hit = symptomTexts.find((t) => norm(t).includes(q));
    if (hit) {
      bySymptom.push({ disease: d, reason: `Symptom: ${hit}` });
      continue;
    }
    // No exact match: look for names or symptoms spelled a little differently.
    if (words.length === 0) continue;
    const best = (texts: string[]) =>
      texts.map((t) => ({ t, score: fuzzyScore(words, t) })).sort((a, b) => a.score - b.score)[0];
    const name = best(names);
    if (name && name.score < Infinity) {
      close.push({ disease: d, score: name.score, reason: norm(name.t) === norm(d.name) ? d.summary : `Also called "${name.t}"` });
      continue;
    }
    const symptom = best(d.symptomTags);
    // Symptoms rank just after names with the same spelling distance.
    if (symptom && symptom.score < Infinity) close.push({ disease: d, score: symptom.score + 0.5, reason: `Symptom: ${symptom.t}` });
  }
  // Only suggest other spellings when nothing matched exactly.
  if (byName.length || bySymptom.length) return { byName, bySymptom, close: [] };
  close.sort((a, b) => a.score - b.score);
  const bestScore = close[0]?.score ?? 0;
  // Keep only the closest spellings, so one typo doesn't pull in unrelated diseases.
  const kept = close.filter((c) => c.score <= bestScore + 0.5).map(({ disease, reason }) => ({ disease, reason }));
  return { byName, bySymptom, close: kept };
}

/** Symptom tags across all diseases, most common first, for quick-tap chips. */
export function popularSymptoms(limit = 12): string[] {
  const counts = new Map<string, number>();
  for (const d of diseases) for (const t of d.symptomTags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit).map(([t]) => t);
}

/** Beauty topics whose title or keywords match the search, including close spellings. */
export function searchBeauty(query: string): { topics: BeautyTopic[]; exact: boolean } {
  const q = norm(query);
  if (q.length < 2) return { topics: [], exact: false };
  const words = q.split(' ').filter((w) => w.length >= 3);
  const texts = (t: BeautyTopic) => [t.title, ...t.keywords];
  const exact = beautyTopics.filter((t) => texts(t).some((x) => norm(x).includes(q)));
  if (exact.length || !words.length) return { topics: exact, exact: exact.length > 0 };
  return { topics: beautyTopics.filter((t) => texts(t).some((x) => fuzzyScore(words, x) < Infinity)), exact: false };
}
