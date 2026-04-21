import { readFile } from "node:fs/promises";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const config = JSON.parse(await readFile(new URL("../config.json", import.meta.url), "utf8"));
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const appJs = await readFile(new URL("../app.js", import.meta.url), "utf8");

assert(typeof config.appTitle === "string" && config.appTitle.length > 0, "config.appTitle is required");
assert(typeof config.version === "string" && config.version.length > 0, "config.version is required");
assert(typeof config.topBanner?.text === "string", "config.topBanner.text is required");
assert(typeof config.featureFlags?.showExperimentalBanner === "boolean", "showExperimentalBanner must be boolean");
assert(html.includes('id="top-banner"'), "index.html must include top-banner");
assert(html.includes('id="feature-flag"'), "index.html must include feature-flag");
assert(appJs.includes("fetch(\"./config.json\""), "app.js must load config.json");
assert(appJs.includes("showExperimentalBanner"), "app.js must render the experimental banner flag");

console.log("check: ok");
