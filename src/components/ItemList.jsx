import ItemCard from './ItemCard';

export default function ItemList({ items }) {
  if (!items?.length) return <p>No hay productos para mostrar.</p>;
  return (
    <ul className="grid" style={{ listStyle: 'none', padding: 0 }}>
      {items.map((p) => (
        <li key={p.id}>
          <ItemCard item={p} />
        </li>
      ))}
    </ul>
  );
}

