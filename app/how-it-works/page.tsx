import type { Metadata } from "next";
import Link from "next/link";
import {
  IconAlert,
  IconCall,
  IconContacts,
  IconLocation,
  IconShield,
} from "@/components/Icons";
import { HowItWorksSteps } from "@/components/HowItWorksSteps";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StoreBadges } from "@/components/StoreBadges";
import { features } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "See how InstaHelp gets you help in five steps — from one tap to dispatch.",
};

const iconMap = {
  alert: IconAlert,
  location: IconLocation,
  call: IconCall,
  contacts: IconContacts,
  shield: IconShield,
} as const;

export default function HowItWorksPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_0%,rgba(229,57,69,0.3),transparent_45%),linear-gradient(180deg,#0a0a0a,#000)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl animate-hero-in">
          <SectionHeading
            eyebrow="How InstaHelp works"
            title="One app. One tap."
            accent="All the help you need."
            description="From the moment you tap Emergency Help, we share your location, alert your contacts, and dispatch trusted partners."
          />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <HowItWorksSteps />
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0a0a0a] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              title="What happens"
              accent="after you tap"
              description="Every request triggers a clear chain of action so you are never left guessing."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <Reveal key={feature.title}>
                  <div className="h-full rounded-2xl border border-white/10 bg-brand-gray/40 p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white">
                      <Icon />
                    </div>
                    <h3 className="text-base font-bold uppercase tracking-wide text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/65">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Reveal>
            <h2 className="text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Be prepared. Stay safe.{" "}
              <span className="text-brand-red">We&apos;ve got your back.</span>
            </h2>
          </Reveal>
          <StoreBadges />
          <Link
            href="/pricing"
            className="rounded-md bg-brand-red px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#c92f3a]"
          >
            Choose a plan
          </Link>
        </div>
      </section>
    </>
  );
}
