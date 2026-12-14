import { useEffect, useState } from 'react';
import { mailApi } from '../../../services/api';

const fieldClass =
  'w-full rounded-lg border border-[#e4e7ec] bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-dark';

type Props = {
  notify: (message: string, type?: 'success' | 'error') => void;
};

export default function MailSettings({ notify }: Props) {
  const [host, setHost] = useState('smtp.gmail.com');
  const [port, setPort] = useState('587');
  const [secure, setSecure] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordSet, setPasswordSet] = useState(false);
  const [fromName, setFromName] = useState('UGTA Foundation');
  const [fromEmail, setFromEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    mailApi
      .getAdmin()
      .then((data) => {
        if (cancelled) return;
        setHost(data.host || 'smtp.gmail.com');
        setPort(String(data.port || 587));
        setSecure(data.secure);
        setUsername(data.username);
        setPasswordSet(data.passwordSet);
        setFromName(data.fromName || 'UGTA Foundation');
        setFromEmail(data.fromEmail);
      })
      .catch((error: Error) => {
        if (!cancelled) notify(error.message, 'error');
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
      const saved = await mailApi.save({
        host,
        port: Number(port),
        secure,
        username,
        password,
        fromName,
        fromEmail,
      });
      setPassword('');
      setPasswordSet(saved.passwordSet);
      notify('Mail settings saved. Contact and donation forms will use this account.');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Failed to save mail settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-ink-muted">Loading mail settings…</p>;

  return (
    <section className="rounded-xl bg-white px-8 py-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <h2 className="text-[22px] font-bold tracking-tight text-[#1c1f26]">SMTP</h2>
      <p className="mt-1 max-w-2xl text-sm text-[#8b919a]">
        Contact and donation forms send mail through this account. Choose who receives each form on the Contact and Donate pages.
      </p>

      <div className="mt-6 grid max-w-3xl gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">SMTP host</span>
          <input value={host} onChange={(event) => setHost(event.target.value)} className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">Port</span>
          <input
            value={port}
            inputMode="numeric"
            onChange={(event) => setPort(event.target.value.replace(/\D/g, '').slice(0, 5))}
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">Username</span>
          <input value={username} onChange={(event) => setUsername(event.target.value)} className={fieldClass} autoComplete="off" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={passwordSet ? 'Saved. Leave blank to keep it' : 'SMTP password'}
            className={fieldClass}
            autoComplete="new-password"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">From name</span>
          <input value={fromName} onChange={(event) => setFromName(event.target.value)} className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-muted">From email</span>
          <input
            type="email"
            value={fromEmail}
            onChange={(event) => setFromEmail(event.target.value)}
            placeholder="Uses the username when empty"
            className={fieldClass}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-ink md:col-span-2">
          <input
            type="checkbox"
            checked={secure}
            onChange={(event) => setSecure(event.target.checked)}
            className="accent-brand-dark"
          />
          Use SSL. Turn this on for port 465.
        </label>
      </div>

      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="btn-primary mt-6 disabled:opacity-60"
      >
        {saving ? 'Saving…' : 'Save mail settings'}
      </button>
    </section>
  );
}
