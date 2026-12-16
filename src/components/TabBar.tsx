import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/', label: 'Home', icon: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z' },
  { to: '/body', label: 'Body Map', icon: 'M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-5 8h10l-1 6h-2l-1 6h-2l-1-6H8z' },
  { to: '/diseases', label: 'Diseases', icon: 'M5 4h11l3 3v13H5zM9 11h6M12 8v6M9 17h6' },
  { to: '/beauty', label: 'Beauty', icon: 'M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4zM18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z' },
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
