import assert from "node:assert/strict";

// Check the deployed host even when SEO links intentionally point to the main domain.
const origin = new URL(process.argv[2] || "http://127.0.0.1:3000").origin;
const canonical = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saleonbot.ru").origin;
const pages = ["/", "/contacts", "/support", "/legal/offer", "/legal/terms",
  "/legal/privacy", "/legal/consent", "/legal/cookies"];

async function get(path, type, status = 200) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, status, `${path} → HTTP ${response.status}`);
  assert.ok(response.headers.get("content-type")?.includes(type), `${path} → ${type}`);
  return response;
}

const robots = await (await get("/robots.txt", "text/plain")).text();
assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`), "robots.txt");
assert.match(robots, /^User-agent:\s*\*\s+Allow:\s*\/\s*$/im, "Public pages must be crawlable");
const sitemap = await (await get("/sitemap.xml", "xml")).text();
const titles = new Set();
const descriptions = new Set();
const assets = new Map();
const anchors = new Map();
const internalLinks = [];

// Inspect the rendered page, excluding Next.js hydration data and embedded JSON-LD.
function plainText(markup) {
  return markup.replace(/<[^>]*>/g, " ").replaceAll("&amp;", "&").replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">")
    .replace(/\s+/g, " ").trim();
}

function checkHomeContent(body, graph) {
  const strip = body.match(/<a\b[^>]*class="trial-band"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? "";
  assert.ok(strip.includes('href="https://crm.saleonbot.ru/"'), "Trial banner must open registration");
  assert.ok(strip.match(/14 дней бесплатно/g)?.length >= 3, "Missing trial repeats");
  const team = body.match(/<section\b[^>]*\bid="team"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  const portraits = [...team.matchAll(/<picture>([\s\S]*?)<\/picture>/g)];
  assert.deepEqual(portraits.map(([, markup]) => markup.match(/\/team\/(\w+)-/)?.[1]),
    ["tatiana", "igor", "dima"], "Team portrait order");
  assert.deepEqual([...team.matchAll(/<button\b[^>]*aria-controls="team-profile-(\w+)"/g)].map(([, id]) => id),
    ["tatiana", "igor", "dima"], "Team profile buttons");
  for (const [, markup] of portraits) {
    const sources = [...markup.matchAll(/(\/team\/[\w-]+\.(avif|webp))/g)];
    assert.equal(new Set(sources.map(([, , format]) => format)).size, 2, "Missing AVIF or WebP");
    for (const [, path, format] of sources) assets.set(path, "image/" + format);
  }
  const pricing = body.match(/<section\b[^>]*\bid="pricing"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.equal((pricing.match(/class="plan-use"/g) ?? []).length, 3, "Missing plan guidance");
  const notes = pricing.split('class="pricing-notes"')[1] ?? "";
  assert.match(plainText(notes), /40 000 ₽/, "Setup price missing below the plans");
  assert.match(plainText(notes), /10 000 ответов в месяц/, "Custom pricing threshold missing");
  assert.equal(notes.match(/href="\/contacts"/g)?.length, 2, "Missing setup or custom pricing contact link");
  const handoff = body.match(/<section\b[^>]*\bid="control"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.match(plainText(handoff ?? ""), /без менеджера.*Если нужен менеджер/, "Explain that handing the conversation to a manager is optional");
  const steps = [...(handoff ?? "").matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(steps.length, 4, "Missing steps before the handoff to a manager");
  // React can place a hydration comment between the leading zero and the digit.
  steps.forEach(([, step], i) => {
    const text = plainText(step.replace(/<!--[\s\S]*?-->/g, ""));
    assert.match(text, new RegExp(`^0${i + 1} \\S`), "Handoff step order and label");
  });
  const questions = graph.find(item => item["@type"] === "FAQPage")?.mainEntity;
  assert.ok(questions?.length, "Missing FAQ");
  const faqIds = questions.map(q => new URL(q.url).hash.slice(1));
  assert.equal(new Set(faqIds).size, questions.length, "Duplicate FAQ link");
  const controls = [...body.matchAll(/\baria-controls="(faq-[\w-]+)-answer"/g)].map(([, id]) => id);
  assert.deepEqual(controls, faqIds, "Visible FAQ and JSON-LD should have the same questions in order");
  for (const q of questions) {
    const id = new URL(q.url).hash.slice(1);
    const markup = body.split('id="' + id + '"')[1]?.split("</p>")[0] ?? "";
    const question = markup.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1];
    const answer = markup.match(/<p\b[^>]*>([\s\S]*)$/)?.[1];
    assert.ok(question && answer, id + " → missing question or answer in HTML");
    assert.equal(plainText(question), plainText(q.name), id + " → question differs from JSON-LD");
    assert.equal(plainText(answer), plainText(q.acceptedAnswer.text), id + " → answer differs from JSON-LD");
  }
  const plans = [...body.matchAll(/<article\b[^>]*\bdata-plan="[^"]+"[^>]*>([\s\S]*?)<\/article>/g)];
  const offers = graph.find(item => item["@type"] === "SoftwareApplication")?.offers;
  assert.ok(plans.length && plans.length === offers?.length, "Subscription count differs from JSON-LD");
  for (const { name, price, priceCurrency, priceSpecification } of offers) {
    const card = plans.find(([, markup]) => markup.includes("<h3>" + name + "</h3>"));
    assert.ok(card && plainText(card[1]).replace(/\s/g, "").includes(price + "₽вмесяц"), name + " → monthly price");
    assert.equal(priceCurrency, "RUB");
    assert.equal(priceSpecification.price, price);
    assert.equal(priceSpecification.billingDuration, "P1M");
  }
  console.log("OK", questions.length, "FAQ /", plans.length, "plans");
}

for (const path of pages) {
  const response = await get(path, "text/html");
  const html = await response.text();
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.doesNotMatch(body, /[\u00b7\u2014]|&(?:middot|mdash|#183|#8212);/i, path + " contains a disallowed separator");
  assert.match(body, /<html\b[^>]*\blang="ru"/, path + " → language");
  assert.equal(body.match(/<h1\b/g)?.length, 1, path + " → H1");
  assert.doesNotMatch(body, /<meta name="robots" content="[^"]*(?:noindex|nosnippet)/i, path + " → robots");
  const description = body.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && !descriptions.has(description), path + " → unique description");
  descriptions.add(description);
  anchors.set(path, new Set([...body.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)));
  for (const [, href] of body.matchAll(/<a\b[^>]*\shref="([/#][^"]*)"/g)) {
    internalLinks.push({ from: path, to: new URL(href, canonical + path) });
  }
  for (const [, url] of html.matchAll(/<script\b[^>]*\bsrc="(\/_next\/static\/[^"]+)"/g)) {
    assets.set(url, "javascript");
  }
  for (const [, url] of html.matchAll(/<link\b[^>]*\bhref="(\/_next\/static\/[^"]+\.css(?:\?[^"]*)?)"/g)) {
    assets.set(url, "text/css");
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `${path} → title`);
  titles.add(title);
  assert.ok(sitemap.includes(`<loc>${canonical}${path}</loc>`), `${path} → sitemap.xml`);
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(url && new URL(url).href === canonical + path, `${path} → canonical`);
  const data = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  const graph = data && JSON.parse(data)["@graph"];
  const page = graph && graph.find(item => item["@id"] === canonical + path + "#webpage");
  assert.ok(page && page.url === canonical + path, path + " → JSON-LD");
  assert.equal(page.description, plainText(description), path + " → description differs from JSON-LD");
  if (path !== "/") {
    assert.deepEqual(page.breadcrumb?.itemListElement.map(item => item.item), [canonical + "/", page.url], path + " → breadcrumbs");
  }
  if (path === "/") {
    assert.ok(html.includes('href="https://crm.saleonbot.ru/"'), "CRM registration link");
    assert.ok(html.includes('id="chat-consent-title"'), "Missing chat consent");
    assert.doesNotMatch(html, /<script\b[^>]*\bsrc="https:\/\/widget\.saleonbot\.ru\//, "Widget must wait for consent");
    const policy = response.headers.get("content-security-policy") || "";
    assert.match(policy, /(?:^|;)\s*script-src\s+[^;]*https:\/\/widget\.saleonbot\.ru\b/, "CSP → widget");
    for (const protocol of ["https:", "wss:"]) {
      const connect = policy.split(";").find(rule => rule.trim().startsWith("connect-src "));
      assert.ok(connect?.split(/\s+/).includes(protocol + "//webapi.saleonbot.ru"), "CSP → chat " + protocol);
    }
    checkHomeContent(body, graph);
    const ids = ["top", "how", "demo", "setup", "control", "pricing", "custom", "team", "faq"];
    let position = -1;
    for (const id of ids) {
      const offset = body.indexOf(`id="${id}"`);
      assert.ok(offset > position, `#${id}`);
      position = offset;
    }
  }
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(image?.startsWith(canonical + "/share/"), `${path} → og:image`);
  const preview = await get(new URL(image).pathname, "image/png");
  const png = Buffer.from(await preview.arrayBuffer());
  assert.equal(png.readUInt32BE(16), 1200, image);
  assert.equal(png.readUInt32BE(20), 630, image);
  console.log("OK", path);
}
for (const { from, to } of internalLinks) {
  const target = anchors.get(to.pathname);
  assert.ok(target && (!to.hash || target.has(decodeURIComponent(to.hash.slice(1)))), from + " → " + to.href);
}
// A misconfigured proxy may serve index.html with HTTP 200 instead of JS or CSS.
assert.ok([...assets.values()].includes("javascript") && [...assets.values()].includes("text/css"), "Next.js assets");
const files = [...assets];
for (let index = 0; index < files.length; index += 4) {
  await Promise.all(files.slice(index, index + 4).map(async ([path, type]) => {
    const asset = await get(path.replaceAll("&amp;", "&"), type);
    assert.ok((await asset.arrayBuffer()).byteLength > 0, path + " → empty");
  }));
}
console.log("OK", files.length, "JS/CSS and portrait files");
await get("/fonts/tilda/TildaSans-VF_TTF_Web/TildaSans-VF.woff2", "woff2");
await get("/figma/logo-header.png", "image/png");
await get("/_next/image?url=%2Ffigma%2Flogo-header.png&w=128&q=75", "image/");
await get("/legal/unknown-document", "text/html", 404);
console.log("OK", origin, "→", canonical);
