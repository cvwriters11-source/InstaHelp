import {
  IconAlert,
  IconCall,
  IconContacts,
  IconLocation,
  IconShield,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { features } from "@/lib/site";

const iconMap = {
  alert: IconAlert,
  location: IconLocation,
  call: IconCall,
  contacts: IconContacts,
  shield: IconShield,
} as const;

export function FeatureGrid() {
  return (
    <section className="bg-black px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="InstaHelp connects you instantly"
            accent="to the right help"
            description="In any emergency — one app, one tap, all the help you need."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <Reveal key={feature.title}>
                <div className="h-full">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-wide text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {feature.description}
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
