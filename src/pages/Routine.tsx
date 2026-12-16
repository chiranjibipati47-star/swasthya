import { useSearchParams } from 'react-router-dom';
import { routine } from '../lib/content';
import { SourceChips } from '../components/SourceChips';
import { LastReviewed } from '../components/Safety';

const TABS = [
  { id: 'all', label: 'Everyone' },
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
] as const;
type Tab = (typeof TABS)[number]['id'];

export function RoutinePage() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('for');
  const tab: Tab = raw === 'men' || raw === 'women' ? raw : 'all';
  return (
    <main className="page">
      <section className="beauty-hero">
        <h1>Daily routine</h1>
        <p>{routine.intro}</p>
      </section>
      <div className="tabs-pill" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''}
            onClick={() => setParams(t.id === 'all' ? {} : { for: t.id }, { replace: true })}>{t.label}</button>
        ))}
      </div>
      {tab !== 'all' && <p className="muted small">Showing the routine for everyone, plus extra steps for {tab}, marked with a tag.</p>}
      <LastReviewed date={routine.lastReviewed} />
      <ol className="timeline">
        {routine.blocks.map((b) => {
          const items = b.items.filter((i) => !i.audience || i.audience === tab);
          if (!items.length) return null;
          return (
            <li key={b.id} className="tl-block">
              <span className="tl-dot" aria-hidden="true">{b.emoji}</span>
              <div className="card tl-card">
                <p className="eyebrow">{b.time}</p>
                <h2>{b.title}</h2>
                <ul className="facts bulleted">
                  {items.map((f, i) => (
                    <li key={i} className={f.audience ? 'for-you' : ''}>
                      {f.audience && <span className="tag">{f.audience === 'men' ? 'For men' : 'For women'}</span>}
                      <span>{f.text.replace(/^(Men|Women): /, '')}</span>
                      <SourceChips ids={f.sources} needsSource={f.needsSource} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="muted small">This routine is general advice for healthy adults. If you're pregnant, older, or have a health condition, ask your doctor what is right for you.</p>
    </main>
  );
}
