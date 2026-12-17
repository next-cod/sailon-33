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
for (const path of pages) {
  const html = await (await get(path, "text/html")).text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `${path} → title`);
  titles.add(title);
  assert.ok(sitemap.includes(`<loc>${canonical}${path}</loc>`), `${path} → sitemap.xml`);
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(url && new URL(url).href === canonical + path, `${path} → canonical`);
  const data = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  assert.ok(data && JSON.parse(data)["@graph"]?.length, `${path} → JSON-LD`);
  if (path === "/") {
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
await get("/fonts/tilda/TildaSans-VF_TTF_Web/TildaSans-VF.woff2", "woff2");
await get("/figma/logo-header.png", "image/png");
await get("/_next/image?url=%2Ffigma%2Flogo-header.png&w=128&q=75", "image/");
await get("/legal/unknown-document", "text/html", 404);
console.log("OK", origin, "→", canonical);
