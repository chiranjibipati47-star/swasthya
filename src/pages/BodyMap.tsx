import { Link, useSearchParams } from 'react-router-dom';
import { BodyFigure, type View } from '../components/BodyFigure';
import { diseasesForOrgan, getOrgan, getOrganPage, organs } from '../lib/content';

/** Which organs can be tapped on each side of the body. */
const ON_VIEW: Record<View, string[]> = {
  front: ['brain', 'eyes', 'thyroid', 'lungs', 'heart', 'liver', 'stomach', 'pancreas', 'intestines', 'blood-vessels', 'skin'],
  back: ['brain', 'lungs', 'kidneys', 'bones', 'muscles', 'skin'],
};

const names = Object.fromEntries(organs.map((o) => [o.id, o.name]));

export function BodyMap() {
  const [params, setParams] = useSearchParams();
  const view: View = params.get('view') === 'back' ? 'back' : 'front';
  const selected = params.get('organ');
  const organ = selected ? getOrgan(selected) : undefined;
  const related = organ ? diseasesForOrgan(organ.id) : [];

  const update = (v: View, o: string | null) => setParams(o ? { view: v, organ: o } : { view: v }, { replace: true });
  const select = (id: string) => {
    const v = ON_VIEW[view].includes(id) ? view : (Object.keys(ON_VIEW) as View[]).find((k) => ON_VIEW[k].includes(id)) ?? view;
    update(v, selected === id ? null : id);
  };

  return (
    <main className="page bodymap">
      <div className="bodymap-head">
        <h1>Body Map</h1>
        <div className="segmented" role="tablist" aria-label="View">
          {(['front', 'back'] as View[]).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} className={view === v ? 'on' : ''}
              onClick={() => update(v, selected && ON_VIEW[v].includes(selected) ? selected : null)}>
              {v === 'front' ? 'Front' : 'Back'}
            </button>
          ))}
        </div>
      </div>

      <div className="figure-wrap" onClick={() => selected && update(view, null)}>
        <div key={view} className="figure-flip">
          <BodyFigure view={view} selected={selected} onSelect={select} names={names} />
        </div>
        {organ && <span className="figure-label">{organ.name}</span>}
      </div>

      <div className="organ-card card" aria-live="polite">
        {organ ? (
          <>
            <div className="organ-card-text">
              <strong>{organ.emoji} {organ.name}</strong>
              <span className="muted small">{getOrganPage(organ.id)?.summary}</span>
              {related.length > 0 && <span className="muted small">{related.length} related disease{related.length > 1 ? 's' : ''}</span>}
            </div>
            <Link to={`/organs/${organ.id}`} className="btn">Open ›</Link>
          </>
        ) : (
          <span className="muted">Tap an organ to highlight it. Tap the body itself for skin.</span>
        )}
      </div>

      <h2 className="section-title">Or pick from the list</h2>
      <div className="chips-lg">
        {organs.map((o) => (
          <button key={o.id} className={`pill ${selected === o.id ? 'on' : ''}`} onClick={() => select(o.id)}
            disabled={!ON_VIEW.front.includes(o.id) && !ON_VIEW.back.includes(o.id)}>
            {o.emoji} {o.name}
          </button>
        ))}
      </div>
      <p className="muted small">Original illustration made for Swasthya. Shapes are simplified and not to scale.</p>
    </main>
  );
}
