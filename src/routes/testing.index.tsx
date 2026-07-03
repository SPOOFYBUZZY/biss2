import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CTABand } from "@/components/site/CTABand";
import { testGroups } from "@/data/testing";

export const Route = createFileRoute("/testing/")({
  head: () => ({
    meta: [
      { title: "Testing Services — Mechanical, Composite & Structural · BISS Labs" },
      {
        name: "description",
        content:
          "NABL & NADCAP-accredited mechanical, composite, structural and medical device testing services. Tensile, fatigue, creep, fracture toughness and more.",
      },
      { property: "og:title", content: "BISS Testing Services — Accredited Materials Testing" },
      {
        property: "og:description",
        content: "ISO/IEC 17025:2017 accredited since 2012 across ~30 disciplines. NADCAP composite testing since 2013.",
      },
    ],
  }),
  component: TestingIndex,
});

function TestingIndex() {
  return (
    <>
      <section className="bg-paper pt-32 pb-16 md:pt-40">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <SectionHeading
            index="00 / TESTING"
            eyebrow="NABL · NADCAP · DGAQA"
            title={<>Test disciplines — <span className="text-red">accredited.</span></>}
            intro="ISO/IEC 17025:2017 accredited since 2012 across ~30 disciplines. NADCAP-accredited for composite material testing since 2013. DGAQA certified for metals and plastics."
          />
        </div>
      </section>

      {/* Statistics band */}
      <section className="border-y border-hairline bg-ink py-16 text-paper">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 md:grid-cols-3 lg:px-10">
          {[
            ["Accredited since", "2012", "ISO/IEC 17025:2017"],
            ["Disciplines", "~30", "NABL scope"],
            ["NADCAP since", "2013", "Composite testing"],
          ].map(([k, v, s]) => (
            <div key={k} className="border-l border-white/10 pl-6 first:border-l-0 first:pl-0 md:pl-6">
              <div className="font-mono text-xs uppercase tracking-widest text-white/40">{k}</div>
              <div className="mt-2 font-mono text-4xl font-bold md:text-5xl">{v}</div>
              <div className="mt-1 text-sm text-white/60">{s}</div>
            </div>
          ))}
        </div>
      </section>

      {testGroups.map((g, gi) => (
        <section key={g.title} className={`border-b border-hairline py-16 md:py-20 ${gi % 2 ? "bg-paper-warm" : "bg-background"}`}>
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="flex items-baseline justify-between gap-6 border-b border-hairline pb-6">
              <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{g.title}</h2>
              <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                {String(g.items.length).padStart(2, "0")} services
              </div>
            </div>
            <ul>
              {g.items.map((it) => (
                <li key={it.slug}>
                  <Link
                    to="/testing/$slug"
                    params={{ slug: it.slug }}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-hairline py-6 transition-colors hover:bg-card md:gap-10 md:py-8"
                  >
                    <div className="font-mono text-xs text-neutral-500 md:text-sm">{it.eyebrow}</div>
                    <div>
                      <div className="font-display text-2xl font-bold text-ink transition-colors group-hover:text-red md:text-3xl">{it.name}</div>
                      <div className="mt-1 hidden max-w-xl text-sm text-neutral-500 md:block">{it.overview}</div>
                    </div>
                    <ArrowUpRight className="size-5 text-neutral-500 transition-all group-hover:text-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CTABand eyebrow="Book a test" title="Send your specimens. Get certified data." />
    </>
  );
}
