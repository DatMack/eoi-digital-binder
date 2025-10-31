import { Link, NavLink } from 'react-router-dom';

interface Props {
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
  showSidebarToggle?: boolean;
}

export default function Header({
  isSidebarOpen = true,
  onToggleSidebar,
  showSidebarToggle = true,
}: Props) {
  return (
    <header className="app-header">
      <div className="left">
        {showSidebarToggle && (
          <button
            className="sidebar-toggle"
            aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            aria-pressed={!isSidebarOpen}
            onClick={onToggleSidebar}
          >
            <span className="toggle-bar" />
            <span className="toggle-bar" />
            <span className="toggle-bar" />
          </button>
        )}
        <Link to="/" className="brand">
          <span className="brand-mark">EOI</span> Digital Binder
        </Link>
      </div>
      <nav className="top-nav" aria-label="Primary">
        <NavLink
          to="/"
          end
          className={({ isActive }) => 'top-link' + (isActive ? ' active' : '')}
        >
          Home
        </NavLink>
        <NavLink
          to="/binder"
          className={({ isActive }) => 'top-link' + (isActive ? ' active' : '')}
        >
          Binder
        </NavLink>
      </nav>
    </header>
  );
}