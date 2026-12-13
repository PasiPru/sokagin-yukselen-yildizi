const fs = require("fs");
const path = require("path");

const root = __dirname;
const output = path.join(root, "public");
const files = [
  "index.html",
  "app.js",
  "league-simulation.js",
  "cup-competition.js",
  "investment-simulation.js",
  "career-data.js",
  "match-data.js",
  "style.css",
  "sw.js",
  "manifest.webmanifest"
];

function validateHtmlReferences(html, baseDirectory, label) {
  const attributes = /\b(?:src|href)\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;
  for (const match of html.matchAll(attributes)) {
    const reference = match[1] || match[2];
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(reference)) continue;
    let relative;
    try {
      relative = decodeURIComponent(reference.split(/[?#]/, 1)[0]).replace(/^\/+/, "");
    } catch (error) {
      throw new Error(`${label} contains an invalid local resource path: ${reference}`);
    }
    if (!relative) continue;
    let targetPath = path.resolve(baseDirectory, relative);
    if (!targetPath.startsWith(path.resolve(baseDirectory) + path.sep)) {
      throw new Error(`${label} references a path outside the app: ${reference}`);
    }
    if (reference.endsWith("/") && fs.existsSync(targetPath) && fs.statSync(targetPath).isDirectory()) {
      targetPath = path.join(targetPath, "index.html");
    }
    if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
      throw new Error(`${label} references a missing local file: ${reference}`);
    }
  }
}

function copyDirectory(source, target) {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) copyDirectory(sourcePath, targetPath);
    else if (entry.isFile()) fs.copyFileSync(sourcePath, targetPath);
  }
}

for (const file of files) {
  const sourcePath = path.join(root, file);
  if (!fs.existsSync(sourcePath) || !fs.statSync(sourcePath).isFile()) {
    throw new Error(`Build input is missing: ${file}`);
  }
}
const assetsDirectory = path.join(root, "assets");
if (!fs.existsSync(assetsDirectory) || !fs.statSync(assetsDirectory).isDirectory()) {
  throw new Error("Build input is missing: assets/ directory");
}
const sourceHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
validateHtmlReferences(sourceHtml, root, "index.html");

fs.mkdirSync(output, { recursive: true });
for (const entry of fs.readdirSync(output, { withFileTypes: true })) {
  fs.rmSync(path.join(output, entry.name), { recursive: true, force: true });
}
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(output, file));
copyDirectory(assetsDirectory, path.join(output, "assets"));
validateHtmlReferences(fs.readFileSync(path.join(output, "index.html"), "utf8"), output, "public/index.html");
