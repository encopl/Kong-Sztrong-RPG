import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
let broken = false;
const server = createServer(async (req, res) => {
  const file = req.url === "/" ? "index.html" : req.url.slice(1);
  if (!/^[a-zA-Z0-9._/-]+$/.test(file) || file.includes(".."))
    return res.writeHead(400).end();
  const data = await readFile("dist/" + file).catch(() => null);
  if (!data) return res.writeHead(404).end();
  const type =
    {
      js: "text/javascript",
      css: "text/css",
      html: "text/html",
      webp: "image/webp",
    }[file.split(".").pop()] || "application/octet-stream";
  res.setHeader("content-type", type);
  if (broken && file === "sw.js")
    return res.end(
      data
        .toString()
        .replace("const files=[", 'const files=["./missing.png",')
        .replace('build="', 'build="failed-'),
    );
  res.end(data);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const b = await chromium.launch(
  process.env.CHROME ? { executablePath: process.env.CHROME } : {},
);
try {
  const c = await b.newContext(),
    p = await c.newPage();
  await p.goto("http://127.0.0.1:" + server.address().port + "/");
  await p.getByLabel("Ustawienia").click();
  await p
    .getByText("Gotowe do gry offline", { exact: true })
    .waitFor({ timeout: 5000 });
  broken = true;
  const state = await p.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    const result = new Promise(
      (resolve) =>
        (reg.onupdatefound = () => {
          const worker = reg.installing;
          worker.onstatechange = () => resolve(worker.state);
        }),
    );
    await reg.update();
    return result;
  });
  assert.equal(state, "redundant");
  await c.setOffline(true);
  await p.reload();
  await p.getByText("Młody Kong").waitFor({ timeout: 5000 });
  console.log("Offline launch after failed update OK");
} finally {
  await b.close();
  server.close();
}
