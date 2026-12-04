const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

const { pages: translations, imageAlt = {} } = require("./pl.json");
const htmlTokens = /<!--[\s\S]*?-->|<\/?[A-Za-z](?:[^>"']|"[^"]*"|'[^']*')*>|[^<]+|</g;
const blockTags = new Set("html head body article section div p h1 h2 h3 h4 h5 h6 nav ul ol li table tr th td footer header img br hr".split(" "));
const navigationLabels = { Back: "Wstecz", Forward: "Dalej" };

function textBlocks(html) {
  const blocks = [];
  let start = 0;
  for (const token of html.matchAll(htmlTokens)) {
    const tag = token[0].match(/^<\/?([a-z][\w-]*)\b/i)?.[1]?.toLowerCase();
    if (!blockTags.has(tag)) continue;
    addBlock(token.index);
    start = token.index + token[0].length;
  }
  addBlock(html.length);
  return blocks;

  function addBlock(end) {
    const fragment = html.slice(start, end);
    if (textNodes(fragment).length) blocks.push({ offset: start, text: fragment });
  }
}

function textNodes(html) {
  const nodes = [];
  for (const token of html.matchAll(htmlTokens)) {
    if (token[0].startsWith("<")) continue;
    const [, leading, text] = token[0].match(/^((?:&#9;|\s|&nbsp;)*)(.*?)((?:&#9;|\s|&nbsp;)*)$/s);
    if (text) nodes.push({ offset: token.index + leading.length, text });
  }
  return nodes;
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function translateBlock(fragment, polish) {
  const nodes = textNodes(fragment);
  if (nodes.length === 1) {
    const [{ offset, text }] = nodes;
    return fragment.slice(0, offset) + escapeHtml(polish) + fragment.slice(offset + text.length);
  }

  const links = [...fragment.matchAll(/(<a\b[^>]*href="([^"]+)"[^>]*>)([\s\S]*?)<\/a>/g)];
  const related = /^Powiązane tematy\b/.test(polish);
  let localized = escapeHtml(polish);
  if (related && links.length) {
    const labels = polish.replace(/^Powiązane tematy\s*[:–]?\s*/, "").split(" | ");
    if (labels.length !== links.length) throw new Error("Niezgodna liczba powiązanych tematów.");
    localized = "<strong>Powiązane tematy</strong> " + links.map(([, tag], i) =>
      tag + escapeHtml(labels[i]) + "</a>",
    ).join(", ");
  } else if (polish === "Wstecz Dalej") {
    return translateNavigation(fragment);
  } else {
    const references = [];
    for (const [original, tag, url] of links) {
      const id = url.match(/^javascript:loadpage\('([^']+)'\)$/)?.[1];
      const title = translations[id]?.title;
      if (!title) {
        references.push(original);
        continue;
      }
      const label = escapeHtml(title);
      const sections = localized.split(/(<a\b[^>]*>[^<]*<\/a>)/g);
      const lowerLabel = label.toLowerCase();
      const index = sections.findIndex((section, i) => i % 2 === 0 && section.toLowerCase().includes(lowerLabel));
      if (index >= 0) {
        const section = sections[index];
        const start = section.toLowerCase().indexOf(lowerLabel);
        const end = start + label.length;
        sections[index] = section.slice(0, start) + tag + section.slice(start, end) + "</a>" + section.slice(end);
        localized = sections.join("");
      } else {
        references.push(tag + label + "</a>");
      }
    }
    if (references.length) localized += " (zob. " + references.join(", ") + ")";
  }
  return fragment.match(/^\s*/)[0] + localized + fragment.match(/\s*$/)[0];
}

function translateNavigation(html) {
  return html.replace(/(<a href="javascript: go(?:Back|Forward)\(\);"[^>]*>)(Back|Forward)(<\/a>)/g,
    (_, opening, label, closing) => opening + navigationLabels[label] + closing);
}

function translateImageAlts(html) {
  return html.replace(/(<img\b[^>]*\balt=")([^"]+)(")/gi, (match, opening, label, closing) =>
    imageAlt[label] ? opening + escapeHtml(imageAlt[label]).replace(/"/g, "&quot;") + closing : match);
}

function translatePage(id, page, translation) {
  if (!page || typeof page.html !== "string") {
    throw new Error("Brak strony w lokalnej instrukcji: " + id);
  }
  const hash = createHash("sha256").update(page.html).digest("hex");
  if (hash !== translation.sourceHash) {
    throw new Error("Treść strony różni się od wersji użytej do tłumaczenia: " + id);
  }

  const nodes = translation.blocks ? textBlocks(page.html) : textNodes(page.html);
  const patches = Object.entries(translation.blocks ?? translation.text).map(([index, text]) => {
    const node = nodes[Number(index)];
    if (!node || typeof text !== "string") throw new Error("Nieprawidłowy fragment strony: " + id);
    return { ...node, translation: translation.blocks ? translateBlock(node.text, text) : escapeHtml(text) };
  });
  patches.sort((first, second) => second.offset - first.offset);

  let html = page.html;
  for (const patch of patches) {
    html = html.slice(0, patch.offset) + patch.translation + html.slice(patch.offset + patch.text.length);
  }
  if (id === "index.html") {
    html = html.replace('src="../../common/images/base-logo.png"', 'src="../common/images/base-logo.png"');
  }
  html = translateImageAlts(html).replace("<article>", '<article lang="pl">');
  return { ...page, html };
}

function buildManual(source, output) {
  const en = path.join(source, "en");
  const sourceIndex = fs.readFileSync(path.join(en, "index.html"), "utf8");
  const original = fs.readFileSync(path.join(en, "json-blob.js"), "utf8");
  const encoded = original.match(/\bblob\s*=\s*'([A-Za-z0-9+/=]+)'/);
  if (!encoded) throw new Error("Nie udało się odczytać danych instrukcji w json-blob.js.");

  const pages = JSON.parse(Buffer.from(encoded[1], "base64").toString("utf8"));
  for (const [id, translation] of Object.entries(translations)) {
    pages[id] = translatePage(id, pages[id], translation);
  }

  const index = translateNavigation(sourceIndex).replace("<html>", '<html lang="pl">')
    .replace("<title>Total War: ROME REMASTERED Wiki</title>", "<title>Instrukcja Total War: ROME REMASTERED</title>")
    .replace("<h2>Contents</h2>", "<h2>Spis treści</h2>").replace(
    /(<a href="javascript:loadpage\('([^']+)'\)"[^>]*>)([^<]*)(<\/a>)/g,
    (match, opening, id, label, closing) => {
      const title = translations[id]?.title;
      return title ? opening + escapeHtml(title) + closing : match;
    },
  );

  // The installed reader feeds atob() directly to JSON.parse(), so the payload must be ASCII.
  const ascii = JSON.stringify(pages).replace(/[\u0080-\uFFFF]/g, character =>
    "\\u" + character.charCodeAt(0).toString(16).padStart(4, "0"),
  );
  const targetEn = path.join(output, "en");
  fs.mkdirSync(targetEn, { recursive: true });
  fs.cpSync(path.join(source, "common"), path.join(output, "common"), { recursive: true });
  fs.cpSync(path.join(en, "screenshots"), path.join(targetEn, "screenshots"), { recursive: true });
  fs.writeFileSync(path.join(targetEn, "index.html"), index, "utf8");
  fs.writeFileSync(
    path.join(targetEn, "json-blob.js"),
    "PRODUCTION = true;\nblob = '" + Buffer.from(ascii, "ascii").toString("base64") + "';\n",
    "ascii",
  );
  return path.join(targetEn, "index.html");
}

try {
  const source = process.argv[2];
  if (!source) throw new Error('Użycie: node manual/build.cjs "<katalog Data/manual z instalacji gry>"');
  const output = path.join(__dirname, "..", "dist", "instrukcja-pl");
  const relative = path.relative(path.resolve(source), path.resolve(output));
  if (!relative || (!relative.startsWith("..") && !path.isAbsolute(relative))) {
    throw new Error("Wskaż katalog instrukcji z instalacji gry poza katalogiem podglądu.");
  }
  const index = buildManual(path.resolve(source), output);
  console.log("Zapisano podgląd " + Object.keys(translations).length + " przetłumaczonych stron.");
  console.log(index);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
