import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import './Navbar.css';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5) return 'Good night';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Good night';
}

export default function Navbar() {
  const { user, logout, deleteAccount } = useAuth();
  const { cartCount, setDrawerOpen, flashId } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [flash, setFlash] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function onClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    if (!flashId) return;
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 650);
    return () => clearTimeout(t);
  }, [flashId]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-mark">B</span>
          <span className="gradient-text logo-text">azaario</span>
        </Link>

        <div className="navbar-greeting">{getGreeting()}{user ? `, ${user.name.split(' ')[0]}` : ''}</div>

        <div className="navbar-right">
          <div className="profile-wrap" ref={menuRef}>
            <button className="icon-btn" onClick={() => setMenuOpen((o) => !o)} aria-label="Account menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                <path d="M4 20c1.5-4 4.7-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              {!user && <span className="notif-dot" />}
              <svg className={`chev ${menuOpen ? 'chev-open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {menuOpen && (
              <div className="dropdown">
                {!user ? (
                  <>
                    <div className="dropdown-hint">You're not signed in yet</div>
                    <Link to="/login" className="dropdown-item" onClick={() => setMenuOpen(false)}>Log in</Link>
                    <Link to="/signup" className="dropdown-item" onClick={() => setMenuOpen(false)}>Sign up</Link>
                  </>
                ) : (
                  <>
                    <div className="dropdown-hint">Signed in as<br /><strong>{user.email}</strong></div>
                    {user.isAdmin && (
                      <Link to="/admin" className="dropdown-item" onClick={() => setMenuOpen(false)}>Admin panel</Link>
                    )}
                    <button className="dropdown-item" onClick={() => { logout(); setMenuOpen(false); navigate('/'); }}>
                      Log out
                    </button>
                    <button
                      className="dropdown-item dropdown-danger"
                      onClick={() => {
                        if (confirm('Delete your account? This cannot be undone.')) {
                          deleteAccount();
                          setMenuOpen(false);
                          navigate('/');
                        }
                      }}
                    >
                      Delete my account
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          <button className={`icon-btn cart-btn ${flash ? 'cart-flash' : ''}`} onClick={() => setDrawerOpen(true)} aria-label="Open cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" />
              <circle cx="17" cy="20" r="1.4" fill="currentColor" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
