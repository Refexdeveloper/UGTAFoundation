import { useState } from 'react';
import UsersPanel from './UsersPanel';
import MailSettings from './MailSettings';

type Tab = 'users' | 'mail';

const tabs: { id: Tab; label: string }[] = [
  { id: 'users', label: 'User management' },
  { id: 'mail', label: 'SMTP' },
];

export default function SettingsPanel({
  notify,
}: {
  notify: (message: string, type?: 'success' | 'error') => void;
}) {
  const [tab, setTab] = useState<Tab>('users');

  return (
    <div>
      <h1 className="text-[22px] font-bold tracking-tight text-[#1c1f26]">Settings</h1>
      <div className="mt-4 flex gap-6 overflow-x-auto border-b border-[#e6e8ec]" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`shrink-0 border-b-2 px-1 pb-3 text-[15px] font-medium ${
              tab === item.id
                ? 'border-brand text-[#1c1f26]'
                : 'border-transparent text-[#667085] hover:text-[#1c1f26]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === 'users' ? <UsersPanel notify={notify} /> : <MailSettings notify={notify} />}
      </div>
    </div>
  );
}
