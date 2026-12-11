import { Link } from 'react-router-dom';
import MetricValue from '../../../components/common/MetricValue';
import { useSiteContent } from '../../../contexts/ContentContext';
import type { Metric } from '../../../data/work';

function metricFromStat(value: string, label: string): Metric {
  const match = value.trim().match(/^(\D*)(\d{1,3}(?:,\d{2,3})*|\d+)(.*)$/);
  const suffix = match?.[3] ?? '';
  const amount = Number((match?.[2] || '').replace(/,/g, ''));
  if (!match || /\d/.test(suffix) || !Number.isFinite(amount)) {
    return { label, display: value };
  }
  return { label, to: amount, prefix: match[1], suffix };
}

export default function ImpactStrip() {
  const { home } = useSiteContent();
  const impact = home.impact;
  const featured = impact.stats.map((stat) => metricFromStat(stat.value, stat.label));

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
          {impact.eyebrow || impact.heading ? (
            <div>
              {impact.eyebrow ? <p className="eyebrow text-brand-dark">{impact.eyebrow}</p> : null}
              {impact.heading ? (
                <h2 className="mt-2 font-display text-[1.125rem] font-semibold text-ink md:text-[1.35rem]">
                  {impact.heading}
                </h2>
              ) : null}
            </div>
          ) : (
            <div />
          )}
          <Link
            to={impact.linkHref || '/impact'}
            className="text-sm font-bold uppercase tracking-wide text-ink hover:text-brand-dark"
          >
            {impact.linkLabel || 'View all impact metrics →'}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {featured.map((metric) => (
            <div key={metric.label} className="border-l border-ink/20 pl-4 md:pl-5">
              <div className="font-display text-3xl font-semibold text-ink md:text-4xl">
                <MetricValue metric={metric} />
              </div>
              <div className="mt-2 text-sm font-medium text-ink/80">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
