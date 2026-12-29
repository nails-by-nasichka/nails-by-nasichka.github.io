// Збирає index.html, ua/index.html, en/index.html і sitemap.xml із tools/template.html та assets/content.js.
// Сторінки виходять уже заповненими текстом (Google бачить усе без JavaScript),
// а content.js у браузері так само оновлює їх під час завантаження.
// Запуск з кореня репозиторію:  node tools/build.mjs   (потрібен Playwright: npm i -g playwright)
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { extname, join, normalize } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = await import("playwright")); }

const ROOT = new URL("..", import.meta.url).pathname;
const SITE_URL = "https://nails-by-nasichka.github.io/";
const PAGES = [
  { lang: "pl", dir: "", htmlLang: "pl", hreflang: "pl", og: "pl_PL", schemaLang: "pl" },
  { lang: "ua", dir: "ua/", htmlLang: "uk", hreflang: "uk", og: "uk_UA", schemaLang: "uk" },
  { lang: "en", dir: "en/", htmlLang: "en", hreflang: "en", og: "en_GB", schemaLang: "en" }
];
const VERIFY = '<meta name="google-site-verification" content="Hj1eObFjov6-2EwTWOouCDp7gJUMItIQ-nJ-RmRgTPI" />';
const today = new Date().toISOString().slice(0, 10);

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const json = o => JSON.stringify(o).replace(/</g, "\\u003c");

