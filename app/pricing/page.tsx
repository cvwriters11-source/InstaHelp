import type { Metadata } from "next";
import { PricingCards } from "@/components/PricingCards";
import { SectionHeading } from "@/components/SectionHeading";
import { TrustBar } from "@/components/TrustBar";
import { IconShield } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "InstaHelp pricing plans for every household — Basic R99, Standard R149, Premium R199.",
};

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,57,69,0.28),transparent_50%),linear-gradient(180deg,#0a0a0a,#000)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl animate-hero-in">
          <SectionHeading
            eyebrow="Affordable protection. Total peace of mind."
            title="Pricing plans"
            accent="for every household"
            description="Choose the cover that fits your household — upgrade, downgrade or cancel anytime."
          />
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-white/70">
            <IconShield className="h-5 w-5 text-brand-red" />
            <span>Trusted response partners across South Africa</span>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <PricingCards />
        </div>
      </section>

      <TrustBar compact />
    </>
  );
}
