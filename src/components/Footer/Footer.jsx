import { Link } from 'react-router-dom';
import { MAIN_MENU_ITEMS, FOOTER_DATA } from '../../data/navigationData';
import './Footer.scss';

const Footer = () => {
  const { brand, navTitle, contacts, copyrightText } = FOOTER_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__grid">
          <div className="footer__about">
            <Link to="/" className="footer__logo">
              {brand.name}
            </Link>
            <p className="footer__description">{brand.description}</p>
          </div>

          <nav className="footer__nav" aria-label="Навигация в подвале">
            <h4 className="footer__title">{navTitle}</h4>
            <ul className="footer__nav-list">
              {MAIN_MENU_ITEMS.map(({ label, href }) => (
                <li className="footer__nav-item" key={href}>
                  <Link className="footer__nav-link" to={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contacts">
            <h4 className="footer__title">{contacts.title}</h4>
            <a className="footer__phone" href={contacts.phoneHref}>
              {contacts.phoneDisplay}
            </a>
            <p className="footer__schedule">{contacts.schedule}</p>
          </div>
        </div>

        <hr className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
