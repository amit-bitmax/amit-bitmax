interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left";

  return (
    <div className={alignment}>
      <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400">
        <span className="h-px w-6 bg-gradient-to-r from-sky-400 to-violet-400" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}{" "}
        {highlight ? (
          <span className="text-gradient-brand">{highlight}</span>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
