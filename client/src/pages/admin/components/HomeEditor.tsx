import { useEffect, useState } from 'react';
import { homeApi } from '../../../services/api';
import { defaultHome, type HomeContent } from '../../../data/homeContent';
import ImageField from './ImageField';
import OrderControls, { moveTo } from './OrderControls';

type Tab = 'hero' | 'about' | 'programmes' | 'impact' | 'sdgs' | 'support' | 'cta';

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'Intro' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'impact', label: 'Impact' },
  { id: 'sdgs', label: 'SDGs' },
  { id: 'support', label: 'Support' },
  { id: 'cta', label: 'Call to action' },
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
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={fieldClass}
        />
      )}
    </label>
  );
}

export default function HomeEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('hero');
  const [home, setHome] = useState<HomeContent | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    homeApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) {
          setHome({
            ...data,
            sdgs: data.sdgs?.items?.length ? data.sdgs : defaultHome.sdgs,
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
    if (!home) return;
    setSaving(true);
    try {
      const payload =
        tab === 'hero'
          ? home.hero
          : tab === 'about'
            ? home.about
            : tab === 'impact'
              ? home.impact
              : tab === 'programmes'
                ? home.programmes
                : tab === 'support'
                  ? home.support
                  : tab === 'sdgs'
                    ? home.sdgs
                    : home.cta;
      const next = await homeApi.save(tab, payload);
      setHome(next);
      notify('Saved. Refresh the website to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-ink-muted">Loading home page content…</p>;
  }

  if (loadError || !home) {
    return <p className="text-sm text-red-700">{loadError || 'Home content is unavailable.'}</p>;
  }

  const activeTab = tabs.find((item) => item.id === tab);

  return (
    <div>
      <div className="flex gap-8 overflow-x-auto border-b border-[#e6e8ec]">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`shrink-0 border-b-2 px-1 pb-3 text-[15px] font-medium ${
              tab === item.id
                ? 'border-brand text-[#1c1f26]'
                : 'border-transparent text-[#667085] hover:text-[#1c1f26]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <h2 className="text-[22px] font-bold tracking-tight text-[#1c1f26]">
          Home – {activeTab?.label}
        </h2>
        <div className="mt-8">
        {tab === 'hero' && (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Primary button"
                value={home.hero.primaryCtaLabel}
                onChange={(primaryCtaLabel) =>
                  setHome({ ...home, hero: { ...home.hero, primaryCtaLabel } })
                }
              />
              <Field
                label="Primary link"
                value={home.hero.primaryCtaLink}
                onChange={(primaryCtaLink) =>
                  setHome({ ...home, hero: { ...home.hero, primaryCtaLink } })
                }
              />
              <Field
                label="Secondary button"
                value={home.hero.secondaryCtaLabel}
                onChange={(secondaryCtaLabel) =>
                  setHome({ ...home, hero: { ...home.hero, secondaryCtaLabel } })
                }
              />
              <Field
                label="Secondary link"
                value={home.hero.secondaryCtaLink}
                onChange={(secondaryCtaLink) =>
                  setHome({ ...home, hero: { ...home.hero, secondaryCtaLink } })
                }
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wide">Slider images</h3>
                <button
                  type="button"
                  className="text-sm font-semibold text-brand-dark"
                  onClick={() =>
                    setHome({
                      ...home,
                      hero: {
                        ...home.hero,
                        images: [...home.hero.images, { imageUrl: '', altText: '', objectPosition: 'center center' }],
                      },
                    })
                  }
                >
                  Add image
                </button>
              </div>
              {home.hero.images.map((image, index) => (
                <div key={image.id || `new-${index}`} className="rounded-lg bg-surface p-4">
                  <div className="mb-3 flex justify-end">
                    <OrderControls
                      index={index}
                      total={home.hero.images.length}
                      onMove={(to) =>
                        setHome({
                          ...home,
                          hero: { ...home.hero, images: moveTo(home.hero.images, index, to) },
                        })
                      }
                    />
                  </div>
                  <ImageField
                    label={`Image ${index + 1}`}
                    value={image.imageUrl}
                    position={image.objectPosition}
                    onChange={(imageUrl) => {
                      const images = home.hero.images.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, imageUrl } : item,
                      );
                      setHome({ ...home, hero: { ...home.hero, images } });
                    }}
                    onPositionChange={(objectPosition) => {
                      const images = home.hero.images.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, objectPosition } : item,
                      );
                      setHome({ ...home, hero: { ...home.hero, images } });
                    }}
                    onRemove={() =>
                      setHome({
                        ...home,
                        hero: {
                          ...home.hero,
                          images: home.hero.images.filter((_, itemIndex) => itemIndex !== index),
                        },
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'about' && (
          <div className="space-y-4">
            <Field
              label="Title"
              value={home.about.eyebrow || home.about.heading}
              onChange={(title) =>
                setHome({ ...home, about: { ...home.about, eyebrow: title, heading: title } })
              }
            />
            <Field label="Body" multiline value={home.about.body} onChange={(body) => setHome({ ...home, about: { ...home.about, body } })} />
            <Field label="Supporting line" multiline value={home.about.supporting} onChange={(supporting) => setHome({ ...home, about: { ...home.about, supporting } })} />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Button label" value={home.about.ctaLabel} onChange={(ctaLabel) => setHome({ ...home, about: { ...home.about, ctaLabel } })} />
              <Field label="Button link" value={home.about.ctaLink} onChange={(ctaLink) => setHome({ ...home, about: { ...home.about, ctaLink } })} />
            </div>
          </div>
        )}

        {tab === 'impact' && (
          <div className="space-y-4">
            <Field label="Eyebrow" value={home.impact.eyebrow} onChange={(eyebrow) => setHome({ ...home, impact: { ...home.impact, eyebrow } })} />
            <Field label="Heading" value={home.impact.heading} onChange={(heading) => setHome({ ...home, impact: { ...home.impact, heading } })} />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Link label" value={home.impact.linkLabel} onChange={(linkLabel) => setHome({ ...home, impact: { ...home.impact, linkLabel } })} />
              <Field label="Link" value={home.impact.linkHref} onChange={(linkHref) => setHome({ ...home, impact: { ...home.impact, linkHref } })} />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wide">Figures</h3>
              <button
                type="button"
                className="text-sm font-semibold text-brand-dark"
                onClick={() =>
                  setHome({
                    ...home,
                    impact: { ...home.impact, stats: [...home.impact.stats, { value: '', label: '' }] },
                  })
                }
              >
                Add figure
              </button>
            </div>
            {home.impact.stats.map((stat, index) => (
              <div key={stat.id || `stat-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={home.impact.stats.length}
                    onMove={(to) =>
                      setHome({
                        ...home,
                        impact: { ...home.impact, stats: moveTo(home.impact.stats, index, to) },
                      })
                    }
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-[160px_1fr_auto]">
                <Field
                  label="Value"
                  value={stat.value}
                  onChange={(value) => {
                    const stats = home.impact.stats.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, value } : item,
                    );
                    setHome({ ...home, impact: { ...home.impact, stats } });
                  }}
                />
                <Field
                  label="Label"
                  value={stat.label}
                  onChange={(label) => {
                    const stats = home.impact.stats.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, label } : item,
                    );
                    setHome({ ...home, impact: { ...home.impact, stats } });
                  }}
                />
                <button
                  type="button"
                  className="self-end rounded-md px-3 py-2 text-sm font-semibold text-red-700"
                  onClick={() =>
                    setHome({
                      ...home,
                      impact: {
                        ...home.impact,
                        stats: home.impact.stats.filter((_, itemIndex) => itemIndex !== index),
                      },
                    })
                  }
                >
                  Remove
                </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'programmes' && (
          <div className="space-y-4">
            <Field label="Eyebrow" value={home.programmes.eyebrow} onChange={(eyebrow) => setHome({ ...home, programmes: { ...home.programmes, eyebrow } })} />
            <Field label="Heading" value={home.programmes.heading} onChange={(heading) => setHome({ ...home, programmes: { ...home.programmes, heading } })} />
            <Field label="Description" multiline value={home.programmes.description} onChange={(description) => setHome({ ...home, programmes: { ...home.programmes, description } })} />
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setHome({
                  ...home,
                  programmes: {
                    ...home.programmes,
                    cards: [
                      ...home.programmes.cards,
                      { slug: '', title: '', summary: '', imageUrl: '', objectPosition: 'center center' },
                    ],
                  },
                })
              }
            >
              Add card
            </button>
            {home.programmes.cards.map((card, index) => (
              <div key={card.id || `card-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={home.programmes.cards.length}
                    onMove={(to) =>
                      setHome({
                        ...home,
                        programmes: { ...home.programmes, cards: moveTo(home.programmes.cards, index, to) },
                      })
                    }
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <Field
                    label="Title"
                    value={card.title}
                    onChange={(title) => {
                      const cards = home.programmes.cards.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, title } : item,
                      );
                      setHome({ ...home, programmes: { ...home.programmes, cards } });
                    }}
                  />
                  <Field
                    label="Link slug"
                    value={card.slug}
                    onChange={(slug) => {
                      const cards = home.programmes.cards.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, slug } : item,
                      );
                      setHome({ ...home, programmes: { ...home.programmes, cards } });
                    }}
                  />
                </div>
                <Field
                  label="Summary"
                  multiline
                  value={card.summary}
                  onChange={(summary) => {
                    const cards = home.programmes.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, summary } : item,
                    );
                    setHome({ ...home, programmes: { ...home.programmes, cards } });
                  }}
                />
                <ImageField
                  label="Image"
                  value={card.imageUrl}
                  position={card.objectPosition}
                  onChange={(imageUrl) => {
                    const cards = home.programmes.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, imageUrl } : item,
                    );
                    setHome({ ...home, programmes: { ...home.programmes, cards } });
                  }}
                  onPositionChange={(objectPosition) => {
                    const cards = home.programmes.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, objectPosition } : item,
                    );
                    setHome({ ...home, programmes: { ...home.programmes, cards } });
                  }}
                  onRemove={() => {
                    const cards = home.programmes.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, imageUrl: '' } : item,
                    );
                    setHome({ ...home, programmes: { ...home.programmes, cards } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setHome({
                      ...home,
                      programmes: {
                        ...home.programmes,
                        cards: home.programmes.cards.filter((_, itemIndex) => itemIndex !== index),
                      },
                    })
                  }
                >
                  Remove card
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'support' && (
          <div className="space-y-4">
            <Field label="Eyebrow" value={home.support.eyebrow} onChange={(eyebrow) => setHome({ ...home, support: { ...home.support, eyebrow } })} />
            <Field label="Heading" value={home.support.heading} onChange={(heading) => setHome({ ...home, support: { ...home.support, heading } })} />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Button label" value={home.support.ctaLabel} onChange={(ctaLabel) => setHome({ ...home, support: { ...home.support, ctaLabel } })} />
              <Field label="Button link" value={home.support.ctaLink} onChange={(ctaLink) => setHome({ ...home, support: { ...home.support, ctaLink } })} />
            </div>
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setHome({
                  ...home,
                  support: {
                    ...home.support,
                    cards: [...home.support.cards, { title: '', copy: '', link: '', imageUrl: '', objectPosition: 'center center' }],
                  },
                })
              }
            >
              Add card
            </button>
            {home.support.cards.map((card, index) => (
              <div key={card.id || `support-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={home.support.cards.length}
                    onMove={(to) =>
                      setHome({
                        ...home,
                        support: { ...home.support, cards: moveTo(home.support.cards, index, to) },
                      })
                    }
                  />
                </div>
                <Field
                  label="Title"
                  value={card.title}
                  onChange={(title) => {
                    const cards = home.support.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, title } : item,
                    );
                    setHome({ ...home, support: { ...home.support, cards } });
                  }}
                />
                <Field
                  label="Text"
                  multiline
                  value={card.copy}
                  onChange={(copy) => {
                    const cards = home.support.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, copy } : item,
                    );
                    setHome({ ...home, support: { ...home.support, cards } });
                  }}
                />
                <Field
                  label="Link"
                  value={card.link}
                  onChange={(link) => {
                    const cards = home.support.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, link } : item,
                    );
                    setHome({ ...home, support: { ...home.support, cards } });
                  }}
                />
                <ImageField
                  label="Image"
                  value={card.imageUrl}
                  position={card.objectPosition}
                  onChange={(imageUrl) => {
                    const cards = home.support.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, imageUrl } : item,
                    );
                    setHome({ ...home, support: { ...home.support, cards } });
                  }}
                  onPositionChange={(objectPosition) => {
                    const cards = home.support.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, objectPosition } : item,
                    );
                    setHome({ ...home, support: { ...home.support, cards } });
                  }}
                  onRemove={() => {
                    const cards = home.support.cards.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, imageUrl: '' } : item,
                    );
                    setHome({ ...home, support: { ...home.support, cards } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setHome({
                      ...home,
                      support: {
                        ...home.support,
                        cards: home.support.cards.filter((_, itemIndex) => itemIndex !== index),
                      },
                    })
                  }
                >
                  Remove card
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'sdgs' && (
          <div className="space-y-4">
            <Field
              label="Heading"
              value={home.sdgs.heading}
              onChange={(heading) => setHome({ ...home, sdgs: { ...home.sdgs, heading } })}
            />
            <button
              type="button"
              className="text-sm font-semibold text-brand-dark"
              onClick={() =>
                setHome({
                  ...home,
                  sdgs: {
                    ...home.sdgs,
                    items: [...home.sdgs.items, { id: 1, title: '', note: '' }],
                  },
                })
              }
            >
              Add goal
            </button>
            {home.sdgs.items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="space-y-3 rounded-lg bg-surface p-3">
                <div className="flex justify-end">
                  <OrderControls
                    index={index}
                    total={home.sdgs.items.length}
                    onMove={(to) =>
                      setHome({ ...home, sdgs: { ...home.sdgs, items: moveTo(home.sdgs.items, index, to) } })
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
                      const items = home.sdgs.items.map((goal, itemIndex) =>
                        itemIndex === index ? { ...goal, id } : goal,
                      );
                      setHome({ ...home, sdgs: { ...home.sdgs, items } });
                    }}
                    className={fieldClass}
                  />
                </label>
                <Field
                  label="Title"
                  value={item.title}
                  onChange={(title) => {
                    const items = home.sdgs.items.map((goal, itemIndex) =>
                      itemIndex === index ? { ...goal, title } : goal,
                    );
                    setHome({ ...home, sdgs: { ...home.sdgs, items } });
                  }}
                />
                <Field
                  label="Note"
                  multiline
                  value={item.note}
                  onChange={(note) => {
                    const items = home.sdgs.items.map((goal, itemIndex) =>
                      itemIndex === index ? { ...goal, note } : goal,
                    );
                    setHome({ ...home, sdgs: { ...home.sdgs, items } });
                  }}
                />
                <button
                  type="button"
                  className="text-sm font-semibold text-red-700"
                  onClick={() =>
                    setHome({
                      ...home,
                      sdgs: {
                        ...home.sdgs,
                        items: home.sdgs.items.filter((_, itemIndex) => itemIndex !== index),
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

        {tab === 'cta' && (
          <div className="space-y-4">
            <Field label="Heading" value={home.cta.heading} onChange={(heading) => setHome({ ...home, cta: { ...home.cta, heading } })} />
            <Field label="Text" multiline value={home.cta.body} onChange={(body) => setHome({ ...home, cta: { ...home.cta, body } })} />
            <ImageField
              label="Background image"
              value={home.cta.imageUrl}
              position={home.cta.objectPosition}
              onChange={(imageUrl) => setHome({ ...home, cta: { ...home.cta, imageUrl } })}
              onPositionChange={(objectPosition) =>
                setHome({ ...home, cta: { ...home.cta, objectPosition } })
              }
              onRemove={() => setHome({ ...home, cta: { ...home.cta, imageUrl: '' } })}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Primary button" value={home.cta.primaryLabel} onChange={(primaryLabel) => setHome({ ...home, cta: { ...home.cta, primaryLabel } })} />
              <Field label="Primary link" value={home.cta.primaryLink} onChange={(primaryLink) => setHome({ ...home, cta: { ...home.cta, primaryLink } })} />
              <Field label="Secondary button" value={home.cta.secondaryLabel} onChange={(secondaryLabel) => setHome({ ...home, cta: { ...home.cta, secondaryLabel } })} />
              <Field label="Secondary link" value={home.cta.secondaryLink} onChange={(secondaryLink) => setHome({ ...home, cta: { ...home.cta, secondaryLink } })} />
            </div>
          </div>
        )}

        </div>
        <button type="button" onClick={save} disabled={saving} className="btn-primary mt-8 disabled:opacity-60">
          {saving ? 'Saving…' : 'Save section'}
        </button>
      </div>
    </div>
  );
}
