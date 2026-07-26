const KEYS = {
  USERS: 'sm_users',
  SESSION: 'sm_session',
  LOGINS: 'sm_login_events',
  VISITS: 'sm_visit_events',
  CART: (email) => `sm_cart_${email || 'guest'}`,
  SAVED: (email) => `sm_saved_${email || 'guest'}`,
  WISHLIST: (email) => `sm_wishlist_${email || 'guest'}`,
  THEME: 'sm_theme',
  CATEGORIES: 'sm_categories',
};

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export { KEYS };
