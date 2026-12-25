import { readFileSync as read, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const html = read("dist/index.html", "utf8");
const get = (re) => read("dist/" + html.match(re)[1], "utf8");
const css = get(/href="([^"]+css)"/).replace(
  /url\(([^)]+)\)/g,
  (_, src) =>
    "url(data:" +
    (src.endsWith("woff2") ? "font/woff2" : "image/webp") +
    ";base64," +
    read(resolve("dist/assets", src)).toString("base64") +
    ")",
);
const js = get(/src="([^"]+js)"/);
writeFileSync(
  process.argv[2] || "dist/preview.html",
  html
    .replace("<html ", "<html data-preview ")
    .replace(/<link[^>]*>/g, "")
    .replace(
      /<script[^>]+><\/script>/,
      () =>
        "<style>" +
        css +
        '</style><script type="module">' +
        js.replaceAll("</script", "<\\/script") +
        "</script>",
    )
    .replace(
      "</body>",
      () =>
        "<template>" +
        read("public/NOTICE.txt", "utf8").replaceAll("<", "&lt;") +
        "</template></body>",
    ),
);
