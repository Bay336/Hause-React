import { NavLink } from 'react-router-dom';
import { MAIN_MENU_ITEMS } from '../../data/navigationData';
import './Menu.scss';

const Menu = ({ onItemClick }) => {
  return (
    <nav className="nav" aria-label="Основная навигация">
      <ul className="nav__list">
        {MAIN_MENU_ITEMS.map(({ label, href }) => (
          <li className="nav__item" key={href}>
            <NavLink
              to={href}
              end={href === '/'}
              onClick={onItemClick}
              className={({ isActive }) =>
                isActive ? 'nav__link nav__link--active' : 'nav__link'
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;

