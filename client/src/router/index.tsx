import { Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useRoutes } from 'react-router-dom';
import routes from './config';
import PageLoader from '../components/common/PageLoader';

export function AppRoutes() {
  const element = useRoutes(routes);
  const location = useLocation();
  const [activePath, setActivePath] = useState(location.pathname);
  const loading = activePath !== location.pathname;

  useLayoutEffect(() => {
    if (location.hash) return;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!loading) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setActivePath(location.pathname), 820);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [loading, location.pathname]);

  return (
    <>
      {loading && <PageLoader />}
      <Suspense fallback={loading ? null : <PageLoader />}>{element}</Suspense>
    </>
  );
}
