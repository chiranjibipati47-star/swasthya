import { useState, type FormEvent } from 'react';
import { tryUnlock } from '../lib/lock';

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (await tryUnlock(pw)) onUnlock();
    else setError(true);
  }
  return (
    <main className="lock">
      <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="lock-logo" />
      <h1>Swasthya</h1>
      <p className="muted">Health information you can check.</p>
      <form onSubmit={submit} className="lock-form">
        <label htmlFor="pw" className="sr-only">Password</label>
        <input id="pw" type="password" placeholder="Password" value={pw} autoFocus
          onChange={(e) => { setPw(e.target.value); setError(false); }} />
        <button type="submit" className="btn">Open</button>
      </form>
      {error && <p className="lock-error">That password isn't right. Try again.</p>}
    </main>
  );
}
