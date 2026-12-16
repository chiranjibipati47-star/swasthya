# Swasthya

A health education web app (PWA) for India. **For education only. It does not diagnose or treat, and it does not replace a doctor. In an emergency, go to the nearest hospital.**

Live site: https://chiranjibipati47-star.github.io/swasthya/

## Rules for content

- All health content lives in [`content/`](content/) as JSON. Nothing medical is written in the screens.
- Every fact has at least one source. Sources are listed once in [`content/sources.json`](content/sources.json) and facts point to them by `id`.
- Only trusted publishers: WHO, NHS, MedlinePlus, NIH/PubMed, CDC, Mayo Clinic, Cleveland Clinic, ICMR, MoHFW and other Government of India health bodies, and peer-reviewed journals.
- Never guess a link, PMID, DOI or title. If a fact can't be verified yet, set `"needsSource": true` and leave `sources` empty. The app shows a yellow "Needs source" chip.

## Files

| Path | What it holds |
|---|---|
| `content/diseases/<id>.json` | One disease: overview, symptoms, emergency signs, causes, prevention, when to see a doctor |
| `content/organs/index.json` | List of organs (names and icons) |
| `content/organs/<id>.json` | One organ: what it does, how to care for it, what harms it |
| `content/beauty/<id>.json` | One beauty and self-care topic: what you can do, what to avoid, when to see a doctor |
| `content/routine.json` | Daily routine: time-of-day blocks; items can be marked for men or women |
| `content/categories.json` | Disease categories |
| `content/sources.json` | Every source, with publisher, title, URL and the date it was checked |
| `content/safety.json` | Disclaimer text |

To add a disease, copy an existing file in `content/diseases/`, rename it to the new `id`, and edit it. The build fails if any fact is missing a source.

## Checks

- `npm run validate`: checks the content rules (runs before every build).
- `npm run check-links`: tests every source and writes `link-report.md`.
  - PubMed: confirmed through the official NCBI E-utilities API (PMID exists, title and DOI match).
  - MedlinePlus health topics: confirmed in the official MedlinePlus web service.
  - Other pages: must open with a success status. Sites that block robots are listed as "check by hand", not broken.

Both run on GitHub automatically: the link check runs on every content change and every Monday. See the **Actions** tab.

## Password lock

The app opens with a password screen. GitHub Pages sites are public, so this is only a soft lock to keep casual visitors out. The app stores no personal data. To change the password, put the SHA-256 hash of the new password in `src/lib/lock.ts`.

## Tech

React + Vite + TypeScript, hosted on GitHub Pages (`.github/workflows/deploy.yml`).
