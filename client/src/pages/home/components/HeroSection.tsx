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
      <h1 className="sr-only">UGTA Foundation</h1>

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
