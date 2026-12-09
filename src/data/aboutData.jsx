/*==== About.jsx ==*/
/*  (Используем .jsx, так как в массиве VALUES_DATA хранятся SVG-иконки). */

export const ABOUT_HERO_DATA = {
  title: 'Строим дома с 2009 года',
  description:
    '«ДомСтрой» начался с маленькой бригады плотников. Сегодня это команда из 80 человек: архитекторы, инженеры, прорабы и отделочники. Но принцип остался прежним — строить так, как строили бы себе.',
  imageAlt: 'Деревянный пол в построенном доме',
};

export const STATS_DATA = [
  { id: 'houses', value: '480+', label: 'сданных домов' },
  { id: 'experience', value: '16 лет', label: 'на рынке' },
  { id: 'warranty', value: '10 лет', label: 'гарантии' },
];

export const VALUES_SECTION_DATA = {
  title: 'Во что мы верим',
  subtitle: 'Четыре принципа, которые не меняются уже 16 лет',
  items: [
    {
      id: 'quality',
      title: 'Качество без компромиссов',
      description:
        'Работаем по СП и ГОСТ, используем материалы с сертификатами. Технадзор проверяет каждый этап.',
      icon: (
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
          className="lucide lucide-award h-6 w-6 text-primary"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      ),
    },
    {
      id: 'teams',
      title: 'Свои бригады',
      description:
        'Никаких случайных подрядчиков: 12 постоянных бригад, прорабы с опытом от 10 лет.',
      icon: (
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
          className="lucide lucide-users h-6 w-6 text-primary"
          aria-hidden="true"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      id: 'honesty',
      title: 'Честность в деньгах',
      description:
        'Открытая смета: вы видите цены материалов и работ. Никаких скрытых доплат.',
      icon: (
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
          className="lucide lucide-heart-handshake h-6 w-6 text-primary"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
          <path d="m18 15-2-2" />
          <path d="m15 18-2-2" />
        </svg>
      ),
    },
    {
      id: 'ecology',
      title: 'Заботимся об участке',
      description:
        'Сохраняем деревья, вывозим мусор, сдаём чистый участок с газоном и дорожками.',
      icon: (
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
          className="lucide lucide-tree-pine h-6 w-6 text-primary"
          aria-hidden="true"
        >
          <path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z" />
          <path d="M12 22v-3" />
        </svg>
      ),
    },
  ],
};

export const HISTORY_SECTION_DATA = {
  title: 'Наш путь',
  subtitle: 'От трёх плотников до компании полного цикла',
  items: [
    {
      id: '2009',
      year: '2009',
      description: 'Основали компанию из трёх человек. Первый дом — каркасный, 86 м².',
    },
    {
      id: '2014',
      year: '2014',
      description: 'Открыли собственное производство домокомплектов и столярный цех.',
    },
    {
      id: '2019',
      year: '2019',
      description: 'Сдали 100-й дом и запустили отдел индивидуального проектирования.',
    },
    {
      id: '2024',
      year: '2024',
      description: '480+ сданных домов, 12 бригад, свой технадзор и шоурум готовых домов.',
    },
  ],
};
