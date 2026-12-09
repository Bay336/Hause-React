import { FEATURES_DATA } from '../../data/homeData';
import './Features.scss';

const Features = () => {
  const { title, subtitle, items } = FEATURES_DATA;

  return (
    <section className="features">
      <div className="features__content container">
        <div className="features__content-title">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <div className="features__grid">
          {items.map(({ id, title: itemTitle, description, icon }) => (
            <div key={id} className="features__grid-item">
              <div className="icon">{icon}</div>
              <h3>{itemTitle}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
