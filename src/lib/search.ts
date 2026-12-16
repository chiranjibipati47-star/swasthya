import { diseases } from './content';
import type { Disease } from './types';

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

export interface SearchResult {
  disease: Disease;
  /** Why it matched, shown under the name. */
  reason: string;
}

export function search(query: string): { byName: SearchResult[]; bySymptom: SearchResult[] } {
  const q = norm(query);
  if (q.length < 2) return { byName: [], bySymptom: [] };
  const byName: SearchResult[] = [];
  const bySymptom: SearchResult[] = [];
  for (const d of diseases) {
    const nameHit = [d.name, ...d.aliases].find((n) => norm(n).includes(q));
    if (nameHit) {
      byName.push({ disease: d, reason: norm(nameHit) === norm(d.name) ? d.summary : `Also called "${nameHit}"` });
      continue;
    }
    const symptomTexts = [...d.symptomTags, ...d.sections.symptoms.map((f) => f.text), ...d.sections.emergency.map((f) => f.text)];
    const hit = symptomTexts.find((t) => norm(t).includes(q));
    if (hit) bySymptom.push({ disease: d, reason: `Symptom: ${hit}` });
  }
  return { byName, bySymptom };
}

/** Symptom tags across all diseases, most common first, for quick-tap chips. */
export function popularSymptoms(limit = 12): string[] {
  const counts = new Map<string, number>();
  for (const d of diseases) for (const t of d.symptomTags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit).map(([t]) => t);
}
