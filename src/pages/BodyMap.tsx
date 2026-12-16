import { Link } from 'react-router-dom';

export function BodyMap() {
  return (
    <main className="page">
      <h1>Body Map</h1>
      <div className="card section coming center">
        <div className="big-emoji">🧍</div>
        <h2>Coming in the next step</h2>
        <p className="muted">You'll be able to tap an organ on a front and back drawing of the body to open its page.</p>
        <Link to="/organs" className="btn">Browse organs for now</Link>
      </div>
    </main>
  );
}
