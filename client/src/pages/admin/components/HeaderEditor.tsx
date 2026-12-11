import { useEffect, useState } from 'react';
import { headerApi } from '../../../services/api';
import { useSiteContent } from '../../../contexts/ContentContext';
import ImageField from './ImageField';

export default function HeaderEditor({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const { setHeaderLogo } = useSiteContent();
  const [logoUrl, setLogoUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;
    headerApi
      .getAdmin()
      .then((data) => {
        if (!cancelled) setLogoUrl(data.logoUrl);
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
    setSaving(true);
    try {
      const next = await headerApi.save(logoUrl);
      setLogoUrl(next.logoUrl);
      setHeaderLogo(next.logoUrl);
      notify('Saved. Refresh the website to see the logo.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading header…</p>;
  if (loadError) return <p className="text-sm text-red-700">{loadError}</p>;

  return (
    <div className="rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <h2 className="text-[22px] font-bold tracking-tight">Header</h2>
      <p className="mt-1 text-sm text-[#667085]">
        This logo appears in the website header, the browser tab, the loading screen, and this CMS sidebar.
      </p>
      <div className="mt-8 max-w-xl">
        <ImageField
          label="Logo"
          value={logoUrl}
          plain
          onChange={setLogoUrl}
          onRemove={() => setLogoUrl('')}
        />
      </div>
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="mt-8 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink disabled:opacity-60"
      >
        {saving ? 'Saving…' : 'Save header'}
      </button>
    </div>
  );
}
