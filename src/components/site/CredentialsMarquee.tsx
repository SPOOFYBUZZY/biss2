import { credentials } from "@/data/stats";

export function CredentialsMarquee() {
  const items = [...credentials, ...credentials];
  return (
    <div className="relative overflow-hidden border-y border-hairline bg-background/60 py-3">
      <div className="flex animate-marquee gap-12 whitespace-nowrap">
        {items.map((c, i) => (
          <span key={i} className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-black">
            <span className="size-1 rounded-full bg-red" />
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
