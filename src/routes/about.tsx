import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatCounter } from "@/components/site/StatCounter";
import { CTABand } from "@/components/site/CTABand";
import { CredentialsMarquee } from "@/components/site/CredentialsMarquee";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About BISS Labs — A Division of ITW India" },
      {
        name: "description",
        content:
          "25+ years of engineering innovation. BISS Labs is a division of ITW India, part of ITW's global Test & Measurement business. NABL, NADCAP and DGAQA accredited.",
      },
      { property: "og:title", content: "About BISS Labs — A Division of ITW India" },
      { property: "og:description", content: "High precision and performance, delivered worldwide." },
    ],
  }),
  component: About,
});

const values = [
  { n: "01", t: "Precision", b: "Every reading traceable, every method reproducible." },
  { n: "02", t: "Integrity", b: "The result the data says — not the one the deadline wants." },
  { n: "03", t: "Innovation", b: "Test-by-Wire, IoT instrumentation, custom rigs, in-house." },
  { n: "04", t: "Customer Partnership", b: "Engineers embedded with your program, not vendors on a call." },
  { n: "05", t: "Excellence", b: "NABL & NADCAP audits passed year after year." },
];

const timeline = [
  { y: "1998", t: "BISS founded", b: "Bangalore Integrated System Solutions — instrumentation for materials testing." },
  { y: "2012", t: "NABL / ISO 17025 accreditation", b: "Formal accreditation across ~30 disciplines." },
  { y: "2013", t: "NADCAP composite accreditation", b: "First Indian composite testing lab accredited by NADCAP." },
  { y: "2017", t: "Joined ITW India", b: "Became part of ITW's global Test & Measurement business." },
  { y: "Today", t: "30+ UTMs · 15 actuators · 24/7", b: "One of Asia's largest independent test infrastructures." },
];

function About() {
  return (
    <>
      <section className="relative bg-paper pt-32 pb-16 md:pt-40">
        <div className="absolute inset-0 bg-blueprint opacity-70" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="section-index">00 / ABOUT BISS LABS</div>
          <h1 className="mt-6 max-w-4xl font-display font-bold leading-[1.02] text-ink" style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)" }}>
            High precision and performance — <span className="text-red">delivered worldwide.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-500">
            BISS Labs is a division of ITW India, part of ITW's global Test & Measurement business.
            Twenty-five years of engineering innovation compressed into one Peenya facility that
            runs 24/7.
          </p>
        </div>
      </section>

      <CredentialsMarquee />

      {/* Vision / Mission split */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-paper-warm p-12 md:p-20">
          <div className="section-index">01 / VISION</div>
          <h2 className="mt-6 font-display text-4xl font-bold text-ink md:text-5xl">
            To be the trusted <span className="text-red">reference</span> for materials testing across Asia.
          </h2>
        </div>
        <div className="bg-ink p-12 text-paper md:p-20">
          <div className="section-index" style={{ color: "oklch(1 0 0 / 0.4)" }}>02 / MISSION</div>
          <h2 className="mt-6 font-display text-4xl font-bold md:text-5xl">
            Deliver data our customers can build <span className="text-red">safety-critical</span> decisions on.
          </h2>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-hairline bg-background py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <SectionHeading index="03 / JOURNEY" eyebrow="1998 → today" title={<>25 years of <span className="text-red">precision.</span></>} />
          <ol className="mt-14 border-l border-hairline">
            {timeline.map((e, i) => (
              <motion.li
                key={e.y}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative grid grid-cols-1 gap-4 py-8 pl-8 md:grid-cols-[160px_1fr]"
              >
                <span className="absolute -left-[5px] top-10 size-2.5 rounded-full bg-red" />
                <div className="font-mono text-xl font-bold text-ink">{e.y}</div>
                <div>
                  <div className="font-display text-2xl font-bold text-ink">{e.t}</div>
                  <div className="mt-1 text-sm text-neutral-500">{e.b}</div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core values */}
      <section className="border-b border-hairline bg-paper-warm py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <SectionHeading index="04 / VALUES" eyebrow="What we hold to" title="Five things we don't compromise on." />
          <div className="mt-14 grid grid-cols-1 gap-px bg-hairline md:grid-cols-3">
            {values.map((v) => (
              <div key={v.n} className="group bg-card p-8 transition-colors hover:bg-ink">
                <div className="font-mono text-sm text-red">{v.n}</div>
                <h3 className="mt-4 font-display text-2xl font-bold text-ink transition-colors group-hover:text-paper">{v.t}</h3>
                <p className="mt-2 text-sm text-neutral-500 transition-colors group-hover:text-paper/70">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global presence */}
      <section className="border-b border-hairline bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <SectionHeading
            index="05 / PRESENCE"
            eyebrow="ITW · Test & Measurement"
            title={<>An <span className="text-red">Indian lab</span> with a global backbone.</>}
          />
          <p className="text-lg leading-relaxed text-ink/80">
            Through our parent Illinois Tool Works (ITW, USA), BISS is part of a global Test &
            Measurement network spanning materials, structural and quality-assurance testing —
            with brands trusted by aerospace, automotive and energy leaders worldwide.
          </p>
        </div>
      </section>

      {/* Facts & figures */}
      <section className="border-b border-hairline bg-ink py-24 text-paper md:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="section-index" style={{ color: "oklch(1 0 0 / 0.4)" }}>06 / FACTS & FIGURES</div>
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {[
              [30, "+", "Servo-hydraulic UTMs"],
              [2000, " kN", "Max test capacity"],
              [1150, "°C", "Temperature range"],
              [15, "", "Structural actuators"],
            ].map(([v, s, l]) => (
              <div key={l as string}>
                <div className="font-mono text-5xl font-bold md:text-6xl">
                  <StatCounter value={v as number} suffix={s as string} />
                </div>
                <div className="mt-3 border-t border-white/10 pt-3 text-sm">{l as string}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand eyebrow="Work with BISS" title="Bring us your hardest testing problem." />
    </>
  );
}
