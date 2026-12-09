import Button from '../../components/Button/Button'; // проверьте путь до компонента
import Features from '../../components/Features/Features';
import Projects from '../../components/Projects/Projects';
import BuildingHouse from '../../components/BuildingHouse/BuildingHouse';
import Excursion from '../../components/Excursion/Excursion';
import { HERO_DATA } from '../../data/homeData';
import './Home.scss';

const Home = () => {
  const { badge, title, description, actions, benefits } = HERO_DATA;

  return (
    <>
      <section className="home">
        <div className="container">
          <div className="home__wrapper">
            <p className="home__wrapper-descript">{badge}</p>
            <h1>{title}</h1>
            <p>{description}</p>
            
            <div className="home__wrapper-buttons">
              {actions.map(({ to, label }) => (
                <Button
                  key={to}
                  to={to}
                  className="home__wrapper-btn button--transparent"
                >
                  <span>{label}</span>
                  <span className="btn-arrow" aria-hidden="true"> →</span>
                </Button>
              ))}
            </div>

            <ul className="home__wrapper-list">
              {benefits.map((benefit) => (
                <li key={benefit}>✓ {benefit}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Features />
      <Projects />
      <BuildingHouse />
      <Excursion />
    </>
  );
};

export default Home;




