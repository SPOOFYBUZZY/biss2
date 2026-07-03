import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { productGroups } from "@/data/products";
import { testGroups } from "@/data/testing";

type MegaKey = "products" | "testing" | null;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MegaKey>(null);

  useEffect(() => {
    const updateScrolled = () => {
      if (window.location.pathname === "/") {
        setScrolled(window.scrollY > 20);
      } else {
        setScrolled(false);
      }
    };

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    window.addEventListener("popstate", updateScrolled);

    // Patch history methods to detect client-side navigation (pushState/replaceState)
    const origPush = history.pushState;
    const origReplace = history.replaceState;
    const createNavHook = (orig: typeof history.pushState | typeof history.replaceState) => {
      return function (this: History, ...args: any[]) {
        const ret = orig.apply(this, args as any);
        window.dispatchEvent(new Event("locationchange"));
        return ret;
      } as any;
    };
    // @ts-ignore
    history.pushState = createNavHook(origPush);
    // @ts-ignore
    history.replaceState = createNavHook(origReplace);
    window.addEventListener("locationchange", updateScrolled);

    return () => {
      window.removeEventListener("scroll", updateScrolled);
      window.removeEventListener("popstate", updateScrolled);
      window.removeEventListener("locationchange", updateScrolled);
      // restore originals
      // @ts-ignore
      history.pushState = origPush;
      // @ts-ignore
      history.replaceState = origReplace;
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-md bg-white/5 ${
        scrolled ? "bg-white/20 border-b border-white/10 shadow-sm" : ""
      }`}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-3 group">
          <img src="/logo.jpeg" alt="BISS Labs" className="h-12 w-auto object-contain" />
          
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" label="Home" />
          <NavLink to="/about" label="About" />
          <MegaTrigger label="Products" active={open === "products"} onOpen={() => setOpen("products")} />
          <MegaTrigger label="Testing" active={open === "testing"} onOpen={() => setOpen("testing")} />
          <NavLink to="/contact" label="Contact" />
        </nav>

        <Link
          to="/contact"
          className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-red group"
        >
          Request a Quote
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <AnimatePresence>
        {open === "products" && (
          <MegaMenu key="products" groups={productGroups} basePath="/products" onClose={() => setOpen(null)} />
        )}
        {open === "testing" && (
          <MegaMenu key="testing" groups={testGroups} basePath="/testing" onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="relative px-4 py-2 text-sm font-medium text-ink transition-colors hover:text-red group"
      activeProps={{ className: "text-red" }}
      activeOptions={{ exact: to === "/" }}
    >
      {label}
      <span className="absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-red transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}

function MegaTrigger({ label, active, onOpen }: { label: string; active: boolean; onOpen: () => void }) {
  return (
    <button
      onMouseEnter={onOpen}
      onFocus={onOpen}
      className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
        active ? "text-red" : "text-ink hover:text-red"
      }`}
    >
      {label}
      <ChevronDown className={`size-3.5 transition-transform ${active ? "rotate-180" : ""}`} />
    </button>
  );
}

function MegaMenu({
  groups,
  basePath,
  onClose,
}: {
  groups: Array<{ title: string; items: Array<{ slug: string; name: string; eyebrow: string }> }>;
  basePath: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute inset-x-0 top-full border-b border-hairline bg-background shadow-xl"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-3 lg:px-10">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="eyebrow-muted mb-4">{g.title}</div>
            <ul className="space-y-1">
              {g.items.map((it) => (
                <li key={it.slug}>
                  <Link
                    to={`${basePath}/$slug` as never}
                    params={{ slug: it.slug } as never}
                    onClick={onClose}
                    className="group flex items-start justify-between gap-4 border-b border-hairline/60 py-2.5 hover:border-red"
                  >
                    <div>
                      <div className="text-sm font-medium text-ink group-hover:text-red">{it.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] tracking-wider text-neutral-500">
                        {it.eyebrow}
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-neutral-500 opacity-0 transition-all group-hover:opacity-100 group-hover:text-red" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
