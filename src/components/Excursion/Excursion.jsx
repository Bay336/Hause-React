import { Link } from 'react-router-dom';
import { EXCURSION_DATA } from '../../data/homeData';
import './Excursion.scss';

const Excursion = () => {
  const { title, subtitle, buttonText, buttonLink, prefillMessage } = EXCURSION_DATA;

  return (
    <section className="excursion">
      <div className="excursion__content container">
        <div className="excursion__content-wrapper">
          <h2>{title}</h2>
          <p className="excursion__subtitle">{subtitle}</p>
        </div>

        <Link
          to={buttonLink}
          state={{ prefillMessage }}
          className="excursion__btn button"
        >
          <span>{buttonText}</span>
          <span className="btn-arrow" aria-hidden="true"> →</span>
        </Link>
      </div>
    </section>
  );
};

export default Excursion;
