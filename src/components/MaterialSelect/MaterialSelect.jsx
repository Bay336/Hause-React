import { useState, useRef, useEffect } from 'react';
import './MaterialSelect.scss';

export const MaterialSelect = ({
  id = 'wall-material',
  materials = [],
  selectedId,
  onChange,
  placeholder = 'Выберите материал',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const selectedItem =
    materials.find((m) => m.id === selectedId) || materials.at(0);

  // Вешаем глобальные слушатели только пока выпадающий список открыт
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (itemId) => {
    onChange(itemId);
    setIsOpen(false);
  };

  return (
    <div className="custom-select" ref={selectRef}>
      <button
        id={id}
        type="button"
        className={`custom-select__trigger ${
          isOpen ? 'custom-select__trigger--open' : ''
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedItem?.label || placeholder}</span>
        <span className="custom-select__arrow" aria-hidden="true">
          ⌄
        </span>
      </button>

      {isOpen && (
        <ul className="custom-select__dropdown" role="listbox">
          {materials.map((mat) => {
            const isSelected = mat.id === selectedId;
            return (
              <li
                key={mat.id}
                role="option"
                aria-selected={isSelected}
                className={`custom-select__option ${
                  isSelected ? 'custom-select__option--selected' : ''
                }`}
                onClick={() => handleSelect(mat.id)}
              >
                {mat.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default MaterialSelect;
