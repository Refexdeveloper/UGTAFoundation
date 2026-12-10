import { Link } from 'react-router-dom';
import { useSiteContent } from '../../../contexts/ContentContext';

const causes = [
  {
    id: 'education',
    title: 'Enable every child to learn',
    copy: 'Early learning, student sponsorship and the schools and campuses that help young people thrive.',
  },
  {
    id: 'sustainability',
    title: 'Restore nature, build resilience',
    copy: 'Waterbodies, mangroves, tree cover and clean energy for climate-resilient communities.',
  },
  {
    id: 'healthcare',
    title: 'Bring care closer',
    copy: 'School wellness and screening that reach students and remote communities.',
  },
];

export default function SupportSection() {
  const { workAreas } = useSiteContent();
  return (
    <section className="section-pad bg-white">
      <div className="container-ugta">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow mb-3">Support a cause</p>
            <h2 className="heading-display">Be a part of the change</h2>
          </div>
          <Link to="/donate" className="btn-primary self-start md:self-auto">
            Donate Now
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {causes.map((cause) => {
            const area = workAreas.find((item) => item.id === cause.id);
            return (
              <Link key={cause.id} to={`/programmes/${cause.id}`} className="group block">
                <div className="overflow-hidden">
                  <img
                    src={area?.image}
                    alt=""
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink group-hover:text-brand-dark">
                  {cause.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{cause.copy}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
