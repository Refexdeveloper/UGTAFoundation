import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';

export default function PrivacyPolicyPage() {
  const { privacyPage } = useSiteContent();
  const { hero, paragraphs, closing } = privacyPage;

  return (
    <Layout>
      <PageHero
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.imageUrl}
        position={hero.objectPosition}
      />
      <section className="section-pad bg-white">
        <div className="container-ugta prose prose-neutral max-w-3xl">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            {closing.before}{' '}
            <a href={`mailto:${closing.email}`}>{closing.email}</a>
            {closing.after}
          </p>
        </div>
      </section>
    </Layout>
  );
}
