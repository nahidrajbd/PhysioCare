// Post-build SEO pass for physiocarebdplus.com (Vite + React Router SPA on
// Cloudflare Pages). Runs after `vite build` and the SSR build
// (`vite build --ssr src/entry-server.jsx --outDir dist-server`):
//   1. For every public route, writes a FLAT dist/<route>.html file (the
//      homepage is dist/index.html) with that route's own title, meta
//      description, self-canonical and OG/Twitter URL, title and
//      description, plus the route's real rendered page content inside
//      #root, so the raw HTML is unique, indexable and readable by
//      crawlers that do not run JavaScript. Flat files matter:
//      Cloudflare Pages serves dist/<route>.html at /<route> with a
//      200, while a dist/<route>/index.html directory makes /<route>
//      308-redirect to /<route>/, which conflicts with the slash-free
//      canonicals and caused Search Console redirect and duplicate
//      canonical notices. The homepage keeps the meta already present
//      in index.html and is only verified.
//   2. Writes dist/robots.txt and dist/sitemap.xml covering all public
//      routes on the canonical www host.
//   3. Writes dist/404.html, a standalone not-found page. Cloudflare Pages
//      serves 404.html with a real 404 status for unmatched URLs. No
//      catch-all _redirects rule is added: the app relies on client-side
//      routing, and a splat 404 redirect could break its routes.
//
// Copy rule: titles and descriptions below only restate what each page and
// the business already say about themselves. No prices, specs, medical or
// treatment claims, guarantees, hours or ratings are introduced.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { render, faqs, productFaqs, categories, productList, galleries, specs } = await import("../dist-server/entry-server.js");

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distDir = path.join(rootDir, "dist");
const SITE = "https://www.physiocarebdplus.com";
const LASTMOD = new Date().toISOString().slice(0, 10);

const ROUTES = [
  {
    path: "/",
    changefreq: "daily",
    priority: "1.0",
    // Homepage meta lives in index.html and is verified, not replaced.
    title: "Physiotherapy Machine Price in Bangladesh | Physiocare BD",
  },
  {
    path: "/about",
    crumb: "About Us",
    changefreq: "monthly",
    priority: "0.8",
    title: "About Physiocare BD | Physiotherapy Equipment Supplier in Bangladesh",
    description:
      "About Physiocare BD, led by physiotherapist and medical equipment import pioneer Md. Kamruzzaman Sumon, supplying physiotherapy machines across Bangladesh.",
  },
  {
    path: "/products",
    crumb: "Products",
    changefreq: "weekly",
    priority: "0.9",
    title: "Physiotherapy Machines Price in Bangladesh | Physiocare BD",
    description:
      "Physiotherapy machines price list in Bangladesh: 349 products from Physiocare BD, Dhaka. TENS, ultrasound, shockwave, traction, therapy beds and rehab equipment with prices.",
  },
  {
    path: "/why-choose-us",
    crumb: "Why Choose Us",
    changefreq: "monthly",
    priority: "0.7",
    title: "Why Choose Physiocare BD | Physiotherapy Equipment Supplier",
    description:
      "24-month warranty, installation and training support and delivery to all 64 districts. Why hospitals and clinics in Bangladesh choose Physiocare BD for physiotherapy equipment.",
  },
  {
    path: "/contact",
    crumb: "Contact Us",
    changefreq: "monthly",
    priority: "0.8",
    title: "Contact Physiocare BD | Physiotherapy Equipment Supplier, Dhaka",
    description:
      "Contact Physiocare BD at BMA Bhaban, Topkhana Road, Dhaka by WhatsApp, phone or email for physiotherapy equipment prices and enquiries in Bangladesh.",
  },
  {
    path: "/privacy-policy",
    crumb: "Privacy Policy",
    changefreq: "yearly",
    priority: "0.5",
    title: "Privacy Policy | Physiocare BD, Dhaka, Bangladesh",
    description: "How Physiocare BD, Dhaka handles your name, phone and message details when you ask about physiotherapy machines and equipment in Bangladesh.",
  },
  {
    path: "/terms-and-conditions",
    crumb: "Terms and Conditions",
    changefreq: "yearly",
    priority: "0.5",
    title: "Terms and Conditions | Physiocare BD, Bangladesh",
    description: "Terms for buying physiotherapy machines from Physiocare BD: prices, ordering, 24-month warranty, installation, training and delivery in Bangladesh.",
  },
  {
    path: "/disclaimer",
    crumb: "Disclaimer",
    changefreq: "yearly",
    priority: "0.5",
    title: "Disclaimer | Physiocare BD, Bangladesh",
    description: "Physiocare BD disclaimer: website information is general knowledge, not medical advice. Confirm physiotherapy machine prices before ordering.",
  },
  {
    path: "/shipping-info",
    crumb: "Shipping Information",
    changefreq: "yearly",
    priority: "0.6",
    title: "Shipping Information | Physiotherapy Equipment Delivery in Bangladesh",
    description:
      "Physiocare BD delivers physiotherapy machines to all 64 districts of Bangladesh, with installation, training and 24-month warranty. How ordering works.",
  },
  {
    path: "/return-policy",
    crumb: "Return Policy",
    changefreq: "yearly",
    priority: "0.6",
    title: "Return and Refund Policy | Physiocare BD, Bangladesh",
    description: "Return, refund and 24-month warranty policy for physiotherapy machines and equipment bought from Physiocare BD, Dhaka, Bangladesh.",
  },
  {
    path: "/sitemap",
    crumb: "Sitemap",
    changefreq: "yearly",
    priority: "0.3",
    title: "Sitemap | Physiocare BD",
    description: "Browse all pages of the Physiocare BD website in one list.",
  },
];

