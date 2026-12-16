export type Theme = 'light' | 'dark' | 'system';
const KEY = 'swasthya-theme';

export function getTheme(): Theme {
  return (localStorage.getItem(KEY) as Theme) || 'system';
}

export function applyTheme(t: Theme) {
  localStorage.setItem(KEY, t);
  const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
