import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { readJSON, KEYS } from '../utils/storage.js';
import { getCategoryList } from '../utils/api.js';
import { parseDevice } from '../utils/device.js';
import './Admin.css';

export default function Admin() {
  const { user } = useAuth();
  const { theme, updateTheme, resetTheme } = useTheme();
  const [categories, setCategories] = useState(readJSON(KEYS.CATEGORIES, getCategoryList()));
  const [tab, setTab] = useState('users');

  if (!user || !user.isAdmin) {
    return (
      <div className="admin-denied container">
        <h2>Admin access only</h2>
        <p>Log in with an admin account to view this page.</p>
        <Link to="/login" className="btn btn-primary">Go to login</Link>
      </div>
    );
  }

  const users = readJSON(KEYS.USERS, []);
  const logins = readJSON(KEYS.LOGINS, []).slice().reverse();
  const visits = readJSON(KEYS.VISITS, []).slice().reverse();

  function saveCategories(next) {
    setCategories(next);
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(next));
  }

  function updateCategory(idx, patch) {
    const next = categories.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    saveCategories(next);
  }

  return (
    <div className="admin-page container">
      <h1 className="gradient-text">Admin panel</h1>
      <p className="admin-sub">Signed in as {user.email}</p>

      <div className="admin-tabs">
        <button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}>Users</button>
        <button className={tab === 'visitors' ? 'active' : ''} onClick={() => setTab('visitors')}>Visitors</button>
        <button className={tab === 'logins' ? 'active' : ''} onClick={() => setTab('logins')}>Login history</button>
        <button className={tab === 'theme' ? 'active' : ''} onClick={() => setTab('theme')}>Theme</button>
        <button className={tab === 'categories' ? 'active' : ''} onClick={() => setTab('categories')}>Categories</button>
      </div>

      {tab === 'users' && (
        <div className="admin-panel">
          <h3>Registered users ({users.length})</h3>
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Admin</th><th>Created</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.email}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.isAdmin ? 'Yes' : 'No'}</td>
                  <td>{new Date(u.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'visitors' && (
        <div className="admin-panel">
          <h3>Site visitors ({visits.length})</h3>
          <p className="admin-hint">Every page load is logged here, whether the visitor is signed in or just browsing.</p>
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Date & time</th><th>Page</th><th>Device</th></tr>
            </thead>
            <tbody>
              {visits.map((v, i) => (
                <tr key={i}>
                  <td>{v.name}</td>
                  <td>{v.email || '—'}</td>
                  <td>{new Date(v.time).toLocaleString()}</td>
                  <td>{v.page || '/'}</td>
                  <td>{parseDevice(v.device)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'logins' && (
        <div className="admin-panel">
          <h3>Login history ({logins.length})</h3>
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Date & time</th><th>Device</th></tr>
            </thead>
            <tbody>
              {logins.map((l, i) => (
                <tr key={i}>
                  <td>{l.name}</td>
                  <td>{l.email}</td>
                  <td>{new Date(l.time).toLocaleString()}</td>
                  <td>{parseDevice(l.device)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'theme' && (
        <div className="admin-panel">
          <h3>Storefront theme</h3>
          <p className="admin-hint">Changes apply live across the whole site.</p>

          <div className="theme-controls">
            <label>
              Gradient color 1
              <input type="color" value={theme.color1} onChange={(e) => updateTheme({ color1: e.target.value })} />
            </label>
            <label>
              Gradient color 2
              <input type="color" value={theme.color2} onChange={(e) => updateTheme({ color2: e.target.value })} />
            </label>
            <label>
              Gradient color 3
              <input type="color" value={theme.color3} onChange={(e) => updateTheme({ color3: e.target.value })} />
            </label>
            <label>
              Accent color
              <input type="color" value={theme.accent} onChange={(e) => updateTheme({ accent: e.target.value })} />
            </label>
            <label>
              Text color
              <input type="color" value={theme.textColor} onChange={(e) => updateTheme({ textColor: e.target.value })} />
            </label>
            <label>
              Background color
              <input type="color" value={theme.bgColor} onChange={(e) => updateTheme({ bgColor: e.target.value })} />
            </label>
          </div>

          <div className="direction-controls">
            <span className="direction-label">Gradient direction</span>
            <div className="direction-presets">
              <button className="btn btn-ghost" onClick={() => updateTheme({ angle: 90 })}>Horizontal</button>
              <button className="btn btn-ghost" onClick={() => updateTheme({ angle: 180 })}>Vertical</button>
              <button className="btn btn-ghost" onClick={() => updateTheme({ angle: 135 })}>Diagonal</button>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={theme.angle}
              onChange={(e) => updateTheme({ angle: Number(e.target.value) })}
              className="angle-slider"
            />
            <span className="angle-value">{theme.angle}°</span>
          </div>

          <div className="theme-preview gradient-bg">Live preview</div>
          <button className="btn btn-ghost" onClick={resetTheme}>Reset to default</button>
        </div>
      )}

      {tab === 'categories' && (
        <div className="admin-panel">
          <h3>Categories shown on the storefront</h3>
          {categories.map((c, i) => (
            <div className="category-edit-row" key={c.key}>
              <input value={c.icon} onChange={(e) => updateCategory(i, { icon: e.target.value })} className="icon-input" />
              <input value={c.label} onChange={(e) => updateCategory(i, { label: e.target.value })} className="label-input" />
              <span className="key-tag">{c.key}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
