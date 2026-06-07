export function CartSummary({ cart, total, onRemove, onClear }) {
  return (
    <>
      <h4>📍 Tu carrito</h4>
      <ul id="lista-carrito">
        {cart.length === 0 ? (
          <li style={{ color: '#94A3B8' }}>Carrito vacío</li>
        ) : (
          cart.map((item, idx) => (
            <li key={item.id}>
              {item.nombre} x{item.cantidad} - $
              {(item.precio * item.cantidad).toLocaleString()}
              <button
                className="eliminar-item"
                onClick={() => onRemove(item)}
                style={{
                  background: '#f97316',
                  border: 'none',
                  color: 'white',
                  borderRadius: '1rem',
                  padding: '2px 8px',
                  marginLeft: '8px',
                }}
              >
                X
              </button>
            </li>
          ))
        )}
      </ul>
      <div id="total-carrito">Total: ${total.toLocaleString()}</div>
      {cart.length > 0 && (
        <button
          id="vaciar-carrito"
          onClick={onClear}
          style={{
            background: '#EF4444',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '2rem',
            marginTop: '1rem',
            cursor: 'pointer',
            color: 'white',
          }}
        >
          Vaciar carrito
        </button>
      )}
    </>
  );
}
