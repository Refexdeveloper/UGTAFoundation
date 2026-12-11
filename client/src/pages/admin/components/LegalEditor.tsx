import { useEffect, useState } from 'react';
import { legalApi } from '../../../services/api';
import {
  defaultPrivacyPage,
  defaultTermsPage,
  type LegalPageContent,
} from '../../../data/legalContent';
import ImageField from './ImageField';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'body';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'body', label: 'Content' },
];

const fieldClass =
  'w-full rounded-lg border border-brand/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-dark';

function Field({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</span>
      {multiline ? (
        <textarea value={value} rows={4} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
      )}
    </label>
  );
}

export default function LegalEditor({
  slug,
  notify,
}: {
  slug: 'privacy' | 'terms';
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const fallback = slug === 'privacy' ? defaultPrivacyPage : defaultTermsPage;
  const [tab, setTab] = useState<Tab>('hero');
  const [page, setPage] = useState<LegalPageContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    legalApi
      .getAdmin(slug)
      .then((data) => {
        if (!cancelled) {
          setPage({
            ...fallback,
            ...data,
            paragraphs: data.paragraphs?.length ? data.paragraphs : fallback.paragraphs,
            closing: data.closing || fallback.closing,
          });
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
  }, [slug, fallback]);

  const save = async () => {
    if (!page) return;
    setSaving(true);
    try {
      const payload =
        tab === 'hero'
          ? page.hero
          : { paragraphs: page.paragraphs, closing: page.closing };
      const next = await legalApi.save(slug, tab, payload);
      setPage(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading page content…</p>;
  if (loadError || !page) {
    return <p className="text-sm text-red-700">{loadError || 'Page content is unavailable.'}</p>;
  }

  return (
    <div>
      <div className="flex gap-8 overflow-x-auto border-b border-[#e6e8ec]">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`shrink-0 border-b-2 px-1 pb-3 text-[15px] font-medium ${
              tab === item.id ? 'border-brand text-[#1c1f26]' : 'border-transparent text-[#8b919a]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'hero' && (
          <div className="space-y-4">
            <Field
              label="Title"
              value={page.hero.title}
              onChange={(title) => setPage({ ...page, hero: { ...page.hero, title } })}
            />
            <Field
              label="Subtitle"
              multiline
              value={page.hero.subtitle}
              onChange={(subtitle) => setPage({ ...page, hero: { ...page.hero, subtitle } })}
            />
            <ImageField
              label="Background image"
              value={page.hero.imageUrl}
              position={page.hero.objectPosition}
              onChange={(imageUrl) => setPage({ ...page, hero: { ...page.hero, imageUrl } })}
              onPositionChange={(objectPosition) => setPage({ ...page, hero: { ...page.hero, objectPosition } })}
              onRemove={() => setPage({ ...page, hero: { ...page.hero, imageUrl: '' } })}
            />
          </div>
        )}

        {tab === 'body' && (
          <div className="space-y-4">
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() => setPage({ ...page, paragraphs: [...page.paragraphs, ''] })}
            >
              Add paragraph
            </button>
            {page.paragraphs.map((paragraph, index) => (
              <div key={`paragraph-${index}`} className="space-y-2 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={page.paragraphs.length}
                    onMove={(to) => setPage({ ...page, paragraphs: moveTo(page.paragraphs, index, to) })}
                  />
                </div>
                <Field
                  label={`Paragraph ${index + 1}`}
                  multiline
                  value={paragraph}
                  onChange={(value) => {
                    const paragraphs = page.paragraphs.map((item, itemIndex) =>
                      itemIndex === index ? value : item,
                    );
                    setPage({ ...page, paragraphs });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setPage({
                      ...page,
                      paragraphs: page.paragraphs.filter((_, itemIndex) => itemIndex !== index),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            <Field
              label="Text before email"
              value={page.closing.before}
              onChange={(before) => setPage({ ...page, closing: { ...page.closing, before } })}
            />
            <Field
              label="Email"
              value={page.closing.email}
              onChange={(email) => setPage({ ...page, closing: { ...page.closing, email } })}
            />
            <Field
              label="Text after email"
              value={page.closing.after}
              onChange={(after) => setPage({ ...page, closing: { ...page.closing, after } })}
            />
          </div>
        )}

        <button type="button" onClick={save} disabled={saving} className="btn-primary mt-8 disabled:opacity-60">
          {saving ? 'Saving…' : 'Save section'}
        </button>
      </div>
    </div>
  );
}
