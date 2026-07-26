import { createContext, useContext, useEffect, useState } from 'react';
import { readJSON, writeJSON, KEYS } from '../utils/storage';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const email = user?.email || null;
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setWishlist(readJSON(KEYS.WISHLIST(email), []));
  }, [email]);

  useEffect(() => writeJSON(KEYS.WISHLIST(email), wishlist), [wishlist, email]);

  function toggleWishlist(product) {
    setWishlist((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  }

  function isWishlisted(id) {
    return wishlist.some((p) => p.id === id);
  }

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
