import { useEffect, useState } from 'react';
import { impactPageApi } from '../../../services/api';
import { defaultImpactPage, type ImpactPageContent } from '../../../data/impactContent';
import ImageField from './ImageField';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'glance' | 'figures' | 'sdgs';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'glance', label: 'At a glance' },
  { id: 'figures', label: 'Figures' },
  { id: 'sdgs', label: 'SDGs' },
];

const fieldClass =
  'w-full rounded-lg border border-brand/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-dark';

const icons = [
  ['ri-book-open-line', 'Book'],
  ['ri-community-line', 'Community'],
  ['ri-drop-line', 'Water'],
  ['ri-plant-line', 'Plant'],
  ['ri-lightbulb-flash-line', 'Light'],
  ['ri-heart-pulse-line', 'Health'],
  ['ri-graduation-cap-line', 'Graduation'],
  ['ri-basketball-line', 'Sport'],
  ['ri-bar-chart-box-line', 'Chart'],
];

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

export default function ImpactEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('hero');
  const [page, setPage] = useState<ImpactPageContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    impactPageApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) setPage({ ...defaultImpactPage, ...data });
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
        tab === 'figures'
          ? {
              items: page.figures.map((figure) => ({
                icon: figure.icon,
                label: figure.metric.label,
                prefix: figure.metric.prefix || '',
                suffix: figure.metric.suffix || '',
                display: figure.metric.display || '',
                to: figure.metric.to,
              })),
            }
          : page[tab];
      const next = await impactPageApi.save(tab, payload);
      setPage(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading impact page content…</p>;
  if (loadError || !page) {
    return <p className="text-sm text-red-700">{loadError || 'Impact content is unavailable.'}</p>;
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

        {tab === 'glance' && (
          <div className="space-y-4">
            <Field
              label="Eyebrow"
              value={page.glance.eyebrow}
              onChange={(eyebrow) => setPage({ ...page, glance: { ...page.glance, eyebrow } })}
            />
            <Field
              label="Heading"
              value={page.glance.heading}
              onChange={(heading) => setPage({ ...page, glance: { ...page.glance, heading } })}
            />
            <Field
              label="Text"
              multiline
              value={page.glance.body}
              onChange={(body) => setPage({ ...page, glance: { ...page.glance, body } })}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Button label"
                value={page.glance.ctaLabel}
                onChange={(ctaLabel) => setPage({ ...page, glance: { ...page.glance, ctaLabel } })}
              />
              <Field
                label="Button link"
                value={page.glance.ctaLink}
                onChange={(ctaLink) => setPage({ ...page, glance: { ...page.glance, ctaLink } })}
              />
            </div>
          </div>
        )}

        {tab === 'figures' && (
          <div className="space-y-4">
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setPage({
                  ...page,
                  figures: [...page.figures, { icon: 'ri-bar-chart-box-line', metric: { label: '' } }],
                })
              }
            >
              Add figure
            </button>
            {page.figures.map((figure, index) => {
              const known = icons.some(([icon]) => icon === figure.icon);
              return (
                <div key={`figure-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                  <div className="flex justify-end">
                    <OrderControls
                      index={index}
                      total={page.figures.length}
                      onMove={(to) => setPage({ ...page, figures: moveTo(page.figures, index, to) })}
                    />
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">Icon</span>
                    <select
                      value={figure.icon}
                      onChange={(event) => {
                        const figures = page.figures.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, icon: event.target.value } : item,
                        );
                        setPage({ ...page, figures });
                      }}
                      className={fieldClass}
                    >
                      {!known && <option value={figure.icon}>{figure.icon}</option>}
                      {icons.map(([icon, label]) => (
                        <option key={icon} value={icon}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="grid gap-3 md:grid-cols-3">
                    <Field
                      label="Prefix"
                      value={figure.metric.prefix || ''}
                      onChange={(prefix) => {
                        const figures = page.figures.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, metric: { ...item.metric, prefix } } : item,
                        );
                        setPage({ ...page, figures });
                      }}
                    />
                    <Field
                      label="Number"
                      value={figure.metric.to == null ? '' : String(figure.metric.to)}
                      onChange={(raw) => {
                        const figures = page.figures.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, metric: { ...item.metric, to: raw === '' ? undefined : Number(raw) } }
                            : item,
                        );
                        setPage({ ...page, figures });
                      }}
                    />
                    <Field
                      label="Suffix"
                      value={figure.metric.suffix || ''}
                      onChange={(suffix) => {
                        const figures = page.figures.map((item, itemIndex) =>
                          itemIndex === index ? { ...item, metric: { ...item.metric, suffix } } : item,
                        );
                        setPage({ ...page, figures });
                      }}
                    />
                  </div>
                  <Field
                    label="Or a phrase"
                    value={figure.metric.display || ''}
                    onChange={(display) => {
                      const figures = page.figures.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, metric: { ...item.metric, display } } : item,
                      );
                      setPage({ ...page, figures });
                    }}
                  />
                  <Field
                    label="Label"
                    value={figure.metric.label}
                    onChange={(label) => {
                      const figures = page.figures.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, metric: { ...item.metric, label } } : item,
                      );
                      setPage({ ...page, figures });
                    }}
                  />
                  <button
                    type="button"
                    className="text-sm font-semibold text-red-700"
                    onClick={() =>
                      setPage({ ...page, figures: page.figures.filter((_, itemIndex) => itemIndex !== index) })
                    }
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'sdgs' && (
          <div className="space-y-4">
            <Field
              label="Eyebrow"
              value={page.sdgs.eyebrow}
              onChange={(eyebrow) => setPage({ ...page, sdgs: { ...page.sdgs, eyebrow } })}
            />
            <Field
              label="Heading"
              value={page.sdgs.heading}
              onChange={(heading) => setPage({ ...page, sdgs: { ...page.sdgs, heading } })}
            />
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setPage({
                  ...page,
                  sdgs: { ...page.sdgs, items: [...page.sdgs.items, { id: 1, title: '', note: '' }] },
                })
              }
            >
              Add goal
            </button>
            {page.sdgs.items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={page.sdgs.items.length}
                    onMove={(to) =>
                      setPage({ ...page, sdgs: { ...page.sdgs, items: moveTo(page.sdgs.items, index, to) } })
                    }
                  />
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">
                    Goal number
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={17}
                    value={item.id}
                    onChange={(event) => {
                      const id = Number(event.target.value);
                      const items = page.sdgs.items.map((goal, itemIndex) =>
                        itemIndex === index ? { ...goal, id } : goal,
                      );
                      setPage({ ...page, sdgs: { ...page.sdgs, items } });
                    }}
                    className={fieldClass}
                  />
                </label>
                <Field
                  label="Title"
                  value={item.title}
                  onChange={(title) => {
                    const items = page.sdgs.items.map((goal, itemIndex) =>
                      itemIndex === index ? { ...goal, title } : goal,
                    );
                    setPage({ ...page, sdgs: { ...page.sdgs, items } });
                  }}
                />
                <Field
                  label="Note"
                  multiline
                  value={item.note}
                  onChange={(note) => {
                    const items = page.sdgs.items.map((goal, itemIndex) =>
                      itemIndex === index ? { ...goal, note } : goal,
                    );
                    setPage({ ...page, sdgs: { ...page.sdgs, items } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setPage({
                      ...page,
                      sdgs: {
                        ...page.sdgs,
                        items: page.sdgs.items.filter((_, itemIndex) => itemIndex !== index),
                      },
                    })
                  }
                >
                  Remove goal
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
