import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function CTABand({
  eyebrow = "Ready when you are",
  title = "Let's validate your next innovation.",
  ctaLabel = "Request a Quote",
  to = "/contact",
}: {
  eyebrow?: string;
  title?: string;
  ctaLabel?: string;
  to?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="absolute inset-0 bg-blueprint-dark opacity-40" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 22px, oklch(1 0 0 / 0.05) 22px 23px)",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-6 text-center lg:px-10">
        <div className="eyebrow" style={{ color: "var(--red)" }}>
          <span className="inline-block size-1.5 rounded-full bg-red" />
          {eyebrow}
        </div>
        <h2 className="mx-auto mt-6 max-w-3xl font-display font-bold leading-[1.02] tracking-tight" style={{ fontSize: "clamp(2.25rem, 6vw, 5rem)" }}>
          {title}
        </h2>
        <div className="mt-10">
          <Link
            to={to}
            className="group inline-flex items-center gap-3 bg-red px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-red-hot"
          >
            {ctaLabel}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
