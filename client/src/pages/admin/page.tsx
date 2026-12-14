import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useSiteContent } from '../../contexts/ContentContext';
import HeaderEditor from './components/HeaderEditor';
import FooterEditor from './components/FooterEditor';
import HomeEditor from './components/HomeEditor';
import AboutEditor from './components/AboutEditor';
import GalleryEditor from './components/GalleryEditor';
import ProgrammesEditor from './components/ProgrammesEditor';
import ImpactEditor from './components/ImpactEditor';
import ReportsEditor from './components/ReportsEditor';
import ContactEditor from './components/ContactEditor';
import DonateEditor from './components/DonateEditor';
import LegalEditor from './components/LegalEditor';
import SettingsPanel from './components/SettingsPanel';

const pages = [
  { id: 'header', label: 'Header', icon: 'ri-layout-top-line' },
  { id: 'footer', label: 'Footer', icon: 'ri-layout-bottom-line' },
  { id: 'home', label: 'Home', icon: 'ri-home-5-line' },
  { id: 'about', label: 'About', icon: 'ri-information-line' },
  { id: 'programmes', label: 'Programmes', icon: 'ri-book-open-line' },
  { id: 'impact', label: 'Impact', icon: 'ri-bar-chart-box-line' },
  { id: 'reports', label: 'Reports', icon: 'ri-file-text-line' },
  { id: 'gallery', label: 'Gallery', icon: 'ri-image-line' },
  { id: 'contact', label: 'Contact', icon: 'ri-mail-line' },
  { id: 'donate', label: 'Donate', icon: 'ri-hand-heart-line' },
  { id: 'privacy', label: 'Privacy Policy', icon: 'ri-shield-check-line' },
  { id: 'terms', label: 'Terms', icon: 'ri-file-list-3-line' },
];

export default function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const { header } = useSiteContent();
  const [page, setPage] = useState('home');
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const notify = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const canManageUsers =
    user?.user_type === 'SuperAdmin' || user?.user_type === 'Admin';
  const current = pages.find((item) => item.id === page);
  const needle = query.trim().toLowerCase();
  const visiblePages = useMemo(
    () => pages.filter((item) => item.label.toLowerCase().includes(needle)),
    [needle],
  );
  const settingsWords = ['settings', 'users', 'user management', 'smtp', 'mail'];
  const showSettings =
    canManageUsers && (!needle || settingsWords.some((word) => word.includes(needle)));
  const displayName = [user?.first_name, user?.last_name].filter(Boolean).join(' ');
  const initial = (user?.first_name || user?.email || 'A').charAt(0).toUpperCase();

  return (
    <div className="flex h-screen overflow-hidden bg-[#f4f6f8] font-sans text-[#1c1f26]">
      <aside
        className={`${
          sidebarOpen ? 'flex' : 'hidden'
        } h-screen w-[272px] shrink-0 flex-col border-r border-[#eceff3] bg-white`}
      >
        <div className="flex h-[72px] items-center px-6">
          {header.logoUrl ? (
            <img
              src={header.logoUrl}
              alt="UGTA"
              className="block h-[53px] w-auto max-w-[180px] object-contain object-left"
            />
          ) : (
            <span className="text-[30px] font-extrabold leading-none tracking-tight text-brand">ugta</span>
          )}
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-6">
          {visiblePages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPage(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] font-medium ${
                page === item.id
                  ? 'bg-brand text-white'
                  : 'text-[#5c6370] hover:bg-[#f4f6f8]'
              }`}
            >
              <i className={`${item.icon} text-lg`} />
              {item.label}
            </button>
          ))}
          {showSettings && (
            <button
              type="button"
              onClick={() => setPage('settings')}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] font-medium ${
                page === 'settings'
                  ? 'bg-brand text-white'
                  : 'text-[#5c6370] hover:bg-[#f4f6f8]'
              }`}
            >
              <i className="ri-settings-3-line text-lg" />
              Settings
            </button>
          )}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[72px] shrink-0 items-center gap-4 border-b border-[#eceff3] bg-white px-5">
          <button
            type="button"
            aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            onClick={() => setSidebarOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-lg text-xl text-[#5c6370] hover:bg-[#f4f6f8]"
          >
            <i className="ri-menu-line" />
          </button>
          <div className="text-lg font-bold tracking-tight">UGTA CMS</div>
          <label className="relative mx-1 min-w-[220px] flex-1">
            <i className="ri-search-line pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#98a0aa]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search..."
              className="h-11 w-full rounded-lg border border-[#e4e7ec] bg-white pl-11 pr-4 text-sm outline-none placeholder:text-[#98a0aa] focus:border-brand"
            />
          </label>
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-forest hover:text-brand-dark"
          >
            <i className="ri-external-link-line" />
            Visit Website
          </Link>
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setAccountOpen((open) => !open)}
              className="flex items-center gap-3 rounded-lg px-2 py-1 text-left hover:bg-[#f4f6f8]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                {initial}
              </span>
              <span className="hidden max-w-[180px] leading-tight lg:block">
                <span className="block truncate text-sm font-semibold">{displayName || 'Admin'}</span>
                <span className="block truncate text-xs text-[#8b919a]">{user?.email}</span>
              </span>
            </button>
            {accountOpen && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-20 w-44 rounded-lg border border-[#eceff3] bg-white p-1 shadow-lg">
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-[#5c6370] hover:bg-[#f4f6f8]"
                >
                  <i className="ri-logout-box-r-line" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-6 py-6 lg:px-8">
          {page === 'header' && <HeaderEditor notify={notify} />}
          {page === 'footer' && <FooterEditor notify={notify} />}
          {page === 'home' && <HomeEditor notify={notify} />}
          {page === 'about' && <AboutEditor notify={notify} />}
          {page === 'programmes' && <ProgrammesEditor notify={notify} />}
          {page === 'impact' && <ImpactEditor notify={notify} />}
          {page === 'reports' && <ReportsEditor notify={notify} />}
          {page === 'contact' && <ContactEditor notify={notify} />}
          {page === 'donate' && <DonateEditor notify={notify} />}
          {page === 'privacy' && <LegalEditor slug="privacy" notify={notify} />}
          {page === 'terms' && <LegalEditor slug="terms" notify={notify} />}
          {page === 'gallery' && <GalleryEditor notify={notify} />}
          {page === 'settings' && canManageUsers && <SettingsPanel notify={notify} />}
          {page !== 'home' &&
            page !== 'about' &&
            page !== 'header' &&
            page !== 'footer' &&
            page !== 'programmes' &&
            page !== 'impact' &&
            page !== 'reports' &&
            page !== 'contact' &&
            page !== 'donate' &&
            page !== 'privacy' &&
            page !== 'terms' &&
            page !== 'gallery' &&
            page !== 'settings' && (
            <section className="flex min-h-full flex-col rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <h1 className="text-[22px] font-bold tracking-tight">{current?.label}</h1>
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
                <i className="ri-file-list-3-line text-5xl text-[#d5dbe3]" />
                <p className="mt-5 text-lg font-bold">No Content Fields Available</p>
                <p className="mt-2 max-w-md text-sm text-[#8b919a]">
                  Content management fields for this section will be added soon.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 max-w-sm rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${
            toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-brand text-ink'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
