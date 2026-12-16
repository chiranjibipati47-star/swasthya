// Shared helper: reads every content file from /content.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(readFileSync(join(ROOT, 'content', p), 'utf8'));

export function loadContent() {
  const diseases = readdirSync(join(ROOT, 'content', 'diseases'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({ file: `content/diseases/${f}`, data: read(`diseases/${f}`) }));
  const organPages = read('organs/index.json').organs.map((o) => ({
    file: `content/organs/${o.id}.json`,
    data: read(`organs/${o.id}.json`),
  }));
  const beauty = readdirSync(join(ROOT, 'content', 'beauty'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({ file: `content/beauty/${f}`, data: read(`beauty/${f}`) }));
  return {
    organPages,
    beauty,
    routine: read('routine.json'),
    sources: read('sources.json').sources,
    categories: read('categories.json').categories,
    organs: read('organs/index.json').organs,
    diseases,
  };
}

// Publishers we accept. Add new ones only if they are trusted health bodies.
export const TRUSTED_PUBLISHERS = [
  'MedlinePlus', 'NIH', 'PubMed', 'WHO', 'CDC', 'NHS', 'Mayo Clinic', 'Cleveland Clinic',
  'ICMR', 'MoHFW', 'Govt of India', 'Peer-reviewed journal',
];
