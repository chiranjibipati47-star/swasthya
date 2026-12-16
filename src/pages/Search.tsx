import { Link, useSearchParams } from 'react-router-dom';
import { popularSymptoms, search, type SearchResult } from '../lib/search';

function Results({ title, items }: { title: string; items: SearchResult[] }) {
  if (!items.length) return null;
  return (
    <>
      <h2 className="section-title">{title}</h2>
      <ul className="list">
        {items.map(({ disease, reason }) => (
          <li key={disease.id}>
            <Link to={`/diseases/${disease.id}`} className="row">
              <span className="row-body"><strong>{disease.name}</strong><span className="muted small">{reason}</span></span>
              <span className="chev">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const { byName, bySymptom, close } = search(q);
  const set = (v: string) => setParams(v ? { q: v } : {}, { replace: true });
  return (
    <main className="page">
      <h1>Search</h1>
      <input className="search-input" type="search" autoFocus placeholder="Disease or symptom, e.g. thirst" value={q} onChange={(e) => set(e.target.value)} />
      {q.trim().length < 2 ? (
        <>
          <h2 className="section-title">Search by symptom</h2>
          <div className="chips-lg">{popularSymptoms().map((s) => <button key={s} className="pill" onClick={() => set(s)}>{s}</button>)}</div>
        </>
      ) : (
        <>
          <Results title="Diseases" items={byName} />
          <Results title="Matching symptoms" items={bySymptom} />
          <Results title={byName.length || bySymptom.length ? 'Similar spellings' : `Did you mean…`} items={close} />
          {!byName.length && !bySymptom.length && !close.length && <p className="muted">Nothing found for "{q}". More diseases are being added.</p>}
        </>
      )}
      <p className="muted small">Search results are not a diagnosis. Many conditions share the same symptoms.</p>
    </main>
  );
}
