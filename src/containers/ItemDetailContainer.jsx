import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ItemDetail from '../components/ItemDetail';

export default function ItemDetailContainer() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simula fetch de un producto por id
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const found = PRODUCTS.find(p => p.id === id) || null;
      setItem(found);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  return (
    <main className="container">
      {loading && <p>Cargando…</p>}
      {!loading && !item && <p>Producto no encontrado.</p>}
      {!loading && item && <ItemDetail item={item} />}
    </main>
  );
}


