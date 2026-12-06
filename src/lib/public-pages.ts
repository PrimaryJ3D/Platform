export const BASE_URL = "https://j3d.ai";
type PageMeta = { title: string; description: string; canonical: string; ogType: string; jsonLdType: string; image: string; schema?: Record<string, unknown>[] };
export const PAGES: Record<string, PageMeta> = {
  "/": { title: "J3D.AI - Technology, advisory and public-private partnerships", description: "J3D.AI accelerates public-private partnerships, develops AI readiness and convenes leaders at House of Collaboration.", canonical: BASE_URL + "/", ogType: "website", jsonLdType: "Organization", image: BASE_URL + "/og-j3d-ai.jpg" },
  "/hoc": { title: "House of Collaboration 2027 - Davos", description: "House of Collaboration, Davos, 17-21 January 2027. An invitation-led execution platform for governments, companies and investors.", canonical: BASE_URL + "/hoc", ogType: "website", jsonLdType: "Event", image: BASE_URL + "/og-j3d.jpg" },
  "/hoc/join": { title: "Request an invitation - House of Collaboration 2027", description: "Three ways into House of Collaboration 2027: delegate, residency or partnership. Access is by application.", canonical: BASE_URL + "/hoc/join", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d.jpg" },
  "/hoc/the-room": { title: "The Room - House of Collaboration", description: "Meet previous and upcoming ministers, founders, scientists and investors at House of Collaboration.", canonical: BASE_URL + "/hoc/the-room", ogType: "website", jsonLdType: "ItemList", image: BASE_URL + "/og-j3d.jpg" },
  "/hoc/partners": { title: "Partners - House of Collaboration 2027", description: "Partners for 2027, organisations in the 2026 room and partnership opportunities at House of Collaboration.", canonical: BASE_URL + "/hoc/partners", ogType: "website", jsonLdType: "ItemList", image: BASE_URL + "/og-j3d.jpg" },
  "/hoc/why": { title: "Why the House - House of Collaboration", description: "Why public-private partnership, antifragility and a curated room turn the Davos week into lasting outcomes.", canonical: BASE_URL + "/hoc/why", ogType: "website", jsonLdType: "AboutPage", image: BASE_URL + "/og-j3d.jpg" },
  "/hoc/contact": { title: "Contact - House of Collaboration and J3D.AI", description: "Contact the House of Collaboration team about Davos, partnerships and J3D.AI advisory work.", canonical: BASE_URL + "/hoc/contact", ogType: "website", jsonLdType: "ContactPage", image: BASE_URL + "/og-j3d.jpg" },
  "/media": { title: "Press room - J3D.AI and House of Collaboration", description: "Press enquiries, founder profiles and media accreditation for House of Collaboration 2027.", canonical: BASE_URL + "/media", ogType: "website", jsonLdType: "CollectionPage", image: BASE_URL + "/og-j3d-ai.jpg" },
  "/press": { title: "Media Accreditation - House of Collaboration 2027", description: "Apply for media accreditation for House of Collaboration 2027, Davos, 17 to 21 January 2027.", canonical: BASE_URL + "/press", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d-ai.jpg" },
  "/legal/imprint": { title: "Imprint - J3D.AI", description: "Company and legal information for J3D.AI Labs OÜ.", canonical: BASE_URL + "/legal/imprint", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d-ai.jpg" },
  "/legal/privacy": { title: "Privacy - J3D.AI", description: "How J3D.AI handles personal information and protects your privacy.", canonical: BASE_URL + "/legal/privacy", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d-ai.jpg" },
  "/legal/cancellation": { title: "Cancellation Policy - J3D.AI", description: "Event cancellation policy for House of Collaboration and other events organised by J3D.AI Labs OÜ.", canonical: BASE_URL + "/legal/cancellation", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d-ai.jpg" },
  "/legal/terms": { title: "Terms - J3D.AI and House of Collaboration", description: "Participation terms for House of Collaboration, operated by J3D.AI.", canonical: BASE_URL + "/legal/terms", ogType: "website", jsonLdType: "WebPage", image: BASE_URL + "/og-j3d-ai.jpg" },
};

export function normalizePath(pathname: string): string { return (pathname || "/").toLowerCase().replace(/\/+$/, "") || "/"; }

export const REDIRECTS: Record<string, string> = {
  "/privacy": "/legal/privacy",
  "/privacypolicy": "/legal/privacy",
  "/privacy-and-policy": "/legal/privacy",
  "/hoc-terms": "/legal/terms",
  "/terms": "/legal/terms",
  "/termsandconditions": "/legal/terms",
  "/cancellation-policy": "/legal/cancellation",
  "/cancellations": "/legal/cancellation",
  "/impressum": "/legal/imprint",
  "/house-of-collaboration": "/hoc",
  "/residency": "/hoc/join",
  "/delegate": "/hoc/join",
  "/apply": "/hoc/join",
  "/foresight": "/media",
  "/platforms": "/hoc",
  "/davos": "/hoc",
  "/davos-house-of-collaboration": "/hoc",
  "/davos-2026": "/hoc",
  "/hoc-2027": "/hoc",
  "/tickets": "/hoc",
  "/venue": "/hoc",
  "/en": "/hoc",
  "/davos-foresight-paper": "/media",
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
  "/cancellation": "/legal/cancellation",
  "/legal": "/legal/imprint",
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

// Keep current home-page section links intact; only retired fragments navigate away.
export const LEGACY_HASHES: Record<string, string> = {
  "#privacy-policy": "/legal/privacy",
  "#terms-and-conditions": "/legal/terms",
  "#imprint": "/legal/imprint",
  "#cancellation": "/legal/cancellation",
  "#contact": "/#contact",
};

// Parsed in the document head before any page content can paint. Browser APIs
// are inside the delivered script, never evaluated by the SSR module itself.
export const LEGACY_HASH_SCRIPT = `(function () {
  var hashes = ${JSON.stringify(LEGACY_HASHES)};
  function replaceLegacyHash() {
    if (window.location.pathname !== '/') return;
    var target = hashes[window.location.hash.toLowerCase()];
    if (typeof target !== 'string' || target === '/#contact') return;
    var destination = target + window.location.search;
    document.documentElement.style.visibility = 'hidden';
    window.history.replaceState(window.history.state, '', destination);
    window.location.replace(destination);
  }
  replaceLegacyHash();
  window.addEventListener('hashchange', replaceLegacyHash);
})();`;


export function getRedirect(pathname: string): string | null {
  const path = normalizePath(pathname);
  if (path.startsWith("/en/")) return "/hoc";
  if (path.startsWith("/blog/")) return "/media";
  return REDIRECTS[path] ?? null;
}

const CANONICAL_HOSTS: ReadonlySet<string> = new Set(["j3d.ai", "www.j3d.ai"]);
// Framework, API and asset paths keep their exact spelling (hashed bundles are case-sensitive).
const UNTOUCHED_PATHS = /^\/(?:_|@|api\/|lovable\/|src\/|node_modules\/|assets\/|guide\/)/;

/**
 * One-hop canonical address for a request, or null when it is already canonical.
 * On j3d.ai and www.j3d.ai: https, bare host. Everywhere: lowercase path, single slashes,
 * no trailing slash, no index.html, then the legacy redirect table, all in a single 301.
 */
export function canonicalLocation(href: string, forwardedProto?: string | null): string | null {
  const url = new URL(href);
  const production = CANONICAL_HOSTS.has(url.hostname.toLowerCase());
  let path = url.pathname;
  if (!UNTOUCHED_PATHS.test(path.replace(/\/{2,}/g, "/"))) {
    const collapsed = path.replace(/\/{2,}/g, "/").replace(/\/+$/, "").replace(/\/index\.html?$/i, "/") || "/";
    if (!/\.[a-z0-9]+$/i.test(collapsed)) {
      const normal = normalizePath(collapsed);
      path = getRedirect(normal) ?? normal;
    }
  }
  const wrongOrigin = production && (url.hostname !== "j3d.ai" || url.protocol !== "https:" || forwardedProto === "http" || url.port !== "");
  if (path === url.pathname && !wrongOrigin) return null;
  return (production ? BASE_URL : "") + path + url.search;
}

export const KNOWN_PATHS: ReadonlySet<string> = new Set(Object.keys(PAGES));
export function isKnownPath(path: string) { return KNOWN_PATHS.has(normalizePath(path)); }
export function pageHead(path: string) {
 const m = PAGES[path];
 if (!m) return {};
 const schemas = m.schema ?? [{ "@context": "https://schema.org", "@type": m.jsonLdType, name: m.title, url: m.canonical }];
 return { meta: [{title:m.title},{name:"description",content:m.description},{property:"og:title",content:m.title},{property:"og:description",content:m.description},{property:"og:type",content:m.ogType},{property:"og:url",content:m.canonical},{property:"og:image",content:m.image},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:title",content:m.title},{name:"twitter:description",content:m.description},{name:"twitter:image",content:m.image}], links:[{rel:"canonical",href:m.canonical}],scripts:schemas.map(schema=>({type:"application/ld+json",children:JSON.stringify(schema).replace(/</g,"\\u003c")})) };
}
