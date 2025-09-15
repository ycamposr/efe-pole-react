import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container">
      <h2>404 - Página no encontrada</h2>
      <p>Volvé al <Link to="/" style={{ color: '#00f0ff' }}>catálogo</Link>.</p>
    </main>
  );
}


