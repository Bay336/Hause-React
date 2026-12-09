import { useState, useEffect, useCallback, useMemo } from 'react';
import { ThemeContext } from './theme-context';

const THEME_STORAGE_KEY = 'theme';
const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
};

const getInitialTheme = () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === THEMES.DARK) return true;
    if (savedTheme === THEMES.LIGHT) return false;
  } catch {
    // Игнорируем ошибку, если localStorage заблокирован настройками браузера
  }

  // Если пользователь не выбирал тему ранее — подстраиваемся под настройки ОС
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    const currentTheme = isDarkMode ? THEMES.DARK : THEMES.LIGHT;
    const oppositeTheme = isDarkMode ? THEMES.LIGHT : THEMES.DARK;

    document.body.classList.add(`${currentTheme}-theme`);
    document.body.classList.remove(`${oppositeTheme}-theme`);
    document.documentElement.style.colorScheme = currentTheme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch {
      // Игнорируем ошибку записи
    }
  }, [isDarkMode]);

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  const contextValue = useMemo(
    () => ({ isDarkMode, toggleTheme }),
    [isDarkMode, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

