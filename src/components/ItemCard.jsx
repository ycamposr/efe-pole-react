import { Link } from 'react-router-dom';

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <img
        src={item.img}
        alt={item.name}
        style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }}
      />
      <h3 style={{ margin: '6px 0' }}>{item.name}</h3>
      <p style={{ margin: 0, color: '#c9c9c9' }}>Categoría: {item.category}</p>
      <p style={{ margin: '6px 0' }}>${item.price}</p>
      <Link to={`/item/${item.id}`} style={{ color: '#00f0ff' }}>
        Ver detalle
      </Link>
    </article>
  );
}


