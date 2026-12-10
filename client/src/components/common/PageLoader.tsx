import { useSiteContent } from '../../contexts/ContentContext';

export default function PageLoader() {
  const { header } = useSiteContent();
  return (
    <div
      className="page-loader fixed inset-0 z-[80] flex items-center justify-center bg-surface"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <svg
            className="page-loader-ring absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ugta-loader" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2879B6" />
                <stop offset="50%" stopColor="#7DC244" />
                <stop offset="100%" stopColor="#EE6A31" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="42" fill="none" stroke="#E8F6DC" strokeWidth="5" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#ugta-loader)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="92 172"
            />
          </svg>
          {header.logoUrl && (
            <img
              src={header.logoUrl}
              alt=""
              className="page-loader-mark max-h-[61.6px] max-w-[61.6px] object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
