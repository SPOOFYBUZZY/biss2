import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CTABand } from "@/components/site/CTABand";
import { productGroups } from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Testing Machines, Instrumentation & Software · BISS Labs" },
      {
        name: "description",
        content:
          "Servo-hydraulic UTMs, structural test systems, damper test benches, controllers, actuators, grips, load cells and testing software from BISS Labs.",
      },
      { property: "og:title", content: "BISS Labs Products — Test Systems & Instrumentation" },
      { property: "og:description", content: "The full BISS product line — 1 N to 2 MN, from load cells to full structural rigs." },
    ],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  return (
    <>
      <section className="bg-paper pt-32 pb-16 md:pt-40">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <SectionHeading
            index="00 / PRODUCTS"
            eyebrow="12 systems · 3 categories"
            title={<>Test systems engineered <span className="text-red">for extremes.</span></>}
            intro="From bench-scale load cells to 2 MN servo-hydraulic frames — every BISS product is built for closed-loop control, traceable data and 24/7 duty cycles."
          />
        </div>
      </section>

      {productGroups.map((g, gi) => (
        <section key={g.title} className={`border-y border-hairline py-16 md:py-20 ${gi % 2 ? "bg-paper-warm" : "bg-background"}`}>
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="flex items-baseline justify-between gap-6 border-b border-hairline pb-6">
              <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{g.title}</h2>
              <div className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                {String(g.items.length).padStart(2, "0")} items
              </div>
            </div>
            <ul>
              {g.items.map((it) => (
                <li key={it.slug}>
                  <Link
                    to="/products/$slug"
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

      <CTABand eyebrow="Custom builds welcome" title="Need a system that doesn't exist yet? We build those." />
    </>
  );
}
