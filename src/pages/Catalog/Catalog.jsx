import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_DATA } from '../../data/projectsData';
import Filter from '../../components/Filter/Filter';
import CardsHome from '../../components/CardHome/CardsHome';
import {
  DEFAULT_FILTERS,
  AREA_FILTER_PREDICATES,
  CATALOG_PAGE_DATA,
} from '../../data/catalogData';
import './Catalog.scss';

const projectsList = Array.isArray(PROJECTS_DATA) ? PROJECTS_DATA : [];

const Catalog = () => {
  const { header, emptyState, customProject, itemsLimit } = CATALOG_PAGE_DATA;

  const [selectedMaterial, setSelectedMaterial] = useState(DEFAULT_FILTERS.material);
  const [selectedArea, setSelectedArea] = useState(DEFAULT_FILTERS.area);

  const filteredProjects = useMemo(() => {
    const checkArea = AREA_FILTER_PREDICATES[selectedArea] || AREA_FILTER_PREDICATES.all;

    return projectsList.filter((project) => {
      const projectMaterial = project.material || project.tech;
      const matchesMaterial =
        selectedMaterial === DEFAULT_FILTERS.material || projectMaterial === selectedMaterial;

      const numericArea = parseFloat(project.area);
      const matchesArea = !Number.isNaN(numericArea) && checkArea(numericArea);

      return matchesMaterial && matchesArea;
    });
  }, [selectedMaterial, selectedArea]);

  const handleResetFilters = () => {
    setSelectedMaterial(DEFAULT_FILTERS.material);
    setSelectedArea(DEFAULT_FILTERS.area);
  };

  return (
    <div className="catalog">
      <section className="catalog__header">
        <div className="container">
          <h1>{header.title}</h1>
          <p className="catalog-header__subtitle">{header.subtitle}</p>
        </div>
      </section>

      <Filter
        selectedMaterial={selectedMaterial}
        setSelectedMaterial={setSelectedMaterial}
        selectedArea={selectedArea}
        setSelectedArea={setSelectedArea}
        totalCount={filteredProjects.length}
      />

      <hr className="catalog__divider" />

      <div className="catalog__content container">
        {filteredProjects.length > 0 ? (
          <CardsHome items={filteredProjects} limit={itemsLimit} isCatalog={true} />
        ) : (
          <div className="catalog__empty">
            <p>{emptyState.title}</p>
            <button
              type="button"
              className="button btn--primary"
              onClick={handleResetFilters}
            >
              {emptyState.buttonText}
            </button>
          </div>
        )}
      </div>

      <section className="custom-project">
        <div className="container">
          <div className="custom-project__box">
            <h3 className="custom-project__title">{customProject.title}</h3>
            <p className="custom-project__text">{customProject.text}</p>
            <Link
              to={customProject.buttonLink}
              state={{ prefillMessage: customProject.prefillMessage }}
              className="button btn--primary btn--large"
            >
              {customProject.buttonText}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catalog;

