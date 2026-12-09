/*=== NotFound.jsx  ==*/

export const NOT_FOUND_DATA = {
  code: '404',
  title: 'Страница не найдена',
  description:
    'Возможно, она была удалена, перенесена по новому адресу или вы допустили опечатку в ссылке.',
  actions: [
    { to: '/', label: 'На главную', variant: 'primary' },
    { to: '/catalog', label: 'Перейти в каталог', variant: 'transparent' },
  ],
};
