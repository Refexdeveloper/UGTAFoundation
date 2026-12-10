import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../../../contexts/ContentContext';

const SLIDE_MS = 6000;

export default function ProgrammesSection() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [timer, setTimer] = useState(0);
  const { workAreas } = useSiteContent();
  const areas = workAreas;
  const count = areas.length;
  const active = count ? index % count : 0;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (count < 2 || reducedMotion) return undefined;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [count, reducedMotion, timer]);

  const show = (next: number) => {
    if (!count) return;
    setIndex((next + count) % count);
    setTimer((value) => value + 1);
  };

  return (
    <section className="section-pad bg-surface" aria-roledescription="carousel" aria-label="Areas of work">
      <div className="container-ugta">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-3">What we do</p>
          <h2 className="heading-display">Three areas of work</h2>
          <p className="mt-4 text-ink-muted">
            Sustainability and climate resilience, education, and healthcare — designed for lasting community impact.
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
            style={{
              width: `${count * 100}%`,
              transform: `translateX(-${(active * 100) / count}%)`,
            }}
          >
            {areas.map((area, slideIndex) => (
              <Link
                key={area.id}
                to={`/programmes/${area.id}`}
                className="group relative block min-h-[480px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:min-h-[540px]"
                style={{ width: `${100 / count}%` }}
                aria-hidden={slideIndex === active ? undefined : true}
                tabIndex={slideIndex === active ? undefined : -1}
              >
                <img
                  src={area.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/55 to-brand-dark/20" />
                <div className="absolute inset-x-0 bottom-0">
                  <div className="container-ugta pb-16 md:pb-20">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-xl text-ink">
                      <i className={area.icon} />
                    </span>
                    <h3 className="mt-4 font-display text-3xl font-semibold text-white md:text-4xl">{area.title}</h3>
                    <p className="mt-3 max-w-xl text-sm text-white/85 md:text-base">{area.lead}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
                      Explore
                      <i className="ri-arrow-right-line transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center" role="group" aria-label="Choose an area">
            <div className="flex items-center gap-2.5">
              {areas.map((area, slideIndex) => (
                <button
                  key={area.id}
                  type="button"
                  className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    slideIndex === active ? 'w-8 bg-brand' : 'w-2.5 bg-white/75 hover:bg-white'
                  }`}
                  aria-label={`Show ${area.title}`}
                  aria-current={slideIndex === active ? 'true' : undefined}
                  onClick={() => show(slideIndex)}
                />
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}
