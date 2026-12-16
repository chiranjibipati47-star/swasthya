import { Link, useSearchParams } from 'react-router-dom';
import { categories, diseases, getCategory } from '../lib/content';

export function Diseases() {
  const [params, setParams] = useSearchParams();
  const active = params.get('category');
  const list = active ? diseases.filter((d) => d.category === active) : diseases;
  return (
    <main className="page">
      <h1>Diseases</h1>
      <div className="filter-row" role="tablist">
        <button className={`pill ${!active ? 'on' : ''}`} onClick={() => setParams({})}>All</button>
        {categories.map((c) => (
          <button key={c.id} className={`pill ${active === c.id ? 'on' : ''}`} onClick={() => setParams({ category: c.id })}>
            {c.emoji} {c.name}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="muted">No diseases in this category yet. They're coming in a later batch.</p>}
      <ul className="list">
        {list.map((d) => (
          <li key={d.id}>
            <Link to={`/diseases/${d.id}`} className="row">
              <span className="row-emoji">{getCategory(d.category)?.emoji}</span>
              <span className="row-body"><strong>{d.name}</strong><span className="muted small">{d.summary}</span></span>
              <span className="chev">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
