import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then(setItem)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ padding: 16 }}>Cargando detalle...</p>;
  if (!item) return <p style={{ padding: 16 }}>Producto no encontrado.</p>;

  return (
    <section style={{ padding: 16 }}>
      <h1>{item.name}</h1>
      <p>Categoría: {item.category}</p>
      <p>Precio: ${item.price}</p>
      <p>Stock: {item.stock}</p>

      {/* mini ItemCount (recomendación de la consigna) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
        <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
        <span>{qty}</span>
        <button onClick={() => setQty((q) => Math.min(item.stock, q + 1))}>+</button>
        <button style={{ marginLeft: 12, background: '#00f0ff', borderRadius: 8, padding: '6px 10px' }}>
          Agregar al carrito
        </button>
      </div>
    </section>
  );
}
