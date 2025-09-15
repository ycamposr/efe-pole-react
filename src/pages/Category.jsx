import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProducts } from '../data/products';

export default function Category() {
  const { catId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts(catId)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [catId]);

  if (loading) return <p style={{ padding: 16 }}>Cargando {catId}...</p>;

  return (
    <section style={{ padding: 16 }}>
      <h1>Categoria: {catId}</h1>
      {items.length === 0 && <p>No hay productos en esta categoría.</p>}
      <ul style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0 }}>
        {items.map((p) => (
          <li key={p.id} style={{ border: '1px solid #444', borderRadius: 10, padding: 12 }}>
            <h3 style={{ margin: '0 0 6px' }}>{p.name}</h3>
            <p style={{ margin: 0 }}>Precio: ${p.price}</p>
            <Link to={`/item/${p.id}`} style={{ color: '#00f0ff' }}>Ver detalle</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
