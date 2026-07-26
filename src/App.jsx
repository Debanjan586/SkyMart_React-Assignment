import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import OrderPlacedModal from './components/OrderPlacedModal.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Admin from './pages/Admin.jsx';
import { useCart } from './context/CartContext.jsx';

export default function App() {
  const { drawerOpen, lastOrder } = useCart();

  return (
    <div className={drawerOpen ? 'no-scroll' : ''}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      {lastOrder && <OrderPlacedModal />}
    </div>
  );
}
