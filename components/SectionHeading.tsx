export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-brand-red">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-white/70 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
