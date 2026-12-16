import { safety } from '../lib/content';
import { lock } from '../lib/lock';
import { BUILD_ID } from '../lib/update';

export function About() {
  return (
    <main className="page article">
      <h1>About Swasthya</h1>
      <section className="card section disclaimer-card">
        <h2>⚕️ Medical disclaimer</h2>
        <p>{safety.disclaimer}</p>
      </section>
      <section className="card section">
        <h2>Where the information comes from</h2>
        <p>Every fact has at least one source from a trusted health body: WHO, NHS, MedlinePlus and NIH/PubMed, CDC, Mayo Clinic, Cleveland Clinic, ICMR, India's health ministry, or peer-reviewed journals. Tap a source chip to open it.</p>
        <p>Links are tested automatically every week. If something can't be verified, it is marked <span className="chip chip-warn">Needs source</span> instead of guessing.</p>
      </section>
      <section className="card section">
        <h2>Image credits</h2>
        <p>The body map is an original illustration made for Swasthya. No outside images are used.</p>
      </section>
      <section className="card section">
        <h2>Privacy</h2>
        <p>Swasthya stores no personal data. It only remembers your light or dark setting and that you unlocked it, on this device.</p>
        <button className="btn btn-quiet" onClick={() => { lock(); location.reload(); }}>Lock the app</button>
      </section>
      <p className="muted small">App version: {new Date(BUILD_ID).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })} IST</p>
    </main>
  );
}
