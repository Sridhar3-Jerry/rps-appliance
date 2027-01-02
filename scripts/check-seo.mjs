// Run after next build. Check the generated HTML without starting a server.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const origin = "https://www.acservicesalem.com";
const read = file => readFileSync(".next/server/app/" + file, "utf8");
const paths = ["/", "/about", "/contact", "/services", "/ac-service-salem",
  "/fridge-repair-salem", "/washing-machine-repair-salem"];
const pages = new Map(paths.map(path => [path, read((path === "/" ? "index" : path.slice(1)) + ".html")]));
const sitemap = read("sitemap.xml.body");
const robots = read("robots.txt.body");
assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
assert.deepEqual(robots.match(/^Disallow:.*$/gm), ["Disallow: /api/"]);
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
  const heading = one(/<h1\b[^>]*>(.*?)<\/h1>/gs);
  const body = html.split("<body")[1].replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  if (path === "/") {
    assert.equal(title.replaceAll("&amp;", "&"), "AC Service & Repair in Salem | 24×7 Doorstep AC Service Salem");
    for (const landing of paths.filter(p => p.endsWith("-salem"))) {
      assert(body.split("<footer")[0].includes(`href="${landing}"`), landing);
      assert(body.split("<footer")[1].includes(`href="${landing}"`), landing);
    }
    assert.match(body, /AC repair near me/i);
  }
  if (path === "/ac-service-salem") {
    assert.match(title, /AC Repair Salem/i);
    assert.match(heading, /AC Service in Salem/i);
    for (const service of ["split AC service", "AC gas refill", "AC jet wash",
      "AC installation", "AC water leakage repair"]) {
      assert(body.toLowerCase().includes(service.toLowerCase() + " in salem"), service);
    }
  }
  if (path === "/fridge-repair-salem") assert.match(title, /Fridge Repair Salem/i);
  if (path === "/washing-machine-repair-salem") assert.match(title, /Washing Machine Repair Salem/i);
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
  for (const type of ["HVACBusiness", "WebSite"]) assert(types.includes(type));
  const business = schemas.find(s => s["@type"] === "HVACBusiness");
  assert.equal(business.url, origin);
  assert.equal(business.telephone, "+917200458846");
  assert.deepEqual(business.geo, { "@type": "GeoCoordinates", latitude: 11.6521, longitude: 78.1589 });
  const [hours] = business.openingHoursSpecification;
  assert.equal(new Set(hours.dayOfWeek).size, 7);
  assert.equal(hours.opens, "00:00");
  assert.equal(hours.closes, "23:59");
  for (const area of ["Salem", "Hasthampatti", "Fairlands", "Swarnapuri", "Suramangalam",
    "Ammapet", "Alagapuram", "Five Roads", "Omalur", "Attur", "Yercaud", "Rasipuram"]) {
    assert(business.areaServed.includes(area), area);
  }
  if (path === "/" || path.endsWith("-salem")) {
    const faqs = schemas.filter(s => s["@type"] === "FAQPage");
    assert.equal(faqs.length, 1);
    const copy = body.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
    for (const question of faqs[0].mainEntity) {
      assert(copy.includes(question.name), question.name);
      assert(copy.includes(question.acceptedAnswer.text), question.name);
    }
  }
  if (path !== "/") assert(types.includes("BreadcrumbList"));
  if (path.endsWith("-salem")) assert(types.includes("Service"));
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
