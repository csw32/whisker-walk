// Run after any change: node build.mjs. Rewrites sw.js so phones pick up the new version.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
const skip = new Set(["sw.js", "sw.template.js", "build.mjs", "README.md"]);
const files = readdirSync(".", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile()).map((f) => (f.parentPath + "/" + f.name).replace(/^\.\//, ""))
  .filter((f) => !skip.has(f) && !f.split("/").some((p) => p.startsWith("."))).sort();
const h = createHash("sha256");
for (const f of [...files, "sw.template.js"]) h.update(f).update(readFileSync(f));
const v = h.digest("hex").slice(0, 12);
writeFileSync("sw.js", readFileSync("sw.template.js", "utf8").replace("__VERSION__", v)
  .replace("__FILES__", JSON.stringify(["./", ...files.filter((f) => f !== "index.html")], null, 1)));
console.log(v, files.length, "files");
