import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  index: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`flex flex-col ${align === "center" ? "items-center text-center" : ""}`}>
      <div className="section-index">{index}</div>
      {eyebrow && <div className="eyebrow mt-3">{eyebrow}</div>}
      <h2 className="mt-4 font-display font-bold text-ink" style={{ fontSize: "clamp(2rem, 4.6vw, 3.75rem)" }}>
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-500">{intro}</p>}
    </div>
  );
}
