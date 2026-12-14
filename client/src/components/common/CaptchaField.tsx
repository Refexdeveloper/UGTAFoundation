import { useEffect, useState } from 'react';

type Captcha = { id: string; image: string };

export default function CaptchaField({
  refreshKey,
  value,
  onChange,
  onId,
  className = '',
}: {
  refreshKey: number;
  value: string;
  onChange: (value: string) => void;
  onId: (id: string) => void;
  className?: string;
}) {
  const [localKey, setLocalKey] = useState(0);
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setError('');
    fetch('/api/captcha')
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok || !body.success) throw new Error(body.message || 'Captcha is unavailable');
        return body.data as Captcha;
      })
      .then((captcha) => {
        if (cancelled) return;
        setImage(captcha.image);
        onId(captcha.id);
        onChange('');
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message || 'Captcha is unavailable');
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey, localKey]);

  return (
    <div className={className}>
      <span className="mb-2 block text-sm font-semibold">
        Captcha <span className="text-red-600">*</span>
      </span>
      <div className="flex flex-wrap items-center gap-3">
        {image ? (
          <img
            src={`data:image/svg+xml;utf8,${encodeURIComponent(image)}`}
            alt="Captcha characters"
            className="h-14 w-40 rounded-md border border-brand/15 bg-white"
          />
        ) : (
          <span className="text-sm text-ink-muted">{error || 'Loading captcha…'}</span>
        )}
        <button type="button" className="text-sm font-semibold text-brand-dark underline" onClick={() => setLocalKey((key) => key + 1)}>
          Refresh
        </button>
      </div>
      <input
        name="captcha"
        value={value}
        autoComplete="off"
        aria-label="Captcha"
        placeholder="Type the characters"
        onChange={(event) => onChange(event.target.value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5))}
        className="mt-2 w-full max-w-xs rounded-md border border-brand/20 bg-white px-3 py-2 text-sm uppercase outline-none focus:border-brand-dark"
      />
    </div>
  );
}
