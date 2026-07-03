import { Link } from "@tanstack/react-router";
import { Linkedin, Youtube, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark opacity-40" />

      {/* huge outlined wordmark with animated red fill per-letter */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center overflow-hidden">
        <svg
          viewBox="0 0 1200 260"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto"
          style={{ transform: "translateY(15%)" }}
          aria-hidden="true"
        >
          <style>{`
            .word-outline { fill: transparent; stroke: rgba(255,255,255,0.06); stroke-width: 1; }
            .letter { fill: transparent; font-family: 'Space Grotesk', 'Inter', sans-serif; font-weight: 700; }
            :root { --loop: 3s; }
            @keyframes letterFill {
              0% { fill: transparent; }
              30% { fill: #E8302B; }
              60% { fill: #E8302B; }
              100% { fill: transparent; }
            }
          `}</style>

          {/* outline layer */}
          <text x="50" y="180" className="word-outline" style={{ fontSize: 220 }}>
            BISS LABS
          </text>

          {/* fill layer — animate each tspan (letter) with staggered delay */}
          <text x="50" y="180" style={{ fontSize: 220 }}>
            {Array.from('BISS LABS').map((ch, i) => (
              <tspan
                key={i}
                className="letter"
                style={{ animation: `letterFill var(--loop) linear infinite`, animationDelay: `${i * 0.12}s` }}
                dx={i === 0 ? 0 : undefined}
              >
                {ch}
              </tspan>
            ))}
          </text>
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pb-56 pt-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="eyebrow" style={{ color: "var(--red)" }}>
              <span className="inline-block size-1.5 rounded-full bg-red" />
              BISS Labs — Peenya, Bangalore
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
              High precision and performance —<br />
              <span className="text-red">delivered worldwide.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm text-white/60">
              A division of ITW India, part of ITW's global Test & Measurement business. NABL,
              NADCAP and DGAQA accredited. 25+ years of engineering innovation.
            </p>
          </div>

          <div>
            <div className="eyebrow-muted text-white/40 mb-4">Contact</div>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="size-4 shrink-0 mt-0.5 text-red" />
                <span>No. 497 E, 14th Cross, 4th Phase,<br />Peenya Industrial Area,<br />Bangalore – 560058, Karnataka</span>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 shrink-0 mt-0.5 text-red" />
                <a href="mailto:testing@biss.in" className="hover:text-white">testing@biss.in</a>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 shrink-0 mt-0.5 text-red" />
                <span>+91 80 — TODO: confirm</span>
              </li>
            </ul>
          </div>

          <div>
            <div className="eyebrow-muted text-white/40 mb-4">Navigate</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/products" className="hover:text-white">Products</Link></li>
              <li><Link to="/testing" className="hover:text-white">Testing Services</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href="#" className="grid size-9 place-items-center border border-white/20 transition-colors hover:border-red hover:text-red" aria-label="LinkedIn">
                <Linkedin className="size-4" />
              </a>
              <a href="#" className="grid size-9 place-items-center border border-white/20 transition-colors hover:border-red hover:text-red" aria-label="YouTube">
                <Youtube className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] tracking-wider text-white/40">
          <span>© {new Date().getFullYear()} BISS LABS · A DIVISION OF ITW INDIA</span>
          <span>NABL · ISO/IEC 17025:2017 · NADCAP · DGAQA</span>
        </div>
      </div>
    </footer>
  );
}
