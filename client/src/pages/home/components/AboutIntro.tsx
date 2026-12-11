import { Link } from 'react-router-dom';
import { useSiteContent } from '../../../contexts/ContentContext';

export default function AboutIntro() {
  const { home } = useSiteContent();
  const about = home.about;
  const paragraphs = about.body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="bg-white py-12 md:py-14">
      <div className="container-ugta">
        <div className="mx-auto max-w-3xl text-center">
          {about.eyebrow || about.heading ? (
            <h2 className="eyebrow">{about.eyebrow || about.heading}</h2>
          ) : null}
          <div className="mt-5 space-y-3 text-justify">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-justify text-sm leading-relaxed text-ink-muted md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
          {about.supporting ? (
            <p className="mx-auto mt-6 max-w-xl font-display text-lg font-semibold leading-snug text-brand-dark md:text-xl">
              {about.supporting}
            </p>
          ) : null}
          <Link to={about.ctaLink || '/about'} className="btn-outline mt-6">
            {about.ctaLabel || 'Know more'}
            <i className="ri-arrow-right-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}
