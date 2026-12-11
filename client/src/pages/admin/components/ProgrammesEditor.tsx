import { useEffect, useState, type ReactNode } from 'react';
import { programmesApi } from '../../../services/api';
import type { Metric, Project, WorkArea } from '../../../data/work';
import ImageField from './ImageField';

const fieldClass =
  'w-full rounded-lg border border-[#e4e7ec] bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-dark';

const pageLabels: Record<string, string> = {
  sustainability: 'Sustainability',
  education: 'Education',
  healthcare: 'Healthcare',
};

type Section = 'hero' | 'intro' | 'highlight' | 'projects';

const sections: { id: Section; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'Introduction' },
  { id: 'highlight', label: 'Highlight' },
  { id: 'projects', label: 'Projects' },
];

const icons = [
  ['ri-leaf-line', 'Leaf'],
  ['ri-drop-line', 'Water'],
  ['ri-water-flash-line', 'Pond'],
  ['ri-landscape-line', 'Landscape'],
  ['ri-plant-line', 'Plant'],
  ['ri-seedling-line', 'Seedling'],
  ['ri-sun-line', 'Sun'],
  ['ri-lightbulb-flash-line', 'Light'],
  ['ri-global-line', 'Globe'],
  ['ri-book-open-line', 'Book'],
  ['ri-book-2-line', 'Learning'],
  ['ri-home-heart-line', 'Home'],
  ['ri-graduation-cap-line', 'Graduation'],
  ['ri-building-4-line', 'Campus'],
  ['ri-basketball-line', 'Sport'],
  ['ri-heart-pulse-line', 'Health'],
  ['ri-stethoscope-line', 'Clinic'],
];

const goals = [
  [1, 'No Poverty'],
  [2, 'Zero Hunger'],
  [3, 'Good Health'],
  [4, 'Quality Education'],
  [5, 'Gender Equality'],
  [6, 'Clean Water'],
  [7, 'Clean Energy'],
  [8, 'Decent Work'],
  [9, 'Innovation'],
  [10, 'Reduced Inequalities'],
  [11, 'Sustainable Cities'],
  [12, 'Responsible Consumption'],
  [13, 'Climate Action'],
  [14, 'Life Below Water'],
  [15, 'Life on Land'],
  [16, 'Peace and Justice'],
  [17, 'Partnerships'],
] as const;

function moveItem<T>(list: T[], index: number, direction: -1 | 1) {
  const next = index + direction;
  if (next < 0 || next >= list.length) return list;
  const copy = list.slice();
  const [item] = copy.splice(index, 1);
  copy.splice(next, 0, item);
  return copy;
}

function blankProject(): Project {
  return {
    title: '',
    place: '',
    tagline: '',
    body: '',
    icon: 'ri-leaf-line',
    image: '',
    metrics: [{ label: '', prefix: '', suffix: '' }],
    sdgs: [],
  };
}

function prepare(area: WorkArea): WorkArea {
  return {
    ...area,
    banner: {
      title: area.banner?.title || '',
      body: area.banner?.body || '',
      icon: area.banner?.icon || 'ri-drop-line',
    },
  };
}

function Field({
  label,
  children,
  className = '',
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</span>
      {children}
    </label>
  );
}

function IconSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const known = icons.some(([icon]) => icon === value);
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} className={fieldClass}>
      {!known && value && <option value={value}>{value}</option>}
      {icons.map(([icon, label]) => (
        <option key={icon} value={icon}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default function ProgrammesEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [areas, setAreas] = useState<WorkArea[] | null>(null);
  const [active, setActive] = useState('sustainability');
  const [section, setSection] = useState<Section>('hero');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    programmesApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) setAreas(data.areas.map(prepare));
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

  const areaIndex = areas?.findIndex((item) => item.id === active) ?? 0;
  const area = areas && areaIndex >= 0 ? areas[areaIndex] : null;

  const updateArea = (next: WorkArea) => {
    setAreas((current) => current?.map((item) => (item.id === next.id ? next : item)) || null);
  };

  const updateProject = (index: number, project: Project) => {
    if (!area) return;
    updateArea({
      ...area,
      projects: area.projects.map((item, itemIndex) => (itemIndex === index ? project : item)),
    });
  };

  const save = async () => {
    if (!areas) return;
    setSaving(true);
    try {
      const next = await programmesApi.save(areas);
      setAreas(next.areas.map(prepare));
      notify('Saved. Refresh the programme page to see the change.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading programmes…</p>;
  if (loadError || !areas || !area) {
    return <p className="text-sm text-red-700">{loadError || 'Programmes are unavailable.'}</p>;
  }

  return (
    <div className="rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold tracking-tight">Programmes</h2>
          <p className="mt-1 text-sm text-[#667085]">
            Choose a page, then edit it from the hero down through its projects.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink disabled:opacity-60"
        >
          {saving ? 'Saving…' : 'Save programmes'}
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {areas.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActive(item.id);
              setSection('hero');
            }}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              item.id === active ? 'bg-brand text-ink' : 'bg-[#f4f6f8] text-[#5c6370]'
            }`}
          >
            {pageLabels[item.id] || item.title}
          </button>
        ))}
      </div>

      <div className="mt-8 flex gap-8 overflow-x-auto border-b border-[#e6e8ec]">
        {sections.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSection(item.id)}
            className={`shrink-0 border-b-2 px-1 pb-3 text-[15px] font-medium ${
              section === item.id ? 'border-brand text-[#1c1f26]' : 'border-transparent text-[#8b919a]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {section === 'hero' && (
      <section className="mt-8">
        <h3 className="text-sm font-bold uppercase tracking-wide text-[#667085]">Page hero</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Title">
            <input
              value={area.title}
              onChange={(event) => updateArea({ ...area, title: event.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="Icon">
            <IconSelect value={area.icon} onChange={(icon) => updateArea({ ...area, icon })} />
          </Field>
          <Field label="Subtitle" className="md:col-span-2">
            <textarea
              value={area.lead}
              rows={2}
              onChange={(event) => updateArea({ ...area, lead: event.target.value })}
              className={fieldClass}
            />
          </Field>
        </div>
        <div className="mt-4 max-w-xl">
          <ImageField
            label="Hero image"
            value={area.image}
            plain
            onChange={(image) => updateArea({ ...area, image })}
          />
        </div>
      </section>
      )}

      {section === 'intro' && (
      <section className="mt-8">
        <h3 className="text-sm font-bold uppercase tracking-wide text-[#667085]">Introduction</h3>
        <Field label="Summary" className="mt-4">
          <textarea
            value={area.summary}
            rows={4}
            onChange={(event) => updateArea({ ...area, summary: event.target.value })}
            className={fieldClass}
          />
        </Field>
      </section>
      )}

      {section === 'highlight' && (
      <section className="mt-8">
        <h3 className="text-sm font-bold uppercase tracking-wide text-[#667085]">Highlight band</h3>
        <p className="mt-1 text-sm text-[#667085]">Leave the title and text empty to hide this band.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Title">
            <input
              value={area.banner?.title || ''}
              onChange={(event) =>
                updateArea({
                  ...area,
                  banner: { ...area.banner, title: event.target.value, body: area.banner?.body || '', icon: area.banner?.icon },
                })
              }
              className={fieldClass}
            />
          </Field>
          <Field label="Icon">
            <IconSelect
              value={area.banner?.icon || 'ri-drop-line'}
              onChange={(icon) =>
                updateArea({
                  ...area,
                  banner: { title: area.banner?.title || '', body: area.banner?.body || '', icon },
                })
              }
            />
          </Field>
          <Field label="Text" className="md:col-span-2">
            <textarea
              value={area.banner?.body || ''}
              rows={3}
              onChange={(event) =>
                updateArea({
                  ...area,
                  banner: { title: area.banner?.title || '', body: event.target.value, icon: area.banner?.icon },
                })
              }
              className={fieldClass}
            />
          </Field>
        </div>
      </section>
      )}

      {section === 'projects' && (
      <section className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#667085]">Projects</h3>
          <button
            type="button"
            onClick={() => updateArea({ ...area, projects: [...area.projects, blankProject()] })}
            className="text-sm font-semibold text-brand-dark"
          >
            Add project
          </button>
        </div>
        <div className="mt-4 space-y-6">
          {area.projects.map((project, index) => (
            <ProjectCard
              key={`project-${index}`}
              project={project}
              index={index}
              total={area.projects.length}
              onChange={(next) => updateProject(index, next)}
              onMove={(direction) =>
                updateArea({ ...area, projects: moveItem(area.projects, index, direction) })
              }
              onRemove={() =>
                updateArea({ ...area, projects: area.projects.filter((_, itemIndex) => itemIndex !== index) })
              }
            />
          ))}
        </div>
      </section>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  total,
  onChange,
  onMove,
  onRemove,
}: {
  project: Project;
  index: number;
  total: number;
  onChange: (project: Project) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}) {
  const updateMetric = (metricIndex: number, metric: Metric) => {
    onChange({
      ...project,
      metrics: project.metrics.map((item, itemIndex) => (itemIndex === metricIndex ? metric : item)),
    });
  };

  return (
    <article className="rounded-xl border border-[#e6e8ec] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-sm font-bold uppercase tracking-wide text-[#667085]">
          Project {index + 1}
          {project.title ? ` · ${project.title}` : ''}
        </h4>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <button type="button" disabled={index === 0} onClick={() => onMove(-1)} className="text-brand-dark disabled:opacity-30">
            Up
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMove(1)}
            className="text-brand-dark disabled:opacity-30"
          >
            Down
          </button>
          <button type="button" onClick={onRemove} className="text-red-600">
            Remove
          </button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title">
          <input
            value={project.title}
            onChange={(event) => onChange({ ...project, title: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Place">
          <input
            value={project.place}
            onChange={(event) => onChange({ ...project, place: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Tagline" className="md:col-span-2">
          <input
            value={project.tagline}
            onChange={(event) => onChange({ ...project, tagline: event.target.value })}
            className={fieldClass}
          />
        </Field>
        <Field label="Icon">
          <IconSelect value={project.icon} onChange={(icon) => onChange({ ...project, icon })} />
        </Field>
      </div>
      <Field label="Description" className="mt-4">
        <textarea
          value={project.body}
          rows={4}
          onChange={(event) => onChange({ ...project, body: event.target.value })}
          className={fieldClass}
        />
      </Field>
      <div className="mt-4 max-w-xl">
        <ImageField
          label="Project image"
          value={project.image}
          plain
          onChange={(image) => onChange({ ...project, image })}
        />
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-ink-muted">Figures</span>
          <button
            type="button"
            className="text-sm font-semibold text-brand-dark"
            onClick={() => onChange({ ...project, metrics: [...project.metrics, { label: '' }] })}
          >
            Add figure
          </button>
        </div>
        <p className="mb-3 text-sm text-[#667085]">
          Use ~ in front of a number, or + after it. A phrase such as 30–100 is shown as typed.
        </p>
        <div className="space-y-3">
          {project.metrics.map((metric, metricIndex) => (
            <div key={metricIndex} className="grid gap-2 rounded-lg bg-[#f7f8fa] p-3 md:grid-cols-[90px_120px_90px_1fr_auto]">
              <input
                value={metric.prefix || ''}
                onChange={(event) => updateMetric(metricIndex, { ...metric, prefix: event.target.value })}
                placeholder="~"
                aria-label="Prefix"
                className={fieldClass}
              />
              <input
                value={metric.to ?? ''}
                onChange={(event) => {
                  const raw = event.target.value;
                  updateMetric(metricIndex, {
                    ...metric,
                    to: raw === '' ? undefined : Number(raw),
                  });
                }}
                inputMode="numeric"
                placeholder="10000"
                aria-label="Number"
                className={fieldClass}
              />
              <input
                value={metric.suffix || ''}
                onChange={(event) => updateMetric(metricIndex, { ...metric, suffix: event.target.value })}
                placeholder="+"
                aria-label="Suffix"
                className={fieldClass}
              />
              <input
                value={metric.label}
                onChange={(event) => updateMetric(metricIndex, { ...metric, label: event.target.value })}
                placeholder="Label"
                aria-label="Label"
                className={fieldClass}
              />
              <button
                type="button"
                className="text-sm font-semibold text-red-600"
                onClick={() =>
                  onChange({
                    ...project,
                    metrics: project.metrics.filter((_, itemIndex) => itemIndex !== metricIndex),
                  })
                }
              >
                Remove
              </button>
              <input
                value={metric.display || ''}
                onChange={(event) => updateMetric(metricIndex, { ...metric, display: event.target.value })}
                placeholder="Or a phrase, such as 30–100"
                aria-label="Phrase"
                className={`${fieldClass} md:col-span-4`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-ink-muted">SDG icons</span>
        <div className="flex flex-wrap gap-2">
          {goals.map(([id, title]) => {
            const selected = project.sdgs.includes(id);
            return (
              <button
                key={id}
                type="button"
                title={title}
                onClick={() =>
                  onChange({
                    ...project,
                    sdgs: selected ? project.sdgs.filter((goal) => goal !== id) : [...project.sdgs, id],
                  })
                }
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold ${
                  selected ? 'bg-brand text-ink' : 'bg-[#f4f6f8] text-[#5c6370]'
                }`}
              >
                {id} {title}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
