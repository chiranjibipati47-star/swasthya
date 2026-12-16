import { Link } from 'react-router-dom';
import { beautyTopics, categories, diseases, diseasesInCategory, organs, sourceCount } from '../lib/content';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function Home() {
  return (
    <main className="page">
      <section className="greet">
        <h1>{greeting()}</h1>
        <p>Learn about your body and health. Every fact shows where it comes from.</p>
        <Link to="/search" className="search-fake">🔍 Search a disease, symptom or tip</Link>
      </section>

      <div className="card stats">
        <Link to="/diseases" className="stat"><span className="dot">🩺</span><b>{diseases.length}</b><span>Diseases</span></Link>
        <Link to="/organs" className="stat"><span className="dot">🫀</span><b>{organs.length}</b><span>Organs</span></Link>
        <Link to="/beauty" className="stat"><span className="dot">✨</span><b>{beautyTopics.length}</b><span>Beauty tips</span></Link>
        <Link to="/about" className="stat"><span className="dot">📚</span><b>{sourceCount}</b><span>Sources</span></Link>
      </div>

      <h2 className="section-title">Explore</h2>
      <div className="tiles">
        <Link to="/body" className="card tile"><span className="bubble">🧍</span><strong>Body Map</strong><span className="muted small">Tap an organ</span></Link>
        <Link to="/organs" className="card tile"><span className="bubble">🫀</span><strong>Organs</strong><span className="muted small">How they work</span></Link>
        <Link to="/beauty" className="card tile"><span className="bubble">✨</span><strong>Beauty</strong><span className="muted small">Self-care steps</span></Link>
        <Link to="/routine" className="card tile"><span className="bubble">🌅</span><strong>Daily routine</strong><span className="muted small">For men and women</span></Link>
      </div>

      <p className="emergency-strip">🚨 In an emergency, go to the nearest hospital right away.</p>

      <div className="head-row">
        <h2 className="section-title">Diseases by category</h2>
        <Link to="/diseases" className="pill">See all</Link>
      </div>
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
    </main>
  );
}
