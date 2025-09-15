import { useEffect, useState } from 'react';
import { getProducts } from '../data/products';
import { Link } from 'react-router-dom';

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ padding: 16 }}>Cargando productos...</p>;

  return (
    <section style={{ padding: 16 }}>
      <h1>Catálogo completo</h1>
      <ul style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0 }}>
        {items.map((p) => (
          <li key={p.id} style={{ border: '1px solid #444', borderRadius: 10, padding: 12 }}>
            <h3 style={{ margin: '0 0 6px' }}>{p.name}</h3>
            <p style={{ margin: 0 }}>Categoría: {p.category}</p>
            <p style={{ margin: 0 }}>Precio: ${p.price}</p>
            <Link to={`/item/${p.id}`} style={{ color: '#00f0ff' }}>Ver detalle</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
