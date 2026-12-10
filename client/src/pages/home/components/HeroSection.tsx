import { useEffect, useState } from 'react';
import CoverImage from '../../../components/common/CoverImage';
import { useSiteContent } from '../../../contexts/ContentContext';

const SLIDE_MS = 6500;

export default function HeroSection() {
  const { home } = useSiteContent();
  const hero = home.hero;
  const slides = hero.images.filter((image) => image.imageUrl);
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [timer, setTimer] = useState(0);

  const active = slides.length ? index % slides.length : 0;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || reducedMotion) return undefined;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, slides.length, timer]);

  const show = (next: number) => {
    if (!slides.length) return;
    setIndex((next + slides.length) % slides.length);
    setTimer((value) => value + 1);
  };

  return (
    <section
      className="relative min-h-[88vh] overflow-hidden md:min-h-[92vh]"
      aria-roledescription="carousel"
      aria-label="Foundation photographs"
    >
      {slides.map((image, slideIndex) => {
        const isActive = slideIndex === active;
        return (
          <CoverImage
            key={`${image.imageUrl}-${slideIndex}`}
            src={image.imageUrl}
            alt={image.altText || ''}
            position={image.objectPosition}
            motion={isActive && !reducedMotion}
            className={`transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'} ${
              isActive && !reducedMotion ? 'hero-enter-right' : ''
            }`}
          />
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/92 via-brand-dark/70 to-brand-dark/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />

      <div className="container-ugta relative z-10 flex min-h-[88vh] flex-col justify-end pb-16 md:min-h-[92vh] md:pb-20">
        <h1
          className="hero-fade max-w-3xl font-display text-4xl font-semibold leading-tight text-brand sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          style={{ animationDelay: '0.15s' }}
        >
          {hero.title}
        </h1>
        <p
          className="hero-fade mt-2 max-w-xl text-xl font-medium leading-snug text-white/95 md:text-2xl"
          style={{ animationDelay: '0.4s' }}
        >
          {hero.subtitle}
        </p>
        <p
          className="hero-fade mt-1.5 max-w-lg text-base leading-snug text-white/80 md:text-lg"
          style={{ animationDelay: '0.65s' }}
        >
          {hero.description}
        </p>
      </div>

      {slides.length > 1 && (
        <div
          className="absolute inset-x-0 bottom-8 z-20 flex justify-center"
          role="group"
          aria-label="Choose a photograph"
        >
          <div className="flex items-center gap-2.5">
            {slides.map((image, slideIndex) => (
              <button
                key={`${image.imageUrl}-dot-${slideIndex}`}
                type="button"
                className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  slideIndex === active ? 'w-8 bg-brand' : 'w-2.5 bg-white/75 hover:bg-white'
                }`}
                aria-label={`Show photograph ${slideIndex + 1} of ${slides.length}`}
                aria-current={slideIndex === active ? 'true' : undefined}
                onClick={() => show(slideIndex)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
