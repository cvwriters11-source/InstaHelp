import {
  IconHeadset,
  IconLocation,
  IconLock,
  IconShield,
  IconTruck,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { trustPoints } from "@/lib/site";

const iconMap = {
  mission: IconShield,
  location: IconLocation,
  support: IconHeadset,
  partners: IconTruck,
  privacy: IconLock,
} as const;

export function TrustBar({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="bg-black px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Trusted response partners
            </h3>
            <p className="mt-2 text-sm text-white/60">
              We work with security companies, medical services, and tow operators.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Secure & POPIA compliant
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Your data is protected with the highest security standards in South Africa.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              Built for South Africa
            </h3>
            <p className="mt-2 text-sm text-white/60">
              Local support. Local partners. Available nationwide.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-t border-white/10 bg-[#0a0a0a] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Trust & safety"
            title="Be prepared."
            accent="Stay safe."
            description="We've got your back — with local partners and POPIA-compliant protection."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {trustPoints.map((point) => {
            const Icon = iconMap[point.icon];
            return (
              <Reveal key={point.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-brand-gray/50 p-5">
                  <Icon
                    className={`mb-4 h-7 w-7 ${
                      point.icon === "privacy" ? "text-emerald-400" : "text-brand-red"
                    }`}
                  />
                  <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
