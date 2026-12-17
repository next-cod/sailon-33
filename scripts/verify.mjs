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
const sitemap = await (await get("/sitemap.xml", "xml")).text();
const titles = new Set();
const assets = new Map();
for (const path of pages) {
  const response = await get(path, "text/html");
  const html = await response.text();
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
  assert.ok(data && JSON.parse(data)["@graph"]?.length, `${path} → JSON-LD`);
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
    const graph = JSON.parse(data)["@graph"];
    const questions = graph.find(item => item["@type"] === "FAQPage")?.mainEntity;
    assert.ok(questions?.length && questions.every(q =>
      html.includes(`id="${new URL(q.url).hash.slice(1)}"`)), "FAQ");
    const ids = ["pricing", "custom", "team", "faq"];
    let position = -1;
    for (const id of ids) {
      const offset = html.indexOf(`id="${id}"`);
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
// A misconfigured proxy may serve index.html with HTTP 200 instead of JS or CSS.
assert.ok([...assets.values()].includes("javascript") && [...assets.values()].includes("text/css"), "Next.js assets");
const files = [...assets];
for (let index = 0; index < files.length; index += 4) {
  await Promise.all(files.slice(index, index + 4).map(async ([path, type]) => {
    const asset = await get(path.replaceAll("&amp;", "&"), type);
    assert.ok((await asset.arrayBuffer()).byteLength > 0, path + " → empty");
  }));
}
console.log("OK", files.length, "JS/CSS");
await get("/fonts/tilda/TildaSans-VF_TTF_Web/TildaSans-VF.woff2", "woff2");
await get("/figma/logo-header.png", "image/png");
await get("/_next/image?url=%2Ffigma%2Flogo-header.png&w=128&q=75", "image/");
await get("/legal/unknown-document", "text/html", 404);
console.log("OK", origin, "→", canonical);
