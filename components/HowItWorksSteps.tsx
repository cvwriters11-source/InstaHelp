import {
  IconBell,
  IconHeadset,
  IconLocation,
  IconTap,
  IconTruck,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { howItWorksSteps } from "@/lib/site";

const stepIcons = [IconTap, IconLocation, IconHeadset, IconBell, IconTruck];

export function HowItWorksSteps() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute left-[1.65rem] top-4 bottom-4 w-px bg-gradient-to-b from-brand-red via-brand-red/40 to-transparent md:left-0 md:right-0 md:top-10 md:h-px md:w-auto md:bg-gradient-to-r"
        aria-hidden
      />

      <ol className="grid gap-8 md:grid-cols-5 md:gap-4">
        {howItWorksSteps.map((step, index) => {
          const Icon = stepIcons[index];
          return (
            <Reveal key={step.step}>
              <li className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-brand-red/30">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                    Step {step.step}
                  </p>
                  <h3 className="mt-2 text-base font-bold uppercase tracking-wide text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/65">{step.description}</p>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}
