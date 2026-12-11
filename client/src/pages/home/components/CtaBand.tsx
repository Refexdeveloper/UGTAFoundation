import { Link } from 'react-router-dom';
import CoverImage from '../../../components/common/CoverImage';
import { useSiteContent } from '../../../contexts/ContentContext';

export default function CtaBand() {
  const { home } = useSiteContent();
  const cta = home.cta;

  return (
    <section className="relative overflow-hidden">
      <CoverImage src={cta.imageUrl} position={cta.objectPosition} />
      <div className="absolute inset-0 bg-brand-dark/80" />
      <div className="container-ugta relative z-10 py-20 text-center md:py-24">
        {cta.heading ? (
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold text-white md:text-4xl">{cta.heading}</h2>
        ) : null}
        {cta.body ? <p className="mx-auto mt-4 max-w-2xl text-white/80">{cta.body}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to={cta.primaryLink || '/contact'} className="btn-primary">
            {cta.primaryLabel || 'Contact Us'}
          </Link>
          <Link to={cta.secondaryLink || '/donate'} className="btn-secondary">
            {cta.secondaryLabel || 'Contribute'}
          </Link>
        </div>
      </div>
    </section>
  );
}
