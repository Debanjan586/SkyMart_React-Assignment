import { useCart } from '../context/CartContext.jsx';
import './CartDrawer.css';

export default function CartDrawer() {
  const { cart, saved, drawerOpen, setDrawerOpen, updateQty, removeFromCart, saveForLater, moveBackToCart, placeOrder } = useCart();

  if (!drawerOpen) return null;

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <>
      <div className="overlay" onClick={() => setDrawerOpen(false)} />
      <aside className="cart-drawer">
        <div className="cart-drawer-header">
          <h3>Your Cart</h3>
          <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close cart">✕</button>
        </div>

        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <p className="empty-note">Your cart is empty. Go find something you like!</p>
          ) : (
            cart.map((item) => (
              <div className="cart-line" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-line-info">
                  <p className="cart-line-title">{item.title}</p>
                  <p className="cart-line-price">${item.price.toFixed(2)}</p>
                  <div className="cart-line-controls">
                    <div className="qty-stepper small">
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <button className="link-btn" onClick={() => saveForLater(item.id)}>Save for later</button>
                    <button className="link-btn danger" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}

          {saved.length > 0 && (
            <div className="saved-section">
              <h4>Saved for later</h4>
              {saved.map((item) => (
                <div className="cart-line" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-line-info">
                    <p className="cart-line-title">{item.title}</p>
                    <p className="cart-line-price">${item.price.toFixed(2)}</p>
                    <button className="link-btn" onClick={() => moveBackToCart(item.id)}>Move to cart</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
            <button className="btn btn-primary checkout-btn" onClick={() => placeOrder(cart)}>
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
