const fieldClass =
  'w-full rounded-lg border border-brand/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-dark';

export default function NotifyEmails({
  emails,
  onChange,
  intro,
}: {
  emails: string[];
  onChange: (emails: string[]) => void;
  intro: string;
}) {
  return (
    <div className="max-w-xl space-y-3">
      <p className="text-sm text-[#667085]">{intro}</p>
      {emails.map((email, index) => (
        <div key={`notify-${index}`} className="flex items-center gap-3">
          <input
            type="email"
            value={email}
            aria-label={`Notification email ${index + 1}`}
            onChange={(event) =>
              onChange(emails.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)))
            }
            className={fieldClass}
          />
          <button
            type="button"
            className="shrink-0 text-sm font-semibold text-red-700"
            onClick={() => onChange(emails.filter((_, itemIndex) => itemIndex !== index))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="text-sm font-semibold text-brand-dark"
        onClick={() => onChange([...emails, ''])}
      >
        Add email
      </button>
    </div>
  );
}
