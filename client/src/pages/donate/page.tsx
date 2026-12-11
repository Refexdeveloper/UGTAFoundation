import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';
import DonationForm from './components/DonationForm';

export default function DonatePage() {
  const { donatePage } = useSiteContent();
  const { hero, intro, direct, support } = donatePage;

  return (
    <Layout>
      <PageHero
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.imageUrl}
        position={hero.objectPosition}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="container-ugta grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="bg-brand px-5 py-5 text-ink md:px-6">
              {support.heading ? <h2 className="font-display text-xl font-semibold">{support.heading}</h2> : null}
              <ul className="mt-4 space-y-3 text-sm text-ink/80">
                {support.items.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <i className={`${item.icon} mt-0.5 text-lg text-brand-dark`} />
                    <span>
                      {item.title ? <span className="font-semibold text-ink">{item.title}. </span> : null}
                      {item.lead}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {intro.eyebrow ? (
                <p className="font-display text-xl font-semibold text-brand md:text-2xl">{intro.eyebrow}</p>
              ) : null}
              {intro.heading ? <h3 className="mt-2 font-display text-lg font-semibold text-ink">{intro.heading}</h3> : null}
              <p className="mt-2 text-sm leading-relaxed text-ink-muted md:text-base">{intro.body}</p>
              <ul className="mt-4 space-y-2">
                {intro.points.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-ink-muted">
                    <i className="ri-checkbox-circle-fill mt-0.5 text-brand-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-accent/30 bg-accent-soft p-5">
              {direct.heading ? <h3 className="font-display text-lg font-semibold text-ink">{direct.heading}</h3> : null}
              <p className="mt-2 text-sm text-ink-muted">
                {direct.before}{' '}
                <a href={`mailto:${direct.email}`} className="font-semibold text-brand-dark underline">
                  {direct.email}
                </a>{' '}
                {direct.after}
              </p>
              <Link to={direct.ctaLink || '/contact'} className="btn-outline mt-4">
                {direct.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DonationForm submitLabel={support.buttonLabel} contactEmail={direct.email} />
          </div>
        </div>
      </section>
    </Layout>
  );
}
