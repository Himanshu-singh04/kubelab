// Inline Vite's single entry point and its local font assets for file:// use.
import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const html = read("dist/index.html");
const entry = html.match(/<script [^>]*src="([^"]+)"><\/script>/);
const style = html.match(/<link rel="stylesheet" [^>]*href="([^"]+)">/);
const js = read("dist/" + entry[1]).replaceAll("</script", "<\\/script");
const css = read("dist/" + style[1]).replace(
  /url\((?:\.\/)?([\w.-]+\.woff2)\)/g,
  (_, name) =>
    "url(data:font/woff2;base64," +
    readFileSync("dist/assets/" + name).toString("base64") +
    ")",
);
const licenses =
  read("LICENSE") + "\n" + read("public/THIRD-PARTY-NOTICES.txt");
writeFileSync(
  "dist/KubeLab.html",
  html
    .replace(entry[0], () => '<script type="module">' + js + "</script>")
    .replace(style[0], () => "<style>" + css + "</style>")
    .replace(
      "</body>",
      () =>
        '<script type="text/plain" id="licenses">' +
        licenses +
        "</script></body>",
    ),
);
writeFileSync("dist/LICENSE", read("LICENSE"));
