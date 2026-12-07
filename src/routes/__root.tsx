import { useEffect, useRef, lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
const AskJsgChat = lazy(() => import("@/components/AskJsgChat"));
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  Link,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { initTracking } from "@/lib/tracking";
import { metaPixelBootstrap } from "@/lib/metaPixel";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { googleTagsBootstrap, siteSchemaGraph } from "@/data/siteSchema";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "google-site-verification", content: "nfbbre69S6UrDxsrsiEJP3z5dEfyJPQjx62hYjEkTLY" },
      { name: "p:domain_verify", content: "14265d487f8312dedd0951decb6b1252" },
      { name: "author", content: "JSG ESTATE LIQUIDATORS" },
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "bingbot", content: "index, follow" },
      { name: "msnbot", content: "index, follow" },
      { name: "msvalidate.01", content: "94B7E91982C6DAF0E66184BE1C6BCAAA" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      { children: googleTagsBootstrap },
      { children: metaPixelBootstrap },
      { type: "application/ld+json", children: JSON.stringify(siteSchemaGraph) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
  // Ad landing page must stay single-purpose: no chat widget.
  const hideChat = useRouterState({ select: (st) => st.location.pathname === "/auction" });

  // ported from main.tsx — conversion + Core Web Vitals tracking
  useEffect(() => {
    initTracking();
  }, []);

  // Meta pixel: the bootstrap records the first page view; record later in-app navigations.
  const pathname = useRouterState({ select: (st) => st.location.pathname });
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) { firstPath.current = false; return; }
    const w = window as Window & { fbq?: (...a: unknown[]) => void };
    w.fbq?.("track", "PageView");
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Outlet />
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            {!hideChat && <AskJsgChat />}
          </Suspense>
        </ClientOnly>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-6">
      <div className="max-w-md w-full text-center">
        <h1 className="text-2xl font-display mb-2">This page didn't load</h1>
        <p className="text-muted-foreground mb-6">
          Something went wrong on our end. You can try again or head back home.
        </p>
        <div className="flex gap-2 justify-center flex-wrap">
          <button
            type="button"
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <Link to="/" className="px-4 py-2 rounded-md border border-border bg-card text-foreground">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
