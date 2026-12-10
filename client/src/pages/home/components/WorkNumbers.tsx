import { Link } from 'react-router-dom';
import MetricValue from '../../../components/common/MetricValue';
import { highlights } from '../../../data/work';

export default function WorkNumbers() {
  return (
    <section className="section-pad bg-white">
      <div className="container-ugta">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Our work, our impact</p>
            <h2 className="heading-display">Figures from the field</h2>
          </div>
          <Link to="/impact" className="text-sm font-bold uppercase tracking-wide text-brand-dark hover:underline">
            See all impact →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article key={item.metric.label} className="rounded-2xl bg-surface px-5 py-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-lg text-ink">
                <i className={item.icon} />
              </span>
              <div className="mt-4 font-display text-3xl font-semibold text-brand-dark">
                <MetricValue metric={item.metric} />
              </div>
              <p className="mt-2 text-sm leading-snug text-ink-muted">{item.metric.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
