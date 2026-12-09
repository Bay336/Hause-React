import heroImage from '../../assets/images/hardwood.webp';
import {
  ABOUT_HERO_DATA,
  STATS_DATA,
  VALUES_SECTION_DATA,
  HISTORY_SECTION_DATA,
} from '../../data/aboutData';
import './About.scss';

export const About = () => {
  return (
    <div className="about">
      {/* Секция 1: Первый экран (Hero) */}
      <section className="about-hero">
        <div className="about-hero__container container">
          <div className="about-hero__content">
            <h1 className="about-hero__title">{ABOUT_HERO_DATA.title}</h1>
            <p>{ABOUT_HERO_DATA.description}</p>

            <div className="about-hero__stats">
              {STATS_DATA.map(({ id, value, label }) => (
                <div className="stat-card" key={id}>
                  <span className="stat-card__value">{value}</span>
                  <span className="stat-card__label">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-hero__media">
            <img
              src={heroImage}
              alt={ABOUT_HERO_DATA.imageAlt}
              className="about-hero__image"
            />
          </div>
        </div>
      </section>

      {/* Секция 2: Во что мы верим */}
      <section className="about-values container">
        <div className="about-values__container">
          <header className="section-header">
            <h2>{VALUES_SECTION_DATA.title}</h2>
            <p className="section-header__subtitle">{VALUES_SECTION_DATA.subtitle}</p>
          </header>

          <div className="about-values__grid">
            {VALUES_SECTION_DATA.items.map(({ id, icon, title, description }) => (
              <article className="value-card" key={id}>
                <div className="value-card__icon-box">
                  <span className="value-card__icon icon">{icon}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Секция 3: Наш путь */}
      <section className="about-history">
        <div className="about-history__container container">
          <header className="section-header">
            <h2>{HISTORY_SECTION_DATA.title}</h2>
            <p className="section-header__subtitle">{HISTORY_SECTION_DATA.subtitle}</p>
          </header>

          <div className="about-history__grid">
            {HISTORY_SECTION_DATA.items.map(({ id, year, description }) => (
              <article className="history-card" key={id}>
                <time dateTime={year} className="history-card__year">
                  {year}
                </time>
                <p className="history-card__text">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

