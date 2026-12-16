import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { applyTheme, getTheme, type Theme } from '../lib/theme';

const next: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' };
const icon: Record<Theme, string> = { system: '🌗', light: '☀️', dark: '🌙' };

export function Header() {
  const [theme, setTheme] = useState<Theme>(getTheme());
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => { applyTheme(theme); }, [theme]);
  const showBack = pathname.split('/').filter(Boolean).length > 1;

  return (
    <header className="header">
      {showBack ? (
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Back">‹</button>
      ) : (
        <Link to="/" className="brand"><img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" />Swasthya</Link>
      )}
      <div className="header-actions">
      <Link to="/about" className="icon-btn" aria-label="About and disclaimer">ⓘ</Link>
      <button className="icon-btn" onClick={() => setTheme(next[theme])} aria-label={`Theme: ${theme}. Tap to change.`} title={`Theme: ${theme}`}>
        {icon[theme]}
      </button>
      </div>
    </header>
  );
}
