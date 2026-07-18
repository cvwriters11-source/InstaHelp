import {
  IconAccident,
  IconHome,
  IconMedical,
  IconMore,
  IconSafety,
  IconTowing,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/site";

const iconMap = {
  safety: IconSafety,
  medical: IconMedical,
  accident: IconAccident,
  towing: IconTowing,
  home: IconHome,
  more: IconMore,
} as const;

export function ServicesGrid() {
  return (
    <section className="border-y border-white/10 bg-[#0a0a0a] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Help available for"
            title="Ready when"
            accent="you need it"
            description="From crime and medical emergencies to roadside and home help."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.title}>
                <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-brand-gray/60 px-4 py-8 text-center transition hover:border-brand-red/50 hover:bg-brand-gray">
                  <Icon className="h-8 w-8 text-white" />
                  <p className="text-sm font-semibold uppercase tracking-wide text-white">
                    {service.title}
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
