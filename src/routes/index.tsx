import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShieldCheck, CircuitBoard, Globe2, Wrench } from "lucide-react";
import { CredentialsMarquee } from "@/components/site/CredentialsMarquee";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatCounter } from "@/components/site/StatCounter";
import { CTABand } from "@/components/site/CTABand";
import { impactStats, industries } from "@/data/stats";
import { products } from "@/data/products";
import { testServices } from "@/data/testing";

const FractureScrollScene = lazy(() =>
  import("@/three/FractureScrollScene").then((m) => ({ default: m.FractureScrollScene })),
);

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <AboutStrip />
      <WhyBiss />
      <Suspense fallback={<div className="h-[80vh] bg-paper-warm" />}>
        <FractureScrollScene />
      </Suspense>
      <IndustriesStrip />
      <ApplicationsList />
      <ImpactBand />
      <Certifications />
      <Testimonial />
      <CTABand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper pt-32 pb-16 md:pt-40 md:pb-24">
      <video
        src="/bg.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-blueprint opacity-60 z-10" />

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute right-6 top-32 hidden max-w-[220px] md:right-10 md:top-40 md:block rounded-lg p-4 shadow-lg backdrop-blur-md bg-white/10 border border-white/20 z-30"
      >
        <div className="eyebrow">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-red" />
          </span>
          LIVE CAPACITY
        </div>
        <div className="mt-2 font-mono text-3xl font-bold text-ink">2 MN</div>
        <div className="mt-1 text-xs text-neutral-500">Servo-hydraulic UTM ceiling</div>
      </motion.div>

      <div className="relative mx-auto max-w-[1200px] px-6 text-center lg:px-10 z-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="section-index inline-block"
        >
          01 / BISS LABS — PEENYA, BANGALORE
        </motion.div>

        <h1 className="mx-auto mt-6 max-w-5xl font-display font-bold leading-[1.02] tracking-tight text-ink" style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}>
          {"Precision Testing Solutions for Engineering Excellence"
            .split(" ")
            .map((w, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 + i * 0.05, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                className="inline-block pr-[0.25em]"
              >
                {w === "Precision" || w === "Excellence" ? <span className="text-red">{w}</span> : w}
              </motion.span>
            ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.6 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-neutral-500"
        >
          NABL, NADCAP and DGAQA-accredited mechanical, composite and structural testing —
          delivered from India's premier materials laboratory. A division of ITW India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to="/contact" className="group inline-flex items-center gap-3 bg-ink px-6 py-4 text-sm font-medium text-paper transition-colors hover:bg-red">
            Request a Quote
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-3 border border-ink px-6 py-4 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper">
            Contact Our Experts
          </Link>
        </motion.div>
      </div>

      <div className="mt-20">
        <CredentialsMarquee />
      </div>
    </section>
  );
}

function AboutStrip() {
  return (
    <section className="border-b border-hairline bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div>
          <SectionHeading
            index="02 / ABOUT"
            eyebrow="Since 1998 · Peenya, Bangalore"
            title={<>India's benchmark for<br />materials <span className="text-red">test integrity.</span></>}
          />
        </div>
        <div className="flex flex-col justify-center gap-8">
          <p className="text-lg leading-relaxed text-ink/80">
            BISS Labs is a division of <strong>ITW India</strong>, part of ITW's global Test &
            Measurement business. For 25+ years we have engineered and operated the testing
            infrastructure that lets OEMs, aerospace primes and research labs move faster —
            with confidence in every result.
          </p>
          <div className="grid grid-cols-2 gap-6 border-t border-hairline pt-8">
            <div>
              <div className="font-mono text-4xl font-bold text-ink">
                <StatCounter value={25} suffix="+" />
              </div>
              <div className="mt-1 text-sm text-neutral-500">Years of innovation</div>
            </div>
            <div>
              <div className="font-mono text-4xl font-bold text-ink">
                <StatCounter value={30} suffix="+" />
              </div>
              <div className="mt-1 text-sm text-neutral-500">NABL disciplines</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  WHY BISS — hover-to-expand video accordion                        */
/*  Hovering (or tapping on touch) a panel widens it and plays its    */
/*  video; every other panel collapses back to a narrow label strip.  */
/*  Content (title/body/icon) is unchanged from the original file —   */
/*  only `video` / `poster` fields were added, and only the layout    */
/*  markup around them changed.                                       */
/* ------------------------------------------------------------------ */
function WhyBiss() {
  const items = [
    {
      icon: CircuitBoard,
      title: "Advanced Testing Technology",
      body: "IoT-ready servo systems with Test-by-Wire, Test-by-WiFi and Test-by-Net — every result traceable, every method reproducible.",
      // TODO: point these at real assets in /public
      video: "1.mp4",
      poster: "1.jpg",
    },
    {
      icon: ShieldCheck,
      title: "International Standards",
      body: "ASTM, ISO, MIL, DGAQA. NABL & NADCAP accredited disciplines.",
      video: "2.mp4",
      poster: "2.jfif",
    },
    {
      icon: Wrench,
      title: "Technical Expertise",
      body: "Metallurgists, mechanical engineers and composite specialists — 25+ years combined.",
      video: "2.mp4",
      poster: "1.jpg",
    },
    {
      icon: Globe2,
      title: "End-to-End Engineering",
      body: "From specimen prep to failure analysis and standards consultancy — one partner.",
      video: "1.mp4",
      poster: "2.jfif",
    },
  ];

  // First panel open by default so the section doesn't look empty pre-hover.
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  return (
    <section className="border-b border-hairline bg-paper-warm py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionHeading
          index="02½ / CAPABILITIES"
          eyebrow="Why BISS"
          title={<>Built for the <span className="text-red">hardest specs</span> in the room.</>}
        />

        <div
          className="mt-14 flex h-[560px] w-full gap-3 overflow-hidden max-md:h-auto max-md:flex-col max-md:gap-4"
          onMouseLeave={() => !touched && setActive(0)}
        >
          {items.map((it, i) => {
            const Icon = it.icon;
            const isActive = active === i;

            return (
              <motion.button
                key={it.title}
                type="button"
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => {
                  setTouched(true);
                  setActive(i);
                }}
                animate={{ flexGrow: isActive ? 6 : 1 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="group relative block min-w-[76px] cursor-pointer overflow-hidden border border-hairline bg-ink text-left outline-none ring-red focus-visible:ring-2 max-md:h-[380px] max-md:min-w-0 max-md:!flex-grow-0"
                style={{ flexBasis: 0 }}
              >
                {/* Base poster layer — always present, prevents flash while video mounts */}
                <img
                  src={it.poster}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                />

                {/* Video — only mounted (and thus only downloading/playing) for the active panel */}
                <AnimatePresence>
                  {isActive && (
                    <motion.video
                      key="video"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      src={it.video}
                      poster={it.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </AnimatePresence>

                {/* Legibility gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />

                {/* Index tag + icon, top-left, always visible */}
                <div className="absolute left-5 top-5 flex items-center gap-3">
                  <span className="font-mono text-[11px] tracking-widest text-red">0{i + 1}</span>
                  <span className="flex size-9 items-center justify-center border border-white/20 bg-ink/50 backdrop-blur-sm">
                    <Icon className="size-4 text-white transition-colors group-hover:text-red" />
                  </span>
                </div>

                {/* Collapsed state: vertical label, shown only when this panel is NOT active */}
                <motion.div
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-0 flex items-end justify-center pb-6 max-md:hidden"
                >
                  <span
                    className="whitespace-nowrap font-display text-sm font-bold uppercase tracking-widest text-white"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {it.title}
                  </span>
                </motion.div>

                {/* Expanded state: full title + body, shown when active (or always on mobile stack) */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 16,
                  }}
                  transition={{ duration: 0.4, delay: isActive ? 0.15 : 0 }}
                  className="absolute inset-x-0 bottom-0 p-6 md:p-8 max-md:!opacity-100 max-md:!translate-y-0"
                >
                  <h3 className="font-display text-xl font-bold text-white md:text-2xl">
                    {it.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">
                    {it.body}
                  </p>
                </motion.div>

                {/* Active-state accent rule */}
                <motion.div
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-red"
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  INDUSTRIES — photographic bento mosaic                            */
/*  Was a plain horizontal scroll strip of white text cards. Now a    */
/*  grid of full-bleed photo tiles in mixed sizes (one big feature,   */
/*  one big closer, four smaller in between), each with a gradient    */
/*  overlay, hover zoom + red frame, and a gradient fallback so it     */
/*  still looks intentional before real photography is dropped in.    */
/*  `ind.name` / `ind.tag` still come straight from `industries` in    */
/*  /data/stats — only the surrounding visuals changed.                */
/* ------------------------------------------------------------------ */
function IndustriesStrip() {
  // TODO: swap these for licensed BISS/site photography — paths are
  // placeholders under /public/images/industries/. Each falls back to a
  // brand-tinted gradient tile (via onError below) if the file is missing,
  // so the section still looks finished with zero assets in place.
  // Use available placeholder images in /public if specific industry photos are not present.
  const visualMeta = [
    { image: "/1.jpg", span: "md:col-span-2 md:row-span-2" },
    { image: "/2.jfif", span: "md:col-span-2 md:row-span-1" },
    { image: "/1.jpg", span: "md:col-span-1 md:row-span-1" },
    { image: "/2.jfif", span: "md:col-span-1 md:row-span-1" },
    { image: "/1.jpg", span: "md:col-span-2 md:row-span-1" },
    { image: "/2.jfif", span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <section className="border-b border-hairline bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionHeading
          index="04 / INDUSTRIES"
          eyebrow="Global reach · local depth"
          title={<>Where BISS <span className="text-red">shows up</span> at 5 AM.</>}
        />

        <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-4 md:auto-rows-[210px] lg:auto-rows-[230px]">
          {industries.map((ind, i) => {
            const meta = visualMeta[i % visualMeta.length];
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className={`group relative overflow-hidden border border-hairline bg-ink max-md:h-[280px] ${meta.span}`}
              >
                {/* Brand-tinted gradient fallback — always painted first */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      i % 2 === 0
                        ? "linear-gradient(135deg, #1a1a1c 0%, #0B0B0C 60%, #E8302B33 100%)"
                        : "linear-gradient(135deg, #0B0B0C 0%, #1a1a1c 60%, #E8302B22 100%)",
                  }}
                />

                {/* Photo — sits on top of the fallback, hides it once loaded */}
                <img
                  src={meta.image}
                  alt={ind.name}
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.opacity = "0";
                  }}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Legibility gradient, deepens on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/0 transition-all duration-500 group-hover:from-ink/95 group-hover:via-ink/50" />

                {/* Hover frame */}
                <div className="pointer-events-none absolute inset-0 border-2 border-red opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute left-6 top-6 font-mono text-[11px] tracking-widest text-white/70">
                  0{i + 1}
                </div>
                <ArrowUpRight className="absolute right-6 top-6 size-5 text-white/70 transition-all duration-300 group-hover:text-red group-hover:translate-x-1 group-hover:-translate-y-1" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                    {ind.name}
                  </h3>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-red opacity-90">
                    {ind.tag}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ApplicationsList() {
  const apps = [
    { title: "Metals", desc: "Steels, superalloys, aluminium, titanium — full mechanical characterisation.", tag: "ASTM E8 / E399" },
    { title: "Composite Materials", desc: "GFRP & CFRP under NADCAP-accredited disciplines.", tag: "ASTM D3039 / D5961" },
    { title: "Structural Components", desc: "Full-scale multi-actuator qualification for chassis and airframe.", tag: "Custom protocols" },
    { title: "Medical Products", desc: "Orthopaedic implants, stents and catheter tensile / fatigue.", tag: "ASTM F1717 / F2077" },
    { title: "High-Performance Materials", desc: "Creep, LCF and TMF from −150 °C to 1000 °C.", tag: "ASTM E139 / E606" },
  ];
  return (
    <section className="border-b border-hairline bg-paper-warm py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionHeading
          index="05 / APPLICATIONS"
          eyebrow="What we test"
          title={<>From <span className="text-red">micro-Newtons</span> to full airframes.</>}
        />
        <ul className="mt-12 divide-y divide-hairline border-y border-hairline">
          {apps.map((a) => (
            <li key={a.title} className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 py-6 transition-colors hover:bg-card md:gap-10 md:py-8">
              <div className="font-mono text-xs text-neutral-500 md:text-sm">{a.tag}</div>
              <div>
                <h3 className="font-display text-2xl font-bold text-ink md:text-4xl">{a.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{a.desc}</p>
              </div>
              <ArrowUpRight className="size-5 text-neutral-500 transition-all group-hover:text-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ImpactBand() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="absolute inset-0 bg-blueprint-dark opacity-40" />

      {/* Background upward graph line (decorative) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="impactGradient" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#E8302B" stopOpacity="0.18" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.08" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* rising line */}
          <path
            d="M2 82 L12 70 L22 64 L32 56 L42 46 L52 36 L62 30 L72 24 L82 18 L98 12"
            fill="none"
            stroke="url(#impactGradient)"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: 'url(#glow)' }}
          />

          {/* data point highlights */}
          <g fill="#fff" fillOpacity="0.9">
            <circle cx="12" cy="70" r="0.9" />
            <circle cx="32" cy="56" r="0.9" />
            <circle cx="52" cy="36" r="0.9" />
            <circle cx="72" cy="24" r="0.9" />
            <circle cx="98" cy="12" r="0.9" />
          </g>
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 z-10">
        <div className="section-index" style={{ color: "oklch(1 0 0 / 0.4)" }}>06 / IMPACT</div>
        <div className="mt-3 eyebrow" style={{ color: "var(--red)" }}>
          <span className="size-1.5 rounded-full bg-red" />
          BISS BY THE NUMBERS
        </div>
        <h2 className="mt-4 max-w-3xl font-display font-bold leading-[1.02]" style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)" }}>
          The infrastructure behind India's most <span className="text-red">demanding tests.</span>
        </h2>

        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-6">
          {impactStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`${i === 0 ? "md:col-span-2" : "md:col-span-2"} ${i > 2 ? "md:col-span-2" : ""}`}
            >
              <div className="font-mono text-5xl font-bold tabular-nums md:text-6xl">
                <StatCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 border-t border-white/10 pt-3 text-sm font-medium">{s.label}</div>
              <div className="text-xs text-white/50">{s.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = ["NABL", "ISO/IEC 17025:2017", "NADCAP", "DGAQA"];
  return (
    <section className="border-b border-hairline bg-background py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="eyebrow-muted text-center">ACCREDITED SINCE 2012</div>
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-hairline bg-hairline md:grid-cols-4">
          {certs.map((c) => (
            <div key={c} className="group flex h-32 items-center justify-center bg-card transition-colors hover:bg-ink">
              <span className="font-display text-xl font-bold text-ink transition-colors group-hover:text-paper md:text-2xl">{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="border-b border-hairline bg-paper-warm py-24 md:py-32">
      <div className="mx-auto max-w-[900px] px-6 text-center lg:px-10">
        <div className="section-index">07 / VOICES</div>
        <blockquote className="mt-8 font-display font-bold leading-[1.15] text-ink" style={{ fontSize: "clamp(1.75rem, 3.6vw, 3rem)" }}>
          "BISS gave us <span className="text-red">the data we needed</span>, on the schedule
          our program needed. Their NADCAP composite line is second to none in the region."
        </blockquote>
        <div className="mt-8 font-mono text-xs uppercase tracking-widest text-neutral-500">
          — Aerospace Tier-1 Supplier, Bangalore
        </div>
      </div>
    </section>
  );
}