function replaceOnce(html, regex, replacement, label, routePath) {
  if (!regex.test(html)) {
    throw new Error(`prerender: could not find ${label} while building ${routePath}`);
  }
  return html.replace(regex, replacement);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function applyRouteMeta(shell, route) {
  const url = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
  const title = escapeAttr(route.title);
  const description = escapeAttr(route.description);
  let html = shell;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, "title", route.path);
  html = replaceOnce(
    html,
    /<meta name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${description}" />`,
    "meta description",
    route.path
  );
  html = replaceOnce(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
    "canonical",
    route.path
  );
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url", route.path);
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`, "og:title", route.path);
  html = replaceOnce(
    html,
    /<meta property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${description}" />`,
    "og:description",
    route.path
  );
  html = replaceOnce(html, /<meta name="twitter:url" content="[^"]*" \/>/, `<meta name="twitter:url" content="${url}" />`, "twitter:url", route.path);
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`, "twitter:title", route.path);
  html = replaceOnce(
    html,
    /<meta name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${description}" />`,
    "twitter:description",
    route.path
  );
  return html;
}

// Category pages (/products/<slug>) generated from src/data/categories.js.
// Each gets its own title, meta description, 3-level breadcrumb and an
// ItemList of only its own products, so each equipment line can rank for
// its own "price in Bangladesh" searches.
const CATEGORY_ROUTES = categories.map((category) => ({
  path: `/products/${category.slug}`,
  crumb: category.name,
  parentCrumb: "Products",
  parentPath: "/products",
  changefreq: "weekly",
  priority: "0.8",
  title: category.title,
  description: category.description,
  category: category.slug,
}));

// Product pages (/products/<category>/<product>) generated from the same
// product data the site renders. Titles and descriptions restate only the
// product's own name, price and description. A priced product's title
// carries "Price in Bangladesh"; an unpriced one does not promise a price.
const categoryNameBySlug = {};
for (const c of categories) categoryNameBySlug[c.slug] = c.name;
const productPageUrl = (product) => `${SITE}/products/${product.slug}`;
const PRODUCT_ROUTES = productList.map((product) => {
  const lead = product.price
    ? `${product.name} supplied by Physiocare BD in Dhaka, Bangladesh. Price BDT ${product.price.toLocaleString("en-US")}. `
    : `${product.name} supplied by Physiocare BD in Dhaka, Bangladesh. Price on request. `;
  let description = (lead + (product.description || "")).replace(/\s+/g, " ").trim();
  if (description.length > 160) description = `${description.slice(0, 157).trimEnd()}...`;
  return {
    path: `/products/${product.slug}`,
    crumb: product.name,
    parentCrumb: categoryNameBySlug[product.categorySlug],
    parentPath: `/products/${product.categorySlug}`,
    grandParentCrumb: "Products",
    grandParentPath: "/products",
    changefreq: "monthly",
    priority: "0.6",
    title: product.price
      ? `${product.name} Price in Bangladesh | Physiocare BD`
      : `${product.name} | Physiocare BD`,
    description,
    product: product.id,
  };
});
const ALL_ROUTES = [...ROUTES, ...CATEGORY_ROUTES, ...PRODUCT_ROUTES];

