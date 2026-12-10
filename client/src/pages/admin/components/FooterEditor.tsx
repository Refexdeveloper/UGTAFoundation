import { useEffect, useState, type ReactNode } from 'react';
import { footerApi } from '../../../services/api';
import type { FooterColumn, FooterContent, FooterLink } from '../../../data/footer';

const fieldClass =
  'w-full rounded-lg border border-[#e4e7ec] bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-dark';

function moveItem<T>(list: T[], index: number, direction: -1 | 1) {
  const next = index + direction;
  if (next < 0 || next >= list.length) return list;
  const copy = list.slice();
  const [item] = copy.splice(index, 1);
  copy.splice(next, 0, item);
  return copy;
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</span>
      {children}
    </label>
  );
}

export default function FooterEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [footer, setFooter] = useState<FooterContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    footerApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) setFooter(data);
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

  const updateColumn = (index: number, column: FooterColumn) => {
    setFooter((current) =>
      current
        ? { ...current, columns: current.columns.map((item, itemIndex) => (itemIndex === index ? column : item)) }
        : current,
    );
  };

  const save = async () => {
    if (!footer) return;
    setSaving(true);
    try {
      setFooter(await footerApi.save(footer));
      notify('Saved. Refresh the website to see the footer.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading footer…</p>;
  if (loadError || !footer) {
    return <p className="text-sm text-red-700">{loadError || 'Footer is unavailable.'}</p>;
  }

  return (
    <div className="rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight">Footer</h2>
          <p className="mt-1 text-sm text-[#667085]">
            This block appears at the bottom of every page.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink disabled:opacity-60"
        >
          {saving ? 'Saving…' : 'Save footer'}
        </button>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <Field label="Brand name">
          <input
            value={footer.brandName}
            onChange={(event) => setFooter({ ...footer, brandName: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Legal name">
          <input
            value={footer.legalName}
            onChange={(event) => setFooter({ ...footer, legalName: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Tagline">
          <textarea
            value={footer.tagline}
            rows={2}
            onChange={(event) => setFooter({ ...footer, tagline: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Location">
          <input
            value={footer.location}
            onChange={(event) => setFooter({ ...footer, location: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Email">
          <input
            value={footer.email}
            onChange={(event) => setFooter({ ...footer, email: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Phone">
          <input
            value={footer.phone}
            onChange={(event) => setFooter({ ...footer, phone: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="12A">
          <input
            value={footer.registration12a}
            onChange={(event) => setFooter({ ...footer, registration12a: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="80G">
          <input
            value={footer.registration80g}
            onChange={(event) => setFooter({ ...footer, registration80g: event.target.value })}
            className={fieldClass}
          />
        </Field>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#667085]">Link columns</h3>
          <button
            type="button"
            className="text-sm font-semibold text-brand-dark"
            onClick={() =>
              setFooter({
                ...footer,
                columns: [...footer.columns, { title: '', links: [{ label: '', href: '/' }] }],
              })
            }
          >
            Add column
          </button>
        </div>
        <div className="mt-4 space-y-6">
          {footer.columns.map((column, index) => (
            <article key={column.id || `column-${index}`} className="rounded-xl border border-[#e6e8ec] p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-sm font-bold uppercase tracking-wide text-[#667085]">
                  Column {index + 1}
                </h4>
                <div className="flex items-center gap-3 text-sm font-semibold">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => setFooter({ ...footer, columns: moveItem(footer.columns, index, -1) })}
                    className="text-brand-dark disabled:opacity-30"
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    disabled={index === footer.columns.length - 1}
                    onClick={() => setFooter({ ...footer, columns: moveItem(footer.columns, index, 1) })}
                    className="text-brand-dark disabled:opacity-30"
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    className="text-red-600"
                    onClick={() =>
                      setFooter({
                        ...footer,
                        columns: footer.columns.filter((_, itemIndex) => itemIndex !== index),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
              <Field label="Heading">
                <input
                  value={column.title}
                  onChange={(event) => updateColumn(index, { ...column, title: event.target.value })}
                  className={fieldClass}
                />
              </Field>
              <div className="mt-4 space-y-3">
                {column.links.map((link, linkIndex) => (
                  <LinkRow
                    key={link.id || `${index}-${linkIndex}`}
                    link={link}
                    onChange={(next) =>
                      updateColumn(index, {
                        ...column,
                        links: column.links.map((item, itemIndex) => (itemIndex === linkIndex ? next : item)),
                      })
                    }
                    onRemove={() =>
                      updateColumn(index, {
                        ...column,
                        links: column.links.filter((_, itemIndex) => itemIndex !== linkIndex),
                      })
                    }
                  />
                ))}
              </div>
              <button
                type="button"
                className="mt-3 text-sm font-semibold text-brand-dark"
                onClick={() => updateColumn(index, { ...column, links: [...column.links, { label: '', href: '/' }] })}
              >
                Add link
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function LinkRow({
  link,
  onChange,
  onRemove,
}: {
  link: FooterLink;
  onChange: (link: FooterLink) => void;
  onRemove: () => void;
}) {
  return (
    <div className="grid gap-2 md:grid-cols-[1fr_1fr_auto]">
      <input
        value={link.label}
        onChange={(event) => onChange({ ...link, label: event.target.value })}
        placeholder="Label"
        aria-label="Link label"
        className={fieldClass}
      />
      <input
        value={link.href}
        onChange={(event) => onChange({ ...link, href: event.target.value })}
        placeholder="/about or https://"
        aria-label="Link URL"
        className={fieldClass}
      />
      <button type="button" onClick={onRemove} className="text-sm font-semibold text-red-600">
        Remove
      </button>
    </div>
  );
}
