
/*==== (Используем расширение .jsx, так как внутри хранятся JSX-иконки). ===*/

export const HERO_DATA = {
  badge: 'Строим с 2009 года · 480+ сданных домов',
  title: 'Строим дома, в которые хочется возвращаться',
  description:
    'Каркасные, из бруса, газобетона и кирпича — под ключ за 2,5–7 месяцев. Фиксированная смета, сроки в договоре и гарантия 10 лет.',
  actions: [
    { to: '/catalog', label: 'Выбрать проект дома' },
    { to: '/contacts', label: 'Получить консультацию' },
  ],
  benefits: [
    'От 5,4 млн ₽ под ключ',
    'Ипотека и маткапитал',
    'Участки в подарок к проекту*',
  ],
};

/*====== // Features.jsx  ====*/
export const FEATURES_LIST = [
  {
    id: 'fixed-price',
    title: 'Фиксированная цена',
    description: 'Смета закрепляется в договоре и не растёт в процессе стройки.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-shield-check h-6 w-6 text-primary"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'deadlines',
    title: 'Сроки в договоре',
    description: 'За каждый день просрочки платим неустойку. Сдаём вовремя.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-clock h-6 w-6 text-primary"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: 'turnkey',
    title: 'Дома под ключ',
    description: 'От фундамента до чистовой отделки и благоустройства участка.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-key-round h-6 w-6 text-primary"
        aria-hidden="true"
      >
        <path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z" />
        <circle cx="16.5" cy="7.5" r=".5" />
      </svg>
    ),
  },
];

/*=========  // BuildingHouse.jsx  =====*/
export const BUILDING_STEPS = [
  {
    id: 'project',
    title: 'Заявка и проект',
    description: 'Помогаем выбрать проект, адаптируем планировку под участок и фиксируем смету в договоре.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-file-check h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'foundation',
    title: 'Фундамент и коробка',
    description: 'Геодезия, фундамент, стены и кровля. Фотоотчёты каждую неделю в мессенджер.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-ruler h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    ),
  },
  {
    id: 'engineering',
    title: 'Инженерия и отделка',
    description: 'Отопление, электрика, сантехника, чистовая отделка. Принимаете каждый этап.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-home h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'handover',
    title: 'Сдача и ключи',
    description: 'Клининг, проверка всех систем, передача документов и ключей. Гарантия 10 лет.',
    icon: (
      <svg
        xmlns="http://w3.org"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-key-round h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z" />
        <circle cx="16.5" cy="7.5" r=".5" />
      </svg>
    ),
  },
];

/*===== Projects.jsx ==*/
export const POPULAR_PROJECTS_DATA = {
  title: 'Популярные проекты',
  subtitle: 'Три дома, которые чаще всего выбирают наши заказчики',
  buttonText: 'Весь каталог',
  buttonLink: '/catalog',
};

/*===  Features.jsx  ====*/
export const FEATURES_DATA = {
  title: 'Почему строят с нами',
  subtitle:
    'Мы берём на себя всё: проект, разрешения, стройку, инженерию и отделку. Вам остаётся выбрать обои и заехать.',
  items: [
    // ...ваш массив FEATURES_LIST из 3 карточек
  ],
};

/*===== Excursion.jsx  ====*/
export const EXCURSION_DATA = {
  title: 'Приезжайте на экскурсию по готовым домам',
  subtitle:
    'Покажем 5 построенных домов, расскажем про материалы и честно посчитаем смету под ваш участок. Это бесплатно и ни к чему не обязывает.',
  buttonText: 'Записаться на экскурсию',
  buttonLink: '/contacts',
  prefillMessage: 'Хочу записаться на экскурсию по готовым домам',
};

