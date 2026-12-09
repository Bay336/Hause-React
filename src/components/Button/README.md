В Button.jsx стоит добавить поддержку пропа to из react-router-dom, чтобы один и тот же компонент умел рендерить обычную кнопку (<button>), внешнюю ссылку (<a>) и внутреннюю SPA-ссылку (<Link>), не нарушая семантику HTML.

Обновлённый код Button.jsx

jsx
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
Используйте код с осторожностью.

Как теперь удобно использовать Button во всём проекте

• Для внутренних переходов (в Home.jsx, Projects.jsx, Excursion.jsx):jsx
<Button to="/catalog" className="home__wrapper-btn button--transparent">
  <span>Выбрать проект дома</span>
  <span className="btn-arrow" aria-hidden="true"> →</span>
</Button>
Используйте код с осторожностью.

• Для внешних ссылок (например, телефон или WhatsApp):jsx
<Button href="tel:+74951204567">Позвонить нам</Button>
Используйте код с осторожностью.
• Для действий на странице и отправки форм:jsx
<Button type="submit">Отправить заявку</Button>
Используйте код с осторожностью.

Что именно улучшено

• Полиморфность (to / href / button): Теперь не нужно выбирать между <Link className="button"> и <Button> — компонент сам подставляет нужный тег без вложенности <a> внутри <button>.
• Безопасная передача пропсов: Атрибут type="button" гарантированно не попадёт в тег <a> или <Link>, а проп state из React Router корректно пробросится в <Link> через ...restProps.
