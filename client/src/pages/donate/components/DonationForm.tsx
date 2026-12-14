import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import CaptchaField from '../../../components/common/CaptchaField';
import FormNotice from '../../../components/common/FormNotice';

const AMOUNTS = [10000, 50000, 100000, 500000];

const STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

type FormState = {
  amount: number | null;
  otherAmount: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  pan: string;
  state: string;
  city: string;
  address: string;
  pincode: string;
  consent: boolean;
};

const initial: FormState = {
  amount: 10000,
  otherAmount: '',
  name: '',
  email: '',
  phone: '',
  dob: '',
  pan: '',
  state: '',
  city: '',
  address: '',
  pincode: '',
  consent: false,
};

const fieldClass =
  'w-full rounded-md border border-brand/20 bg-white px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-brand-dark';

function rupees(value: number) {
  return `₹${value.toLocaleString('en-IN')}`;
}

export default function DonationForm({
  submitLabel,
  contactEmail,
}: {
  submitLabel: string;
  contactEmail: string;
}) {
  const [form, setForm] = useState<FormState>(initial);
  const [captchaId, setCaptchaId] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaKey, setCaptchaKey] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [notice, setNotice] = useState('');

  const chosenAmount = form.otherAmount.trim()
    ? Number(form.otherAmount.replace(/[^\d]/g, ''))
    : form.amount;

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (/[<>]/.test(value)) return;
    if (name === 'phone' && value && !/^[+\d\s()-]*$/.test(value)) return;
    if (name === 'pincode' && value && !/^\d{0,6}$/.test(value)) return;
    if (name === 'otherAmount' && value && !/^\d{0,8}$/.test(value)) return;
    if (name === 'pan' && value && !/^[a-zA-Z0-9]{0,10}$/.test(value)) return;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'pan' ? value.toUpperCase() : value,
      ...(name === 'otherAmount' && value ? { amount: null } : {}),
    }));
  };

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(''), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const validationMessage = () => {
    if (!chosenAmount || chosenAmount < 100 || chosenAmount > 10000000) {
      return 'Enter an amount between ₹100 and ₹1,00,00,000';
    }
    if (!/^[\p{L}\p{M}\s'.-]{2,100}$/u.test(form.name.trim())) return 'Enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Enter a valid email';
    const digits = form.phone.replace(/\D/g, '');
    const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) return 'Enter a valid 10-digit mobile number';
    if (form.dob) {
      const date = new Date(`${form.dob}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(date.getTime()) || date > today || date.getFullYear() < 1900) {
        return 'Enter a valid date of birth';
      }
    }
    if (form.pan.trim() && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan.trim())) return 'Enter a valid PAN';
    if (!form.state) return 'Select a state';
    if (form.city.trim().length < 2 || form.city.trim().length > 80) return 'Enter your city';
    if (form.address.trim().length < 5 || form.address.trim().length > 300) return 'Enter your address';
    if (!/^[1-9][0-9]{5}$/.test(form.pincode.trim())) return 'Enter a valid 6-digit pincode';
    if (!form.consent) return 'Please confirm that we may contact you about this contribution.';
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
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: chosenAmount,
          name: form.name,
          email: form.email,
          phone: form.phone,
          dob: form.dob,
          pan: form.pan,
          state: form.state,
          city: form.city,
          address: form.address,
          pincode: form.pincode,
          consent: true,
          captchaId,
          captchaAnswer,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your details.');
      }
      setStatus('idle');
      setForm(initial);
      setNotice(
        'Thank you. We have received your contribution details. Our team will write to you to confirm how to complete the payment and share your acknowledgement.',
      );
      setCaptchaKey((key) => key + 1);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong.');
      setCaptchaKey((key) => key + 1);
    }
  };

  return (
    <form onSubmit={onSubmit} className="border border-brand/30 bg-white px-5 py-5 md:px-6">
      <h3 className="font-display text-xl font-semibold text-ink">Support the cause</h3>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Make a difference</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Choose an amount and share your details. We will confirm the payment with you. This form does not charge a card.
      </p>

      <fieldset className="mt-4">
        <legend className="sr-only">Contribution amount</legend>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {AMOUNTS.map((amount) => {
            const selected = !form.otherAmount && form.amount === amount;
            return (
              <label
                key={amount}
                className={`flex min-w-0 cursor-pointer items-center justify-center gap-1 rounded-md border px-1.5 py-2 text-xs font-semibold whitespace-nowrap md:px-2 md:text-sm ${
                  selected ? 'border-brand-dark bg-brand text-ink' : 'border-brand/20 text-ink'
                }`}
              >
                <input
                  type="radio"
                  name="preset-amount"
                  className="shrink-0 accent-brand-dark"
                  checked={selected}
                  onChange={() => setForm((prev) => ({ ...prev, amount, otherAmount: '' }))}
                />
                {rupees(amount)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wide text-ink-muted">
        Your contribution supports education, healthcare and climate resilience.
      </p>

      <label className="mt-3 block">
        <span className="sr-only">Other amount</span>
        <input
          name="otherAmount"
          inputMode="numeric"
          placeholder="Other amount"
          value={form.otherAmount}
          onChange={onChange}
          className={fieldClass}
        />
      </label>

      <div className="mt-2 grid min-w-0 gap-2 sm:grid-cols-2">
        <input name="name" required placeholder="Full name" value={form.name} onChange={onChange} className={fieldClass} />
        <input name="email" type="email" required placeholder="Email" value={form.email} onChange={onChange} className={fieldClass} />
        <input name="phone" required placeholder="Mobile number" value={form.phone} onChange={onChange} className={fieldClass} />
        <label className="block">
          <span className="sr-only">Date of birth</span>
          <input name="dob" type="date" value={form.dob} onChange={onChange} className={fieldClass} aria-label="Date of birth" />
        </label>
        <input name="pan" placeholder="PAN (for a tax receipt)" value={form.pan} onChange={onChange} className={fieldClass} />
        <input value="India" readOnly aria-label="Country" className={`${fieldClass} bg-surface text-ink-muted`} />
        <select name="state" required value={form.state} onChange={onChange} className={fieldClass} aria-label="State">
          <option value="">Select state</option>
          {STATES.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
        <input name="city" required placeholder="City" value={form.city} onChange={onChange} className={fieldClass} />
      </div>

      <textarea
        name="address"
        required
        rows={2}
        placeholder="Address"
        value={form.address}
        onChange={onChange}
        className={`${fieldClass} mt-2 resize-none`}
      />
      <input
        name="pincode"
        required
        inputMode="numeric"
        placeholder="Pincode"
        value={form.pincode}
        onChange={onChange}
        className={`${fieldClass} mt-2`}
      />

      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
        Contributions may be eligible for a tax benefit under section 80G, subject to statutory eligibility. PAN is needed if you would like a tax receipt. The foundation will share acknowledgement details after your contribution is confirmed.
      </p>

      <label className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
        <input
          type="checkbox"
          name="consent"
          checked={form.consent}
          onChange={(e) => setForm((prev) => ({ ...prev, consent: e.target.checked }))}
          className="mt-0.5 accent-brand-dark"
        />
        <span>
          I agree that UGTA Foundation may contact me by email, phone or message about this contribution. To stop these messages, write to{' '}
          <a href={`mailto:${contactEmail}`} className="font-semibold text-brand-dark underline">
            {contactEmail}
          </a>
          .
        </span>
      </label>

      <CaptchaField
        className="mt-4"
        refreshKey={captchaKey}
        value={captchaAnswer}
        onChange={setCaptchaAnswer}
        onId={setCaptchaId}
      />

      {status === 'error' && <p className="mt-4 text-sm font-medium text-red-700">{errorMessage}</p>}

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-4 w-full disabled:opacity-60">
        {status === 'loading' ? 'Sending…' : submitLabel || 'Submit'}
      </button>
      {notice ? <FormNotice message={notice} /> : null}
    </form>
  );
}
