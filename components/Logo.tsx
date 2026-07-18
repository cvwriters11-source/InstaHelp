import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="InstaHelp home"
    >
      <svg
        width="40"
        height="44"
        viewBox="0 0 40 44"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <path
          d="M20 2 4 8.5v12.2C4 30.8 10.4 38.2 20 42c9.6-3.8 16-11.2 16-21.3V8.5L20 2Z"
          fill="#E53945"
        />
        <path
          d="M20 2 4 8.5v12.2C4 30.8 10.4 38.2 20 42c9.6-3.8 16-11.2 16-21.3V8.5L20 2Z"
          stroke="white"
          strokeWidth="1.5"
        />
        <path
          d="M20 30.5c0 0 7.2-5.4 7.2-11.2a7.2 7.2 0 1 0-14.4 0c0 5.8 7.2 11.2 7.2 11.2Z"
          fill="white"
        />
        <circle cx="20" cy="17.2" r="2.6" fill="#E53945" />
        <path
          d="M17.4 22.4c.7-1.2 1.9-1.9 2.6-1.9s1.9.7 2.6 1.9"
          stroke="#E53945"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
        Insta<span className="text-brand-red">Help</span>
      </span>
    </Link>
  );
}
