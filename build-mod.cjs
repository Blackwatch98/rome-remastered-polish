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

function replaceEntries(contents, translate) {
  return contents.replace(/^(\{([^}\r\n]+)\}[ \t]*(?:\r?\n[ \t]*(?=[^\s{¬]))?)([^\r\n]*(?:\r?\n[ \t]*[^\s{¬][^\r\n]*)*)$/gm,
    (entry, prefix, key, value) => {
      const translation = translate(key, value);
      if (translation === undefined) return entry;
      const eol = value.includes("\r\n") ? "\r\n" : "\n";
      return prefix + translation.replaceAll("\n", eol);
    });
}

function buildTable(originalPath, patchPath) {
  const translations = new Map(
    Array.from(readTable(patchPath).matchAll(/^\{([^}\r\n]+)\}[ \t]+([^\r\n]+)$/gm),
      ([, key, value]) => [key, value]),
  );
  if (translations.size === 0) throw new Error("Brak tłumaczeń w " + patchPath);
  const replaced = new Set();
  const result = replaceEntries(readTable(originalPath), key => {
    if (!translations.has(key)) return;
    if (replaced.has(key)) throw new Error("Powtórzony klucz w tabeli gry: " + key);
    replaced.add(key);
    return translations.get(key);
  });
  const missing = [...translations.keys()].filter(key => !replaced.has(key));
  if (missing.length) throw new Error("Brak kluczy w " + originalPath + ": " + missing.join(", "));
  return Buffer.from("\ufeff" + result, "utf16le");
}

function entriesByKey(contents) {
  const entries = new Map();
  replaceEntries(contents, (key, value) => {
    if (!entries.has(key)) entries.set(key, new Set());
    entries.get(key).add(value.replaceAll("\r\n", "\n").trim());
  });
  return entries;
}

function buildBi(source) {
  const originalDir = path.join(source, "bi", "data", "text");
  const patchDir = path.join(__dirname, "patches", "bi");
  const overridesPath = path.join(mod, "data", "string_overrides", "en.strings");
  const overrides = fs.readFileSync(overridesPath, "utf8");
  const translations = new Map(
    Array.from(overrides.matchAll(/^"Rome\.Override\.(DRT_(?:HUN|NOMAD)_[^"]+)" = "([^"\r\n]+)";$/gm),
      ([, key, value]) => [key, value]),
  );
  const patchesByTable = new Map([["diplomacy.txt", translations]]);
  const nonTableFiles = new Set(["modinfo.json", "string_overrides.json"]);
  for (const file of fs.readdirSync(patchDir).filter(name => name.endsWith(".json") && !nonTableFiles.has(name))) {
    patchesByTable.set(file.replace(/\.json$/, ".txt"), new Map(Object.entries(
      JSON.parse(fs.readFileSync(path.join(patchDir, file), "utf8")),
    )));
  }

  const tables = new Map();
  for (const file of ["export_units.txt", "rebel_faction_descr.txt"]) {
    const originalRome = entriesByKey(readTable(path.join(source, "data", "text", file)));
    const polishRome = entriesByKey(readTable(path.join(mod, "data", "text", file)));
    const originalBi = readTable(path.join(originalDir, file));
    tables.set(file, replaceEntries(originalBi, (key, value) => {
      const english = originalRome.get(key);
      const polish = polishRome.get(key);
      if (english?.size === 1 && polish?.size === 1 && english.has(value.replaceAll("\r\n", "\n").trim())) {
        return polish.values().next().value;
      }
    }));
  }

  for (const [file, entries] of patchesByTable) {
    const occurrences = new Map();
    const original = tables.get(file) ?? readTable(path.join(originalDir, file));
    const result = replaceEntries(original, key => {
      if (!entries.has(key)) return;
      const index = occurrences.get(key) ?? 0;
      occurrences.set(key, index + 1);
      const translation = entries.get(key);
      return Array.isArray(translation) ? translation[index] : translation;
    });
    for (const [key, translation] of entries) {
      const count = occurrences.get(key);
      if (!count || (Array.isArray(translation) && translation.length !== count)) {
        throw new Error(`Liczba wystąpień klucza ${key} nie pasuje do tłumaczenia w ${file}`);
      }
    }
    tables.set(file, result);
  }

  const dist = path.join(__dirname, "dist");
  fs.mkdirSync(dist, { recursive: true });
  const output = path.join(fs.mkdtempSync(path.join(dist, "mod-bi-")), "Rome-BI-PL");
  const textDir = path.join(output, "data", "text");
  const overridesDir = path.join(output, "data", "string_overrides");
  fs.mkdirSync(textDir, { recursive: true });
  fs.mkdirSync(overridesDir, { recursive: true });
  for (const [file, table] of tables) {
    fs.writeFileSync(path.join(textDir, file), "\ufeff" + table, "utf16le");
  }
  const buildings = patchesByTable.get("export_buildings.txt");
  const addonOverrides = new Map(Object.entries(
    JSON.parse(fs.readFileSync(path.join(patchDir, "string_overrides.json"), "utf8")),
  ));
  const biOverrides = overrides.replace(/^("(Rome\.(?:BI_)?Override\.([^"\r\n]+))" = ").*(";)$/gm,
    (line, prefix, fullKey, key, suffix) => {
      const value = addonOverrides.get(fullKey) ?? buildings?.get(key);
      if (typeof value !== "string") return line;
      addonOverrides.delete(fullKey);
      return prefix + value.replaceAll('"', '\\"').replace(/\r?\n/g, "\\n") + suffix;
    });
  if (addonOverrides.size) {
    throw new Error("Brak kluczy nadpisań BI w en.strings: " + [...addonOverrides.keys()].join(", "));
  }
  fs.writeFileSync(path.join(overridesDir, "en.strings"), biOverrides);
  fs.copyFileSync(path.join(patchDir, "modinfo.json"), path.join(output, "modinfo.json"));
  return output;
}

try {
  const source = process.argv[2];
  const target = process.argv[3] ?? "rome";
  if (!source || !["rome", "--bi"].includes(target)) {
    throw new Error('Użycie: node build-mod.cjs "<katalog Data z instalacji gry>" [--bi]');
  }

  if (target === "--bi") {
    console.log(buildBi(source));
  } else {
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
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
