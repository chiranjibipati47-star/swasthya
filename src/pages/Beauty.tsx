import { Link, useParams, useSearchParams } from 'react-router-dom';
import { beautyTopics, getBeautyTopic, getDisease } from '../lib/content';
import { FactList } from '../components/FactList';
import { LastReviewed } from '../components/Safety';

export function Beauty() {
  const [params, setParams] = useSearchParams();
  const forMen = params.get('for') === 'men';
  const topics = beautyTopics.filter((t) => (forMen ? t.audience === 'men' : t.audience !== 'men'));
  return (
    <main className="page">
      <section className="beauty-hero">
        <h1>Beauty & self-care</h1>
        <p>Practical, sourced steps for your skin, hair, teeth and body.</p>
      </section>
      <div className="tabs-pill" role="tablist">
        <button role="tab" aria-selected={!forMen} className={!forMen ? 'on' : ''} onClick={() => setParams({}, { replace: true })}>Everyone</button>
        <button role="tab" aria-selected={forMen} className={forMen ? 'on' : ''} onClick={() => setParams({ for: 'men' }, { replace: true })}>For men</button>
      </div>
      <div className="topic-grid">
        {topics.map((t) => (
          <Link key={t.id} to={`/beauty/${t.id}`} className="card topic">
            <span className="bubble">{t.emoji}</span>
            <strong>{t.title}</strong>
            <span className="muted small">{t.summary}</span>
          </Link>
        ))}
      </div>
      <p className="muted small">Looking after yourself is about health, not about fitting one idea of beauty.</p>
    </main>
  );
}

const SECTIONS = [
  { key: 'steps', title: '✅ What you can do' },
  { key: 'avoid', title: '🚫 What to avoid' },
  { key: 'whenToSeeDoctor', title: '🩺 When to see a doctor' },
] as const;

export function BeautyPage() {
  const { id = '' } = useParams();
  const t = getBeautyTopic(id);
  if (!t) return <main className="page"><p>Topic not found. <Link to="/beauty">See all beauty topics</Link></p></main>;
  const related = t.related.map(getDisease).filter((d) => d !== undefined);
  return (
    <main className="page article" key={t.id}>
      <p className="eyebrow"><Link to={t.audience === 'men' ? '/beauty?for=men' : '/beauty'}>Beauty & self-care{t.audience === 'men' ? ' · For men' : ''}</Link></p>
      <h1>{t.emoji} {t.title}</h1>
      <p className="lead">{t.summary}</p>
      <LastReviewed date={t.lastReviewed} />
      {SECTIONS.map(({ key, title }) => t.sections[key].length > 0 && (
        <section key={key} className="card section">
          <h2>{title}</h2>
          <FactList facts={t.sections[key]} />
        </section>
      ))}
      {related.length > 0 && (
        <section className="card section">
          <h2>Related health conditions</h2>
          <div className="chips-lg">{related.map((d) => <Link key={d.id} to={`/diseases/${d.id}`} className="pill">{d.name}</Link>)}</div>
        </section>
      )}
      <p className="muted small">This page is for learning only. Please see a doctor or pharmacist for advice about your own health.</p>
    </main>
  );
}
