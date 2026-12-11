import { useEffect, useState } from 'react';
import { reportsApi } from '../../../services/api';
import { defaultReportPage, type ReportPageContent } from '../../../data/reportContent';
import ImageField from './ImageField';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'intro' | 'documents';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'Introduction' },
  { id: 'documents', label: 'Documents' },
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

export default function ReportsEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('hero');
  const [page, setPage] = useState<ReportPageContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    reportsApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) setPage({ ...defaultReportPage, ...data });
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

  const save = async () => {
    if (!page) return;
    setSaving(true);
    try {
      const payload = tab === 'documents' ? { items: page.documents } : page[tab];
      const next = await reportsApi.save(tab, payload);
      setPage(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading reports page content…</p>;
  if (loadError || !page) {
    return <p className="text-sm text-red-700">{loadError || 'Reports content is unavailable.'}</p>;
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

        {tab === 'intro' && (
          <div className="space-y-4">
            <Field
              label="Eyebrow"
              value={page.intro.eyebrow}
              onChange={(eyebrow) => setPage({ ...page, intro: { ...page.intro, eyebrow } })}
            />
            <Field
              label="Heading"
              value={page.intro.heading}
              onChange={(heading) => setPage({ ...page, intro: { ...page.intro, heading } })}
            />
            <Field
              label="Text"
              multiline
              value={page.intro.body}
              onChange={(body) => setPage({ ...page, intro: { ...page.intro, body } })}
            />
          </div>
        )}

        {tab === 'documents' && (
          <div className="space-y-4">
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setPage({ ...page, documents: [...page.documents, { title: '', status: 'Coming soon' }] })
              }
            >
              Add report
            </button>
            {page.documents.map((document, index) => (
              <div key={`report-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={page.documents.length}
                    onMove={(to) => setPage({ ...page, documents: moveTo(page.documents, index, to) })}
                  />
                </div>
                <Field
                  label="Title"
                  value={document.title}
                  onChange={(title) => {
                    const documents = page.documents.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, title } : item,
                    );
                    setPage({ ...page, documents });
                  }}
                />
                <Field
                  label="Status"
                  value={document.status}
                  onChange={(status) => {
                    const documents = page.documents.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, status } : item,
                    );
                    setPage({ ...page, documents });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setPage({
                      ...page,
                      documents: page.documents.filter((_, itemIndex) => itemIndex !== index),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <button type="button" onClick={save} disabled={saving} className="btn-primary mt-8 disabled:opacity-60">
          {saving ? 'Saving…' : 'Save section'}
        </button>
      </div>
    </div>
  );
}
