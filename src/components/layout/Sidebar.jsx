import {
  LuHeartPulse,
  LuHistory,
  LuLayoutDashboard,
  LuSquarePen,
  LuUserRound,
} from 'react-icons/lu';
import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LuLayoutDashboard },
  { to: '/log', label: 'Log entry', icon: LuSquarePen },
  { to: '/history', label: 'History', icon: LuHistory },
  { to: '/profile', label: 'Profile', icon: LuUserRound },
];

export default function Sidebar() {
  return (
    <header className="sidebar">
      <Link to="/" className="brand">
        <span className="brand-mark">
          <LuHeartPulse aria-hidden="true" />
        </span>
        <span className="brand-name">Health Tracker</span>
      </Link>

      <nav className="nav" aria-label="Main">
        <ul className="nav-list">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className="nav-link">
                <Icon className="nav-icon" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <ThemeToggle />
    </header>
  );
}
