import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './Hero.css';

export default function Hero() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          {user ? (
            <>
              <p className="hero-eyebrow">Welcome back, {user.name.split(' ')[0]} 👋</p>
              <h1 className="hero-title">Ready to shop?</h1>
              <p className="hero-desc">Your cart and wishlist are right where you left them.</p>
            </>
          ) : (
            <>
              <p className="hero-eyebrow">One store. Everything.</p>
              <h1 className="hero-title">
                Shop smarter<br />at <span className="gradient-text">Bazaario</span>
              </h1>
              <p className="hero-desc">Fashion, electronics, books, jewellery — sorted properly so you find what you actually need.</p>
              <div className="hero-actions">
                <Link to="/signup" className="btn btn-primary">Get started</Link>
                <Link to="/login" className="btn btn-ghost">Log in</Link>
              </div>
            </>
          )}
        </div>

        <div className="hero-badges">
          <div className="hero-badge">
            <span className="badge-icon">🚚</span>
            <span>Free delivery</span>
          </div>
          <div className="hero-badge">
            <span className="badge-icon">🔒</span>
            <span>Secure checkout</span>
          </div>
          <div className="hero-badge">
            <span className="badge-icon">↩️</span>
            <span>Easy returns</span>
          </div>
        </div>
      </div>
    </section>
  );
}
