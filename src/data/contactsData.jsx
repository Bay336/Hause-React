/*=== (Поскольку здесь нет JSX-иконок, достаточно обычного .js файла). ==*/

export const INITIAL_FORM_STATE = {
  name: '',
  phone: '',
  message: '',
};

export const CONTACTS_PAGE_DATA = {
  header: {
    title: 'Контакты',
    subtitle:
      'Оставьте заявку — перезвоним, ответим на вопросы и договоримся об экскурсии по готовым домам.',
  },
  form: {
    title: 'Оставить заявку',
    subtitle: 'Перезвоним, проконсультируем и посчитаем смету. Это бесплатно.',
    fields: [
      {
        id: 'user-name',
        name: 'name',
        label: 'Ваше имя',
        type: 'text',
        placeholder: 'Например, Анна',
        required: true,
      },
      {
        id: 'user-phone',
        name: 'phone',
        label: 'Телефон',
        type: 'tel',
        placeholder: '+7 (___) ___-__-__',
        required: true,
      },
      {
        id: 'user-message',
        name: 'message',
        label: 'Что вас интересует?',
        type: 'textarea',
        placeholder: 'Например: каркасный дом 120 м², участок уже есть...',
        rows: 4,
        required: false,
      },
    ],
    submitText: 'Отправить заявку',
    policyText: 'Нажимая кнопку, вы соглашаетесь на обработку персональных данных',
    successTitle: 'Заявка отправлена!',
    successSubtitle: 'Спасибо за обращение. Мы свяжемся с вами в ближайшее время.',
    resetText: 'Отправить ещё одну заявку',
  },
  faq: {
    title: 'Частые вопросы',
    subtitle: 'То, о чём спрашивают чаще всего',
    defaultOpenId: 2,
  },
};

export const CONTACT_ITEMS = [
  {
    id: 1,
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
        className="lucide lucide-phone h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: 'Телефон',
    value: '+7 (495) 120-45-67',
    href: 'tel:+74951204567',
    note: 'Ежедневно с 9:00 до 21:00',
  },
  {
    id: 2,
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
        className="lucide lucide-mail h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: 'Почта',
    value: 'privet@domstroy.example',
    href: 'mailto:privet@domstroy.example',
    note: 'Ответим в течение дня',
  },
  {
    id: 3,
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
        className="lucide lucide-map-pin h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Шоурум',
    value: 'Московская обл., пос. Лесной, ул. Строителей, 12',
    href: null,
    note: 'Экскурсии по записи',
  },
  {
    id: 4,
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
        className="lucide lucide-clock h-5 w-5 text-primary"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: 'Режим работы',
    value: 'Пн–Сб: 9:00–20:00, Вс: 10:00–18:00',
    href: null,
    note: 'Заявки принимаем круглосуточно',
  },
];

export const FAQ_DATA = [
  {
    id: 1,
    question: 'Сколько времени занимает строительство?',
    answer:
      'В среднем строительство каркасного дома под ключ занимает от 2 до 4 месяцев в зависимости от площади и сложности проекта.',
  },
  {
    id: 2,
    question: 'Цена в договоре действительно не меняется?',
    answer:
      'Да. Мы фиксируем смету после геологии участка и утверждения проекта. Если дорожают материалы — это наш риск, а не ваш.',
  },
  {
    id: 3,
    question: 'Можно ли строить в ипотеку или с маткапиталом?',
    answer:
      'Да, мы аккредитованы в ведущих банках и работаем со всеми льготными ипотечными программами, а также с материнским капиталом.',
  },
  {
    id: 4,
    question: 'У нас уже есть участок. Что дальше?',
    answer:
      'Наш инженер бесплатно выедет на участок, оценит подъездные пути, уклон и грунты, после чего мы подберем подходящий фундамент и проект.',
  },
  {
    id: 5,
    question: 'Какая гарантия на дом?',
    answer:
      'Мы даем официальную гарантию 10 лет на конструктив дома и фундамент, прописанную в договоре.',
  },
];
