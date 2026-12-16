// Checks that all content follows the rules. Runs before every build.
// Fails if any fact has no source (unless it is flagged "needsSource": true).
import { loadContent, TRUSTED_PUBLISHERS } from './load-content.mjs';

const { sources, categories, organs, diseases, organPages } = loadContent();
const errors = [];
const warnings = [];
const sourceIds = new Set();
const used = new Set();
const SECTIONS = ['overview', 'symptoms', 'emergency', 'causes', 'prevention', 'whenToSeeDoctor'];
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d));

for (const s of sources) {
  if (sourceIds.has(s.id)) errors.push(`sources.json: duplicate id "${s.id}"`);
  sourceIds.add(s.id);
  if (!TRUSTED_PUBLISHERS.includes(s.publisher)) errors.push(`sources.json: "${s.id}" publisher "${s.publisher}" is not on the trusted list`);
  if (!s.title || !s.url) errors.push(`sources.json: "${s.id}" needs a title and url`);
  if (s.url && !s.url.startsWith('https://')) errors.push(`sources.json: "${s.id}" url must start with https://`);
  if (s.kind === 'pubmed' && !/^\d+$/.test(s.pmid ?? '')) errors.push(`sources.json: "${s.id}" is a PubMed source but has no valid pmid`);
  if (!isDate(s.checked)) errors.push(`sources.json: "${s.id}" needs a "checked" date (YYYY-MM-DD)`);
}

const catIds = new Set(categories.map((c) => c.id));
const organIds = new Set(organs.map((o) => o.id));
const diseaseIds = new Set(diseases.map((d) => d.data.id));
let needsSource = 0;

for (const { file, data: d } of diseases) {
  if (!file.endsWith(`/${d.id}.json`)) errors.push(`${file}: file name must match id "${d.id}"`);
  if (!d.name) errors.push(`${file}: missing name`);
  if (!catIds.has(d.category)) errors.push(`${file}: unknown category "${d.category}"`);
  if (!isDate(d.lastReviewed)) errors.push(`${file}: lastReviewed must be YYYY-MM-DD`);
  for (const o of d.organs ?? []) if (!organIds.has(o)) errors.push(`${file}: unknown organ "${o}"`);
  for (const r of d.related ?? []) if (!diseaseIds.has(r)) errors.push(`${file}: related disease "${r}" does not exist`);
  for (const sec of SECTIONS) {
    const facts = d.sections?.[sec];
    if (!Array.isArray(facts) || facts.length === 0) { errors.push(`${file}: section "${sec}" is empty`); continue; }
    facts.forEach((f, i) => {
      const where = `${file}: ${sec}[${i}]`;
      if (!f.text) errors.push(`${where}: missing text`);
      const ids = f.sources ?? [];
      if (ids.length === 0 && !f.needsSource) errors.push(`${where}: no source. Add one, or set "needsSource": true`);
      if (f.needsSource) { needsSource++; warnings.push(`${where}: flagged "needs source"`); }
      for (const id of ids) {
        if (!sourceIds.has(id)) errors.push(`${where}: source "${id}" is not in sources.json`);
        used.add(id);
      }
    });
  }
}
// Safety notes (emergency number) also need sources.
const safety = JSON.parse((await import('node:fs')).readFileSync(new URL('../content/safety.json', import.meta.url), 'utf8'));
if (!safety.emergencyFact?.sources?.length) errors.push('content/safety.json: emergencyFact needs a source');
for (const id of safety.emergencyFact?.sources ?? []) {
  if (!sourceIds.has(id)) errors.push(`content/safety.json: source "${id}" is not in sources.json`);
  used.add(id);
}

// Organ pages
const ORGAN_SECTIONS = ['function', 'care', 'harms'];
for (const { file, data: o } of organPages) {
  if (!isDate(o.lastReviewed)) errors.push(`${file}: lastReviewed must be YYYY-MM-DD`);
  if (!o.summary) errors.push(`${file}: missing summary`);
  for (const sec of ORGAN_SECTIONS) {
    const facts = o.sections?.[sec];
    if (!Array.isArray(facts) || facts.length === 0) { errors.push(`${file}: section "${sec}" is empty`); continue; }
    facts.forEach((f, i) => {
      const where = `${file}: ${sec}[${i}]`;
      if (!f.text) errors.push(`${where}: missing text`);
      const ids = f.sources ?? [];
      if (ids.length === 0 && !f.needsSource) errors.push(`${where}: no source. Add one, or set "needsSource": true`);
      if (f.needsSource) { needsSource++; warnings.push(`${where}: flagged "needs source"`); }
      for (const id of ids) {
        if (!sourceIds.has(id)) errors.push(`${where}: source "${id}" is not in sources.json`);
        used.add(id);
      }
    });
  }
}

for (const id of sourceIds) if (!used.has(id)) warnings.push(`sources.json: "${id}" is not used by any fact`);

for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`\nContent check failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Content OK: ${diseases.length} diseases, ${organPages.length} organ pages, ${sources.length} sources, ${needsSource} fact(s) flagged "needs source".`);
