// Tests every source in content/sources.json and writes link-report.md.
//  - Web pages: opened, must answer with a success status.
//  - PubMed: checked through the official NCBI E-utilities API (esummary).
//    The PMID must exist and its title (and DOI, if given) must match ours.
//  - MedlinePlus health topics: also looked up in the official MedlinePlus
//    web service, which must list the same page.
//  - DOIs: resolved through the official doi.org handle API.
// Exit code 1 if anything is broken, so the GitHub Action turns red.
import { writeFileSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadContent, ROOT } from './load-content.mjs';

const UA = 'Mozilla/5.0 (compatible; SwasthyaLinkChecker/1.0; +https://github.com/)';
const TIMEOUT = 20000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (t) => String(t).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

async function get(url, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    return await fetch(url, { redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': UA, Accept: 'text/html,application/json,*/*' }, ...opts });
  } finally {
    clearTimeout(t);
  }
}

async function checkWeb(s) {
  let res;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      res = await get(s.url);
      break;
    } catch (e) {
      if (attempt === 2) {
        const code = e.cause?.code ?? e.name;
        // Some Indian government sites send an incomplete certificate chain.
        // Browsers fix this on their own, Node does not, so ask for a manual check.
        const certIssue = /CERT|SIGNATURE|ISSUER/i.test(code);
        if (s.mayBlockOutsideIndia && /TIMEOUT|ECONNRESET|ECONNREFUSED/.test(code))
          return { status: 'manual', note: `no answer (${code}). This site often blocks visitors outside India, and GitHub's checker runs in the US. Open it by hand to confirm` };
        return certIssue
          ? { status: 'manual', note: `certificate problem (${code}): page likely fine in a browser, open it by hand to confirm` }
          : { status: 'broken', note: `could not connect (${code})` };
      }
      await sleep(2000);
    }
  }
  if (res.ok) return { status: 'ok', note: `HTTP ${res.status}` };
  if ([401, 403, 405, 429, 503].includes(res.status)) return { status: 'manual', note: `HTTP ${res.status}: site blocked the robot, open it by hand to confirm` };
  return { status: 'broken', note: `HTTP ${res.status}` };
}

async function checkPubMed(s) {
  const url = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${encodeURIComponent(s.pmid)}&tool=swasthya-link-checker`;
  const res = await get(url);
  if (!res.ok) return { status: 'broken', note: `E-utilities HTTP ${res.status}` };
  const json = await res.json();
  const rec = json.result?.[s.pmid];
  if (!rec || rec.error) return { status: 'broken', note: `PMID ${s.pmid} not found in PubMed` };
  if (norm(rec.title) !== norm(s.title)) return { status: 'broken', note: `title mismatch. PubMed says: "${rec.title}"` };
  if (s.doi) {
    const doi = (rec.articleids ?? []).find((a) => a.idtype === 'doi')?.value;
    if (!doi || doi.toLowerCase() !== s.doi.toLowerCase()) return { status: 'broken', note: `DOI mismatch. PubMed says: ${doi ?? 'none'}` };
  }
  return { status: 'ok', note: `PMID ${s.pmid} verified via E-utilities: ${rec.source} ${rec.pubdate}` };
}

async function checkDoi(doi) {
  const res = await get(`https://doi.org/api/handles/${encodeURIComponent(doi)}`);
  const json = res.ok ? await res.json() : null;
  return json?.responseCode === 1 ? null : `DOI ${doi} does not resolve`;
}

async function checkMedlinePlusTopic(s) {
  const url = `https://wsearch.nlm.nih.gov/ws/query?db=healthTopics&retmax=20&term=${encodeURIComponent(s.title)}`;
  const res = await get(url);
  if (!res.ok) return `MedlinePlus web service HTTP ${res.status}`;
  const xml = await res.text();
  return xml.includes(`url="${s.url}"`) ? null : 'not listed in MedlinePlus official health topics data';
}

const { sources } = loadContent();
const rows = [];
for (const s of sources) {
  let r;
  try {
    if (s.kind === 'pubmed') {
      r = await checkPubMed(s);
      await sleep(400); // NCBI asks for no more than 3 requests per second
    } else {
      r = await checkWeb(s);
      if (r.status !== 'broken' && s.kind === 'medlineplus-topic') {
        const problem = await checkMedlinePlusTopic(s);
        r = problem ? { status: 'broken', note: problem } : { ...r, status: 'ok', note: `${r.note}; listed in MedlinePlus official data` };
      }
    }
    if (r.status !== 'broken' && s.doi) {
      const problem = await checkDoi(s.doi);
      if (problem) r = { status: 'broken', note: problem };
    }
  } catch (e) {
    r = { status: 'broken', note: `error: ${e.message}` };
  }
  rows.push({ s, ...r });
  console.log(`${r.status.padEnd(7)} ${s.id}  ${r.note}`);
}

const icon = { ok: '✅', manual: '⚠️', broken: '❌' };
const count = (st) => rows.filter((r) => r.status === st).length;
const md = [
  '# Source link report',
  '',
  `Checked ${rows.length} sources on ${new Date().toISOString().slice(0, 10)}: ${count('ok')} OK, ${count('manual')} need a manual check, ${count('broken')} broken.`,
  '',
  '| | Source | Publisher | Result |',
  '|---|---|---|---|',
  ...rows.map((r) => `| ${icon[r.status]} | [${r.s.title.replace(/\|/g, '/')}](${r.s.url}) \`${r.s.id}\` | ${r.s.publisher} | ${r.note.replace(/\|/g, '/')} |`),
  '',
].join('\n');
writeFileSync(join(ROOT, 'link-report.md'), md);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
console.log(`\n${count('ok')} ok, ${count('manual')} manual, ${count('broken')} broken. Report: link-report.md`);
process.exit(count('broken') ? 1 : 0);
