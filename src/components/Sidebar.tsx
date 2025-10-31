import { NavLink } from 'react-router-dom';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'safety', label: 'Safety & LOTO' },
  { id: 'blend', label: 'Blend Room' },
  { id: 'extruder', label: 'Extruder' },
  { id: 'oven', label: 'Oven / Dryer' },
  { id: 'qc', label: 'Quality Checks' },
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar" aria-label="Binder navigation">
      <div className="side-title">Sections</div>
      <ul className="side-list">
        {sections.map((s) => (
          <li key={s.id}>
            <NavLink
              to={`/binder?section=${s.id}`}
              className={({ isActive }) => 'side-link' + (isActive ? ' active' : '')}
            >
              {s.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}