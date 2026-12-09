import { Link } from 'react-router-dom';
import CardsHome from '../CardHome/CardsHome';
import { POPULAR_PROJECTS_DATA } from '../../data/homeData';
import './Projects.scss';

const Projects = () => {
  const { title, subtitle, buttonText, buttonLink } = POPULAR_PROJECTS_DATA;

  return (
    <section className="projects">
      <div className="projects__content container">
        <h2>{title}</h2>
        <div className="projects__content-subtitle">
          <p>{subtitle}</p>
          <Link
            to={buttonLink}
            className="projects__wrapper-btn button button--transparent"
          >
            <span>{buttonText}</span>
            <span className="btn-arrow" aria-hidden="true"> →</span>
          </Link>
        </div>

        <CardsHome />
      </div>
    </section>
  );
};

export default Projects;
