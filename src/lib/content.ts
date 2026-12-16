// All health content comes from the JSON files in /content.
// Nothing medical is written inside the screens themselves.
import type { BeautyTopic, Routine, Category, Disease, Organ, OrganPage, Safety, Source } from './types';
import sourcesFile from '../../content/sources.json';
import categoriesFile from '../../content/categories.json';
import organsFile from '../../content/organs/index.json';
import safetyFile from '../../content/safety.json';
import routineFile from '../../content/routine.json';
export const routine = routineFile as Routine;

const diseaseFiles = import.meta.glob<Disease>('../../content/diseases/*.json', { eager: true, import: 'default' });

const organFiles = import.meta.glob<OrganPage>(['../../content/organs/*.json', '!../../content/organs/index.json'], { eager: true, import: 'default' });
const organPages = new Map(Object.values(organFiles).map((o) => [o.id, o]));
export const getOrganPage = (id: string) => organPages.get(id);

const beautyFiles = import.meta.glob<BeautyTopic>('../../content/beauty/*.json', { eager: true, import: 'default' });
export const beautyTopics: BeautyTopic[] = Object.values(beautyFiles).sort((a, b) => a.order - b.order);
export const getBeautyTopic = (id: string) => beautyTopics.find((t) => t.id === id);

export const diseases: Disease[] = Object.values(diseaseFiles).sort((a, b) => a.name.localeCompare(b.name));
export const categories = categoriesFile.categories as Category[];
export const organs = organsFile.organs as Organ[];
export const safety = safetyFile as Safety;

const sourceMap = new Map((sourcesFile.sources as Source[]).map((s) => [s.id, s]));

export const sourceCount = sourceMap.size;
export const getSource = (id: string) => sourceMap.get(id);
export const getDisease = (id: string) => diseases.find((d) => d.id === id);
export const getOrgan = (id: string) => organs.find((o) => o.id === id);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const diseasesForOrgan = (organId: string) => diseases.filter((d) => d.organs.includes(organId));
export const diseasesInCategory = (catId: string) => diseases.filter((d) => d.category === catId);

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const SECTION_TITLES = {
  overview: 'Overview',
  symptoms: 'Common symptoms',
  emergency: 'Warning signs',
  causes: 'Causes and risk factors',
  prevention: 'Prevention',
  whenToSeeDoctor: 'When to see a doctor',
} as const;
