import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((x) => x.isFile())
  .map((x) => x.parentPath.slice(5) + "/" + x.name)
  .map((x) => "./" + x.replaceAll("\\", "/").replace(/^\//, ""));
const hash = createHash("sha256");
for (const f of files) hash.update(f).update(readFileSync("dist/" + f));
const sw = readFileSync("worker.js", "utf8");
writeFileSync(
  "dist/sw.js",
  "const files=" +
    JSON.stringify(files) +
    ',build="' +
    hash.update(sw).digest("hex") +
    '"\n' +
    sw,
);
