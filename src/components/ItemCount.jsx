import { useState } from 'react';

export default function ItemCount({ stock = 1, initial = 1, onAdd }) {
  const [qty, setQty] = useState(initial);

  const inc = () => setQty(q => Math.min(stock, q + 1));
  const dec = () => setQty(q => Math.max(1, q - 1));

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
      <button onClick={dec}>-</button>
      <span>{qty}</span>
      <button onClick={inc}>+</button>
      <button className="btn" style={{ marginLeft: 12 }} onClick={() => onAdd?.(qty)}>
        Agregar al carrito
      </button>
    </div>
  );
}


