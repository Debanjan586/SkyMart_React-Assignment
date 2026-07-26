import { createContext, useContext, useEffect, useState } from 'react';
import { readJSON, writeJSON, KEYS } from '../utils/storage';

const DEFAULT_THEME = {
  color1: '#609fa7',
  color2: '#3a6eae',
  color3: '#62a4ad',
  angle: 100,
  accent: '#fbc363',
  textColor: '#1C1917',
  bgColor: '#fcfcf9',
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => readJSON(KEYS.THEME, DEFAULT_THEME));

  useEffect(() => {
    writeJSON(KEYS.THEME, theme);
    const root = document.documentElement;
    root.style.setProperty('--gradient', `linear-gradient(${theme.angle}deg, ${theme.color1}, ${theme.color2}, ${theme.color3})`);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--text', theme.textColor);
    root.style.setProperty('--bg', theme.bgColor);
  }, [theme]);

  function updateTheme(patch) {
    setTheme((prev) => ({ ...prev, ...patch }));
  }

  function resetTheme() {
    setTheme(DEFAULT_THEME);
  }

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
