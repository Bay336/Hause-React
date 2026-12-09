
import { BUILDING_STEPS } from '../../data/homeData';
import './BuildingHouse.scss';

const BuildingHouse = () => (
  <section className="building">
    <div className="building__content container">
      <div className="building__content-title">
        <h2>Как мы строим</h2>
        <p>Четыре понятных этапа — вы всегда знаете, что происходит на участке</p>
      </div>
      <div className="building__grid">
        {BUILDING_STEPS.map(({ id, title, description, icon }) => (
          <div key={id} className="building__grid-item">
            <div className="icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BuildingHouse;