// --- 1. Per-route HTML -------------------------------------------------------
const indexPath = path.join(distDir, "index.html");
const shell = fs.readFileSync(indexPath, "utf8");

if (!shell.includes(`<link rel="canonical" href="${SITE}/" />`)) {
  throw new Error("prerender: homepage self-canonical missing from built index.html");
}
if (!shell.includes('"@type": "Organization"') || !shell.includes('"@type": "Store"') || !shell.includes('"@type": "WebSite"')) {
  throw new Error("prerender: JSON-LD @graph missing from built index.html");
}
console.log("prerender: homepage meta verified");

for (const route of ALL_ROUTES) {
  const withMeta = route.path === "/" ? shell : applyRouteMeta(shell, route);
  const content = render(route.path);
  if (!content || content.length < 200) {
    throw new Error(`prerender: rendered content too short for ${route.path}`);
  }
  let html = withMeta.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  const extras = [];
  const pageUrl = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
  const categoryNameById = {};
  for (const c of categories) for (const id of c.productIds) if (!(id in categoryNameById)) categoryNameById[id] = c.name;
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: route.title,
    isPartOf: { "@id": `${SITE}/#website` },
    inLanguage: "en",
  };
  if (route.path !== "/") {
    webPage.breadcrumb = { "@id": `${pageUrl}#breadcrumb` };
    const crumbs = [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` }];
    if (route.grandParentCrumb) {
      crumbs.push({
        "@type": "ListItem",
        position: 2,
        name: route.grandParentCrumb,
        item: `${SITE}${route.grandParentPath}`,
      });
    }
    if (route.parentCrumb) {
      crumbs.push({
        "@type": "ListItem",
        position: crumbs.length + 1,
        name: route.parentCrumb,
        item: `${SITE}${route.parentPath}`,
      });
    }
    crumbs.push({
      "@type": "ListItem",
      position: crumbs.length + 1,
      name: route.crumb,
      item: pageUrl,
    });
    extras.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: crumbs,
    });
  }
  const mainEntities = [];
  if (route.path === "/" || route.path === "/products") mainEntities.push({ "@id": `${pageUrl}#faq` });
  if (route.path === "/products" || route.category) mainEntities.push({ "@id": `${pageUrl}#itemlist` });
  const routeProduct = route.product ? productList.find((p) => p.id === route.product) : undefined;
  if (routeProduct && routeProduct.price) mainEntities.push({ "@id": `${pageUrl}#product` });
  if (mainEntities.length) webPage.mainEntity = mainEntities;
  extras.push(webPage);
  if (routeProduct && routeProduct.price) {
    // Same rule as the ItemLists: Product schema only for priced products,
    // so no page emits a Product without offers.
    const images = [];
    if (routeProduct.image) images.push(`${SITE}${routeProduct.image}`);
    for (const view of galleries[routeProduct.id] || []) images.push(`${SITE}${view}`);
    extras.push({
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${pageUrl}#product`,
      name: routeProduct.name,
      description: routeProduct.description,
      image: images.length ? images : undefined,
      brand: { "@type": "Brand", name: "Physiocare BD" },
      category: categoryNameById[routeProduct.id],
      ...(specs[routeProduct.id]
        ? {
            additionalProperty: specs[routeProduct.id].map(([name, value]) => ({
              "@type": "PropertyValue",
              name,
              value,
            })),
          }
        : {}),
      offers: {
        "@type": "Offer",
        url: pageUrl,
        priceCurrency: "BDT",
        price: routeProduct.price,
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@id": `${SITE}/#store` },
      },
    });
  }
  if (route.path === "/") {
    extras.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  if (route.path === "/products") {
    extras.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: productFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
    // Product schema is emitted only for priced products: an unpriced product
    // has no offers, review or aggregateRating, which Google flags as a
    // critical product-snippet error. Visible cards are unchanged.
    const pricedProducts = productList.filter((product) => product.price);
    extras.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${pageUrl}#itemlist`,
      name: "Physiotherapy Machines and Equipment",
      numberOfItems: pricedProducts.length,
      itemListElement: pricedProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          url: productPageUrl(product),
          description: product.description,
          image: product.image ? `${SITE}${product.image}` : undefined,
          brand: { "@type": "Brand", name: "Physiocare BD" },
          category: categoryNameById[product.id],
          ...(product.price
            ? {
                offers: {
                  "@type": "Offer",
                  priceCurrency: "BDT",
                  price: product.price,
                  itemCondition: "https://schema.org/NewCondition",
                  seller: { "@id": `${SITE}/#store` },
                  url: productPageUrl(product),
                },
              }
            : {}),
        },
      })),
    });
  }
  if (route.category) {
    const category = categories.find((c) => c.slug === route.category);
    const items = productList.filter((product) => category.productIds.includes(product.id) && product.price);
    extras.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${pageUrl}#itemlist`,
      name: category.name,
      numberOfItems: items.length,
      itemListElement: items.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          url: productPageUrl(product),
          description: product.description,
          image: product.image ? `${SITE}${product.image}` : undefined,
          brand: { "@type": "Brand", name: "Physiocare BD" },
          category: categoryNameById[product.id],
          ...(product.price
            ? {
                offers: {
                  "@type": "Offer",
                  priceCurrency: "BDT",
                  price: product.price,
                  itemCondition: "https://schema.org/NewCondition",
                  seller: { "@id": `${SITE}/#store` },
                  url: productPageUrl(product),
                },
              }
            : {}),
        },
      })),
    });
  }
  if (extras.length) {
    const scripts = extras
      .map((schema) => `  <script type="application/ld+json">${JSON.stringify(schema)}</script>`)
      .join("\n");
    html = html.replace("</head>", `${scripts}\n</head>`);
  }
  if (html === withMeta) {
    throw new Error(`prerender: could not inject rendered content for ${route.path}`);
  }
  const outFile =
    route.path === "/" ? indexPath : path.join(distDir, `${route.path.slice(1)}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`prerender: wrote ${route.path} (${html.length} bytes, content rendered)`);
}

// --- 2. robots.txt + sitemap.xml ---------------------------------------------
const robots = `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robots);

