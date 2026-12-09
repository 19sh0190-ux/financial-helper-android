const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = path.resolve("www");
const assetsDirectory = path.join(outputDirectory, "assets");
const webAssets = [
  "index.html",
  "app.js",
  "styles.css",
  "manifest.json",
  "service-worker.js",
  "icon.svg"
];

fs.mkdirSync(assetsDirectory, { recursive: true });

for (const asset of webAssets) {
  fs.copyFileSync(path.resolve(asset), path.join(outputDirectory, asset));
}
