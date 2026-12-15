import { Link, useLocation } from 'react-router-dom';

export default function DonateFab() {
  const { pathname } = useLocation();
  if (pathname === '/donate') return null;

  return (
    <Link
      to="/donate"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 inline-flex h-[3.25rem] -translate-x-1/2 items-center gap-2 rounded-full bg-brand px-5 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_28px_rgba(15,23,42,0.18)] transition hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark lg:hidden"
    >
      <i className="ri-hand-heart-line text-lg" aria-hidden="true" />
      Donate Now
    </Link>
  );
}
