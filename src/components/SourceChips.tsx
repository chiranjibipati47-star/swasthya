import { useState } from 'react';
import { getSource } from '../lib/content';
import type { Source } from '../lib/types';

function Chip({ s }: { s: Source }) {
  const label = s.kind === 'pubmed' ? '📄 PubMed' : s.publisher;
  return (
    <a className="chip" href={s.url} target="_blank" rel="noopener noreferrer" title={s.title}>
      {label}
    </a>
  );
}

/** Small source pills under a fact. Two or more collapse into "Sources (n)". */
export function SourceChips({ ids, needsSource }: { ids: string[]; needsSource?: boolean }) {
  const [open, setOpen] = useState(false);
  const list = ids.map(getSource).filter((s): s is Source => Boolean(s));
  if (needsSource || list.length === 0) return <span className="chip chip-warn">Needs source</span>;
  if (list.length === 1) return <div className="chips"><Chip s={list[0]} /></div>;
  return (
    <div className="chips">
      <button type="button" className="chip chip-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        Sources ({list.length}) <span className={`caret ${open ? 'up' : ''}`}>▾</span>
      </button>
      {open && list.map((s) => <Chip key={s.id} s={s} />)}
    </div>
  );
}
