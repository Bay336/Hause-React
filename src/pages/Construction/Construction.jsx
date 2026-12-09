import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MaterialSelect } from '../../components/MaterialSelect/MaterialSelect';
import {
  CONSTRUCTION_AREAS,
  DEFAULT_CALCULATOR_VALUES,
  FALLBACK_MATERIAL,
  CONSTRUCTION_PAGE_DATA,
  SERVICES_DATA,
  MATERIALS_DATA,
} from '../../data/constructionData';
import './Construction.scss';

const ServicesSection = ({ items }) => {
  const { services } = CONSTRUCTION_PAGE_DATA;

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section className="services">
      <div className="container">
        <header className="services__header">
          <h2 className="services__title">{services.title}</h2>
          <p className="services__subtitle">{services.subtitle}</p>
        </header>

        <div className="services__grid">
          {items.map(({ id, icon, title, description, features }) => (
            <article key={id} className="service-card">
              <div className="service-card__icon icon" aria-hidden="true">
                {icon}
              </div>
              <h3 className="service-card__title">{title}</h3>
              <p className="service-card__description">{description}</p>
              <ul className="service-card__list">
                {features?.map((feature) => (
                  <li key={feature} className="service-card__item">
                    <span className="service-card__check" aria-hidden="true">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const CostCalculator = ({ materials }) => {
  const { calculator } = CONSTRUCTION_PAGE_DATA;
  const [selectedMaterialId, setSelectedMaterialId] = useState(
    DEFAULT_CALCULATOR_VALUES.materialId
  );
  const [selectedArea, setSelectedArea] = useState(DEFAULT_CALCULATOR_VALUES.area);

  const currentMaterial = useMemo(
    () =>
      materials.find((m) => m.id === selectedMaterialId) ||
      materials[0] ||
      FALLBACK_MATERIAL,
    [materials, selectedMaterialId]
  );

  const minTotal = (currentMaterial.priceMinPerSqm * selectedArea).toLocaleString('ru-RU');
  const maxTotal = (currentMaterial.priceMaxPerSqm * selectedArea).toLocaleString('ru-RU');
  const estimateSummary = `${currentMaterial.label}, ${selectedArea} м² (${minTotal} ₽ – ${maxTotal} ₽)`;

  return (
    <section className="calculator">
      <div className="container">
        <div className="calculator__grid">
          <div className="calculator__controls">
            <h2 className="calculator__title">{calculator.title}</h2>
            <p className="calculator__subtitle">{calculator.subtitle}</p>

            <div className="calculator__field">
              <label htmlFor="wall-material" className="calculator__label">
                {calculator.materialLabel}
              </label>
              <MaterialSelect
                materials={materials}
                selectedId={selectedMaterialId}
                onChange={setSelectedMaterialId}
              />
            </div>

            <div className="calculator__field">
              <span className="calculator__label">
                {calculator.areaLabel} <strong>{selectedArea} м²</strong>
              </span>
              <div
                className="calculator__areas"
                role="group"
                aria-label="Выбор площади дома"
              >
                {CONSTRUCTION_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    aria-pressed={selectedArea === area}
                    className={`calculator__area-btn ${
                      selectedArea === area ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedArea(area)}
                  >
                    {area} м²
                  </button>
                ))}
              </div>
            </div>

            <p className="calculator__note">{currentMaterial.note}</p>
          </div>

          <aside className="calculator__result result-card">
            <div className="result-card__badge">
              {currentMaterial.label} · {selectedArea} м²
            </div>

            <div className="result-card__label">{calculator.resultLabel}</div>

            <div className="result-card__price">
              {minTotal} ₽ –<br />
              {maxTotal} ₽
            </div>

            <div className="result-card__duration">
              {calculator.durationLabel} <strong>{currentMaterial.duration}</strong>
            </div>

            <p className="result-card__includes">{calculator.includesText}</p>

            <Link
              to="/contacts"
              state={{ prefillMessage: `Интересует расчёт сметы: ${estimateSummary}` }}
              className="result-card__btn button"
            >
              <span>{calculator.buttonText}</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </aside>
        </div>

        <p className="calculator__disclaimer">{calculator.disclaimer}</p>
      </div>
    </section>
  );
};

export const Construction = () => {
  const { hero } = CONSTRUCTION_PAGE_DATA;

  return (
    <div className="construction-page">
      <section className="hero">
        <div className="container hero__container">
          <div className="hero__content">
            <h1 className="hero__title">{hero.title}</h1>
            <p className="hero__subtitle">{hero.subtitle}</p>
          </div>
        </div>
      </section>

      <ServicesSection items={SERVICES_DATA} />
      <CostCalculator materials={MATERIALS_DATA} />
    </div>
  );
};

export default Construction;




