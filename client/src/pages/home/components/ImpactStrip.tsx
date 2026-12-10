import { Link } from 'react-router-dom';
import MetricValue from '../../../components/common/MetricValue';
import { highlights } from '../../../data/work';

export default function ImpactStrip() {
  const featured = highlights.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-brand py-14 md:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 12% 50%, rgba(40,121,182,0.22), transparent 42%), radial-gradient(circle at 90% 20%, rgba(255,255,255,0.38), transparent 36%)',
        }}
      />
      <div className="container-ugta relative z-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand-dark">Our impact</p>
            <h2 className="mt-2 font-display text-[1.125rem] font-semibold text-ink md:text-[1.35rem]">
              Creating impact that matters
            </h2>
          </div>
          <Link
            to="/impact"
            className="text-sm font-bold uppercase tracking-wide text-ink hover:text-brand-dark"
          >
            View all impact metrics →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {featured.map((item) => (
            <div key={item.metric.label} className="border-l border-ink/20 pl-4 md:pl-5">
              <div className="font-display text-3xl font-semibold text-ink md:text-4xl">
                <MetricValue metric={item.metric} />
              </div>
              <div className="mt-2 text-sm font-medium text-ink/80">{item.metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
