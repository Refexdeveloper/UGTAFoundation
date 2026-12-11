import { Link } from 'react-router-dom';
import { useSiteContent } from '../../../contexts/ContentContext';

export default function SupportSection() {
  const { home } = useSiteContent();
  const support = home.support;

  return (
    <section className="section-pad bg-white">
      <div className="container-ugta">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          {support.eyebrow || support.heading ? (
            <div className="max-w-xl">
              {support.eyebrow ? <p className="eyebrow mb-3">{support.eyebrow}</p> : null}
              {support.heading ? <h2 className="heading-display">{support.heading}</h2> : null}
            </div>
          ) : (
            <div />
          )}
          <Link to={support.ctaLink || '/donate'} className="btn-primary self-start md:self-auto">
            {support.ctaLabel || 'Donate Now'}
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {support.cards.map((card) => (
            <Link key={card.id || card.title} to={card.link || '/donate'} className="group block">
              <div className="overflow-hidden">
                <img
                  src={card.imageUrl}
                  alt=""
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              {card.title ? (
                <h3 className="mt-5 font-display text-xl font-semibold text-ink group-hover:text-brand-dark">
                  {card.title}
                </h3>
              ) : null}
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.copy}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
