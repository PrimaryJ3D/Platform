import { renderSpeakers, renderPartners, renderRoomOrganisations, renderAgenda } from "./public-site-data";
import sharedCss from "../pages/shared.css?raw";
import sharedScript from "../pages/shared.js?raw";
import headerHoc from "../pages/header-hoc.html?raw";
import headerJ3d from "../pages/header-j3d.html?raw";
import footer from "../pages/footer.html?raw";
import partial0 from "../pages/index.html?raw";
import partial1 from "../pages/hoc.html?raw";
import partial2 from "../pages/hoc-join.html?raw";
import partial3 from "../pages/hoc-the-room.html?raw";
import partial4 from "../pages/hoc-partners.html?raw";
import partial5 from "../pages/hoc-why.html?raw";
import partial6 from "../pages/hoc-contact.html?raw";
import partial7 from "../pages/media.html?raw";
import partial8 from "../pages/press.html?raw";
import partial9 from "../pages/legal-imprint.html?raw";
import partial10 from "../pages/legal-privacy.html?raw";
import partial11 from "../pages/legal-terms.html?raw";

export const BASE_URL = "https://j3d.ai";
type PageMeta = { title: string; description: string; canonical: string; ogType: string; jsonLdType: string; image: string; html: string; schema?: Record<string, unknown>[] };
export const PAGES: Record<string, PageMeta> = {
  "/": { title: "J3D.AI - Technology, advisory and public-private partnerships", description: "J3D.AI accelerates public-private partnerships, develops AI readiness and convenes leaders at House of Collaboration.", canonical: BASE_URL + "/", ogType: "website", jsonLdType: "Organization", image: BASE_URL + "/og-j3d.jpg", html: partial0 },
  "/hoc": { title: "House of Collaboration 2027 - Davos", description: "House of Collaboration, Davos, 17-21 January 2027. An invitation-led execution platform for governments, companies and investors.", canonical: BASE_URL + "/hoc", ogType: "website", jsonLdType: "Event", image: BASE_URL + "/og-j3d.jpg", html: partial1 },
  "/hoc/join": { title: "Request an invitation - House of Collaboration 2027", description: "Three ways into House of Collaboration 2027: delegate, residency or partnership. Access is by application.", canonical: BASE_URL + "/hoc/join", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d.jpg", html: partial2 },
  "/hoc/the-room": { title: "The Room - House of Collaboration", description: "Meet previous and upcoming ministers, founders, scientists and investors at House of Collaboration.", canonical: BASE_URL + "/hoc/the-room", ogType: "website", jsonLdType: "ItemList", image: BASE_URL + "/og-j3d.jpg", html: partial3 },
  "/hoc/partners": { title: "Partners - House of Collaboration 2027", description: "Partners for 2027, organisations in the 2026 room and partnership opportunities at House of Collaboration.", canonical: BASE_URL + "/hoc/partners", ogType: "website", jsonLdType: "ItemList", image: BASE_URL + "/og-j3d.jpg", html: partial4 },
  "/hoc/why": { title: "Why the House - House of Collaboration", description: "Why public-private partnership, antifragility and a curated room turn the Davos week into lasting outcomes.", canonical: BASE_URL + "/hoc/why", ogType: "website", jsonLdType: "AboutPage", image: BASE_URL + "/og-j3d.jpg", html: partial5 },
  "/hoc/contact": { title: "Contact - House of Collaboration and J3D.AI", description: "Contact the House of Collaboration team about Davos, partnerships and J3D.AI advisory work.", canonical: BASE_URL + "/hoc/contact", ogType: "website", jsonLdType: "ContactPage", image: BASE_URL + "/og-j3d.jpg", html: partial6 },
  "/media": { title: "Press room - J3D.AI and House of Collaboration", description: "Press enquiries, founder profiles and media accreditation for House of Collaboration 2027.", canonical: BASE_URL + "/media", ogType: "website", jsonLdType: "CollectionPage", image: BASE_URL + "/og-j3d.jpg", html: partial7 },
  "/press": { title: "Media Accreditation - House of Collaboration 2027", description: "Apply for media accreditation for House of Collaboration 2027, Davos, 17 to 21 January 2027.", canonical: BASE_URL + "/press", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d.jpg", html: partial8 },
  "/legal/imprint": { title: "Imprint - J3D.AI", description: "Company and legal information for J3D.AI Labs OU.", canonical: BASE_URL + "/legal/imprint", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d.jpg", html: partial9 },
  "/legal/privacy": { title: "Privacy - J3D.AI", description: "How J3D.AI handles personal information and protects your privacy.", canonical: BASE_URL + "/legal/privacy", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d.jpg", html: partial10 },
  "/legal/terms": { title: "Terms - J3D.AI and House of Collaboration", description: "Participation terms for House of Collaboration, operated by J3D.AI.", canonical: BASE_URL + "/legal/terms", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d.jpg", html: partial11 },
};

function escapeAttr(s: string): string { return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
export function normalizePath(pathname: string): string { return (pathname || "/").toLowerCase().replace(/\/+$/, "") || "/"; }

export const REDIRECTS: Record<string, string> = {
  "/privacy": "/privacy-policy",
  "/privacypolicy": "/privacy-policy",
  "/privacy-and-policy": "/privacy-policy",
  "/hoc-terms": "/terms-and-conditions",
  "/terms": "/terms-and-conditions",
  "/termsandconditions": "/terms-and-conditions",
  "/cancellation-policy": "/cancellation",
  "/cancellations": "/cancellation",
  "/impressum": "/imprint",
  "/house-of-collaboration": "/hoc",
  "/residency": "/hoc/join",
  "/delegate": "/hoc/join",
  "/apply": "/hoc/join",
  "/foresight": "/foresight-whitepaper",
  "/platforms": "/events",
  "/davos": "/hoc",
  "/davos-house-of-collaboration": "/hoc",
  "/davos-2026": "/hoc",
  "/hoc-2027": "/hoc",
  "/tickets": "/hoc",
  "/venue": "/hoc",
  "/en": "/hoc",
  "/davos-foresight-paper": "/foresight-whitepaper",
  "/blog": "/media",
  "/news": "/media",
  "/home": "/",
  "/index.html": "/",
  "/hoc/access": "/hoc/join",
  "/hoc/participants": "/hoc/the-room",
  "/hoc/about": "/hoc/why",
  "/hoc/speakers": "/hoc/the-room",
  "/hoc/apply": "/hoc/join",
  "/hoc/agenda": "/hoc/join",
  "/hoc/programme": "/hoc/join",
  "/hoc/sessions": "/hoc/join",
  "/hoc/verify": "/hoc",
  "/imprint": "/legal/imprint",
  "/privacy-policy": "/legal/privacy",
  "/terms-and-conditions": "/legal/terms",
  "/cancellation": "/legal/terms",
  "/about": "/",
  "/approach": "/",
  "/contact": "/hoc/contact",
  "/team": "/hoc/why",
  "/fellows": "/",
  "/members": "/hoc/join",
  "/reports": "/media",
  "/foresight-whitepaper": "/media",
  "/events": "/hoc",
  "/case-studies": "/",
  "/estonian-leap": "/hoc/why",
  "/deep-tech-castle": "/hoc/why",
  "/davos-2025": "/hoc/why",
};


export function getRedirect(pathname: string): string | null {
  const path = normalizePath(pathname);
  if (path.startsWith("/en/")) return "/hoc";
  if (path.startsWith("/blog/")) return "/media";
  return REDIRECTS[path] ?? null;
}
export function renderPage(pathname: string): string {
  const path = normalizePath(pathname);
  const meta = PAGES[path];
  if (!meta) return renderNotFoundPage(path);
  const html = meta.html.replace("{{SPEAKERS}}", renderSpeakers()).replace("{{PARTNERS}}", renderPartners()).replace("{{ROOM_ORGANISATIONS}}", renderRoomOrganisations()).replace("{{AGENDA}}", renderAgenda());
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  const schemas = meta.schema ?? [{ "@context": "https://schema.org", "@type": meta.jsonLdType, name: meta.title, url: meta.canonical }];
  if (path === "/press") {
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${meta.canonical}"><link rel="icon" href="/favicon.svg"><style>${sharedCss}</style><script>location.replace("https://airtable.com/app1PFygdKIVq22Sc/pagn7SumhphcO9Lyv/form");</script></head><body><main>${html}</main></body></html>`;
  }
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${meta.canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="${meta.ogType}"><meta property="og:url" content="${meta.canonical}"><meta property="og:image" content="${meta.image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${meta.image}"><link rel="icon" href="/favicon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Roboto:wght@400;500;700&display=swap"><style>${sharedCss}</style>${schemas.map(schema => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`).join("")}</head><body class="${path.startsWith("/hoc") ? "brand-hoc" : "brand-j3d"}"><a class="skip-link" href="#main">Skip to content</a>${path.startsWith("/hoc") ? headerHoc : headerJ3d}<main id="main">${html}</main>${footer}<script>${sharedScript}</script></body></html>`;
}
export const KNOWN_PATHS: ReadonlySet<string> = new Set(Object.keys(PAGES));
export function isKnownPath(pathname: string): boolean { return KNOWN_PATHS.has(normalizePath(pathname)); }

export function renderNotFoundPage(pathname: string): string {
  const safePath = escapeAttr(pathname || "/");
  const title = "Page not found - J3D.AI";
  const desc = "The page you are looking for doesn't exist.";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${BASE_URL}${safePath}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root{--ind:#2A2947;--ind2:#1E1C36;--lav:#997CB7;--ice:#C6F0FF;--w:#fff;--warm:#F5F4F0;--serif:'Cormorant Garamond',Georgia,serif;--rounded:'Inter',system-ui,sans-serif}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%}
  body{font-family:var(--rounded);background:var(--ind2);color:var(--w);display:flex;align-items:center;justify-content:center;padding:24px;line-height:1.6;-webkit-font-smoothing:antialiased;
    background-image:radial-gradient(ellipse at 20% 20%,rgba(198,240,255,.12),transparent 55%),radial-gradient(ellipse at 80% 80%,rgba(153,124,183,.28),transparent 60%),linear-gradient(135deg,var(--ind2),var(--ind));}
  main{max-width:560px;text-align:center}
  .eyebrow{font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--ice);margin-bottom:18px}
  h1{font-family:var(--serif);font-weight:600;font-size:clamp(40px,8vw,72px);line-height:1.05;letter-spacing:-.02em;margin-bottom:14px}
  p{color:rgba(255,255,255,.78);font-size:15px;margin-bottom:28px}
  code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:var(--ice);background:rgba(255,255,255,.06);padding:2px 8px;border-radius:3px;word-break:break-all}
  .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px}
  a.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:12px 22px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(255,255,255,.25);color:#fff;transition:background .15s,border-color .15s}
  a.btn:hover{background:rgba(255,255,255,.06);border-color:var(--lav)}
  a.btn.primary{background:var(--lav);border-color:var(--lav)}
  a.btn.primary:hover{background:#b89dd3;border-color:#b89dd3}
</style>
</head>
<body>
  <main>
    <div class="eyebrow">404 &middot; Not found</div>
    <h1>This page doesn't exist.</h1>
    <p>We couldn't find <code>${safePath}</code> on J3D.AI. It may have been moved, or the link is mistyped.</p>
    <div class="acts">
      <a class="btn primary" href="/">Return home</a>
      <a class="btn" href="/contact">Contact us</a>
    </div>
  </main>
</body>
</html>`;
}


export const securityHeaders: Record<string, string> = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, max-age=0, must-revalidate",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://cdn.jsdelivr.net https://cdn.tickettailor.com https://google.com https://www.google.com https://www.gstatic.com https://recaptcha.net https://www.recaptcha.net https://lovable.dev https://*.lovable.app https://*.lovable.dev",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https: https://images.pexels.com https://www.google-analytics.com https://stats.g.doubleclick.net",
    "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://airtable.com https://google.com https://www.google.com https://recaptcha.net https://www.recaptcha.net https://www.tickettailor.com https://buytickets.at https://calendly.com https://docsend.com https://docs.j3d.ai",
    "frame-ancestors 'self' https://*.lovable.app https://*.lovable.dev https://lovable.dev",
    "connect-src 'self' https: https://www.google-analytics.com https://region1.analytics.google.com https://api.airtable.com",
    "object-src 'none'",
    "base-uri 'self'",
    "upgrade-insecure-requests",
  ].join("; "),
};
