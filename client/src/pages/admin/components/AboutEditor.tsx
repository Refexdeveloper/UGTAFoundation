import { useEffect, useState } from 'react';
import { aboutApi } from '../../../services/api';
import { defaultAbout, type AboutContent } from '../../../data/aboutContent';
import ImageField from './ImageField';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'story' | 'vision' | 'mission' | 'values' | 'details';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'story', label: 'Story' },
  { id: 'vision', label: 'Vision' },
  { id: 'mission', label: 'Mission' },
  { id: 'values', label: 'Values' },
  { id: 'details', label: 'Details' },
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
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">
        {label}
      </span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          className={fieldClass}
        />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
      )}
    </label>
  );
}

export default function AboutEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('hero');
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    aboutApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) setAbout({ ...defaultAbout, ...data });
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
    if (!about) return;
    setSaving(true);
    try {
      const payload = about[tab];
      const next = await aboutApi.save(tab, tab === 'details' ? { items: about.details } : payload);
      setAbout(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading about page content…</p>;
  if (loadError || !about) {
    return <p className="text-sm text-red-700">{loadError || 'About content is unavailable.'}</p>;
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
              value={about.hero.title}
              onChange={(title) => setAbout({ ...about, hero: { ...about.hero, title } })}
            />
            <Field
              label="Subtitle"
              value={about.hero.subtitle}
              onChange={(subtitle) => setAbout({ ...about, hero: { ...about.hero, subtitle } })}
            />
            <ImageField
              label="Background image"
              value={about.hero.imageUrl}
              position={about.hero.objectPosition}
              onChange={(imageUrl) => setAbout({ ...about, hero: { ...about.hero, imageUrl } })}
              onPositionChange={(objectPosition) =>
                setAbout({ ...about, hero: { ...about.hero, objectPosition } })
              }
              onRemove={() => setAbout({ ...about, hero: { ...about.hero, imageUrl: '' } })}
            />
          </div>
        )}

        {tab === 'story' && (
          <div className="space-y-4">
            <Field
              label="Title"
              value={about.story.eyebrow}
              onChange={(eyebrow) => setAbout({ ...about, story: { ...about.story, eyebrow } })}
            />
            <Field
              label="Body"
              multiline
              value={about.story.body}
              onChange={(body) => setAbout({ ...about, story: { ...about.story, body } })}
            />
            <p className="text-xs text-ink-muted">Separate paragraphs with a blank line.</p>
          </div>
        )}

        {tab === 'vision' && (
          <div className="space-y-4">
            <Field
              label="Title"
              value={about.vision.eyebrow}
              onChange={(eyebrow) => setAbout({ ...about, vision: { ...about.vision, eyebrow } })}
            />
            <Field
              label="Vision"
              multiline
              value={about.vision.body}
              onChange={(body) => setAbout({ ...about, vision: { ...about.vision, body } })}
            />
          </div>
        )}

        {tab === 'mission' && (
          <div className="space-y-4">
            <Field
              label="Title"
              value={about.mission.eyebrow}
              onChange={(eyebrow) => setAbout({ ...about, mission: { ...about.mission, eyebrow } })}
            />
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setAbout({ ...about, mission: { ...about.mission, items: [...about.mission.items, ''] } })
              }
            >
              Add point
            </button>
            {about.mission.items.map((item, index) => (
              <div key={`mission-${index}`} className="space-y-2 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={about.mission.items.length}
                    onMove={(to) =>
                      setAbout({
                        ...about,
                        mission: { ...about.mission, items: moveTo(about.mission.items, index, to) },
                      })
                    }
                  />
                </div>
                <Field
                  label={`Point ${index + 1}`}
                  multiline
                  value={item}
                  onChange={(value) => {
                    const items = about.mission.items.map((line, itemIndex) =>
                      itemIndex === index ? value : line,
                    );
                    setAbout({ ...about, mission: { ...about.mission, items } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setAbout({
                      ...about,
                      mission: {
                        ...about.mission,
                        items: about.mission.items.filter((_, itemIndex) => itemIndex !== index),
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

        {tab === 'values' && (
          <div className="space-y-4">
            <Field
              label="Eyebrow"
              value={about.values.eyebrow}
              onChange={(eyebrow) => setAbout({ ...about, values: { ...about.values, eyebrow } })}
            />
            <Field
              label="Heading"
              value={about.values.heading}
              onChange={(heading) => setAbout({ ...about, values: { ...about.values, heading } })}
            />
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setAbout({ ...about, values: { ...about.values, items: [...about.values.items, ''] } })
              }
            >
              Add value
            </button>
            {about.values.items.map((item, index) => (
              <div key={`value-${index}`} className="flex items-end gap-3">
                <OrderControls
                  index={index}
                  total={about.values.items.length}
                  onMove={(to) =>
                    setAbout({
                      ...about,
                      values: { ...about.values, items: moveTo(about.values.items, index, to) },
                    })
                  }
                />
                <div className="min-w-0 flex-1">
                  <Field
                    label={`Value ${index + 1}`}
                    value={item}
                    onChange={(value) => {
                      const items = about.values.items.map((line, itemIndex) =>
                        itemIndex === index ? value : line,
                      );
                      setAbout({ ...about, values: { ...about.values, items } });
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="mb-2 text-sm font-semibold text-red-700"
                  onClick={() =>
                    setAbout({
                      ...about,
                      values: {
                        ...about.values,
                        items: about.values.items.filter((_, itemIndex) => itemIndex !== index),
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

        {tab === 'details' && (
          <div className="space-y-4">
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() => setAbout({ ...about, details: [...about.details, { label: '', value: '' }] })}
            >
              Add detail
            </button>
            {about.details.map((item, index) => (
              <div key={`detail-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={about.details.length}
                    onMove={(to) => setAbout({ ...about, details: moveTo(about.details, index, to) })}
                  />
                </div>
                <Field
                  label="Label"
                  value={item.label}
                  onChange={(label) => {
                    const details = about.details.map((detail, itemIndex) =>
                      itemIndex === index ? { ...detail, label } : detail,
                    );
                    setAbout({ ...about, details });
                  }}
                />
                <Field
                  label="Text"
                  multiline
                  value={item.value}
                  onChange={(value) => {
                    const details = about.details.map((detail, itemIndex) =>
                      itemIndex === index ? { ...detail, value } : detail,
                    );
                    setAbout({ ...about, details });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setAbout({
                      ...about,
                      details: about.details.filter((_, itemIndex) => itemIndex !== index),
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
