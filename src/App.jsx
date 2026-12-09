import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import MainLayout from './layouts/MainLayout';
// Проверьте название папки: если она называется ScrollToTo, верните старый путь
import './App.scss';

// Ленивая загрузка страниц
const Home = lazy(() => import('./pages/Home/Home'));
const Catalog = lazy(() => import('./pages/Catalog/Catalog'));
const Construction = lazy(() => import('./pages/Construction/Construction'));
const About = lazy(() => import('./pages/About/About'));
const Contacts = lazy(() => import('./pages/Contacts/Contacts'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

// Заглушка при ошибке
const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div role="alert" className="error-fallback" style={{ padding: '20px', color: 'red' }}>
    <h2>Что-то пошло не так в интерфейсе:</h2>
    <pre>{error.message}</pre>
    <button type="button" onClick={resetErrorBoundary}>
      Попробовать снова
    </button>
  </div>
);

// Индикатор загрузки страницы
const PageLoader = () => (
  <div className="page-loader" style={{ padding: '20px' }}>
    Загрузка...
  </div>
);

const App = () => {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.reload()}
    >
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Страницы с общими Header и Footer */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/construction" element={<Construction />} />
              <Route path="/about" element={<About />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Страница 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;


