import { site } from "@/lib/site";

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={site.playStoreUrl}
        className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-black px-4 py-2.5 transition hover:border-brand-red/60 hover:bg-brand-gray"
        aria-label="Get it on Google Play"
      >
        <svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden>
          <path d="M1 1.5 13.5 12 1 22.5V1.5Z" fill="#EA4335" />
          <path d="M16.5 9.2 13.5 12l3 2.8 4-2.3-4-3.3Z" fill="#FBBC04" />
          <path d="M1 22.5 13.5 12l3 2.8L1 22.5Z" fill="#34A853" />
          <path d="M1 1.5 16.5 9.2 13.5 12 1 1.5Z" fill="#4285F4" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wide text-white/70">
            Get it on
          </span>
          <span className="block text-sm font-semibold text-white">
            Google Play
          </span>
        </span>
      </a>
      <a
        href={site.appStoreUrl}
        className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-black px-4 py-2.5 transition hover:border-brand-red/60 hover:bg-brand-gray"
        aria-label="Download on the App Store"
      >
        <svg width="20" height="24" viewBox="0 0 20 24" fill="white" aria-hidden>
          <path d="M16.3 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-0.5 7.4 1.2 9.8.9 1.2 1.9 2.5 3.2 2.4 1.3-.1 1.8-.8 3.3-.8 1.5 0 2 .8 3.3.8 1.4 0 2.2-1.2 3.1-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.8ZM13.5 4.8c.7-.8 1.1-2 1-3.1-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.5 2.8-1.4Z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] uppercase tracking-wide text-white/70">
            Download on the
          </span>
          <span className="block text-sm font-semibold text-white">
            App Store
          </span>
        </span>
      </a>
    </div>
  );
}
