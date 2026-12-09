import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Menu from '../Menu/Menu';
import Logo from '../Logo/Logo';
import { useTheme } from '../../context/theme-context';
import './Header.scss';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const { pathname } = useLocation();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  // Закрываем мобильное меню при смене маршрута
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  // Блокируем скролл страницы и закрываем меню по Escape, когда оно открыто
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="header__inner container">
        <div className="header__logo">
          <Logo onClick={closeMenu} />
        </div>

        {/* Заменили внешний <nav> на <div>, чтобы избежать вложенного <nav> внутри <Menu /> */}
        <div className={`header__menu-wrapper ${isMenuOpen ? 'is-open' : ''}`}>
          <Menu onItemClick={closeMenu} />
        </div>

        <div className="header__actions">
          <button
            type="button"
            className={`header__theme-toggle ${isDarkMode ? 'is-dark' : ''}`}
            onClick={toggleTheme}
            aria-label={isDarkMode ? 'Включить светлую тему' : 'Включить тёмную тему'}
          >
            <span className="theme-icon" aria-hidden="true">
              {isDarkMode ? '🌙' : '☀️'}
            </span>
          </button>

          <button
            type="button"
            className={`header__burger ${isMenuOpen ? 'is-open' : ''}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

