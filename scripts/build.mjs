import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "../src/data/site.mjs";
import { renderHtml } from "../src/template.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const MIME_BY_EXT = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_BY_EXT[ext] || "application/octet-stream";
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function assertIntegrity(site) {
  const projects = site.projects || [];
  if (!Array.isArray(projects) || projects.length === 0) {
    throw new Error("Integrity error: SITE.projects must be a non-empty array.");
  }
  const projectIds = new Set(projects.map((p) => p.id).filter(Boolean));

  for (const note of site.notes || []) {
    if (!projectIds.has(note.repo)) {
      throw new Error(`Integrity error: note "${note.id}" references unknown repo "${note.repo}".`);
    }
  }

  for (const f of projects.filter((p) => Boolean(p.featured))) {
    if (!projectIds.has(f.id)) {
      throw new Error(`Integrity error: featured project "${f.id}" missing from SITE.projects.`);
    }
  }

  const orchId = site.hero?.orch?.projectId;
  if (!orchId || !projectIds.has(orchId)) {
    throw new Error(`Integrity error: hero.orch.projectId "${orchId}" missing from SITE.projects.`);
  }

  for (const g of site.gallery || []) {
    const assetPath = path.join(ROOT, g.asset);
    if (!fs.existsSync(assetPath)) {
      throw new Error(`Integrity error: gallery asset "${g.asset}" not found.`);
    }
  }

  if (!fs.existsSync(path.join(ROOT, "assets", "avatar.jpg"))) {
    throw new Error('Integrity error: "assets/avatar.jpg" not found.');
  }
  if (!fs.existsSync(path.join(ROOT, "assets", "og-cover.jpg"))) {
    throw new Error('Integrity error: "assets/og-cover.jpg" not found.');
  }
}

