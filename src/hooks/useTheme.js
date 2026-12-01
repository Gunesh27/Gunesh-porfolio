import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';

/** Read the saved theme, or fall back to the visitor's system preference. */
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* localStorage can be blocked, so ignore it */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Theme state with persistence.
 * Sets `data-theme` (our CSS variables) and `data-bs-theme` (Bootstrap) on <html>.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-bs-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0A0B' : '#FAF7F6');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    // Briefly enable colour transitions so the whole page fades between themes.
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 500);
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
