type Align = "left" | "center";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: Align;
  light?: boolean;
}) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`text-xs font-medium uppercase tracking-[0.25em] ${
            light ? "text-gold-light" : "text-gold"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-4xl leading-[1.1] md:text-5xl ${
          light ? "text-ivory" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed md:text-lg ${light ? "text-champagne" : "text-espresso/70"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
