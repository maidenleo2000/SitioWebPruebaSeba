export function ShippingSelector({ onChange }) {
  return (
    <div style={{ marginTop: '1rem' }}>
      <label>📦 Calcular envío (Mercado Envíos simulado): </label>
      <select
        id="tipo-envio"
        onChange={(e) => onChange(parseInt(e.target.value))}
      >
        <option value="0">Retiro local (gratis)</option>
        <option value="800">CABA y GBA - $800</option>
        <option value="1500">Interior - $1500</option>
      </select>
    </div>
  );
}
