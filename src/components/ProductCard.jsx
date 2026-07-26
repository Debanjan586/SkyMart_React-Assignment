import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addToCart, updateQty, getQty, flashId, placeOrder } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const qty = getQty(product.id);
  const wishlisted = isWishlisted(product.id);

  function requireLogin() {
    navigate('/login', { state: { from: 'shopping' } });
  }

  function handleAdd() {
    if (!user) return requireLogin();
    addToCart(product);
  }

  function handleBuyNow() {
    if (!user) return requireLogin();
    placeOrder([{ ...product, qty: qty || 1 }]);
  }

  return (
    <article className={`product-card ${flashId === product.id ? 'flash' : ''}`}>
      <button
        className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
        onClick={() => (user ? toggleWishlist(product) : requireLogin())}
        aria-label="Toggle wishlist"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'}>
          <path d="M12 20s-7-4.35-9.5-8.5C.7 8 2 4.5 5.5 4c2-.28 3.7.7 4.5 2.2C10.8 4.7 12.5 3.72 14.5 4 18 4.5 19.3 8 21.5 11.5 19 15.65 12 20 12 20Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>

      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="product-body">
        <p className="product-title" title={product.title}>{product.title}</p>
        <div className="product-rating">★ {product.rating.toFixed(1)} <span>({product.ratingCount})</span></div>
        <div className="product-price">${product.price.toFixed(2)}</div>
      </div>

      <div className="product-actions">
        {qty === 0 ? (
          <button className="btn btn-ghost add-btn" onClick={handleAdd}>Add to Cart</button>
        ) : (
          <div className="qty-stepper">
            <button onClick={() => updateQty(product.id, qty - 1)} aria-label="Decrease quantity">−</button>
            <span>{qty}</span>
            <button onClick={() => updateQty(product.id, qty + 1)} aria-label="Increase quantity">+</button>
          </div>
        )}
        <button className="btn btn-accent buy-btn" onClick={handleBuyNow}>Buy Now</button>
      </div>
    </article>
  );
}
