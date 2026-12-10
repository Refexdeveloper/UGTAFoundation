import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSiteContent } from '../../contexts/ContentContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About UGTA' },
  { to: '/impact', label: 'Our Impact' },
  { to: '/reports', label: 'Reports' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

const programmeLinks = [
  { to: '/programmes/sustainability', label: 'Sustainability' },
  { to: '/programmes/education', label: 'Education' },
  { to: '/programmes/healthcare', label: 'Healthcare' },
];

export default function Navbar() {
  const { foundation, header } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [programmesOpen, setProgrammesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [barHeight, setBarHeight] = useState(76);
  const barRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setProgrammesOpen(false);
    setHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;
    const measure = () => setBarHeight(bar.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      setScrolled(y > 12);
      if (open || y < 72) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    const onFocus = (event: FocusEvent) => {
      if (header.contains(event.target as Node)) setHidden(false);
    };
    header.addEventListener('focusin', onFocus);
    return () => header.removeEventListener('focusin', onFocus);
  }, []);

  return (
    <>
      <div style={{ height: barHeight }} aria-hidden="true" />
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-in-out ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
      <div
        ref={barRef}
        className={scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white'}
      >
      <div className="container-ugta grid h-[76px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 lg:gap-8">
        <Link to="/" className="flex items-center" aria-label={foundation.shortName}>
          {header.logoUrl && (
            <img
              src={header.logoUrl}
              alt=""
              className="block h-[53.24px] w-auto max-w-[193.6px] object-contain object-left"
            />
          )}
        </Link>

        <nav className="hidden min-w-0 items-center justify-center gap-x-4 xl:gap-x-6 lg:flex">
          {links.slice(0, 2).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center text-[13px] font-semibold uppercase leading-none tracking-wide transition ${
                  isActive ? 'text-brand-dark' : 'text-ink-muted hover:text-brand-dark'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setProgrammesOpen(true)}
            onMouseLeave={() => setProgrammesOpen(false)}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-1 text-[13px] font-semibold uppercase leading-none tracking-wide transition ${
                location.pathname.startsWith('/programmes')
                  ? 'text-brand-dark'
                  : 'text-ink-muted hover:text-brand-dark'
              }`}
              aria-expanded={programmesOpen}
              aria-haspopup="true"
              onClick={() => setProgrammesOpen((value) => !value)}
            >
              Our Programmes
              <i className={`ri-arrow-down-s-line text-base transition ${programmesOpen ? 'rotate-180' : ''}`} />
            </button>
            {programmesOpen && (
              <div className="absolute left-1/2 top-full z-50 min-w-[220px] -translate-x-1/2 pt-3">
                <div className="rounded-md border border-brand/10 bg-white py-2 shadow-lg">
                  {programmeLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-[13px] font-semibold uppercase tracking-wide ${
                          isActive ? 'bg-brand-soft text-brand-dark' : 'text-ink-muted hover:bg-surface hover:text-brand-dark'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>
          {links.slice(2).map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `inline-flex items-center text-[13px] font-semibold uppercase leading-none tracking-wide transition ${
                  isActive ? 'text-brand-dark' : 'text-ink-muted hover:text-brand-dark'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-end">
          <Link to="/donate" className="btn-primary hidden !py-2.5 !px-5 lg:inline-flex">
            Donate Now
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-dark/20 text-brand-dark lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <i className={`text-xl ${open ? 'ri-close-line' : 'ri-menu-line'}`} />
        </button>
        </div>
      </div>

      <div
        className="h-1.5 bg-gradient-to-r from-brand-blue via-brand to-brand-orange"
        aria-hidden="true"
      />
      </div>

      {open && (
        <div className="border-t border-brand/10 bg-white lg:hidden">
          <div className="container-ugta flex flex-col gap-1 py-4">
            {links.slice(0, 2).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
                    isActive ? 'bg-brand-soft text-brand-dark' : 'text-ink-muted'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              className={`flex items-center justify-between rounded-md px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide ${
                location.pathname.startsWith('/programmes') ? 'bg-brand-soft text-brand-dark' : 'text-ink-muted'
              }`}
              aria-expanded={programmesOpen}
              onClick={() => setProgrammesOpen((value) => !value)}
            >
              Our Programmes
              <i className={`ri-arrow-down-s-line text-lg transition ${programmesOpen ? 'rotate-180' : ''}`} />
            </button>
            {programmesOpen &&
              programmeLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-md py-2.5 pl-8 pr-3 text-sm font-semibold uppercase tracking-wide ${
                      isActive ? 'text-brand-dark' : 'text-ink-muted'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            {links.slice(2).map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
                    isActive ? 'bg-brand-soft text-brand-dark' : 'text-ink-muted'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/donate" className="btn-primary mt-2 w-full">
              Donate Now
            </Link>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
