import Link from "next/link";
import { IconCheck, IconDash } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { plans, addOns } from "@/lib/site";

const accentStyles = {
  basic: {
    border: "border-plan-basic/40",
    header: "bg-plan-basic",
    button: "bg-plan-basic hover:bg-[#3d9240]",
    check: "text-plan-basic",
  },
  standard: {
    border: "border-plan-standard/50",
    header: "bg-plan-standard",
    button: "bg-plan-standard hover:bg-[#1565c0]",
    check: "text-plan-standard",
  },
  premium: {
    border: "border-plan-premium/40",
    header: "bg-plan-premium",
    button: "bg-plan-premium hover:bg-[#6a1b9a]",
    check: "text-plan-premium",
  },
} as const;

export function PricingCards() {
  return (
    <div>
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const styles = accentStyles[plan.accent];
          return (
            <Reveal key={plan.id}>
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-[#121212] ${styles.border} ${
                  "popular" in plan && plan.popular ? "lg:-translate-y-2 lg:shadow-xl lg:shadow-plan-standard/20" : ""
                }`}
              >
                {"popular" in plan && plan.popular ? (
                  <div className="absolute right-0 top-0 z-10 rounded-bl-xl bg-brand-red px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                    ★ Most Popular
                  </div>
                ) : null}

                <div className={`${styles.header} px-6 py-5 text-white`}>
                  <h3 className="text-xl font-bold uppercase tracking-wide">
                    {plan.name} Plan
                  </h3>
                  <p className="mt-2 text-3xl font-bold">
                    R{plan.price}
                    <span className="text-base font-semibold opacity-90">
                      {" "}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wide opacity-90">
                    {plan.users}
                  </p>
                </div>

                <div className="flex flex-1 flex-col px-6 py-6">
                  <ul className="space-y-3 text-sm">
                    {plan.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-white/90"
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center ${styles.check}`}
                        >
                          <IconCheck className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{item}</span>
                      </li>
                    ))}
                    {plan.excluded.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-white/40"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-white/30">
                          <IconDash className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-white/55">
                    {plan.bestFor}
                  </p>

                  <Link
                    href="#"
                    className={`mt-auto block rounded-md px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition ${styles.button} mt-6`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="mt-14">
          <h3 className="text-center text-xl font-bold uppercase tracking-wide text-white">
            Boost your safety{" "}
            <span className="text-brand-red">(Add-ons)</span>
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {addOns.map((addon) => (
              <div
                key={addon.title}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-brand-gray/40 px-5 py-5"
              >
                <div>
                  <p className="font-bold uppercase tracking-wide text-white">
                    {addon.title}
                  </p>
                  <p className="mt-1 text-sm text-white/60">{addon.description}</p>
                </div>
                <p className="shrink-0 text-lg font-bold text-brand-red">
                  +R{addon.price}
                  <span className="block text-xs font-semibold text-white/50">
                    / month
                  </span>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-white/50">
            You can upgrade, downgrade or cancel anytime.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
