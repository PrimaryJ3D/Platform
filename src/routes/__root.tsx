import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type {ErrorComponentProps} from "@tanstack/react-router";


import { Header, Footer } from "@/components/public-layout";
import publicCss from "../public-site.css?url";

import { SITE } from "@/lib/site";
import { LEGACY_HASH_SCRIPT } from "@/lib/public-pages";
import { CONSENT_DEFAULTS_SCRIPT } from "@/lib/consent-defaults";
import { CookieBanner } from "@/components/cookie-banner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-3">404</p>
        <h1 className="display-2">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-5 py-2.5 text-sm hover:opacity-90"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="display-3">This page didn't load</h1>
        <p className="mt-3 text-sm text-muted-foreground">Something went wrong on our end.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm"
          >
            Try again
          </button>
          <a href="/" className="rounded-full border border-border px-5 py-2.5 text-sm">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const ROOT_TITLE = `${SITE.name} - Advisory, AI Readiness & Sovereign Convening`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#2A2947" },
      { title: ROOT_TITLE },
      { name: "description", content: SITE.description },
      { property: "og:site_name", content: SITE.name },
      { property: "og:type", content: "website" },
      { property: "og:title", content: ROOT_TITLE },
      { property: "og:description", content: SITE.description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@J3DAI" },
      { name: "twitter:title", content: ROOT_TITLE },
      { name: "twitter:description", content: SITE.description },
    ],
    links: [
      { rel: "stylesheet", href: publicCss },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico?v=20261206-monogram", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
      { rel: "icon", type: "image/png", href: "/favicon-32x32.png?v=20261206-monogram", sizes: "32x32" },
      { rel: "icon", type: "image/png", href: "/favicon-16x16.png?v=20261206-monogram", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=20261206-monogram", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest?v=20261206-monogram" },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_SCRIPT }} />
        <script id="legacy-hash-safety" dangerouslySetInnerHTML={{ __html: LEGACY_HASH_SCRIPT }} />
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
  const path = useLocation().pathname;
  if (path === "/verify") return <QueryClientProvider client={queryClient}><main id="main"><Outlet /></main><CookieBanner /></QueryClientProvider>;
  return (
    <QueryClientProvider client={queryClient}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </QueryClientProvider>
  );
}
