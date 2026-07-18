import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { audiences } from "@/lib/site";

const accents = [
  "from-[#3a1014] to-[#1a0507]",
  "from-[#1a2030] to-[#0b0d14]",
  "from-[#1f1a10] to-[#0f0c06]",
  "from-[#142018] to-[#070c09]",
];

export function AudienceGrid() {
  return (
    <section className="bg-black px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Who it's for"
            title="Built for real"
            accent="South African life"
            description="Safety is not luck. It's a plan."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, i) => (
            <Reveal key={audience.title}>
              <article
                className={`relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${accents[i]} p-6`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    background:
                      "radial-gradient(circle at 70% 20%, rgba(229,57,69,0.45), transparent 50%)",
                  }}
                  aria-hidden
                />
                <h3 className="relative text-xl font-bold uppercase tracking-wide text-white">
                  {audience.title}
                </h3>
                <p className="relative mt-2 text-sm text-white/75">
                  {audience.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
