// Checks that all content follows the rules. Runs before every build.
// Fails if any fact has no source (unless it is flagged "needsSource": true).
import { loadContent, TRUSTED_PUBLISHERS } from './load-content.mjs';

const { sources, categories, organs, diseases, organPages, beauty, routine } = loadContent();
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
    // Emergency signs may be empty when our sources list none. We never invent them.
    if (!Array.isArray(facts) || (facts.length === 0 && sec !== 'emergency')) { errors.push(`${file}: section "${sec}" is empty`); continue; }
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

// Beauty topics
const BEAUTY_SECTIONS = ['steps', 'avoid', 'whenToSeeDoctor'];
for (const { file, data: b } of beauty) {
  if (!file.endsWith(`/${b.id}.json`)) errors.push(`${file}: file name must match id "${b.id}"`);
  if (!b.title || !b.summary) errors.push(`${file}: needs a title and summary`);
  if (!isDate(b.lastReviewed)) errors.push(`${file}: lastReviewed must be YYYY-MM-DD`);
  for (const r of b.related ?? []) if (!diseaseIds.has(r)) errors.push(`${file}: related disease "${r}" does not exist`);
  for (const sec of BEAUTY_SECTIONS) {
    const facts = b.sections?.[sec];
    if (!Array.isArray(facts) || (facts.length === 0 && sec === 'steps')) { errors.push(`${file}: section "${sec}" is empty`); continue; }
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

// Daily routine
if (!isDate(routine.lastReviewed)) errors.push('content/routine.json: lastReviewed must be YYYY-MM-DD');
for (const b of routine.blocks ?? []) {
  if (!b.items?.length) errors.push(`content/routine.json: block "${b.id}" is empty`);
  (b.items ?? []).forEach((f, i) => {
    const where = `content/routine.json: ${b.id}[${i}]`;
    if (!f.text) errors.push(`${where}: missing text`);
    if (f.audience && !['men', 'women'].includes(f.audience)) errors.push(`${where}: audience must be "men" or "women"`);
    const ids = f.sources ?? [];
    if (ids.length === 0 && !f.needsSource) errors.push(`${where}: no source. Add one, or set "needsSource": true`);
    if (f.needsSource) { needsSource++; warnings.push(`${where}: flagged "needs source"`); }
    for (const id of ids) {
      if (!sourceIds.has(id)) errors.push(`${where}: source "${id}" is not in sources.json`);
      used.add(id);
    }
  });
}

for (const id of sourceIds) if (!used.has(id)) warnings.push(`sources.json: "${id}" is not used by any fact`);

for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`\nContent check failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Content OK: ${diseases.length} diseases, ${organPages.length} organ pages, ${beauty.length} beauty topics, ${sources.length} sources, ${needsSource} fact(s) flagged "needs source".`);
