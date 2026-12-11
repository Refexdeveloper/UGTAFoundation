import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Handshake,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sprout,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';

const valueMarks: Record<string, { icon: LucideIcon; from: string; to: string }> = {
  integrity: { icon: ShieldCheck, from: '#1F7A3A', to: '#0C4A24' },
  inclusion: { icon: Users, from: '#3B93C9', to: '#235EAC' },
  compassion: { icon: HeartHandshake, from: '#F08A52', to: '#D45622' },
  sustainability: { icon: Sprout, from: '#8ED14F', to: '#3F7E44' },
  accountability: { icon: Scale, from: '#4C8FD6', to: '#1D4E89' },
  collaboration: { icon: Handshake, from: '#5CB85C', to: '#139B49' },
};

function ValueCard({ value, index }: { value: string; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const mark = valueMarks[value.trim().toLowerCase()] ?? {
    icon: Sparkles,
    from: '#7DC244',
    to: '#0C4A24',
  };
  const Icon = mark.icon;

  useEffect(() => {
    const node = ref.current;
    if (!node || shown) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <article
      ref={ref}
      style={{ transitionDelay: shown ? `${index * 90}ms` : '0ms' }}
      className={`rise-parent group rounded-3xl border border-brand/10 bg-white px-5 py-8 text-center shadow-sm transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <div className="relative mx-auto mb-5 h-16 w-16">
        <span
          className="absolute inset-1 rounded-2xl opacity-40 blur-md transition duration-500 group-hover:opacity-70"
          style={{ background: mark.from }}
        />
        <span
          className="value-icon relative grid h-16 w-16 place-items-center rounded-2xl text-white shadow-lg"
          style={{ background: `linear-gradient(145deg, ${mark.from}, ${mark.to})` }}
        >
          <Icon size={30} strokeWidth={1.75} />
        </span>
      </div>
      <h3 className="font-display text-xl font-semibold text-ink">{value}</h3>
    </article>
  );
}

export default function AboutPage() {
  const { hash } = useLocation();
  const { about } = useSiteContent();
  const paragraphs = about.story.body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <Layout>
      <PageHero
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        image={about.hero.imageUrl}
        position={about.hero.objectPosition}
      />

      <section className="bg-white py-12 md:py-14">
        <div className="container-ugta">
          <div className="mx-auto max-w-3xl text-center">
            {about.story.eyebrow ? <h2 className="eyebrow">{about.story.eyebrow}</h2> : null}
            <div className="mt-5 space-y-3 text-justify">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-justify text-sm leading-relaxed text-ink-muted md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-soft">
        <div className="container-ugta grid gap-10 md:grid-cols-2">
          <div>
            {about.vision.eyebrow ? <p className="eyebrow mb-3">{about.vision.eyebrow}</p> : null}
            <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">{about.vision.body}</p>
          </div>
          <div>
            {about.mission.eyebrow ? <p className="eyebrow mb-3">{about.mission.eyebrow}</p> : null}
            <ul className="mt-4 space-y-3">
              {about.mission.items.map((item) => (
                <li key={item} className="flex gap-3 text-ink-muted">
                  <i className="ri-checkbox-circle-fill mt-0.5 text-brand-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="values" className="section-pad scroll-mt-24 bg-white">
        <div className="container-ugta">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            {about.values.eyebrow ? <p className="eyebrow mb-3">{about.values.eyebrow}</p> : null}
            {about.values.heading ? <h2 className="heading-display">{about.values.heading}</h2> : null}
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {about.values.items.map((value, index) => (
              <ValueCard key={value} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-ugta grid gap-8 md:grid-cols-3">
          {about.details.map((detail) => (
            <div key={detail.label}>
              {detail.label ? <p className="eyebrow mb-2">{detail.label}</p> : null}
              <p className="text-ink-muted">{detail.value}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
