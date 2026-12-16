import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/', label: 'Home', icon: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z' },
  { to: '/body', label: 'Body Map', icon: 'M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-5 8h10l-1 6h-2l-1 6h-2l-1-6H8z' },
  { to: '/diseases', label: 'Diseases', icon: 'M5 4h11l3 3v13H5zM9 11h6M12 8v6M9 17h6' },
  { to: '/organs', label: 'Organs', icon: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z' },
  { to: '/search', label: 'Search', icon: 'M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 20 20' },
];

export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.to === '/'} className="tab">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg>
          <span>{t.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
