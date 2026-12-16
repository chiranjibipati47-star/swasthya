import { Link, useParams } from 'react-router-dom';
import { FactList } from '../components/FactList';
import { LastReviewed } from '../components/Safety';
import { diseasesForOrgan, getOrgan, getOrganPage, organs } from '../lib/content';

const SECTIONS = [
  { key: 'function', title: 'What it does' },
  { key: 'care', title: 'How to take care of it' },
  { key: 'harms', title: 'What harms it' },
] as const;

const BACK_VIEW = ['kidneys', 'bones', 'muscles'];

export function Organs() {
  return (
    <main className="page">
      <h1>Organs</h1>
      <p className="muted">How each part of your body works and how to look after it.</p>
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
  const page = getOrganPage(id);
  if (!o || !page) return <main className="page"><p>Organ not found. <Link to="/organs">See all organs</Link></p></main>;
  const related = diseasesForOrgan(o.id);
  const view = BACK_VIEW.includes(o.id) ? 'back' : 'front';
  return (
    <main className="page article" key={o.id}>
      <p className="eyebrow">Organ</p>
      <h1>{o.emoji} {o.name}</h1>
      <p className="lead">{page.summary}</p>
      <LastReviewed date={page.lastReviewed} />
      <Link to={`/body?view=${view}&organ=${o.id}`} className="pill">🧍 Show on body map</Link>

      {SECTIONS.map(({ key, title }) => (
        <section key={key} className="card section">
          <h2>{title}</h2>
          <FactList facts={page.sections[key]} />
        </section>
      ))}

      <section className="card section">
        <h2>Related diseases</h2>
        {related.length === 0 ? <p className="muted">None added yet. More diseases are coming in batches.</p> : (
          <div className="chips-lg">{related.map((d) => <Link key={d.id} to={`/diseases/${d.id}`} className="pill">{d.name}</Link>)}</div>
        )}
      </section>
      <p className="muted small">This page is for learning only. Please see a doctor for advice about your own health.</p>
    </main>
  );
}
