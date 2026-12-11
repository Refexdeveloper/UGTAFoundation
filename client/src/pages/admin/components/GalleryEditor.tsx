import { useEffect, useRef, useState } from 'react';
import { galleryApi, uploadImage } from '../../../services/api';
import { galleryAreas, type GalleryArea, type GalleryCard, type GalleryImage } from '../../../data/gallery';
import OrderControls, { moveTo } from './OrderControls';

const fieldClass =
  'w-full rounded-lg border border-[#e4e7ec] bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-dark';

function emptyImage(): GalleryImage {
  return { imageUrl: '', altText: '' };
}

function ImageRow({
  image,
  index,
  total,
  onMove,
  onChange,
  onRemove,
}: {
  image: GalleryImage;
  index: number;
  total: number;
  onMove: (to: number) => void;
  onChange: (image: GalleryImage) => void;
  onRemove: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (file: File) => {
    setUploading(true);
    setError('');
    try {
      onChange({ ...image, imageUrl: await uploadImage(file) });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-lg bg-[#f7f8fa] p-3">
      <div className="flex items-start gap-3">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-md bg-white">
          {image.imageUrl ? (
            <img src={image.imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-[#b0b7c3]">
              <i className="ri-image-line text-xl" />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            value={image.imageUrl}
            onChange={(event) => onChange({ ...image, imageUrl: event.target.value })}
            placeholder="Paste an image URL or upload a file"
            className={fieldClass}
          />
          <div className="flex flex-wrap items-center gap-3">
            <OrderControls index={index} total={total} onMove={onMove} />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-sm font-semibold text-brand-dark"
            >
              {uploading ? 'Uploading…' : 'Upload Image'}
            </button>
            <button type="button" onClick={onRemove} className="text-sm font-semibold text-red-600">
              Remove
            </button>
          </div>
          {error && <p className="text-sm text-red-700">{error}</p>}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) upload(file);
        }}
      />
    </div>
  );
}

export default function GalleryEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [cards, setCards] = useState<GalleryCard[] | null>(null);
  const [tab, setTab] = useState<GalleryArea>('sustainability');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    galleryApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) {
          setCards(data.cards.map((card) => ({ ...card, area: card.area || 'sustainability' })));
        }
      })
      .catch((error: Error) => {
        if (!cancelled) setLoadError(error.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const updateCard = (index: number, card: GalleryCard) => {
    setCards((current) => current?.map((item, itemIndex) => (itemIndex === index ? card : item)) || null);
  };

  const save = async () => {
    if (!cards) return;
    setSaving(true);
    try {
      const next = await galleryApi.save(cards);
      setCards(next.cards);
      notify('Saved. Refresh the gallery page to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading gallery…</p>;
  if (loadError || !cards) {
    return <p className="text-sm text-red-700">{loadError || 'Gallery is unavailable.'}</p>;
  }

  const visible = cards
    .map((card, index) => ({ card, index }))
    .filter((item) => item.card.area === tab);

  const moveVisible = (from: number, to: number) => {
    const nextSubset = moveTo(visible.map((item) => item.card), from, to);
    const next = cards.slice();
    visible.forEach((item, position) => {
      next[item.index] = nextSubset[position];
    });
    setCards(next);
  };

  return (
    <div className="rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight">Gallery</h2>
          <p className="mt-1 text-sm text-[#667085]">
            Choose a gallery, then edit its cards. The first image is the cover. Save to keep the order.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setCards([...cards, { area: tab, title: '', caption: '', images: [emptyImage()] }])
          }
          className="text-sm font-semibold text-brand-dark"
        >
          Add card
        </button>
      </div>

      <div className="mt-6 flex gap-6 overflow-x-auto border-b border-[#e6e8ec]" role="tablist">
        {galleryAreas.map((area) => (
          <button
            key={area.id}
            type="button"
            role="tab"
            aria-selected={tab === area.id}
            onClick={() => setTab(area.id)}
            className={`shrink-0 border-b-2 px-1 pb-3 text-[15px] font-medium ${
              tab === area.id
                ? 'border-brand text-[#1c1f26]'
                : 'border-transparent text-[#667085] hover:text-[#1c1f26]'
            }`}
          >
            {area.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        {visible.map(({ card, index }, position) => (
          <section key={card.id || `card-${index}`} className="rounded-xl border border-[#e6e8ec] p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#667085]">
                Card {position + 1}
                <span className="ml-2 font-semibold normal-case tracking-normal">
                  {card.images.length} {card.images.length === 1 ? 'image' : 'images'}
                </span>
              </h3>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
                  Gallery
                  <select
                    aria-label={`Gallery for card ${position + 1}`}
                    value={card.area}
                    onChange={(event) =>
                      updateCard(index, { ...card, area: event.target.value as GalleryArea })
                    }
                    className="rounded-md border border-[#e4e7ec] bg-white px-2 py-1 text-sm font-semibold normal-case tracking-normal text-ink"
                  >
                    {galleryAreas.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.label}
                      </option>
                    ))}
                  </select>
                </label>
                <OrderControls
                  index={position}
                  total={visible.length}
                  onMove={(to) => moveVisible(position, to)}
                />
              <button
                type="button"
                className="text-sm font-semibold text-red-600"
                onClick={() => setCards(cards.filter((_, itemIndex) => itemIndex !== index))}
              >
                Remove card
              </button>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">
                  Title
                </span>
                <input
                  value={card.title}
                  onChange={(event) => updateCard(index, { ...card, title: event.target.value })}
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">
                  Caption
                </span>
                <input
                  value={card.caption}
                  onChange={(event) => updateCard(index, { ...card, caption: event.target.value })}
                  className={fieldClass}
                />
              </label>
            </div>
            <div className="mt-4 space-y-3">
              {card.images.map((image, imageIndex) => (
                <ImageRow
                  key={image.id || `image-${imageIndex}`}
                  image={image}
                  index={imageIndex}
                  total={card.images.length}
                  onMove={(to) =>
                    updateCard(index, { ...card, images: moveTo(card.images, imageIndex, to) })
                  }
                  onChange={(next) => {
                    const images = card.images.map((item, itemIndex) =>
                      itemIndex === imageIndex ? next : item,
                    );
                    updateCard(index, { ...card, images });
                  }}
                  onRemove={() =>
                    updateCard(index, {
                      ...card,
                      images: card.images.filter((_, itemIndex) => itemIndex !== imageIndex),
                    })
                  }
                />
              ))}
              <button
                type="button"
                className="text-sm font-semibold text-brand-dark"
                onClick={() => updateCard(index, { ...card, images: [...card.images, emptyImage()] })}
              >
                Add image
              </button>
            </div>
          </section>
        ))}
        {visible.length === 0 && <p className="text-sm text-ink-muted">No cards in this gallery yet.</p>}
      </div>

      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="mt-8 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink disabled:opacity-60"
      >
        {saving ? 'Saving…' : 'Save gallery'}
      </button>
    </div>
  );
}
