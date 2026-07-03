import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { products } from "@/data/products";
import { CTABand } from "@/components/site/CTABand";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product — BISS Labs" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    return {
      meta: [
        { title: `${p.name} — BISS Labs` },
        { name: "description", content: p.overview },
        { property: "og:title", content: `${p.name} — BISS Labs` },
        { property: "og:description", content: p.overview },
      ],
    };
  },
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="pt-40 text-center text-neutral-500">Product not found.</div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  return (
    <>
      <section className="relative bg-paper pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0 bg-blueprint opacity-70" />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10">
          <Link to="/products" className="font-mono text-xs uppercase tracking-widest text-neutral-500 hover:text-red">
            ← All Products
          </Link>
          <div className="mt-6 eyebrow">
            <span className="size-1.5 rounded-full bg-red" />
            {product.eyebrow}
          </div>
          <h1 className="mt-4 max-w-4xl font-display font-bold leading-[1.02] text-ink" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            {product.name}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-500">{product.overview}</p>
        </div>
      </section>

      <section className="border-y border-hairline bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <div className="section-index">01 / FEATURES</div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Engineered for duty.</h2>
            <ul className="mt-8 space-y-4">
              {product.features.map((f: string) => (
                <li key={f} className="flex gap-3 border-b border-hairline pb-3">
                  <Check className="size-5 shrink-0 text-red" />
                  <span className="text-sm text-ink">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="section-index">02 / APPLICATIONS</div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">What it's used for.</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {product.applications.map((a: string) => (
                <span key={a} className="border border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink">
                  {a}
                </span>
              ))}
            </div>
            <div className="mt-10 section-index">03 / INDUSTRIES</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.industries.map((a: string) => (
                <span key={a} className="bg-ink px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-paper">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {product.spec && (
        <section className="border-b border-hairline bg-paper-warm py-16 md:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <div className="section-index">04 / SPECIFICATIONS</div>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Spec sheet.</h2>
            <table className="mt-8 w-full border-y border-hairline">
              <tbody>
                {product.spec.map(([k, v]: [string, string]) => (
                  <tr key={k} className="border-b border-hairline">
                    <td className="w-1/3 py-4 pr-6 font-mono text-xs uppercase tracking-widest text-neutral-500">{k}</td>
                    <td className="py-4 font-mono text-sm text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="border-b border-hairline bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="section-index">05 / WHY BISS</div>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">The BISS advantage.</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              ["Engineered in India", "Designed, built and serviced from Peenya, Bangalore — spares & service in 24 hours."],
              ["Standards-first", "Every method mapped to ASTM / ISO / DGAQA before it ships."],
              ["IoT-native", "Test-by-Wire, Test-by-WiFi, Test-by-Net — monitor a run from anywhere."],
            ].map(([t, b]) => (
              <div key={t} className="border border-hairline bg-card p-6">
                <div className="font-display text-lg font-bold text-ink">{t}</div>
                <p className="mt-2 text-sm text-neutral-500">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand eyebrow={product.name} title="Ready to spec your BISS system?" />
    </>
  );
}

// helper so the compiler keeps Link + ArrowUpRight referenced
void ArrowUpRight;