const urls = ALL_ROUTES.map((route) => {
  const loc = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
}).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
console.log("prerender: wrote robots.txt and sitemap.xml");

// --- 2b. llms.txt enrichment ---------------------------------------------------
// Append the homepage FAQ answers and the full product name list to the
// llms.txt copied from public/, generated from the same data the site
// renders (src/data/faq.js and the products list), so it cannot drift.
const llmsPath = path.join(distDir, "llms.txt");
let llms = fs.readFileSync(llmsPath, "utf8");
if (!llms.includes("## Frequently asked questions")) {
  const faqSection = faqs.map((faq) => `### ${faq.question}\n${faq.answer}`).join("\n\n");
  const productSection = productList
    .map((product) =>
      product.price
        ? `- ${product.name} - ${product.priceFrom ? "From " : ""}BDT ${product.price.toLocaleString("en-US")} - ${productPageUrl(product)}`
        : `- ${product.name} - Price on request - ${productPageUrl(product)}`
    )
    .join("\n");
  const categorySection = categories
    .map((category) => `- ${category.name}: ${SITE}/products/${category.slug}`)
    .join("\n");
  llms = `${llms.trim()}\n\n## Product categories\n\n${categorySection}\n\n## Frequently asked questions\n\n${faqSection}\n\n## Products (full list, details on the Products page)\n\n${productSection}\n`;
  fs.writeFileSync(llmsPath, llms);
  console.log("prerender: enriched llms.txt with FAQ answers and product list");
}

// --- 3. Standalone 404 page ----------------------------------------------------
const notFound = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>Page Not Found | Physiocare BD</title>
    <meta name="description" content="The page you are looking for could not be found. Return to the Physiocare BD homepage." />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <style>
      body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; background: #f7fafc; color: #1f2937; display: flex; min-height: 100vh; align-items: center; justify-content: center; }
      main { text-align: center; padding: 2rem; max-width: 34rem; }
      .code { font-size: 4rem; font-weight: 700; color: #1d6fb8; margin: 0; }
      h1 { font-size: 1.75rem; margin: 0.5rem 0 1rem; }
      p { line-height: 1.7; margin: 0 0 1.5rem; }
      a { display: inline-block; background: #1d6fb8; color: #fff; text-decoration: none; padding: 0.75rem 1.75rem; border-radius: 9999px; font-weight: 600; margin: 0 0.25rem; }
    </style>
  </head>
  <body>
    <main>
      <p class="code">404</p>
      <h1>Page not found</h1>
      <p>Sorry, the page you are looking for could not be found or has been moved.</p>
      <a href="/">Back to homepage</a>
      <a href="/products">Browse products</a>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(distDir, "404.html"), notFound);
console.log("prerender: wrote 404.html");
console.log("prerender done");