function assertHtmlSecurityAndDedup(pagesHtml, enPagesHtml, standaloneHtml, avatarDataUri, byName, siteUrl) {
  for (const [label, html] of [
    ["pages index.html", pagesHtml],
    ["pages en/index.html", enPagesHtml],
    ["standalone/index.html", standaloneHtml],
  ]) {
    const blankMatches = html.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
    for (const tag of blankMatches) {
      if (
        !/rel=["'][^"']*\bnoopener\b[^"']*\bnoreferrer\b[^"']*["']/i.test(tag) &&
        !/rel=["'][^"']*\bnoreferrer\b[^"']*\bnoopener\b[^"']*["']/i.test(tag)
      ) {
        throw new Error(`Security error in ${label}: target="_blank" link missing rel="noopener noreferrer": ${tag}`);
      }
    }
  }

  if (!pagesHtml.includes('<html lang="zh-CN">')) {
    throw new Error('i18n error in pages index.html: missing <html lang="zh-CN">.');
  }
  if (!enPagesHtml.includes('<html lang="en">')) {
    throw new Error('i18n error in pages en/index.html: missing <html lang="en">.');
  }

  const zhUrl = `${siteUrl}/`;
  const enUrl = `${siteUrl}/en/`;
  if (!pagesHtml.includes(`<link rel="canonical" href="${zhUrl}">`)) {
    throw new Error(`SEO error in pages index.html: missing canonical ${zhUrl}.`);
  }
  if (!enPagesHtml.includes(`<link rel="canonical" href="${enUrl}">`)) {
    throw new Error(`SEO error in pages en/index.html: missing canonical ${enUrl}.`);
  }
  for (const [label, html] of [
    ["pages index.html", pagesHtml],
    ["pages en/index.html", enPagesHtml],
  ]) {
    for (const [hreflang, href] of [
      ["zh-CN", zhUrl],
      ["en", enUrl],
      ["x-default", zhUrl],
    ]) {
      const linkTag = `<link rel="alternate" hreflang="${hreflang}" href="${href}">`;
      if (!html.includes(linkTag)) {
        throw new Error(`SEO error in ${label}: missing ${linkTag}.`);
      }
    }
  }

  if (/(?:src|href)=["'](?:\.\/)?(?:assets\/|styles\.css|app\.js)/i.test(enPagesHtml) || /"src":"assets\//i.test(enPagesHtml)) {
    throw new Error('Path error in en/index.html: found relative asset/style/script path without "../" prefix.');
  }

  const enAttrCount = (enPagesHtml.match(/\bdata-en=/g) || []).length;
  const zhAttrCount = (enPagesHtml.match(/\bdata-zh=/g) || []).length;
  if (enAttrCount === 0 || enAttrCount !== zhAttrCount) {
    throw new Error(`i18n attr mismatch in en/index.html: data-en=${enAttrCount}, data-zh=${zhAttrCount}.`);
  }
  const enAriaCount = (enPagesHtml.match(/\bdata-en-aria=/g) || []).length;
  const zhAriaCount = (enPagesHtml.match(/\bdata-zh-aria=/g) || []).length;
  if (enAriaCount === 0 || enAriaCount !== zhAriaCount) {
    throw new Error(`i18n aria attr mismatch in en/index.html: data-en-aria=${enAriaCount}, data-zh-aria=${zhAriaCount}.`);
  }

  for (const [label, html] of [
    ["pages index.html", pagesHtml],
    ["pages en/index.html", enPagesHtml],
  ]) {
    if (/id=["']notesGrid["']>\s*<\/div>/i.test(html)) {
      throw new Error(`Pre-render error in ${label}: #notesGrid is empty.`);
    }
    if (/id=["']usesGrid["']>\s*<\/div>/i.test(html)) {
      throw new Error(`Pre-render error in ${label}: #usesGrid is empty.`);
    }
  }

  for (const [label, html] of [
    ["pages index.html", pagesHtml],
    ["pages en/index.html", enPagesHtml],
    ["standalone/index.html", standaloneHtml],
  ]) {
    if (html.includes("[待填写") || html.includes("[TBD")) {
      throw new Error(`Placeholder error in ${label}: found unreplaced "[待填写" or "[TBD".`);
    }
  }

  if (/(?:src|href)=["']assets\//i.test(standaloneHtml) || /"src":"assets\//i.test(standaloneHtml)) {
    throw new Error('Standalone integrity error: unresolved relative "assets/" path found in standalone/index.html.');
  }

  const avatarCount = standaloneHtml.split(avatarDataUri).length - 1;
  if (avatarCount !== 1) {
    throw new Error(`Standalone dedup error: expected avatar Base64 exactly 1 time, found ${avatarCount}.`);
  }

  for (const [assetKey, uri] of Object.entries(byName)) {
    if (assetKey === "assets/avatar.jpg" || assetKey === "assets/og-cover.jpg") continue;
    const count = standaloneHtml.split(uri).length - 1;
    if (count > 1) {
      throw new Error(`Standalone dedup error: asset "${assetKey}" Base64 duplicated (${count} times).`);
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  assertIntegrity(SITE);

  const css = fs.readFileSync(path.join(ROOT, "src", "styles.css"), "utf8");
  const js = fs.readFileSync(path.join(ROOT, "src", "app.js"), "utf8");

  const assetsDir = path.join(ROOT, "assets");
  const byName = {};
  for (const entry of fs.readdirSync(assetsDir)) {
    const full = path.join(assetsDir, entry);
    if (fs.statSync(full).isFile()) {
      byName[`assets/${entry}`] = toDataUri(full);
    }
  }
  const assets = {
    avatar: byName["assets/avatar.jpg"],
    ogCoverUrl: `${SITE.meta.siteUrl.replace(/\/$/, "")}/assets/og-cover.jpg`,
    byName,
  };

  const pagesHtml = renderHtml({ site: SITE, css, js, mode: "pages", assets });
  const enPagesHtml = renderHtml({ site: SITE, css, js, mode: "pages", assets, defaultLang: "en", basePath: "../" });
  const standaloneHtml = renderHtml({ site: SITE, css, js, mode: "standalone", assets });

  assertHtmlSecurityAndDedup(
    pagesHtml,
    enPagesHtml,
    standaloneHtml,
    assets.avatar,
    byName,
    SITE.meta.siteUrl.replace(/\/$/, "")
  );

  fs.writeFileSync(path.join(ROOT, "index.html"), pagesHtml, "utf8");
  fs.writeFileSync(path.join(ROOT, "styles.css"), css, "utf8");
  fs.writeFileSync(path.join(ROOT, "app.js"), js, "utf8");

  const enDir = path.join(ROOT, "en");
  fs.mkdirSync(enDir, { recursive: true });
  fs.writeFileSync(path.join(enDir, "index.html"), enPagesHtml, "utf8");

  const standaloneDir = path.join(ROOT, "standalone");
  fs.mkdirSync(standaloneDir, { recursive: true });
  fs.writeFileSync(path.join(standaloneDir, "index.html"), standaloneHtml, "utf8");

  const downloadDir = "d:\\download";
  let exportedPath = null;
  if (fs.existsSync(downloadDir) && (args.includes("--export-download") || !args.includes("--no-export-download"))) {
    exportedPath = path.join(downloadDir, "个人网页-v2.html");
    fs.writeFileSync(exportedPath, standaloneHtml, "utf8");
  }

  const origPath = path.join(downloadDir, "个人网页 (1).html");
  const origBytes = fs.existsSync(origPath) ? fs.statSync(origPath).size : 4.8 * 1024 * 1024;
  const pagesHtmlBytes = Buffer.byteLength(pagesHtml, "utf8");
  const enPagesHtmlBytes = Buffer.byteLength(enPagesHtml, "utf8");
  const cssBytes = Buffer.byteLength(css, "utf8");
  const jsBytes = Buffer.byteLength(js, "utf8");
  const standaloneBytes = Buffer.byteLength(standaloneHtml, "utf8");
  const assetsTotalBytes = fs
    .readdirSync(assetsDir)
    .reduce((sum, f) => sum + fs.statSync(path.join(assetsDir, f)).size, 0);

  console.log("=== demgkp1.github.io build report ===");
  console.log(`Original single-file HTML : ${formatBytes(origBytes)}`);
  console.log(`Pages index.html          : ${formatBytes(pagesHtmlBytes)} (${((pagesHtmlBytes / origBytes) * 100).toFixed(2)}% of original)`);
  console.log(`Pages en/index.html       : ${formatBytes(enPagesHtmlBytes)} (${((enPagesHtmlBytes / origBytes) * 100).toFixed(2)}% of original)`);
  console.log(`Pages styles.css + app.js : ${formatBytes(cssBytes)} + ${formatBytes(jsBytes)} (assets/ total: ${formatBytes(assetsTotalBytes)})`);
  console.log(`Standalone index.html     : ${formatBytes(standaloneBytes)} (${((standaloneBytes / origBytes) * 100).toFixed(2)}% of original)`);
  if (exportedPath) {
    console.log(`Exported offline copy     : ${exportedPath}`);
  }
  console.log("All integrity & security assertions passed.");
}

main();
