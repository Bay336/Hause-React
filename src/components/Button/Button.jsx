
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import './Button.scss';

export default function Button({
  className,
  type = 'button',
  href,
  to,
  children,
  ...restProps
}) {
  const classes = clsx('button', className);

  // 1. Внутренняя навигация через React Router
  if (to !== undefined) {
    return (
      <Link to={to} className={classes} {...restProps}>
        {children}
      </Link>
    );
  }

  // 2. Внешняя ссылка или якорь
  if (href !== undefined) {
    return (
      <a href={href} className={classes} {...restProps}>
        {children}
      </a>
    );
  }

  // 3. Обычная HTML-кнопка
  return (
    <button type={type} className={classes} {...restProps}>
      {children}
    </button>
  );
}
