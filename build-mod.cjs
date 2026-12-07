const fs = require("node:fs");
const path = require("node:path");

const mod = path.join(__dirname, "Rome-PL");
const patches = path.join(__dirname, "patches", "text");
const tableNames = ["export_ancillaries.txt", "export_buildings.txt"];

function readTable(file) {
  const contents = fs.readFileSync(file);
  if (contents[0] !== 0xff || contents[1] !== 0xfe) {
    throw new Error("Oczekiwano tabeli UTF-16 LE z BOM: " + file);
  }
  return contents.subarray(2).toString("utf16le");
}

function buildTable(originalPath, patchPath) {
  const translations = new Map(
    Array.from(readTable(patchPath).matchAll(/^\{([^}\r\n]+)\}[ \t]+([^\r\n]+)$/gm),
      ([, key, value]) => [key, value]),
  );
  if (translations.size === 0) throw new Error("Brak tłumaczeń w " + patchPath);
  const replaced = new Set();
  // The game stores some values on the line after the key, including building descriptions.
  const result = readTable(originalPath).replace(/^(\{([^}\r\n]+)\}[ \t]*(?:\r?\n[ \t]*(?=[^\s{¬]))?)([^\r\n]*)$/gm,
    (line, prefix, key) => {
      if (!translations.has(key)) return line;
      if (replaced.has(key)) throw new Error("Powtórzony klucz w tabeli gry: " + key);
      replaced.add(key);
      return prefix + translations.get(key);
    });
  const missing = [...translations.keys()].filter(key => !replaced.has(key));
  if (missing.length) throw new Error("Brak kluczy w " + originalPath + ": " + missing.join(", "));
  return Buffer.from("\ufeff" + result, "utf16le");
}

try {
  const source = process.argv[2];
  if (!source) throw new Error('Użycie: node build-mod.cjs "<katalog Data z instalacji gry>"');

  const tables = tableNames.map(name => [
    name,
    buildTable(path.join(source, "data", "text", name), path.join(patches, name)),
  ]);
  const dist = path.join(__dirname, "dist");
  fs.mkdirSync(dist, { recursive: true });
  const output = path.join(fs.mkdtempSync(path.join(dist, "mod-")), "Rome-PL");
  fs.cpSync(mod, output, { recursive: true });
  for (const [name, table] of tables) fs.writeFileSync(path.join(output, "data", "text", name), table);
  console.log(output);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
