import { useEffect, useState } from 'react';
import Layout from '../../components/layout/Layout';
import PageHero from '../../components/common/PageHero';
import { galleryApi } from '../../services/api';
import { galleryAreas, type GalleryArea, type GalleryCard } from '../../data/gallery';
import { galleryStories } from '../../data/work';

function storyArea(title: string): GalleryArea {
  if (title === 'Ekal Vidyalaya') return 'education';
  if (title === 'Madras Seva Sadan') return 'healthcare';
  return 'sustainability';
}

const fallback: GalleryCard[] = galleryStories.map((story) => ({
  area: storyArea(story.title),
  title: story.title,
  caption: story.caption,
  images: [{ imageUrl: story.image, altText: story.title }],
}));

function GalleryLightbox({
  card,
  onClose,
}: {
  card: GalleryCard;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const count = card.images.length;
  const image = card.images[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') setIndex((current) => (current + 1) % count);
      if (event.key === 'ArrowLeft') setIndex((current) => (current - 1 + count) % count);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [count, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black"
      role="dialog"
      aria-modal="true"
      aria-label={card.title}
    >
      <img
        src={image.imageUrl}
        alt={image.altText || card.title}
        className="h-full w-full object-contain"
      />
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-2xl text-ink shadow-lg"
        aria-label="Close gallery"
      >
        <i className="ri-close-line" />
      </button>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-16 text-white">
        {card.title ? <p className="font-display text-xl font-semibold">{card.title}</p> : null}
        {card.caption && <p className="mt-1 text-sm text-white/80">{card.caption}</p>}
        {count > 1 && (
          <div className="mt-4 flex items-center gap-3 overflow-x-auto">
            <p className="shrink-0 text-sm font-semibold">
              {index + 1} / {count}
            </p>
            {card.images.map((item, itemIndex) => (
              <button
                key={item.id || item.imageUrl}
                type="button"
                onClick={() => setIndex(itemIndex)}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-md ${
                  itemIndex === index ? 'ring-2 ring-brand' : 'opacity-70'
                }`}
                aria-label={`Show image ${itemIndex + 1}`}
              >
                <img src={item.imageUrl} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => setIndex((current) => (current - 1 + count) % count)}
            className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-ink"
          >
            <i className="ri-arrow-left-s-line" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setIndex((current) => (current + 1) % count)}
            className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-2xl text-ink"
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </>
      )}
    </div>
  );
}

export default function GalleryPage() {
  const [cards, setCards] = useState<GalleryCard[]>(fallback);
  const [tab, setTab] = useState<GalleryArea>('sustainability');
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    galleryApi
      .getPublic()
      .then((data) => {
        if (!cancelled && data.cards.length) setCards(data.cards.filter((card) => card.images.length));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = cards.filter((card) => card.area === tab && card.images.length);
  const openCard = active === null ? null : visible[active];

  return (
    <Layout>
      <PageHero
        title="Stories from the field"
        subtitle="Water, learning, coastal restoration and care — moments from UGTA’s programmes."
        image="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="section-pad bg-white">
        <div className="container-ugta">
          <div className="mb-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Galleries">
            {galleryAreas.map((area) => {
              const selected = tab === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setTab(area.id);
                    setActive(null);
                  }}
                  className={`rounded-md px-5 py-2.5 text-sm font-bold uppercase tracking-wide ${
                    selected ? 'bg-brand text-ink' : 'bg-surface text-ink-muted hover:text-ink'
                  }`}
                >
                  {area.label}
                </button>
              );
            })}
          </div>
          {visible.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((card, index) => {
              const cover = card.images[0];
              return (
                <button
                  key={card.id || card.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className="group text-left"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={cover.imageUrl}
                      alt={cover.altText || card.title}
                      className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-brand-dark/80 px-3 py-1 text-xs font-bold text-white">
                      {card.images.length} {card.images.length === 1 ? 'photo' : 'photos'}
                    </span>
                  </div>
                  {card.title ? <h3 className="mt-4 font-display text-xl font-semibold text-ink">{card.title}</h3> : null}
                  {card.caption && <p className="mt-1 text-sm text-ink-muted">{card.caption}</p>}
                </button>
              );
            })}
          </div>
          ) : (
            <p className="text-center text-ink-muted">No photographs in this gallery yet.</p>
          )}
        </div>
      </section>

      {openCard && <GalleryLightbox card={openCard} onClose={() => setActive(null)} />}
    </Layout>
  );
}