// Простий статичний сервер для рендеру.
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".xml": "application/xml" };
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const f = normalize(join(ROOT, p));
    if (!f.startsWith(ROOT)) throw 0;
    const b = await readFile(f);
    res.writeHead(200, { "content-type": MIME[extname(f)] || "application/octet-stream" }); res.end(b);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}/`;

const tpl = await readFile(join(ROOT, "tools/template.html"), "utf8");
const contentJs = await readFile(join(ROOT, "assets/content.js"));
const V = createHash("sha1").update(contentJs).digest("hex").slice(0, 8);

const browser = await chromium.launch();
const ctx = await browser.newContext({ locale: "pl-PL" });
await ctx.route("**/*", r => r.request().url().startsWith(ORIGIN) ? r.continue() : r.abort());

function head(S, p) {
  const T = S.t[p.lang], url = SITE_URL + p.dir, li = { pl: 0, ua: 1, en: 2 }[p.lang];
  const salonId = SITE_URL + "#salon";
  const catNames = T.cats;
  const prices = Object.values(S.services).flat().map(r => r[4]).filter(Boolean);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": SITE_URL + "#website", url: SITE_URL, name: "Nails by Nasichka",
        alternateName: ["Nails by Anastasiia Tsyutsyura", "nails_by_nasichka"], inLanguage: ["pl", "uk", "en"] },
      { "@type": "NailSalon", "@id": salonId, name: "Nails by Anastasiia Tsyutsyura", alternateName: "Nails by Nasichka",
        description: T.servicesIntro, url: SITE_URL, image: SITE_URL + "img/og.jpg", telephone: S.phoneHref.replace("tel:", ""),
        priceRange: `${Math.min(...prices)}–${Math.max(...prices)} zł`, currenciesAccepted: "PLN",
        address: { "@type": "PostalAddress", streetAddress: "Żwirki i Wigury 26/LU2", postalCode: "40-063", addressLocality: "Katowice", addressRegion: "śląskie", addressCountry: "PL" },
        areaServed: { "@type": "City", name: "Katowice" },
        hasMap: S.mapLink,
        sameAs: [S.instagram, S.booksy.split("?")[0]],
        founder: { "@id": SITE_URL + "#anastasiia" },
        hasOfferCatalog: { "@type": "OfferCatalog", name: T.servicesH,
          itemListElement: ["mani", "pedi", "podo"].map((k, i) => ({ "@type": "OfferCatalog", name: catNames[i],
            itemListElement: S.services[k].map(r => ({ "@type": "Offer", price: r[4], priceCurrency: "PLN",
              itemOffered: { "@type": "Service", name: r[li] } })) })) } },
      { "@type": "Person", "@id": SITE_URL + "#anastasiia", name: "Anastasiia Tsyutsyura", jobTitle: p.lang === "pl" ? "Stylistka paznokci i podolog" : p.lang === "ua" ? "Майстер манікюру й подолог" : "Nail technician and podologist",
        worksFor: { "@id": salonId }, image: SITE_URL + "img/tutor.jpg", sameAs: [S.instagram] },
      { "@type": "Course", "@id": url + "#course", name: T.courseH, description: T.courseLead, inLanguage: p.schemaLang,
        provider: { "@id": salonId }, instructor: { "@id": SITE_URL + "#anastasiia" },
        educationalCredentialAwarded: p.lang === "pl" ? "Certyfikat" : p.lang === "ua" ? "Сертифікат" : "Certificate",
        teaches: T.days.map(d => d.title),
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", courseWorkload: "P3D", inLanguage: p.schemaLang,
          location: { "@id": salonId }, instructor: { "@id": SITE_URL + "#anastasiia" } } }
    ]
  };
  const B = p.dir ? "../" : "";
  return [
    `<title>${esc(T.title)}</title>`,
    `<meta name="description" content="${esc(T.desc)}">`,
    p.lang === "pl" ? VERIFY : "",
    `<meta name="theme-color" content="#EDE3D6">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Nails by Nasichka">`,
    `<meta property="og:title" content="${esc(T.ogTitle)}">`,
    `<meta property="og:description" content="${esc(T.ogDesc)}">`,
    `<meta property="og:locale" content="${p.og}">`,
    ...PAGES.filter(o => o !== p).map(o => `<meta property="og:locale:alternate" content="${o.og}">`),
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE_URL}img/og.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${json(schema)}</script>`,
    `<link rel="canonical" href="${url}">`,
    ...PAGES.map(o => `<link rel="alternate" hreflang="${o.hreflang}" href="${SITE_URL + o.dir}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}">`,
    `<link rel="icon" href="${B}favicon.svg" type="image/svg+xml">`
  ].filter(Boolean).join("\n");
}

let S;
for (const p of PAGES) {
  const B = p.dir ? "../" : "";
  // 1) Порожня сторінка з шаблону, щоб узяти SITE і відрендерити.
  const raw = tpl.replaceAll("{{HTMLLANG}}", p.htmlLang).replaceAll("{{PAGE}}", p.lang).replaceAll("{{B}}", B).replaceAll("{{V}}", V);
  const out = join(ROOT, p.dir, "index.html");
  await mkdir(join(ROOT, p.dir), { recursive: true });
  await writeFile(out, raw.replace("<!--HEAD-->", ""));
  const page = await ctx.newPage();
  await page.goto(ORIGIN + p.dir, { waitUntil: "load" });
  if (new URL(page.url()).pathname !== "/" + p.dir) throw new Error("redirected: " + page.url());
  S = await page.evaluate(() => window.SITE);
  let html = await page.evaluate(() => {
    document.querySelectorAll(".mcta").forEach(e => e.removeAttribute("style"));
    document.querySelectorAll("title").forEach(e => e.remove());
    return "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
  });
  await page.close();
  html = html.replaceAll(ORIGIN, B).replace(/(<meta name="viewport"[^>]*>)/, `$1\n${head(S, p)}`);
  await writeFile(out, html);
  console.log("built", p.dir || "/", html.length, "bytes");
}

const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map(p => `  <url>
    <loc>${SITE_URL + p.dir}</loc>
    <lastmod>${today}</lastmod>
${PAGES.map(o => `    <xhtml:link rel="alternate" hreflang="${o.hreflang}" href="${SITE_URL + o.dir}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}"/>
  </url>`).join("\n")}
</urlset>
`;
await writeFile(join(ROOT, "sitemap.xml"), sm);
console.log("built sitemap.xml");
await browser.close(); server.close();
