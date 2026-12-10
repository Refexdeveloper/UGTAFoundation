import { Link } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import MetricValue from '../../components/common/MetricValue';
import { highlights, sdgs, workIntro } from '../../data/work';

export default function ImpactPage() {
  return (
    <Layout>
      <PageHero
        title="Our work, our impact"
        subtitle="Numbers from water, learning, energy and care — and the global goals they support."
        image="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-ugta">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="eyebrow mb-3">At a glance</p>
            <h2 className="heading-display">Impact that keeps growing</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">{workIntro[1]}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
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
            <Link to="/programmes/sustainability" className="btn-outline">
              Explore the programmes
              <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-ugta">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow mb-3">Global goals</p>
            <h2 className="heading-display">SDGs we contribute to</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sdgs.filter((goal) => [3, 4, 5, 6, 7, 10, 11, 13, 14, 15, 17].includes(goal.id)).map((goal) => (
              <article key={goal.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <span
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-xl text-white"
                  style={{ backgroundColor: goal.color }}
                >
                  <span className="text-center leading-none">
                    <i className={`${goal.icon} text-xl`} />
                    <span className="mt-1 block text-sm font-bold">{goal.id}</span>
                  </span>
                </span>
                <div>
                  <h3 className="font-semibold text-ink">
                    SDG {goal.id} · {goal.title}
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
