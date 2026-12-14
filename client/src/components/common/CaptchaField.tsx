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
    <div className={`flex flex-col gap-2 md:flex-row md:items-center ${className}`}>
      <div className="flex items-center gap-2">
        {image ? (
          <img
            src={`data:image/svg+xml;utf8,${encodeURIComponent(image)}`}
            alt="Captcha characters"
            className="h-11 w-[148px] shrink-0 rounded-md border border-brand/15 bg-white"
          />
        ) : (
          <span className="text-sm text-ink-muted">{error || 'Loading captcha…'}</span>
        )}
        <button
          type="button"
          aria-label="Refresh captcha"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-brand/20 bg-white text-brand-dark"
          onClick={() => setLocalKey((key) => key + 1)}
        >
          <i className="ri-refresh-line text-xl" />
        </button>
      </div>
      <input
        name="captcha"
        value={value}
        autoComplete="off"
        aria-label="Captcha"
        required
        placeholder="Type the characters"
        onChange={(event) => onChange(event.target.value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 5))}
        className="h-11 w-full min-w-0 rounded-md border border-brand/20 bg-white px-3 text-sm uppercase outline-none focus:border-brand-dark md:flex-1"
      />
    </div>
  );
}
