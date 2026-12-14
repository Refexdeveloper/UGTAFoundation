import { useEffect, useState } from 'react';
import { donateApi } from '../../../services/api';
import { defaultDonatePage, type DonatePageContent } from '../../../data/donateContent';
import ImageField from './ImageField';
import NotifyEmails from './NotifyEmails';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'intro' | 'direct' | 'support' | 'notifications';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'Introduction' },
  { id: 'direct', label: 'Direct contribution' },
  { id: 'support', label: 'Where support goes' },
  { id: 'notifications', label: 'Notification emails' },
];

const icons = [
  ['ri-leaf-line', 'Leaf'],
  ['ri-book-open-line', 'Book'],
  ['ri-heart-pulse-line', 'Health'],
  ['ri-hand-heart-line', 'Care'],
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

export default function DonateEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('hero');
  const [page, setPage] = useState<DonatePageContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    donateApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) {
          setPage({
            ...defaultDonatePage,
            ...data,
            intro: data.intro || defaultDonatePage.intro,
            direct: data.direct || defaultDonatePage.direct,
            support: data.support || defaultDonatePage.support,
            notifyEmails: data.notifyEmails?.length ? data.notifyEmails : defaultDonatePage.notifyEmails,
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
        tab === 'hero'
          ? page.hero
          : tab === 'intro'
            ? page.intro
            : tab === 'direct'
              ? page.direct
              : tab === 'support'
                ? page.support
                : { emails: page.notifyEmails };
      const next = await donateApi.save(tab, payload);
      setPage(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading donate page content…</p>;
  if (loadError || !page) {
    return <p className="text-sm text-red-700">{loadError || 'Donate content is unavailable.'}</p>;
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
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() => setPage({ ...page, intro: { ...page.intro, points: [...page.intro.points, ''] } })}
            >
              Add point
            </button>
            {page.intro.points.map((point, index) => (
              <div key={`point-${index}`} className="space-y-2 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={page.intro.points.length}
                    onMove={(to) =>
                      setPage({ ...page, intro: { ...page.intro, points: moveTo(page.intro.points, index, to) } })
                    }
                  />
                </div>
                <Field
                  label={`Point ${index + 1}`}
                  multiline
                  value={point}
                  onChange={(value) => {
                    const points = page.intro.points.map((item, itemIndex) => (itemIndex === index ? value : item));
                    setPage({ ...page, intro: { ...page.intro, points } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setPage({
                      ...page,
                      intro: { ...page.intro, points: page.intro.points.filter((_, itemIndex) => itemIndex !== index) },
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'direct' && (
          <div className="space-y-4">
            <Field
              label="Heading"
              value={page.direct.heading}
              onChange={(heading) => setPage({ ...page, direct: { ...page.direct, heading } })}
            />
            <Field
              label="Text before email"
              value={page.direct.before}
              onChange={(before) => setPage({ ...page, direct: { ...page.direct, before } })}
            />
            <Field
              label="Email"
              value={page.direct.email}
              onChange={(email) => setPage({ ...page, direct: { ...page.direct, email } })}
            />
            <Field
              label="Text after email"
              value={page.direct.after}
              onChange={(after) => setPage({ ...page, direct: { ...page.direct, after } })}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Button label"
                value={page.direct.ctaLabel}
                onChange={(ctaLabel) => setPage({ ...page, direct: { ...page.direct, ctaLabel } })}
              />
              <Field
                label="Button link"
                value={page.direct.ctaLink}
                onChange={(ctaLink) => setPage({ ...page, direct: { ...page.direct, ctaLink } })}
              />
            </div>
          </div>
        )}

        {tab === 'support' && (
          <div className="space-y-4">
            <Field
              label="Heading"
              value={page.support.heading}
              onChange={(heading) => setPage({ ...page, support: { ...page.support, heading } })}
            />
            <Field
              label="Submit button label"
              value={page.support.buttonLabel}
              onChange={(buttonLabel) => setPage({ ...page, support: { ...page.support, buttonLabel } })}
            />
            <p className="text-xs text-ink-muted">This label is used on the donation form. Payment is confirmed with the donor after the form is submitted.</p>
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setPage({
                  ...page,
                  support: {
                    ...page.support,
                    items: [...page.support.items, { icon: 'ri-leaf-line', title: '', lead: '' }],
                  },
                })
              }
            >
              Add area
            </button>
            {page.support.items.map((item, index) => {
              const known = icons.some(([icon]) => icon === item.icon);
              return (
                <div key={`support-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                  <div className="flex justify-end">
                    <OrderControls
                      index={index}
                      total={page.support.items.length}
                      onMove={(to) =>
                        setPage({
                          ...page,
                          support: { ...page.support, items: moveTo(page.support.items, index, to) },
                        })
                      }
                    />
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">Icon</span>
                    <select
                      value={item.icon}
                      onChange={(event) => {
                        const items = page.support.items.map((area, itemIndex) =>
                          itemIndex === index ? { ...area, icon: event.target.value } : area,
                        );
                        setPage({ ...page, support: { ...page.support, items } });
                      }}
                      className={fieldClass}
                    >
                      {!known && <option value={item.icon}>{item.icon}</option>}
                      {icons.map(([icon, label]) => (
                        <option key={icon} value={icon}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <Field
                    label="Title"
                    value={item.title}
                    onChange={(title) => {
                      const items = page.support.items.map((area, itemIndex) =>
                        itemIndex === index ? { ...area, title } : area,
                      );
                      setPage({ ...page, support: { ...page.support, items } });
                    }}
                  />
                  <Field
                    label="Description"
                    multiline
                    value={item.lead}
                    onChange={(lead) => {
                      const items = page.support.items.map((area, itemIndex) =>
                        itemIndex === index ? { ...area, lead } : area,
                      );
                      setPage({ ...page, support: { ...page.support, items } });
                    }}
                  />
                  <button
                    type="button"
                    className="text-sm font-semibold text-red-700"
                    onClick={() =>
                      setPage({
                        ...page,
                        support: {
                          ...page.support,
                          items: page.support.items.filter((_, itemIndex) => itemIndex !== index),
                        },
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'notifications' && (
          <NotifyEmails
            emails={page.notifyEmails}
            onChange={(notifyEmails) => setPage({ ...page, notifyEmails })}
            intro="Each address here receives the donation form submission. The person who sends the form also receives a confirmation."
          />
        )}

        <button type="button" onClick={save} disabled={saving} className="btn-primary mt-8 disabled:opacity-60">
          {saving ? 'Saving…' : 'Save section'}
        </button>
      </div>
    </div>
  );
}
