import { Link } from 'react-router-dom';
import { useSiteContent } from '../../contexts/ContentContext';

export default function Footer() {
  const { footer } = useSiteContent();
  return (
    <footer className="relative overflow-hidden bg-brand-dark text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at 18% 0%, rgba(125,194,68,0.32), transparent 50%), radial-gradient(ellipse at 88% 100%, rgba(40,121,182,0.38), transparent 46%)',
        }}
      />
      <div className="container-ugta relative z-10 pb-28 pt-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 font-display text-2xl font-semibold">
              {footer.brandName}
            </div>
            <p className="text-sm leading-relaxed text-white/75">{footer.tagline}</p>
            {footer.location && <p className="mt-4 text-sm text-white/65">{footer.location}</p>}
          </div>

          {footer.columns.map((column, columnIndex) => (
            <div key={column.id || column.title}>
              {column.title ? (
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">{column.title}</h3>
              ) : null}
              <ul className="space-y-2 text-sm text-white/75">
                {column.links.map((link) => (
                  <li key={link.id || `${column.title}-${link.href}`}>
                    {link.href.startsWith('/') ? (
                      <Link to={link.href} className="hover:text-brand">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="hover:text-brand">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              {columnIndex === footer.columns.length - 1 && (footer.email || footer.phone) && (
                <div className="mt-5 space-y-1 text-sm text-white/70">
                  {footer.email && (
                    <a href={`mailto:${footer.email}`} className="block hover:text-brand">
                      {footer.email}
                    </a>
                  )}
                  {footer.phone && (
                    <a href={`tel:${footer.phone.replace(/\s/g, '')}`} className="block hover:text-brand">
                      {footer.phone}
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {footer.legalName}. All rights reserved.
          </p>
          {(footer.registration12a || footer.registration80g) && (
            <p>
              {footer.registration12a && <>12A: {footer.registration12a}</>}
              {footer.registration12a && footer.registration80g && ' · '}
              {footer.registration80g && <>80G: {footer.registration80g}</>}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
