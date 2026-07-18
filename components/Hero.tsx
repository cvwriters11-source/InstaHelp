import Link from "next/link";
import { PhoneMock } from "@/components/PhoneMock";
import { StoreBadges } from "@/components/StoreBadges";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-atmosphere.svg')" }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-20">
        <div>
          <p className="animate-hero-in text-xs font-bold uppercase tracking-[0.22em] text-brand-red sm:text-sm">
            {site.slogan}
          </p>
          <h1 className="animate-hero-in-delay mt-4 text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Insta<span className="text-brand-red">Help</span>
          </h1>
          <p className="animate-hero-in-delay mt-4 max-w-xl text-2xl font-semibold uppercase tracking-tight text-white sm:text-3xl md:text-4xl">
            One tap can save a life
          </p>
          <p className="animate-hero-in-delay-2 mt-4 max-w-lg text-base text-white/70 sm:text-lg">
            InstaHelp is always one tap away.
          </p>
          <div className="animate-hero-in-delay-2 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <StoreBadges />
            <Link
              href="/how-it-works"
              className="text-sm font-semibold uppercase tracking-wide text-white/70 underline-offset-4 transition hover:text-white hover:underline"
            >
              See how it works
            </Link>
          </div>
        </div>

        <div className="animate-hero-in-delay-2">
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}
