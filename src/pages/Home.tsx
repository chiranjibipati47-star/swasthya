import { Link } from 'react-router-dom';
import { categories, diseases, diseasesInCategory } from '../lib/content';

export function Home() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Namaste 🙏</h1>
        <p>Learn about common health conditions and your body. Every fact shows where it comes from.</p>
        <Link to="/search" className="search-fake">🔍 Search a disease or symptom</Link>
      </section>

      <p className="emergency-strip">🚨 In an emergency, go to the nearest hospital right away.</p>

      <div className="grid-2">
        <Link to="/body" className="card card-link"><span className="card-emoji">🧍</span><strong>Body Map</strong><span className="muted small">Tap an organ</span></Link>
        <Link to="/organs" className="card card-link"><span className="card-emoji">🫀</span><strong>Organs</strong><span className="muted small">How they work</span></Link>
      </div>
      <Link to="/beauty" className="card card-link card-wide"><span className="card-emoji">✨</span><span className="row-body"><strong>Beauty & self-care</strong><span className="muted small">Skin, hair, teeth, sleep and more</span></span><span className="chev">›</span></Link>

      <h2 className="section-title">Diseases by category</h2>
      <div className="cat-list">
        {categories.map((c) => {
          const count = diseasesInCategory(c.id).length;
          return (
            <Link key={c.id} to={`/diseases?category=${c.id}`} className={`cat ${count ? '' : 'cat-empty'}`}>
              <span>{c.emoji}</span>{c.name}<span className="muted small">{count || 'soon'}</span>
            </Link>
          );
        })}
      </div>
      <p className="muted small center">{diseases.length} diseases so far. More are added in batches.</p>
    </main>
  );
}
