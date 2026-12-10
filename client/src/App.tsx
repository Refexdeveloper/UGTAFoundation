import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router';
import { AuthProvider } from './contexts/AuthContext';
import { ContentProvider, useSiteContent } from './contexts/ContentContext';
import PageLoader from './components/common/PageLoader';

function SiteBoot() {
  const { ready } = useSiteContent();
  if (!ready) return <PageLoader />;
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ContentProvider>
        <SiteBoot />
      </ContentProvider>
    </AuthProvider>
  );
}
