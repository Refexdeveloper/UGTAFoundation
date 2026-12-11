import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import MetricValue from '../../components/common/MetricValue';
import SdgIcon from '../../components/common/SdgIcon';
import { useSiteContent } from '../../contexts/ContentContext';

export default function ImpactPage() {
  const { impactPage } = useSiteContent();
  const { hero, glance, figures, sdgs } = impactPage;

  return (
    <Layout>
      <PageHero
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.imageUrl}
        position={hero.objectPosition}
      />

      <section className="section-pad bg-white">
        <div className="container-ugta">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            {glance.eyebrow ? <p className="eyebrow mb-3">{glance.eyebrow}</p> : null}
            {glance.heading ? <h2 className="heading-display">{glance.heading}</h2> : null}
            <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">{glance.body}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {figures.map((item) => (
              <article
                key={item.metric.label}
                className="rounded-2xl border border-brand/10 bg-surface px-5 py-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-xl text-ink">
                  <i className={item.icon} />
                </span>
                <div className="mt-4 font-display text-3xl font-semibold text-brand-dark">
                  <MetricValue metric={item.metric} />
                </div>
                <p className="mt-2 text-sm leading-snug text-ink-muted">{item.metric.label}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to={glance.ctaLink || '/programmes/sustainability'} className="btn-outline">
              {glance.ctaLabel || 'Explore the programmes'}
              <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-ugta">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            {sdgs.eyebrow ? <p className="eyebrow mb-3">{sdgs.eyebrow}</p> : null}
            {sdgs.heading ? <h2 className="heading-display">{sdgs.heading}</h2> : null}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sdgs.items.map((goal) => (
              <article key={goal.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <SdgIcon id={goal.id} title={goal.title} className="h-20 w-20 shrink-0" />
                <div>
                  <h3 className="font-semibold text-ink">
                    SDG {goal.id}
                    {goal.title ? ` · ${goal.title}` : ''}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{goal.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
