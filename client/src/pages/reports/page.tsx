import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';

export default function ReportsPage() {
  const { reportPage } = useSiteContent();
  const { hero, intro, documents } = reportPage;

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
          <div className="mx-auto mb-10 max-w-2xl text-center">
            {intro.eyebrow ? <p className="eyebrow mb-3">{intro.eyebrow}</p> : null}
            {intro.heading ? <h2 className="heading-display">{intro.heading}</h2> : null}
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{intro.body}</p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-3">
            {documents.map((report) => (
              <div
                key={report.title}
                className="flex items-center justify-between gap-4 border border-brand/10 bg-surface px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <i className="ri-file-text-line text-2xl text-brand-dark" />
                  {report.title ? <span className="font-medium text-ink">{report.title}</span> : null}
                </div>
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
                  {report.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
