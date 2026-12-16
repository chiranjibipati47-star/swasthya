import { Link, useParams } from 'react-router-dom';
import { FactList } from '../components/FactList';
import { EmergencyNote, LastReviewed } from '../components/Safety';
import { getCategory, getDisease, getOrgan, SECTION_TITLES } from '../lib/content';
import type { SectionKey } from '../lib/types';

const ORDER: SectionKey[] = ['overview', 'symptoms', 'causes', 'prevention', 'whenToSeeDoctor'];

export function DiseasePage() {
  const { id = '' } = useParams();
  const d = getDisease(id);
  if (!d) return <main className="page"><p>Disease not found. <Link to="/diseases">See all diseases</Link></p></main>;
  const cat = getCategory(d.category);
  return (
    <main className="page article" key={d.id}>
      <p className="eyebrow">{cat?.emoji} {cat?.name}</p>
      <h1>{d.name}</h1>
      <p className="lead">{d.summary}</p>
      <LastReviewed date={d.lastReviewed} />

      <EmergencyNote signs={d.sections.emergency} />

      {ORDER.map((key) => (
        <section key={key} className="card section">
          <h2>{SECTION_TITLES[key]}</h2>
          <FactList facts={d.sections[key]} />
        </section>
      ))}

      <section className="card section">
        <h2>Related</h2>
        <div className="chips-lg">
          {d.organs.map((o) => <Link key={o} to={`/organs/${o}`} className="pill">{getOrgan(o)?.emoji} {getOrgan(o)?.name}</Link>)}
          {d.related.map((r) => <Link key={r} to={`/diseases/${r}`} className="pill">{getDisease(r)?.name}</Link>)}
        </div>
      </section>
      <p className="muted small">This page is for learning only. Please see a doctor for advice about your own health.</p>
    </main>
  );
}
