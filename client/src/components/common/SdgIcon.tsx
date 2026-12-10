export function sdgIconSrc(id: number) {
  const file = String(id).padStart(2, '0');
  return `/ESDG%20Icons/E_SDG_PRINT-${file}.jpg`;
}

export default function SdgIcon({
  id,
  title,
  className = '',
}: {
  id: number;
  title?: string;
  className?: string;
}) {
  return (
    <img
      src={sdgIconSrc(id)}
      alt={title ? `SDG ${id}: ${title}` : `Sustainable Development Goal ${id}`}
      title={title}
      className={`object-cover ${className}`}
    />
  );
}
