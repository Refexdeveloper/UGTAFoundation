import { Navigate, useParams } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import MetricValue from '../../components/common/MetricValue';
import { sdgs } from '../../data/work';
import { useSiteContent } from '../../contexts/ContentContext';
import SdgIcon from '../../components/common/SdgIcon';

const extraSdgTitles: Record<number, string> = {
  8: 'Decent Work and Economic Growth',
  16: 'Peace, Justice and Strong Institutions',
};

function SdgMark({ id }: { id: number }) {
  if (id < 1 || id > 17) return null;
  const goal = sdgs.find((item) => item.id === id);
  const title = goal?.title || extraSdgTitles[id] || `Sustainable Development Goal ${id}`;
  return <SdgIcon id={id} title={title} className="h-24 w-24" />;
}

export default function ProgrammesPage() {
  const { areaId } = useParams();
  const { workAreas } = useSiteContent();
  const area = workAreas.find((item) => item.id === areaId);

  if (!area) return <Navigate to="/programmes/sustainability" replace />;

  return (
    <Layout>
      <PageHero title={area.title} subtitle={area.lead} image={area.image} />

      <section className="section-pad bg-white">
        <div className="container-ugta">
          <p className="max-w-3xl text-base leading-relaxed text-ink-muted md:text-lg">{area.summary}</p>
          {area.banner && (area.banner.title || area.banner.body) && (
            <div className="mt-8 flex gap-4 rounded-2xl bg-brand-soft px-5 py-5 md:px-6">
              <i className={`${area.banner.icon || 'ri-drop-line'} mt-1 text-2xl text-brand-blue`} />
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">{area.banner.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted md:text-base">{area.banner.body}</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12">
          {area.projects.map((project, projectIndex) => {
            const imageLeft = projectIndex % 2 === 0;
            return (
              <article key={project.title} className="grid lg:grid-cols-2">
                <div
                  className={`relative min-h-[280px] sm:min-h-[380px] lg:min-h-[520px] ${
                    imageLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div
                  className={`flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 xl:px-20 ${
                    imageLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-xl text-brand-dark">
                      <i className={project.icon} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-brand-dark">{project.place}</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-ink">{project.title}</h2>
                      <p className="mt-1 text-sm font-semibold text-ink">{project.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">{project.body}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-xl bg-surface px-3 py-3">
                        <div className="font-display text-2xl font-semibold text-brand-dark">
                          <MetricValue metric={metric} />
                        </div>
                        <p className="mt-1 text-xs leading-snug text-ink-muted">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.sdgs.map((id) => (
                      <SdgMark key={id} id={id} />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
