import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ItemCard from '../components/ItemCard';

export default function ItemListContainer({ greeting = 'Catálogo' }) {
  const { catId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simula fetch async con filtro por categoría
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const result = catId ? PRODUCTS.filter(p => p.category === catId) : PRODUCTS;
      setItems(result);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [catId]);

  return (
    <main className="container">
      <h2>{catId ? `Categoría: ${catId}` : greeting}</h2>

      {loading && <p>Cargando…</p>}

      {!loading && items.length === 0 && (
        <p>No hay productos para esta categoría.</p>
      )}

      {!loading && items.length > 0 && (
        <div className="grid">
          {items.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </main>
  );
}

