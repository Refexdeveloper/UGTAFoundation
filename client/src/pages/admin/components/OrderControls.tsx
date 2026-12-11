export function moveTo<T>(items: T[], from: number, to: number) {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items;
  const next = items.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function OrderControls({
  index,
  total,
  onMove,
}: {
  index: number;
  total: number;
  onMove: (to: number) => void;
}) {
  if (total < 2) return null;

  return (
    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
      Place
      <select
        aria-label={`Place ${index + 1} of ${total}`}
        value={String(index)}
        onChange={(event) => onMove(Number(event.target.value))}
        className="rounded-md border border-[#e4e7ec] bg-white px-2 py-1 text-sm font-semibold normal-case tracking-normal text-ink"
      >
        {Array.from({ length: total }, (_, place) => (
          <option key={place} value={place}>
            {place + 1}
          </option>
        ))}
      </select>
    </label>
  );
}
