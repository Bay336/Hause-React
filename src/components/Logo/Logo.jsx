import { Link } from 'react-router-dom';
import clsx from 'clsx';
import './Logo.scss';

const Logo = ({
  className,
  shortTitle = 'ДС',
  title = 'ДомСтрой',
  onClick,
}) => {
  return (
    <Link
      to="/"
      className={clsx('logo', className)}
      title={title}
      aria-label={`${title} — на главную`}
      onClick={onClick}
    >
      <span className="logo__span" aria-hidden="true">
        {shortTitle}
      </span>
      <span className="logo__p">{title}</span>
    </Link>
  );
};

export default Logo;
