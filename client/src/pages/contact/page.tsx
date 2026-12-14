import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import Layout from '../../components/layout/Layout';
import CaptchaField from '../../components/common/CaptchaField';
import FormNotice from '../../components/common/FormNotice';
import PageHero from '../../components/common/PageHero';
import { useSiteContent } from '../../contexts/ContentContext';

type FormState = {
  name: string;
  email: string;
  phone: string;
  organisation: string;
  message: string;
};

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  organisation: '',
  message: '',
};

export default function ContactPage() {
  const { contactPage } = useSiteContent();
  const { hero, details } = contactPage;
  const [form, setForm] = useState<FormState>(initial);
  const [captchaId, setCaptchaId] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaKey, setCaptchaKey] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [notice, setNotice] = useState('');

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    if (name === 'phone' && value && !/^[+\d\s()-]*$/.test(value)) return;
    if (/[<>]/.test(value)) return;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(''), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const validationMessage = () => {
    const name = form.name.trim();
    if (!/^[\p{L}\p{M}\s'.-]{2,100}$/u.test(name)) return 'Name must be between 2 and 100 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Enter a valid email';
    if (form.phone.trim()) {
      const digits = form.phone.replace(/[^\d+]/g, '');
      const valid = digits.startsWith('+') ? /^\+[1-9]\d{7,14}$/.test(digits) : /^[1-9]\d{7,14}$/.test(digits);
      if (!valid) return 'Please provide a valid phone number';
    }
    if (form.organisation.trim().length > 200) return 'Organisation must be 200 characters or fewer';
    const message = form.message.trim();
    if (message.length < 10 || message.length > 1000) return 'Message must be between 10 and 1000 characters';
    if (!captchaId || captchaAnswer.trim().length !== 5) return 'Enter the characters shown in the image';
    return '';
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = validationMessage();
    if (problem) {
      setStatus('error');
      setErrorMessage(problem);
      return;
    }
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, captchaId, captchaAnswer }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to send your message.');
      }
      setStatus('idle');
      setForm(initial);
      setNotice('Thank you. Your message has been sent successfully.');
      setCaptchaKey((key) => key + 1);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong.',
      );
      setCaptchaKey((key) => key + 1);
    }
  };

  return (
    <Layout>
      <PageHero
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.imageUrl}
        position={hero.objectPosition}
      />

      <section className="section-pad bg-white">
        <div className="container-ugta grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {details.eyebrow ? <p className="eyebrow mb-3">{details.eyebrow}</p> : null}
            {details.heading ? (
              <h2 className="heading-display text-[1.125rem] md:text-[1.35rem]">{details.heading}</h2>
            ) : null}
            <div className="mt-8 space-y-5 text-ink-muted">
              {details.items.map((item) => {
                const icon =
                  item.kind === 'email' ? 'ri-mail-line' : item.kind === 'phone' ? 'ri-phone-line' : 'ri-map-pin-line';
                return (
                  <div key={`${item.kind}-${item.label}`} className="flex gap-3">
                    <i className={`${icon} text-xl text-brand-dark`} />
                    <div>
                      <div className="font-semibold text-ink">{item.label}</div>
                      {item.kind === 'email' ? (
                        <a href={`mailto:${item.value}`} className="hover:text-brand-dark">
                          {item.value}
                        </a>
                      ) : item.kind === 'phone' ? (
                        <a href={`tel:${item.value.replace(/\s/g, '')}`} className="hover:text-brand-dark">
                          {item.value}
                        </a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="border border-brand/10 bg-surface p-6 md:p-8"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                    Full name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={onChange}
                    className="w-full rounded-md border border-brand/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-dark"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="w-full rounded-md border border-brand/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-dark"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="w-full rounded-md border border-brand/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-dark"
                  />
                </div>
                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Organisation
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    value={form.organisation}
                    onChange={onChange}
                    className="w-full rounded-md border border-brand/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-dark"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={1000}
                  value={form.message}
                  onChange={onChange}
                  className="w-full rounded-md border border-brand/15 bg-white px-4 py-3 text-sm outline-none focus:border-brand-dark"
                />
              </div>

              <CaptchaField
                className="mt-5"
                refreshKey={captchaKey}
                value={captchaAnswer}
                onChange={setCaptchaAnswer}
                onId={setCaptchaId}
              />

              {status === 'error' && (
                <p className="mt-4 text-sm font-medium text-red-600">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary mt-6 disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
            {notice ? <FormNotice message={notice} /> : null}
          </div>
        </div>
      </section>
    </Layout>
  );
}
