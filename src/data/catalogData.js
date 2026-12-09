/*===  Catalog.jsx ==*/

export const DEFAULT_FILTERS = {
  material: 'all',
  area: 'all',
};

export const AREA_FILTER_PREDICATES = {
  all: () => true,
  'under-100': (area) => area < 100,
  '100-150': (area) => area >= 100 && area <= 150,
  '150-200': (area) => area > 150 && area <= 200,
  'over-200': (area) => area > 200,
};

export const CATALOG_PAGE_DATA = {
  header: {
    title: 'Каталог домов',
    subtitle:
      'Все проекты строим под ключ с фиксированной сметой. Каждый проект можно изменить под ваш участок — бесплатно.',
  },
  emptyState: {
    title: 'По выбранным параметрам проектов не найдено',
    buttonText: 'Сбросить фильтры',
  },
  customProject: {
    title: 'Не нашли подходящий проект?',
    text: 'Спроектируем дом с нуля под ваш участок и бюджет. Эскизный проект — бесплатно при заключении договора.',
    buttonText: 'Обсудить свой проект',
    buttonLink: '/contacts',
    prefillMessage: 'Хочу обсудить индивидуальный проект дома',
  },
  itemsLimit: 6,
};

/*======  Filter.jsx   =====*/
export const MATERIAL_OPTIONS = [
  { value: 'all', label: 'Любой материал' },
  { value: 'Каркас', label: 'Каркас' },
  { value: 'Брус', label: 'Брус' },
  { value: 'Газобетон', label: 'Газобетон' },
  { value: 'Кирпич', label: 'Кирпич' },
];

export const AREA_OPTIONS = [
  { value: 'all', label: 'Любая площадь' },
  { value: 'under-100', label: 'До 100 м²' },
  { value: '100-150', label: '100 – 150 м²' },
  { value: '150-200', label: '150 – 200 м²' },
  { value: 'over-200', label: 'От 200 м²' },
];

