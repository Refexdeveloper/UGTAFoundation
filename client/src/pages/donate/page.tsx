import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';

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

      <section className="section-pad bg-white">
        <div className="container-ugta grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">{intro.eyebrow}</p>
            <h2 className="heading-display text-[1.125rem] md:text-[1.35rem]">{intro.heading}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">{intro.body}</p>

            <ul className="mt-8 space-y-4">
              {intro.points.map((item) => (
                <li key={item} className="flex gap-3 text-ink-muted">
                  <i className="ri-checkbox-circle-fill mt-0.5 text-brand-dark" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-sm border border-accent/30 bg-accent-soft p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{direct.heading}</h3>
              <p className="mt-2 text-sm text-ink-muted">
                {direct.before}{' '}
                <a href={`mailto:${direct.email}`} className="font-semibold text-brand-dark underline">
                  {direct.email}
                </a>{' '}
                {direct.after}
              </p>
              <Link to={direct.ctaLink || '/contact'} className="btn-outline mt-5">
                {direct.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-brand px-6 py-8 text-ink md:px-8">
              <h3 className="font-display text-2xl font-semibold">{support.heading}</h3>
              <ul className="mt-6 space-y-4 text-sm text-ink/80">
                {support.items.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <i className={`${item.icon} text-xl text-brand-dark`} />
                    <span>
                      <span className="font-semibold text-ink">{item.title}. </span>
                      {item.lead}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn-primary mt-8 w-full !bg-ink !text-white hover:!bg-brand-blue"
                disabled
                title="Payment gateway integration pending"
              >
                {support.buttonLabel}
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
