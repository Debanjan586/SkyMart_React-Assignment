import { createContext, useContext, useEffect, useState } from 'react';
import { readJSON, writeJSON, KEYS } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const users = readJSON(KEYS.USERS, []);
    if (!users.some((u) => u.email === 'adminbazaario@gmail.com')) {
      users.push({
        name: 'Admin',
        email: 'adminbazaario@gmail.com',
        password: 'admin123',
        isAdmin: true,
        createdAt: new Date().toISOString(),
      });
      writeJSON(KEYS.USERS, users);
    }

    const sessionEmail = readJSON(KEYS.SESSION, null);
    let resolvedUser = null;
    if (sessionEmail) {
      const found = users.find((u) => u.email === sessionEmail);
      if (found) {
        resolvedUser = { name: found.name, email: found.email, isAdmin: !!found.isAdmin };
        setUser(resolvedUser);
      }
    }

    const visits = readJSON(KEYS.VISITS, []);
    visits.push({
      name: resolvedUser?.name || 'Guest',
      email: resolvedUser?.email || null,
      time: new Date().toISOString(),
      device: navigator.userAgent,
      page: window.location.pathname,
    });
    writeJSON(KEYS.VISITS, visits);
  }, []);

  function signup(name, email, password) {
    const users = readJSON(KEYS.USERS, []);
    if (users.some((u) => u.email === email)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUser = { name, email, password, isAdmin: false, createdAt: new Date().toISOString() };
    users.push(newUser);
    writeJSON(KEYS.USERS, users);
    return login(email, password);
  }

  function login(email, password) {
    const users = readJSON(KEYS.USERS, []);
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { ok: false, message: 'Incorrect email or password.' };

    writeJSON(KEYS.SESSION, email);
    setUser({ name: found.name, email: found.email, isAdmin: !!found.isAdmin });

    const events = readJSON(KEYS.LOGINS, []);
    events.push({
      email: found.email,
      name: found.name,
      time: new Date().toISOString(),
      device: navigator.userAgent,
    });
    writeJSON(KEYS.LOGINS, events);

    return { ok: true };
  }

  function logout() {
    writeJSON(KEYS.SESSION, null);
    setUser(null);
  }

  function deleteAccount() {
    if (!user) return;
    const users = readJSON(KEYS.USERS, []).filter((u) => u.email !== user.email);
    writeJSON(KEYS.USERS, users);
    writeJSON(KEYS.SESSION, null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
