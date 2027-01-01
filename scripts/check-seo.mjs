// Run after next build. Check the generated HTML without starting a server.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const origin = "https://www.acservicesalem.com";
const read = file => readFileSync(".next/server/app/" + file, "utf8");
const paths = ["/", "/about", "/contact", "/services", "/services/ac",
  "/services/refrigerator", "/services/washing-machine"];
const pages = new Map(paths.map(path => [path, read((path === "/" ? "index" : path.slice(1)) + ".html")]));
const sitemap = read("sitemap.xml.body");
const robots = read("robots.txt.body");
assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
assert(!/Disallow:\s*\//i.test(robots));
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).sort(),
  paths.map(path => origin + path).sort());
const titles = new Set(), descriptions = new Set();
let links = 0;
for (const [path, html] of pages) {
  const url = origin + path;
  function one(pattern) {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, path + " " + pattern);
    assert(matches[0][1]);
    return matches[0][1];
  }
  const title = one(/<title>(.*?)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]+)"/g);
  titles.add(title);
  descriptions.add(description);
  one(/<h1\b[^>]*>(.*?)<\/h1>/gs);
  assert.equal(new URL(one(/rel="canonical" href="([^"]+)"/g)).href, url);
  assert.equal(new URL(one(/property="og:url" content="([^"]+)"/g)).href, url);
  assert.equal(one(/property="og:title" content="([^"]+)"/g), title);
  assert.equal(one(/name="twitter:description" content="([^"]+)"/g), description);
  const image = new URL(one(/property="og:image" content="([^"]+)"/g));
  assert(image.origin === origin && existsSync("public" + image.pathname));
  assert(!/noindex|rpsappliances|RPS Appliances|500\+ happy customers/i.test(html), path);
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert(img.includes(' alt="'), path);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map(m => JSON.parse(m[1]));
  const types = schemas.map(item => item["@type"]);
  for (const type of ["LocalBusiness", "WebSite"]) assert(types.includes(type));
  if (path !== "/") assert(types.includes("BreadcrumbList"));
  if (path.startsWith("/services/")) assert(types.includes("Service"));
  for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin !== origin) continue;
    links++;
    const page = pages.get(target.pathname);
    assert(page, path + " -> " + href);
    if (target.hash) assert(page.includes('id="' + target.hash.slice(1) + '"'), path + " -> " + href);
  }
}
assert.equal(titles.size, pages.size);
assert.equal(descriptions.size, pages.size);
console.log("Passed", pages.size, "pages and", links, "internal links");
