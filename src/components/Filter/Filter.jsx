import { useState, useEffect, useRef } from 'react';
import { MATERIAL_OPTIONS, AREA_OPTIONS } from '../../data/catalogData';
import './Filter.scss';

// Утилита склонения слов вынесена из компонента
const getPluralHouses = (count) => {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) return `${count} дом`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} дома`;
  }
  return `${count} домов`;
};

// Переиспользуемый выпадающий список для одного фильтра
const FilterDropdown = ({
  options,
  selectedValue,
  onSelect,
  isOpen,
  onToggle,
  fallbackLabel,
}) => {
  const currentLabel =
    options.find((opt) => opt.value === selectedValue)?.label || fallbackLabel;

  return (
    <div className="custom-select">
      <button
        type="button"
        className={`custom-select__trigger ${isOpen ? 'active' : ''}`}
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{currentLabel}</span>
        <svg
          className={`custom-select__arrow ${isOpen ? 'open' : ''}`}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <ul className="custom-select__menu" role="listbox">
          {options.map(({ value, label }) => {
            const isSelected = selectedValue === value;
            return (
              <li
                key={value}
                role="option"
                aria-selected={isSelected}
                className={`custom-select__option ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelect(value)}
              >
                {label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const Filter = ({
  selectedMaterial,
  setSelectedMaterial,
  selectedArea,
  setSelectedArea,
  totalCount = 0,
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const filtersRef = useRef(null);

  // Вешаем слушатели закрытия только пока открыт хотя бы один селект
  useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (event) => {
      if (filtersRef.current && !filtersRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <section className="catalog-filters" aria-label="Фильтр проектов">
      <div className="container catalog-filters__inner">
        <div className="catalog-filters__controls" ref={filtersRef}>
          <span className="catalog-filters__label">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-sliders-horizontal h-4 w-4"
              aria-hidden="true"
            >
              <line x1="21" x2="14" y1="4" y2="4" />
              <line x1="10" x2="3" y1="4" y2="4" />
              <line x1="21" x2="12" y1="12" y2="12" />
              <line x1="8" x2="3" y1="12" y2="12" />
              <line x1="21" x2="16" y1="20" y2="20" />
              <line x1="12" x2="3" y1="20" y2="20" />
              <line x1="14" x2="14" y1="2" y2="6" />
              <line x1="8" x2="8" y1="10" y2="14" />
              <line x1="16" x2="16" y1="18" y2="22" />
            </svg>{' '}
            Подобрать дом:
          </span>

          <FilterDropdown
            options={MATERIAL_OPTIONS}
            selectedValue={selectedMaterial}
            fallbackLabel="Любой материал"
            isOpen={openDropdown === 'material'}
            onToggle={() => toggleDropdown('material')}
            onSelect={(value) => {
              setSelectedMaterial(value);
              setOpenDropdown(null);
            }}
          />

          <FilterDropdown
            options={AREA_OPTIONS}
            selectedValue={selectedArea}
            fallbackLabel="Любая площадь"
            isOpen={openDropdown === 'area'}
            onToggle={() => toggleDropdown('area')}
            onSelect={(value) => {
              setSelectedArea(value);
              setOpenDropdown(null);
            }}
          />
        </div>

        <div className="catalog-filters__count">
          Найдено: <span>{getPluralHouses(totalCount)}</span>
        </div>
      </div>
    </section>
  );
};

export default Filter;


