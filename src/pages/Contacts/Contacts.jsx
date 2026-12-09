import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../../components/Button/Button';
import {
  INITIAL_FORM_STATE,
  CONTACTS_PAGE_DATA,
  CONTACT_ITEMS,
  FAQ_DATA,
} from '../../data/contactsData';
import './Contacts.scss';

const ContactForm = () => {
  const { state } = useLocation();
  const [formData, setFormData] = useState(() => ({
    ...INITIAL_FORM_STATE,
    message: state?.prefillMessage || '',
  }));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { form } = CONTACTS_PAGE_DATA;

  // Обновляем сообщение, если пользователь перешёл с другой страницы с параметрами
  useEffect(() => {
    if (state?.prefillMessage) {
      setFormData((prev) => ({ ...prev, message: state.prefillMessage }));
    }
  }, [state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Отправка заявки:', formData);
    setIsSubmitted(true);
    setFormData(INITIAL_FORM_STATE);
  };

  if (isSubmitted) {
    return (
      <div className="contact-form-box contact-form-box--success">
        <h3>{form.successTitle}</h3>
        <p className="contact-form-box__subtitle">{form.successSubtitle}</p>
        <button
          type="button"
          className="contact-form__submit button"
          onClick={() => setIsSubmitted(false)}
        >
          {form.resetText}
        </button>
      </div>
    );
  }

  return (
    <div className="contact-form-box">
      <h3>{form.title}</h3>
      <p className="contact-form-box__subtitle">{form.subtitle}</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        {form.fields.map(({ id, name, label, type, placeholder, rows, required }) => (
          <div key={id} className="contact-form__field">
            <label htmlFor={id} className="contact-form__label">
              {label}
            </label>
            {type === 'textarea' ? (
              <textarea
                id={id}
                name={name}
                className="contact-form__textarea"
                placeholder={placeholder}
                rows={rows}
                value={formData[name]}
                onChange={handleChange}
                required={required}
              />
            ) : (
              <input
                id={id}
                type={type}
                name={name}
                className="contact-form__input"
                placeholder={placeholder}
                value={formData[name]}
                onChange={handleChange}
                required={required}
              />
            )}
          </div>
        ))}


         <Button type="submit" className="contact-form__submit">
           <span className="contact-form__submit-icon" aria-hidden="true">
             ➤
           </span>
           <span>{form.submitText}</span>
         </Button>

        <p className="contact-form__policy">{form.policyText}</p>
      </form>
    </div>
  );
};

const FaqSection = ({ items }) => {
  const { faq } = CONTACTS_PAGE_DATA;
  const [openFaqId, setOpenFaqId] = useState(faq.defaultOpenId);

  const toggleFaq = (id) => {
    setOpenFaqId((prevId) => (prevId === id ? null : id));
  };

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section className="contacts-faq container">
      <div className="contacts-faq__container">
        <header className="section-header">
          <h2>{faq.title}</h2>
          <p className="section-header__subtitle">{faq.subtitle}</p>
        </header>

        <div className="faq-list">
          {items.map(({ id, question, answer }) => {
            const isOpen = openFaqId === id;
            const panelId = `faq-panel-${id}`;

            return (
              <div
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                key={id}
              >
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(id)}
                >
                  <span className="faq-item__question">{question}</span>
                  <span className="faq-item__arrow" aria-hidden="true">
                    {isOpen ? '⌃' : '⌄'}
                  </span>
                </button>

                {isOpen && (
                  <div id={panelId} className="faq-item__content">
                    <p className="faq-item__answer">{answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const Contacts = () => {
  const { header } = CONTACTS_PAGE_DATA;

  return (
    <div className="contacts">
      <section className="contacts-header">
        <div className="container">
          <h1>{header.title}</h1>
          <p className="contacts-header__subtitle">{header.subtitle}</p>
        </div>
      </section>

      <section className="contacts-main">
        <div className="contacts-main__container container">
          <div className="contacts-info">
            {CONTACT_ITEMS.map(({ id, icon, label, href, value, note }) => (
              <article className="contact-card" key={id}>
                <div className="contact-card__icon-box">
                  <span className="contact-card__icon icon" aria-hidden="true">
                    {icon}
                  </span>
                </div>
               <div className="contact-card__body">
                  <p className="contact-card__label">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="contact-card__value contact-card__value--link"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="contact-card__value">{value}</p>
                  )}
                  <span className="contact-card__note">{note}</span>
                </div>

              </article>
            ))}
          </div>

          <ContactForm />
        </div>
      </section>

      <FaqSection items={FAQ_DATA} />
    </div>
  );
};

export default Contacts;



