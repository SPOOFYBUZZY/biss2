import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stressStrainCurve } from "@/data/stats";

const STORAGE_KEY = "biss_intro_seen";

export function IntroLoader() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (seen) return;
    sessionStorage.setItem(STORAGE_KEY, "1");
    setReduced(prefersReduced);
    setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    if (reduced) {
      const t = setTimeout(() => setShow(false), 300);
      return () => clearTimeout(t);
    }
    setStage(1);
    const start = performance.now();
    const duration = 2000;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setStage(2);
        setTimeout(() => setStage(3), 400);
        setTimeout(() => setShow(false), 900);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show, reduced]);

  useEffect(() => {
    if (!show) return;
    const skip = (e: KeyboardEvent | MouseEvent) => {
      if (e instanceof KeyboardEvent && e.key !== "Enter" && e.key !== "Escape") return;
      setShow(false);
    };
    const timer = setTimeout(() => {
      window.addEventListener("click", skip);
      window.addEventListener("keydown", skip);
    }, 1000);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [show]);

  // Curve path
  const width = 800;
  const height = 240;
  const path = stressStrainCurve.points
    .map(([s, sig], i) => {
      const x = s * width;
      const y = height - (sig / 700) * height;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink text-paper"
        >
          <div className="absolute inset-0 bg-blueprint-dark opacity-60" />

          {/* Curtain wipe on stage 3 */}
          <motion.div
            initial={{ x: "0%" }}
            animate={stage === 3 ? { x: "-100%" } : { x: "0%" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-ink"
            style={{ zIndex: 2 }}
          />
          <motion.div
            initial={{ x: "0%" }}
            animate={stage === 3 ? { x: "100%" } : { x: "0%" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-ink"
            style={{ zIndex: 2 }}
          />

          <div className="relative z-[3] mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
            <div className="eyebrow" style={{ color: "var(--red)" }}>
              <span className="inline-block size-1.5 rounded-full bg-red animate-pulse" />
              BISS LABS — TEST SEQUENCE INITIATED
            </div>

            <div className="mt-6 font-mono text-sm text-white/60">
              CALIBRATING SYSTEM //{" "}
              <span className="text-red">{String(progress).padStart(3, "0")}%</span>
            </div>

            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="mt-8 w-full max-w-2xl"
              preserveAspectRatio="none"
            >
              {/* grid */}
              {Array.from({ length: 8 }).map((_, i) => (
                <line
                  key={`v${i}`}
                  x1={(i * width) / 8}
                  y1={0}
                  x2={(i * width) / 8}
                  y2={height}
                  stroke="oklch(1 0 0 / 0.06)"
                  strokeWidth={1}
                />
              ))}
              {Array.from({ length: 5 }).map((_, i) => (
                <line
                  key={`h${i}`}
                  x1={0}
                  y1={(i * height) / 5}
                  x2={width}
                  y2={(i * height) / 5}
                  stroke="oklch(1 0 0 / 0.06)"
                  strokeWidth={1}
                />
              ))}
              <path
                d={path}
                fill="none"
                stroke="white"
                strokeWidth={2}
                strokeDasharray={1800}
                strokeDashoffset={1800 - (1800 * progress) / 100}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-6 flex w-full max-w-2xl items-center justify-between font-mono text-[11px] uppercase tracking-widest text-white/40">
              <span>STRAIN ε</span>
              <span>STRESS σ (MPa)</span>
            </div>
          </div>

          {/* Fracture flash */}
          <AnimatePresence>
            {stage === 2 && !reduced && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 z-[4] bg-red"
              />
            )}
          </AnimatePresence>

          <button
            onClick={() => setShow(false)}
            className="absolute bottom-6 right-6 z-[5] font-mono text-[11px] uppercase tracking-widest text-white/50 transition-colors hover:text-red"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
