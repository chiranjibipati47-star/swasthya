import { Link, useParams } from 'react-router-dom';
import { diseasesForOrgan, getOrgan, organs } from '../lib/content';

export function Organs() {
  return (
    <main className="page">
      <h1>Organs</h1>
      <p className="muted">Full organ pages are being written next. You can already see related diseases.</p>
      <div className="grid-3">
        {organs.map((o) => (
          <Link key={o.id} to={`/organs/${o.id}`} className="card card-link organ">
            <span className="card-emoji">{o.emoji}</span>{o.name}
          </Link>
        ))}
      </div>
    </main>
  );
}

export function OrganPage() {
  const { id = '' } = useParams();
  const o = getOrgan(id);
  if (!o) return <main className="page"><p>Organ not found. <Link to="/organs">See all organs</Link></p></main>;
  const related = diseasesForOrgan(o.id);
  return (
    <main className="page article">
      <p className="eyebrow">Organ</p>
      <h1>{o.emoji} {o.name}</h1>
      <div className="card section coming">
        <h2>Coming soon</h2>
        <p className="muted">What the {o.name.toLowerCase()} does, how to care for it and what harms it will be added in a later step, with sources for every fact.</p>
      </div>
      <section className="card section">
        <h2>Related diseases</h2>
        {related.length === 0 ? <p className="muted">None added yet.</p> : (
          <div className="chips-lg">{related.map((d) => <Link key={d.id} to={`/diseases/${d.id}`} className="pill">{d.name}</Link>)}</div>
        )}
      </section>
    </main>
  );
}
