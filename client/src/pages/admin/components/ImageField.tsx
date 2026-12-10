import { useRef, useState } from 'react';
import { uploadImage } from '../../../services/api';
import CoverImage from '../../../components/common/CoverImage';
import { coverPosition, parseCover, type CoverX, type CoverY } from '../../../data/homeContent';

const fieldClass =
  'w-full rounded-lg border border-[#e4e7ec] bg-white px-3 py-2.5 text-sm text-[#1c1f26] outline-none focus:border-brand-dark';

const vertical: { id: CoverY; label: string }[] = [
  { id: 'top', label: 'Top' },
  { id: 'center', label: 'Center' },
  { id: 'bottom', label: 'Bottom' },
];

const horizontal: { id: CoverX; label: string }[] = [
  { id: 'left', label: 'Left' },
  { id: 'center', label: 'Center' },
  { id: 'right', label: 'Right' },
];

export default function ImageField({
  label,
  value,
  position,
  onChange,
  onPositionChange,
  onRemove,
  plain = false,
}: {
  label: string;
  value: string;
  position?: string;
  onChange: (value: string) => void;
  onPositionChange?: (value: string) => void;
  onRemove?: () => void;
  plain?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (file: File) => {
    setUploading(true);
    setError('');
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</span>
        {onRemove && (
          <button type="button" onClick={onRemove} className="text-sm font-semibold text-red-600">
            Remove
          </button>
        )}
      </div>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste an image URL or upload a file"
        className={fieldClass}
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) upload(file);
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="mt-3 inline-flex items-center gap-2 rounded-md border border-[#e4e7ec] bg-[#f8f9fb] px-3 py-2 text-sm font-medium text-[#344054] hover:bg-[#f2f4f7] disabled:opacity-60"
      >
        <i className="ri-upload-2-line" />
        {uploading ? 'Uploading…' : 'Upload Image'}
      </button>
      {!plain && onPositionChange && (
      <div className="mt-3 flex flex-col gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-ink-muted">Cover position</span>
        <div className="flex flex-wrap items-center gap-2">
          {([
            ['Vertical', vertical, 'y'] as const,
            ['Horizontal', horizontal, 'x'] as const,
          ]).map(([name, options, axis]) => {
            const current = parseCover(position);
            return (
              <div key={name} className="flex items-center gap-2">
                <span className="w-20 text-xs font-semibold text-[#667085]">{name}</span>
                <div className="inline-flex overflow-hidden rounded-md border border-[#e4e7ec]">
                {options.map((option) => (
                  <button
                    key={`${axis}-${option.id}`}
                    type="button"
                    aria-label={`${name} ${option.label}`}
                    onClick={() =>
                      onPositionChange(
                        axis === 'y'
                          ? coverPosition(current.x, option.id as CoverY)
                          : coverPosition(option.id as CoverX, current.y),
                      )
                    }
                    className={`px-3 py-1.5 text-sm font-semibold ${
                      current[axis] === option.id
                        ? 'bg-brand text-ink'
                        : 'bg-white text-[#344054] hover:bg-[#f4f6f8]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      )}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {value && plain && (
        <div className="mt-4 flex h-24 items-center rounded-md border border-[#eceff3] bg-[#f4f6f8] px-4">
          <img src={value} alt="" className="max-h-16 max-w-full object-contain" />
        </div>
      )}
      {value && !plain && (
        <div className="relative mt-4 aspect-[16/7] overflow-hidden rounded-md border border-[#eceff3] bg-[#f4f6f8]">
          <CoverImage src={value} position={position} />
        </div>
      )}
    </div>
  );
}
