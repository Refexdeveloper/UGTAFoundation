import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../../../contexts/ContentContext';

const SLIDE_MS = 4500;
const MOVE_MS = 780;

const placeClass = {
  left: 'left-0 top-[11%] z-10 h-[78%] w-[24%] opacity-100',
  center: 'left-[26%] top-0 z-30 h-full w-[48%] opacity-100',
  right: 'left-[76%] top-[11%] z-10 h-[78%] w-[24%] opacity-100',
};

export default function ProgrammesSection() {
  const [index, setIndex] = useState(0);
  const [shift, setShift] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const movingRef = useRef(false);
  const directionRef = useRef<1 | -1>(1);
  const { home, workAreas } = useSiteContent();
  const cmsCards = home.programmes.cards.filter((card) => card.title && card.imageUrl);
  const areas = cmsCards.length
    ? cmsCards.map((card) => ({
        id: card.slug || String(card.id || card.title),
        title: card.title,
        lead: card.summary,
        image: card.imageUrl,
      }))
    : workAreas;
  const programmes = home.programmes;
  const count = areas.length;

  const mod = (value: number) => (count ? (value % count + count) % count : 0);
  const areaAt = (delta: number) => areas[mod(index + delta)];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const apply = () => setNarrow(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  const finish = () => {
    if (!movingRef.current) return;
    movingRef.current = false;
    const dir = directionRef.current;
    setShift(false);
    setIndex((current) => (count ? (current + dir + count) % count : 0));
  };

  const begin = (nextDirection: 1 | -1) => {
    if (count < 2 || movingRef.current) return;
    if (reducedMotion) {
      setIndex((current) => mod(current + nextDirection));
      return;
    }
    directionRef.current = nextDirection;
    movingRef.current = true;
    setDirection(nextDirection);
    setShift(true);
  };

  useEffect(() => {
    if (!shift) return undefined;
    const id = window.setTimeout(finish, MOVE_MS);
    return () => window.clearTimeout(id);
  }, [shift, count]);

  useEffect(() => {
    if (count < 2 || reducedMotion || paused || shift) return undefined;
    const id = window.setTimeout(() => begin(1), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [count, reducedMotion, paused, shift, index]);

  const show = (target: number) => {
    if (!count || movingRef.current) return;
    const steps = mod(target - index);
    if (steps === 0) return;
    if (steps === 1) begin(1);
    else if (steps === count - 1) begin(-1);
    else setIndex(mod(target));
  };

  const cards = (() => {
    if (!count) return [];
    if (narrow) {
      if (!shift) {
        return [
          { key: areaAt(0).id, area: areaAt(0), motion: 'left-0 top-0 z-30 h-full w-full', featured: true, hidden: false },
        ];
      }
      if (direction === 1) {
        return [
          { key: `${areaAt(0).id}-out`, area: areaAt(0), motion: 'programme-mobile-out', featured: true, hidden: true },
          { key: areaAt(1).id, area: areaAt(1), motion: 'programme-mobile-in', featured: true, hidden: false },
        ];
      }
      return [
        { key: `${areaAt(0).id}-out`, area: areaAt(0), motion: 'programme-mobile-out-right', featured: true, hidden: true },
        { key: areaAt(-1).id, area: areaAt(-1), motion: 'programme-mobile-in-left', featured: true, hidden: false },
      ];
    }
    if (!shift) {
      return [
        { key: areaAt(-1).id, area: areaAt(-1), motion: placeClass.left, featured: false, hidden: false },
        { key: areaAt(0).id, area: areaAt(0), motion: placeClass.center, featured: true, hidden: false },
        { key: areaAt(1).id, area: areaAt(1), motion: placeClass.right, featured: false, hidden: false },
      ];
    }
    if (direction === 1) {
      return [
        { key: `${areaAt(-1).id}-out`, area: areaAt(-1), motion: 'programme-to-off-left', featured: false, hidden: true },
        { key: areaAt(0).id, area: areaAt(0), motion: 'programme-to-left', featured: false, hidden: false },
        { key: areaAt(1).id, area: areaAt(1), motion: 'programme-to-center', featured: true, hidden: false },
        { key: areaAt(2).id, area: areaAt(2), motion: 'programme-from-off-right', featured: false, hidden: false },
      ];
    }
    return [
      { key: `${areaAt(1).id}-out`, area: areaAt(1), motion: 'programme-to-off-right', featured: false, hidden: true },
      { key: areaAt(0).id, area: areaAt(0), motion: 'programme-to-right', featured: false, hidden: false },
      { key: areaAt(-1).id, area: areaAt(-1), motion: 'programme-from-left-to-center', featured: true, hidden: false },
      { key: areaAt(-2).id, area: areaAt(-2), motion: 'programme-from-off-left', featured: false, hidden: false },
    ];
  })();

  return (
    <section className="bg-surface py-12 md:py-16" aria-roledescription="carousel" aria-label="Areas of work">
      <div className="container-ugta">
        {programmes.eyebrow || programmes.heading || programmes.description ? (
          <div className="mx-auto mb-8 max-w-2xl text-center">
            {programmes.eyebrow ? <p className="eyebrow mb-3">{programmes.eyebrow}</p> : null}
            {programmes.heading ? <h2 className="heading-display">{programmes.heading}</h2> : null}
            {programmes.description ? (
              <p className="mt-3 text-sm text-ink-muted md:text-base">{programmes.description}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="px-3 sm:px-6 lg:px-10">
        <div
          className="relative h-[440px] w-full overflow-hidden md:h-[400px] lg:h-[480px] xl:h-[528px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {cards.map((card) => (
            <Link
              key={card.key}
              to={`/programmes/${card.area.id}`}
              className={`absolute block overflow-hidden rounded-3xl bg-brand-dark shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${card.motion} ${
                card.featured ? 'shadow-2xl' : ''
              } ${card.hidden ? 'pointer-events-none' : ''}`}
              aria-hidden={card.hidden ? true : undefined}
              tabIndex={card.hidden ? -1 : undefined}
              onAnimationEnd={(event) => {
                if (event.target !== event.currentTarget) return;
                if (
                  event.animationName !== 'programme-to-center' &&
                  event.animationName !== 'programme-from-left-to-center' &&
                  event.animationName !== 'programme-mobile-in' &&
                  event.animationName !== 'programme-mobile-in-left'
                ) {
                  return;
                }
                finish();
              }}
            >
              <img src={card.area.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div
                className={`absolute inset-0 ${
                  card.featured
                    ? 'bg-gradient-to-t from-brand-dark via-brand-dark/45 to-brand-dark/10'
                    : 'bg-gradient-to-t from-brand-dark via-brand-dark/55 to-brand-dark/20'
                }`}
              />
              <div className={`absolute inset-x-0 bottom-0 ${card.featured ? 'p-5 md:p-7' : 'p-3 md:p-4'}`}>
                {card.area.title ? (
                  <h3
                    className={`font-display font-semibold text-white ${
                      card.featured ? 'text-2xl md:text-4xl' : 'line-clamp-3 text-sm md:text-lg'
                    }`}
                  >
                    {card.area.title}
                  </h3>
                ) : null}
                {card.featured && (
                  <p className="mt-2 max-w-xl text-sm text-white/85 md:text-base">{card.area.lead}</p>
                )}
                {card.featured && (
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
                    Explore
                    <i className="ri-arrow-right-line" />
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-6 flex justify-center" role="group" aria-label="Choose an area">
            <div className="flex items-center gap-2.5">
              {areas.map((area, slideIndex) => (
                <button
                  key={area.id}
                  type="button"
                  className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark ${
                    slideIndex === mod(index) ? 'w-8 bg-brand-dark' : 'w-2.5 bg-brand-dark/30 hover:bg-brand-dark/60'
                  }`}
                  aria-label={`Show ${area.title}`}
                  aria-current={slideIndex === mod(index) ? 'true' : undefined}
                  onClick={() => show(slideIndex)}
                />
              ))}
            </div>
          </div>
      )}
    </section>
  );
}
