import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { testServices } from "@/data/testing";
import { CTABand } from "@/components/site/CTABand";

export const Route = createFileRoute("/testing/$slug")({
  loader: ({ params }) => {
    const service = testServices.find((t) => t.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Test Service — BISS Labs" }, { name: "robots", content: "noindex" }] };
    const s = loaderData.service;
    return {
      meta: [
        { title: `${s.name} — BISS Labs` },
        { name: "description", content: s.overview },
        { property: "og:title", content: `${s.name} — BISS Labs` },
        { property: "og:description", content: s.overview },
      ],
    };
  },
  component: TestingDetail,
  notFoundComponent: () => <div className="pt-40 text-center text-neutral-500">Service not found.</div>,
});

function TestingDetail() {
  const { service } = Route.useLoaderData();

  const range = service.tempRange;
  const total = 1150;
  const min0 = -150;
  const leftPct = range ? ((range.min - min0) / total) * 100 : 0;
  const widthPct = range ? ((range.max - range.min) / total) * 100 : 0;

  return (
    <>
      <section className="relative bg-paper pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0 bg-blueprint opacity-70" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10">
          <Link to="/testing" className="font-mono text-xs uppercase tracking-widest text-neutral-500 hover:text-red">
            ← All Testing Services
          </Link>
          <div className="mt-6 eyebrow">
            <span className="size-1.5 rounded-full bg-red" />
            {service.eyebrow}
          </div>
          <h1 className="mt-4 max-w-4xl font-display font-bold leading-[1.02] text-ink" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            {service.name}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-500">{service.overview}</p>
        </div>
      </section>

      <section className="border-y border-hairline bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="section-index">01 / STANDARDS</div>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Methods & standards.</h2>
          <table className="mt-8 w-full border-y border-hairline">
            <thead>
              <tr className="border-b border-hairline">
                <th className="w-1/3 py-3 pr-6 text-left font-mono text-[11px] uppercase tracking-widest text-neutral-500">Standard</th>
                <th className="py-3 text-left font-mono text-[11px] uppercase tracking-widest text-neutral-500">Title</th>
              </tr>
            </thead>
            <tbody>
              {service.standards.map((s: { code: string; title: string }) => (
                <tr key={s.code} className="border-b border-hairline hover:bg-card">
                  <td className="py-4 pr-6 font-mono text-sm font-medium text-red">{s.code}</td>
                  <td className="py-4 text-sm text-ink">{s.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {range && (
        <section className="border-b border-hairline bg-paper-warm py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="section-index">02 / TEMPERATURE ENVELOPE</div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Test envelope.</h2>

            <div className="mt-10">
              <div className="mb-2 flex justify-between font-mono text-xs text-neutral-500">
                <span>−150 °C</span>
                <span>0 °C</span>
                <span>500 °C</span>
                <span>1000 °C</span>
              </div>
              <div className="relative h-3 rounded-sm bg-hairline">
                <div
                  className="absolute top-0 h-3 rounded-sm bg-red"
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>
              <div className="mt-3 font-mono text-sm text-ink">
                {range.min} °C  →  {range.max} °C
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-hairline bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="section-index">03 / CAPABILITIES</div>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">What you get.</h2>
          <ul className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
            {service.capabilities.map((c: string) => (
              <li key={c} className="flex gap-3 border-b border-hairline pb-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-red" />
                <span className="text-sm text-ink">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {service.related.length > 0 && (
        <section className="border-b border-hairline bg-paper-warm py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="section-index">04 / RELATED</div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Related test disciplines.</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {service.related
                .map((slug: string) => testServices.find((t) => t.slug === slug))
                .filter((x: (typeof testServices)[number] | undefined): x is (typeof testServices)[number] => !!x)
                .map((r: (typeof testServices)[number]) => (
                  <Link
                    key={r.slug}
                    to="/testing/$slug"
                    params={{ slug: r.slug }}
                    className="group block border border-hairline bg-card p-6 transition-colors hover:border-ink"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-widest text-red">{r.eyebrow}</div>
                    <div className="mt-2 font-display text-xl font-bold text-ink group-hover:text-red">{r.name}</div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      <CTABand eyebrow={service.name} title="Send us your specimens." />
    </>
  );
}
