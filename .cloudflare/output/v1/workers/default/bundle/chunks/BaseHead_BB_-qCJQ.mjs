globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as addAttribute, O as createAstro, k as createComponent, y as renderTemplate } from "./compiler_Q2jw90EZ.mjs";
import { t as createImageAsset } from "./image-asset_C2eVW8tj.mjs";
import { n as SITE_TITLE } from "./consts_BVcWU3zK.mjs";
// src/assets/blog-placeholder-1.jpg
var blog_placeholder_1_default = createImageAsset({
	"src": "/_astro/blog-placeholder-1.Bx0Zcyzv.jpg",
	"width": 960,
	"height": 480,
	"format": "jpg"
}, "src/assets/blog-placeholder-1.jpg", false);
// src/components/BaseHead.astro
createAstro("https://webgae.com");
var $$BaseHead = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseHead;
	const canonicalURL = new URL(Astro.url.pathname, Astro.site);
	const { title, description, image = blog_placeholder_1_default } = Astro.props;
	return renderTemplate`<!-- Global Metadata --><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><!-- Favicons --><!-- Favicons --><link rel="icon"${addAttribute(new URL("/favicon.svg", Astro.site), "href")} type="image/svg+xml"><link rel="icon"${addAttribute(new URL("/favicon.ico", Astro.site), "href")} sizes="32x32"><link rel="apple-touch-icon"${addAttribute(new URL("/apple-touch-icon.png", Astro.site), "href")}><link rel="manifest"${addAttribute(new URL("/manifest.json", Astro.site), "href")}><link rel="sitemap" href="/sitemap-index.xml"><link rel="alternate" type="application/rss+xml"${addAttribute(SITE_TITLE, "title")}${addAttribute(new URL("rss.xml", Astro.site), "href")}><meta name="generator"${addAttribute(Astro.generator, "content")}><!-- PWA --><!-- PWA --><link rel="manifest"${addAttribute(new URL("/manifest.json", Astro.site), "href")}><meta name="theme-color" content="#1a1a1a"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Webgae"><!-- Font preloads (usando fuentes del sistema para mejor rendimiento) --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"><!-- Canonical URL --><link rel="canonical"${addAttribute(canonicalURL, "href")}><!-- Primary Meta Tags --><title>${title}</title><meta name="title"${addAttribute(title, "content")}><meta name="description"${addAttribute(description, "content")}><!-- Open Graph / Facebook --><meta property="og:type" content="website"><meta property="og:url"${addAttribute(Astro.url, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(new URL(image.src, Astro.url), "content")}><!-- Twitter --><meta property="twitter:card" content="summary_large_image"><meta property="twitter:url"${addAttribute(Astro.url, "content")}><meta property="twitter:title"${addAttribute(title, "content")}><meta property="twitter:description"${addAttribute(description, "content")}><meta property="twitter:image"${addAttribute(new URL(image.src, Astro.url), "content")}><!-- SEO Avanzado --><meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"><meta name="author" content="Joaquín"><meta name="language" content="es-ES"><meta name="geo.region" content="ES"><meta name="geo.placename" content="Spain"><!-- Open Graph Avanzado --><meta property="og:locale" content="es_ES"><meta property="og:site_name"${addAttribute(SITE_TITLE, "content")}><meta property="og:type" content="website"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><!-- Canonical y alternates -->`;
}, "/src/components/BaseHead.astro", void 0);
export { $$BaseHead as t };

//# sourceMappingURL=BaseHead_BB_-qCJQ.mjs.map