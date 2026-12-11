import SdgIcon from '../../../components/common/SdgIcon';
import { useSiteContent } from '../../../contexts/ContentContext';
import { defaultHome } from '../../../data/homeContent';

export default function SdgSection() {
  const { home } = useSiteContent();
  const section = home.sdgs?.items?.length ? home.sdgs : defaultHome.sdgs;
  const goals = section.items;

  return (
    <section className="bg-white py-6 md:py-8" aria-labelledby={section.heading ? 'home-sdg-heading' : undefined}>
      <div className="container-ugta">
        {section.heading ? (
          <h2 id="home-sdg-heading" className="mb-4 text-center font-display text-2xl font-semibold text-brand md:mb-5 md:text-3xl">
            {section.heading}
          </h2>
        ) : null}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-x-5 md:gap-y-2">
          {goals.map((goal) => (
            <article
              key={goal.id}
              className="flex min-w-0 items-center gap-2.5 rounded-lg bg-surface px-2.5 py-1.5 transition duration-300 ease-out hover:z-10 hover:scale-[1.03] hover:bg-white hover:shadow-md motion-reduce:transition-none motion-reduce:hover:scale-100 sm:gap-3 sm:px-3 sm:py-2"
            >
              <SdgIcon id={goal.id} title={goal.title} className="h-12 w-12 shrink-0 rounded-md sm:h-[3.6rem] sm:w-[3.6rem]" />
              <div className="min-w-0">
                {goal.title ? (
                  <h3 className="font-display text-[0.9rem] font-semibold leading-tight text-ink sm:text-[1.05rem]">{goal.title}</h3>
                ) : null}
                <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-ink-muted sm:text-[13px]">{goal.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
