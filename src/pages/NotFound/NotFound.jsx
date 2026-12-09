import { Link } from 'react-router-dom';
import { NOT_FOUND_DATA } from '../../data/notFoundData';
import './NotFound.scss';

const NotFound = () => {
  const { code, title, description, actions } = NOT_FOUND_DATA;

  return (
    <section className="not-found">
      <div className="not-found__container container">
        <span className="not-found__code" aria-hidden="true">
          {code}
        </span>
        <h1 className="not-found__title">{title}</h1>
        <p className="not-found__description">{description}</p>

        <div className="not-found__actions">
          {actions.map(({ to, label, variant }) => (
            <Link
              key={to}
              to={to}
              className={`button ${
                variant === 'transparent' ? 'button--transparent' : 'btn--primary'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NotFound;

