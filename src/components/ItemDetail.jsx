import ItemCount from './ItemCount';

export default function ItemDetail({ item }) {
  const handleAdd = (qty) => {
    // acá más adelante integrás el carrito
    alert(`Añadiste ${qty} unidad(es) de "${item.name}"`);
  };

  return (
    <article className="card" style={{ display: 'grid', gap: 12 }}>
      <img
        src={item.img}
        alt={item.name}
        style={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 10 }}
      />
      <div>
        <h1 style={{ marginBottom: 8 }}>{item.name}</h1>
        <p style={{ margin: 0, color: '#c9c9c9' }}>Categoría: {item.category}</p>
        <p style={{ margin: '6px 0' }}>Precio: ${item.price}</p>
        <p style={{ margin: '6px 0' }}>Stock: {item.stock}</p>

        <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} />
      </div>
    </article>
  );
}



