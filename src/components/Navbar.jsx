import { Link, NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
  color: isActive ? '#00f0ff' : '#fff',
  textDecoration: 'none',
  padding: '6px 10px',
  borderRadius: 8,
  background: isActive ? 'rgba(0,240,255,.1)' : 'transparent',
});

export default function Navbar() {
  return (
    <nav style={{ background: '#2b2b2b', borderBottom: '1px solid #444' }}>
      <div
        className="nav-inner"
        style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, maxWidth: 1100, margin: '0 auto' }}
      >
        <Link to="/" style={{ color: '#00f0ff', fontWeight: 700, textDecoration: 'none', fontSize: 18 }}>
          Efe Pole Estudio
        </Link>

        <NavLink to="/" style={linkStyle}>Catálogo</NavLink>
        <NavLink to="/categoria/pole-sport" style={linkStyle}>Pole Sport</NavLink>
        <NavLink to="/categoria/pole-flow" style={linkStyle}>Pole Flow</NavLink>
        <NavLink to="/categoria/exotic-flow" style={linkStyle}>Exotic Flow</NavLink>

        <div style={{ marginLeft: 'auto', color: '#fff', opacity: .8 }}>🛒</div>
      </div>
    </nav>
  );
}

