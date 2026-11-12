import { createContext, useContext, useEffect, useState } from 'react';

const THEMES = ['escuro', 'claro', 'pokemon'];
const DEFAULT_THEME = 'escuro';
const ThemeContext = createContext(null);

function readSavedTheme() {
  try {
    const saved = localStorage.getItem('theme');
    return THEMES.includes(saved) ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* sem storage */ }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, themes: THEMES, changeTheme: setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  return ctx;
}