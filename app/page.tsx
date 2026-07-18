import Link from "next/link";
import { AudienceGrid } from "@/components/AudienceGrid";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Hero } from "@/components/Hero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { StoreBadges } from "@/components/StoreBadges";
import { TrustBar } from "@/components/TrustBar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <ServicesGrid />
      <AudienceGrid />
      <TrustBar />

      <section className="bg-black px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#1a0a0c] to-[#0a0a0a] px-6 py-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
            Protect your family for less than R5 a day
          </p>
          <h2 className="max-w-2xl text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Real help. Real people.{" "}
            <span className="text-brand-red">Real fast.</span>
          </h2>
          <StoreBadges />
          <Link
            href="/pricing"
            className="rounded-md bg-brand-red px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#c92f3a]"
          >
            View pricing plans
          </Link>
        </div>
      </section>
    </>
  );
}
