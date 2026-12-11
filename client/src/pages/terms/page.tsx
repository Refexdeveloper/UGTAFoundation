import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';

export default function TermsPage() {
  const { termsPage } = useSiteContent();
  const { hero, paragraphs, closing } = termsPage;

  return (
    <Layout>
      <PageHero
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.imageUrl}
        position={hero.objectPosition}
      />
      <section className="section-pad bg-white">
        <div className="container-ugta max-w-3xl space-y-4 text-ink-muted">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            {closing.before}{' '}
            <a className="text-brand-dark underline" href={`mailto:${closing.email}`}>
              {closing.email}
            </a>
            {closing.after}
          </p>
        </div>
      </section>
    </Layout>
  );
}
