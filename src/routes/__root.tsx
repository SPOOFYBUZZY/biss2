import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { IntroLoader } from "@/components/site/IntroLoader";
import { ScrollProgress } from "@/components/site/ScrollProgress";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="max-w-md text-center">
        <div className="section-index">ERR / 404</div>
        <h1 className="mt-3 font-display text-7xl font-bold text-ink">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold text-ink">Off-scale reading</h2>
        <p className="mt-2 text-sm text-neutral-500">
          The specimen you're looking for isn't in this test cell. Head back to the lab.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-red">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="max-w-md text-center">
        <div className="section-index">ERR / RUNTIME</div>
        <h1 className="mt-3 font-display text-xl font-semibold text-ink">This page didn't load</h1>
        <p className="mt-2 text-sm text-neutral-500">Something went wrong. Try again or head home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-red"
          >
            Try again
          </button>
          <a href="/" className="inline-flex items-center justify-center border border-ink px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BISS Labs — Precision Materials & Structural Testing · Bangalore" },
      {
        name: "description",
        content:
          "NABL, NADCAP and DGAQA-accredited mechanical, composite and structural testing laboratory. A division of ITW India. Servo-hydraulic UTMs from 1 N to 2 MN.",
      },
      { name: "author", content: "BISS Labs" },
      { property: "og:title", content: "BISS Labs — Precision Testing Solutions for Engineering Excellence" },
      {
        property: "og:description",
        content:
          "25+ years of engineering innovation. NABL / ISO/IEC 17025:2017 · NADCAP · DGAQA accredited testing services in Peenya, Bangalore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <IntroLoader />
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen bg-paper">
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
