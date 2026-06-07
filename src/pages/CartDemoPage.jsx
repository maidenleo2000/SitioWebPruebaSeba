import { useCart } from '../features/cart/hooks/useCart';
import { useProducts } from '../features/cart/hooks/useProducts';
import { ProductItem } from '../components/features/ProductItem';
import { CartSummary } from '../components/features/CartSummary';
import { ShippingSelector } from '../components/features/ShippingSelector';

export function CartDemoPage() {
  const { cart, addToCart, removeFromCart, clearCart, updateShipping, total } =
    useCart();
  const { products, decrementStock, incrementStock } = useProducts();

  const handleAddToCart = (product) => {
    if (product.stock > 0) {
      addToCart(product);
      decrementStock(product.id);
    }
  };

  const handleRemoveFromCart = (item) => {
    removeFromCart(item.id);
    incrementStock(item.id, item.cantidad);
  };

  const handleClearCart = () => {
    cart.forEach((item) => {
      incrementStock(item.id, item.cantidad);
    });
    clearCart();
  };

  return (
    <section className="demo-carrito">
      <div className="container">
        <div className="demo-box">
          <h3>🛒 Demo interactiva: Carrito + Stock + Mercado Envíos</h3>
          <p>
            Simulador real de cómo funcionará tu tienda online. Probá agregar
            productos, controlamos el stock y calculamos el envío.
          </p>

          <div id="productos-demo">
            {products.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                onAdd={() => handleAddToCart(product)}
                disabled={product.stock === 0}
              />
            ))}
          </div>

          <hr />

          <CartSummary
            cart={cart}
            total={total}
            onRemove={handleRemoveFromCart}
            onClear={handleClearCart}
          />

          <ShippingSelector onChange={updateShipping} />
        </div>
      </div>
    </section>
  );
}
