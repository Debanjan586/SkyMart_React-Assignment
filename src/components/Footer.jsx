import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-logo">
            <span className="logo-mark">B</span>
            <span className="gradient-text">azaario</span>
          </div>
          <p className="footer-tagline">Everything for your day, categorised properly.</p>
        </div>

        <div className="footer-cols">
          <div>
            <h5>Shop</h5>
            <p>Fashion</p>
            <p>Electronics</p>
            <p>Books & Study</p>
          </div>
          <div>
            <h5>Account</h5>
            <p>Orders</p>
            <p>Wishlist</p>
            <p>Cart</p>
          </div>
          <div>
            <h5>Company</h5>
            <p>About (demo)</p>
            <p>Support (demo)</p>
          </div>
        </div>
      </div>
      <p className="footer-bottom">Built with the FakeStore API — for demo purposes only.</p>
    </footer>
  );
}
