import { Link } from 'react-router-dom';
import { PROJECTS_DATA } from '../../data/projectsData';
import { SPEC_ICONS, CARD_TEXTS } from '../../data/projectCardData';
import './CardsHome.scss';

const defaultProjects = Array.isArray(PROJECTS_DATA) ? PROJECTS_DATA : [];

const ProjectCard = ({ project, isCatalog }) => {
  const {
    title,
    image,
    isHit,
    tech,
    description,
    area,
    rooms,
    bathrooms,
    term,
    floors,
    features,
    price,
    link,
  } = project;

  const catalogSpecs = [
    { key: 'area', icon: SPEC_ICONS.area, value: area },
    { key: 'rooms', icon: SPEC_ICONS.rooms, value: rooms },
    { key: 'bathrooms', icon: SPEC_ICONS.bathrooms, value: bathrooms || CARD_TEXTS.defaultBathrooms },
    { key: 'term', icon: SPEC_ICONS.term, value: term },
  ];

  const homeSpecs = [area, floors, rooms, term].filter(Boolean).join(' · ');

  return (
    <article
      className={`projects__item project-card ${
        isCatalog ? 'project-card--catalog' : ''
      }`}
    >
      <img
        className="project-card__image"
        src={image}
        alt={title}
        loading="lazy"
      />

      {(!isCatalog || isHit) && (
        <span className="project-card__tag">{CARD_TEXTS.hitBadge}</span>
      )}

      {isCatalog && tech && (
        <span className="project-card__tech-badge">{tech}</span>
      )}

      <div className="project-card__content">
        <div className="project-card__top">
          <h3 className="project-card__title">{title}</h3>
          {!isCatalog && tech && (
            <span className="project-card__secondary">{tech}</span>
          )}
        </div>

        {isCatalog && description && (
          <p className="project-card__desc">{description}</p>
        )}

        {isCatalog ? (
          <ul className="project-card__specs-grid">
            {catalogSpecs.map(({ key, icon, value }) => (
              <li key={key}>
                <span>{icon}</span> {value}
              </li>
            ))}
          </ul>
        ) : (
          <p className="project-card__specs">{homeSpecs}</p>
        )}

        {isCatalog && Array.isArray(features) && features.length > 0 && (
          <div className="project-card__features">
            {features.map((feature) => (
              <span key={feature} className="project-card__feature-tag">
                {feature}
              </span>
            ))}
          </div>
        )}

        <div className="project-card__footer">
          <div className="project-card__price-box">
            {isCatalog && (
              <span className="project-card__price-label">
                {CARD_TEXTS.priceLabel}
              </span>
            )}
            <div className="project-card__price">{price}</div>
          </div>

          <Link
            to={link || '/contacts'}
            state={{ prefillMessage: `Интересует проект «${title}»` }}
            className="project-card__btn btn"
          >
            {isCatalog ? CARD_TEXTS.catalogButtonText : CARD_TEXTS.homeButtonText}
          </Link>
        </div>
      </div>
    </article>
  );
};

const CardsHome = ({ items, limit = 3, isCatalog = false }) => {
  const sourceData = Array.isArray(items) ? items : defaultProjects;
  const featuredProjects = sourceData.slice(0, limit);

  return (
    <div className="projects__grid">
      {featuredProjects.map((project) => (
        <ProjectCard key={project.id} project={project} isCatalog={isCatalog} />
      ))}
    </div>
  );
};

export default CardsHome;

