
1. Выносим общий каркас (src/layouts/MainLayout.jsx)

Чтобы не дублировать Header и Footer на каждой из 5 страниц (Home, Catalog, About и др.), создайте общую обертку с <Outlet />:

   **** import { Outlet } from 'react-router-dom'; - Эта строка кода импортирует компонент Outlet из библиотеки react-router-dom, который используется для отображения вложенных маршрутов внутри родительского компонента-макета.