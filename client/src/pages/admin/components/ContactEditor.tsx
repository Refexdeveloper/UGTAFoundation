import { useEffect, useState } from 'react';
import { contactPageApi } from '../../../services/api';
import { defaultContactPage, type ContactKind, type ContactPageContent } from '../../../data/contactContent';
import ImageField from './ImageField';
import NotifyEmails from './NotifyEmails';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'details' | 'notifications';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'details', label: 'Contact details' },
  { id: 'notifications', label: 'Notification emails' },
];

const kinds: { id: ContactKind; label: string }[] = [
  { id: 'office', label: 'Office' },
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone' },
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
        <textarea value={value} rows={3} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
      )}
    </label>
  );
}

export default function ContactEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('hero');
  const [page, setPage] = useState<ContactPageContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    contactPageApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) {
          setPage({
            ...defaultContactPage,
            ...data,
            details: data.details || defaultContactPage.details,
            notifyEmails: data.notifyEmails?.length ? data.notifyEmails : defaultContactPage.notifyEmails,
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
  }, []);

  const save = async () => {
    if (!page) return;
    setSaving(true);
    try {
      const payload =
        tab === 'hero' ? page.hero : tab === 'details' ? page.details : { emails: page.notifyEmails };
      const next = await contactPageApi.save(tab, payload);
      setPage(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading contact page content…</p>;
  if (loadError || !page) {
    return <p className="text-sm text-red-700">{loadError || 'Contact content is unavailable.'}</p>;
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

        {tab === 'details' && (
          <div className="space-y-4">
            <Field
              label="Eyebrow"
              value={page.details.eyebrow}
              onChange={(eyebrow) => setPage({ ...page, details: { ...page.details, eyebrow } })}
            />
            <Field
              label="Heading"
              value={page.details.heading}
              onChange={(heading) => setPage({ ...page, details: { ...page.details, heading } })}
            />
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setPage({
                  ...page,
                  details: {
                    ...page.details,
                    items: [...page.details.items, { kind: 'office', label: '', value: '' }],
                  },
                })
              }
            >
              Add detail
            </button>
            {page.details.items.map((item, index) => (
              <div key={`detail-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={page.details.items.length}
                    onMove={(to) =>
                      setPage({
                        ...page,
                        details: { ...page.details, items: moveTo(page.details.items, index, to) },
                      })
                    }
                  />
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">Type</span>
                  <select
                    value={item.kind}
                    onChange={(event) => {
                      const kind = event.target.value as ContactKind;
                      const items = page.details.items.map((detail, itemIndex) =>
                        itemIndex === index ? { ...detail, kind } : detail,
                      );
                      setPage({ ...page, details: { ...page.details, items } });
                    }}
                    className={fieldClass}
                  >
                    {kinds.map((kind) => (
                      <option key={kind.id} value={kind.id}>
                        {kind.label}
                      </option>
                    ))}
                  </select>
                </label>
                <Field
                  label="Label"
                  value={item.label}
                  onChange={(label) => {
                    const items = page.details.items.map((detail, itemIndex) =>
                      itemIndex === index ? { ...detail, label } : detail,
                    );
                    setPage({ ...page, details: { ...page.details, items } });
                  }}
                />
                <Field
                  label="Text"
                  value={item.value}
                  onChange={(value) => {
                    const items = page.details.items.map((detail, itemIndex) =>
                      itemIndex === index ? { ...detail, value } : detail,
                    );
                    setPage({ ...page, details: { ...page.details, items } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setPage({
                      ...page,
                      details: {
                        ...page.details,
                        items: page.details.items.filter((_, itemIndex) => itemIndex !== index),
                      },
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'notifications' && (
          <NotifyEmails
            emails={page.notifyEmails}
            onChange={(notifyEmails) => setPage({ ...page, notifyEmails })}
            intro="Each address here receives the contact form submission. The person who sends the form also receives a confirmation."
          />
        )}

        <button type="button" onClick={save} disabled={saving} className="btn-primary mt-8 disabled:opacity-60">
          {saving ? 'Saving…' : 'Save section'}
        </button>
      </div>
    </div>
  );
}
