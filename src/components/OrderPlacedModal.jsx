import { useCart } from '../context/CartContext.jsx';
import './OrderPlacedModal.css';

export default function OrderPlacedModal() {
  const { lastOrder, clearLastOrder, setDrawerOpen } = useCart();
  if (!lastOrder) return null;

  return (
    <>
      <div className="overlay" onClick={clearLastOrder} />
      <div className="order-modal">
        <div className="order-check">✓</div>
        <h3>Order placed (demo)</h3>
        <p>Order <strong>{lastOrder.id}</strong> for ${lastOrder.total.toFixed(2)} is confirmed.</p>
        <p className="order-note">This is a demo checkout — no real payment was made.</p>
        <button
          className="btn btn-primary"
          onClick={() => {
            clearLastOrder();
            setDrawerOpen(false);
          }}
        >
          Continue shopping
        </button>
      </div>
    </>
  );
}
