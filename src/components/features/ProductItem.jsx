export function ProductItem({ product, onAdd, disabled }) {
  return (
    <div className="producto-item">
      <span>
        {product.nombre} - ${product.precio.toLocaleString()} (stock:{' '}
        <span className="stock-display">{product.stock}</span>)
      </span>
      <button
        className="btn-agregar"
        onClick={onAdd}
        disabled={disabled}
      >
        Agregar
      </button>
    </div>
  );
}
