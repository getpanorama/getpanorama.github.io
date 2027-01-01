// Generates the documentation pages from the Panorama repository at its latest release tag, so the site always
// documents the version people install. Handwritten pages (landing, start guides) live in src/content/docs; the
// generated ones go to src/content/docs/docs/{api,cli,...}, src/content/docs/docs/datasets and this-week, and are not
// committed. Usage: node scripts/sync.mjs [--source <checkout>] (default: clone the latest v* tag into .cache).
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repository = "https://github.com/getpanorama/panorama";
const { values } = parseArgs({ options: { source: { type: "string" } } });

const git = (...args) => execFileSync("git", ["-c", "advice.detachedHead=false", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
// The tag is pushed before npm publishes (that waits for the maintainer's Approve): document only a version people can
// install. If npm cannot be asked, fall back to the newest tag.
const published = (() => {
  try { return new Set(JSON.parse(execFileSync("npm", ["view", "@getpanorama/data", "versions", "--json"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }))); } catch { return undefined; }
})();
const latestTag = () => git("ls-remote", "--tags", "--refs", repository, "v*").split("\n")
  .map((line) => line.split("refs/tags/")[1]).filter((tag) => /^v\d+\.\d+\.\d+$/.test(tag) && (!published || published.has(tag.slice(1))))
  .sort((a, b) => a.slice(1).split(".").map(Number).reduce((order, part, index) => order || part - b.slice(1).split(".").map(Number)[index], 0)).at(-1);

let source = values.source && resolve(values.source);
let tag;
if (!source) {
  tag = latestTag();
  if (!tag) throw new Error("No release tag found.");
  source = join(root, ".cache", "panorama");
  await rm(source, { recursive: true, force: true });
  git("clone", "--quiet", "--depth", "1", "--branch", tag, repository, source);
} else {
  tag = git("-C", source, "describe", "--tags", "--exact-match");
}
const version = tag.slice(1);
const read = (path) => readFile(join(source, path), "utf8");
const readJson = async (path) => JSON.parse(await read(path));
const blob = (path) => `${repository}/blob/${tag}/${path}`;

const content = join(root, "src/content/docs");
const generated = join(content, "docs");
for (const directory of ["api", "cli", "agents", "snippets", "recipes", "changelog", "trust", "datasets"].map((name) => join(generated, name))) await rm(directory, { recursive: true, force: true });
await rm(join(content, "this-week.md"), { force: true });

// Repository documents and the routes they become. Links to anything else point to GitHub at the same tag.
const pages = {
  "docs/public-api.md": { route: "docs/api", title: "API reference", description: "Every entry point, function, type and record of the package." },
  "docs/snippets.md": { route: "docs/snippets", title: "Snippets", description: "Short examples to copy, by level: beginner, intermediate, advanced." },
  "docs/recipes.md": { route: "docs/recipes", title: "Recipes", description: "Small, complete examples for common tasks." },
  "docs/cli.md": { route: "docs/cli", title: "CLI and MCP", description: "The command line, and the MCP server for AI assistants." },
  "docs/agents.md": { route: "docs/agents", title: "For AI agents", description: "How agents should query Panorama and cite it." },
  "docs/data-trust.md": { route: "docs/trust/transparency", title: "Data transparency", description: "Versions, hashes and sources of every dataset, and how to check them." },
  "DATA-LICENSES.md": { route: "docs/trust/licenses", title: "Data licenses", description: "What each source allows, and the attribution to keep." },
  "docs/VERSIONING.md": { route: "docs/trust/versioning", title: "Versioning", description: "How the package and the datasets are versioned." },
  "CHANGELOG.md": { route: "docs/changelog", title: "Changelog", description: "What changed in each version." },
};
// Pages kept out of the site search: release notes and versioning rules answer few readers' questions, and their
// old wording ("estados", "dólar") would rank above the pages that explain the data.
const unsearched = new Set(["docs/changelog", "docs/trust/versioning"]);
const routeOf = new Map(Object.entries(pages).map(([path, page]) => [path, `/${page.route}/`]));

function rewriteLinks(markdown, from) {
  return markdown.replace(/\]\(([^)\s]+)\)/g, (match, target) => {
    if (/^(https?:|mailto:|#)/.test(target)) return match;
    const [path, anchor] = target.split("#");
    const resolved = posix.normalize(posix.join(posix.dirname(from), path));
    const route = routeOf.get(resolved);
    if (route) return `](${route}${anchor ? `#${anchor}` : ""})`;
    return `](${blob(resolved)}${anchor ? `#${anchor}` : ""})`;
  });
}
const frontmatter = (fields) => `---\n${Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join("\n")}\n---\n\n`;
const write = async (route, fields, body) => {
  const file = join(content, `${route}.md`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, frontmatter(fields) + body.trimStart());
};

for (const [path, page] of Object.entries(pages)) {
  // The page title replaces the document's own H1.
  const body = rewriteLinks((await read(path)).replace(/^# .*\n/, ""), path);
  await write(page.route, { title: page.title, description: page.description, editUrl: false, ...(unsearched.has(page.route) ? { pagefind: false } : {}) }, `> Documents version ${version}. [Source on GitHub](${blob(path)}).\n\n${body}`);
}

// Dataset pages: manifest (source, period, limits) + schema catalog (fields) + the package catalog (subpath, CSVs).
const catalog = await readJson("schemas/catalog.json");
const publicCatalog = await read("src/public-catalog.ts");
// Each dataset row of src/public-catalog.ts: ["<id>", "<subpath>", [<spreadsheets>]] (since 1.11.0; the catalog reads
// schemas/catalog.json), or [<manifest variable> as Manifest, "<subpath>", [...]] before it.
const manifestVariables = new Map([...publicCatalog.matchAll(/import (\w+) from "\.\.\/(datasets\/[^"]+\/manifest\.json)"/g)].map(([, name, path]) => [name, path]));
const manifestById = new Map();
for (const domain of await readdir(join(source, "datasets"), { withFileTypes: true })) {
  if (!domain.isDirectory()) continue;
  for (const dataset of await readdir(join(source, "datasets", domain.name), { withFileTypes: true })) {
    const path = `datasets/${domain.name}/${dataset.name}/manifest.json`;
    if (dataset.isDirectory() && existsSync(join(source, path))) manifestById.set(dataset.name, path);
  }
}
const files = (list) => [...list.matchAll(/"([^"]+)"/g)].map(([, file]) => file);
const rows = [
  ...[...publicCatalog.matchAll(/\[(\w+) as Manifest, "([^"]+)", \[([^\]]*)\]\]/g)].map(([, variable, subpath, list]) => ({ manifestPath: manifestVariables.get(variable), subpath, downloads: files(list) })),
  ...[...publicCatalog.matchAll(/\["([a-z0-9-]+)", "(@getpanorama\/data[^"]*)", \[([^\]]*)\]\]/g)].map(([, id, subpath, list]) => ({ manifestPath: manifestById.get(id), subpath, downloads: files(list) })),
];
if (!rows.length || rows.some((row) => !row.manifestPath)) throw new Error("Could not read the dataset rows of src/public-catalog.ts; update scripts/sync.mjs.");
if (rows.length !== catalog.resources.length) throw new Error(`Read ${rows.length} dataset rows but the schema catalog has ${catalog.resources.length}; update scripts/sync.mjs.`);
// The catalog names one subpath per dataset; for places, the browser should load one country at a time.
const browserImports = {
  "global-cities": "`@getpanorama/data/global/divisions/load` (states) and `@getpanorama/data/global/cities/load` (places): one country at a time, a few KB in a bundle",
};
const datasets = [];
for (const row of rows) {
  const manifest = await readJson(row.manifestPath);
  const resource = catalog.resources.find((candidate) => candidate.name === manifest.id);
  if (!resource) throw new Error(`No schema for ${manifest.id}.`);
  const sources = manifest.sources ?? (manifest.source ? [manifest.source] : []);
  const counts = Object.entries(manifest.counts ?? {}).filter(([, value]) => typeof value === "number");
  const period = manifest.referencePeriod && typeof manifest.referencePeriod === "object" ? `${manifest.referencePeriod.from} to ${manifest.referencePeriod.to}` : manifest.referencePeriod;
  // PTAX: the latest closing of each currency, in reais, so the page answers "how much is the dollar" without code.
  const latestRates = manifest.id === "bcb-ptax" ? await readJson(posix.join(posix.dirname(row.manifestPath), "observations.json")) : [];
  const fieldType = (field) => `${field.type}${field.nullable ? " or null" : ""}`;
  const body = [
    `> Dataset \`${manifest.id}\` ${manifest.datasetVersion}, in package version ${version}.`,
    "",
    `- **Import:** \`${row.subpath}\``,
    ...(browserImports[manifest.id] ? [`- **In the browser:** ${browserImports[manifest.id]}`] : []),
    `- **Version:** ${manifest.datasetVersion}`,
    `- **Imported:** ${manifest.importedAt.slice(0, 10)}`,
    ...(period ? [`- **Reference period:** ${period}`] : []),
    ...counts.map(([key, value]) => `- **${key}:** ${value.toLocaleString("en-US")}`),
    `- **Content hash:** \`${manifest.contentSha256.slice(0, 16)}…\``,
    "",
    ...(latestRates.length ? [
      "## Latest rates", "",
      `Reais per unit, sell rate, closing of ${latestRates[0].referenceDate}.`, "",
      ...latestRates.map((quote) => `- **${quote.baseCurrency}:** R$ ${quote.rateSell.toLocaleString("en-US", { minimumFractionDigits: 4, maximumFractionDigits: 5 })}`), "",
    ] : []),
    "## Sources and attribution",
    "",
    ...sources.flatMap((item) => [
      `- **${item.url ? `[${item.name}](${item.url})` : item.name}**: ${item.licenseUrl ? `[${item.license}](${item.licenseUrl})` : item.license}.`,
      ...(item.attribution ? [`  Attribution: \`${item.attribution}\``] : []),
      ...[item.modificationNotice, item.disclaimer].filter(Boolean).map((text) => `  ${text}`),
    ]),
    "",
    "## Fields",
    "",
    `Primary key: ${resource.primaryKey.map((key) => `\`${key}\``).join(", ")}.${(resource.foreignKeys ?? []).map((key) => ` \`${key.fields.join(", ")}\` refers to \`${key.reference.resource}\`.`).join("")}`,
    "",
    "| Field | Type | Required |", "|---|---|---|",
    ...resource.fields.map((field) => `| \`${field.name}\` | ${fieldType(field)} | ${field.required ? "yes" : "no"} |`),
    "",
    ...(manifest.transformations?.length ? ["## How it is made", "", ...manifest.transformations.map((line) => `- ${line}`), ""] : []),
    ...(manifest.limitations?.length ? ["## Limitations", "", ...manifest.limitations.map((line) => `- ${line}`), ""] : []),
    ...(row.downloads.length ? ["## Spreadsheets", "", ...row.downloads.map((file) => `- [${file}](${repository}/releases/download/${tag}/${file})`), "", "UTF-8, `;` between columns, comma decimals, Portuguese column names. Keep `LICENCAS.md`, attached to the same Release, with the files.", ""] : []),
    `The manifest is at [${row.manifestPath}](${blob(row.manifestPath)}).`,
  ].join("\n");
  datasets.push({ id: manifest.id, name: manifest.name, subpath: row.subpath });
  await write(`docs/datasets/${manifest.id}`, { title: `${manifest.name} (${manifest.id})`, description: manifest.name, editUrl: false, sidebar: { label: manifest.name.split(":")[0] } }, body);
}
await write("docs/datasets/index", { title: "Datasets", description: "Every dataset in the package, with its source and license.", editUrl: false }, [
  `Version ${version} ships ${datasets.length} datasets. Each page lists the source, license, attribution, fields and limitations, taken from the dataset's manifest and schema.`,
  "",
  ...datasets.map((dataset) => `- **[\`${dataset.id}\`](/docs/datasets/${dataset.id}/)**: ${dataset.name}\\\n  Import: \`${dataset.subpath}\``),
].join("\n"));

// This week: the trends rows as lists, narrow enough for a phone. Data, not charts.
const trendsPath = "datasets/trends/weekly-trends";
if (existsSync(join(source, trendsPath, "manifest.json"))) {
  const trendsManifest = await readJson(`${trendsPath}/manifest.json`);
  const observations = await readJson(`${trendsPath}/observations.json`);
  const news = await readJson(`${trendsPath}/news.json`);
  const hasBaseline = observations.some((row) => "baselineRatio" in row);
  const cell = (text) => String(text).replace(/[\\`*_[\]<>|]/g, (character) => `\\${character}`);
  const html = (text) => String(text).replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);
  const link = (row) => `<a href="${html(row.url)}" lang="${html(row.language)}">${html(row.title).replaceAll("|", "&#124;")}</a>`;
  const ratio = (value) => value.toLocaleString("en-US", { maximumFractionDigits: value >= 100 ? 0 : 1 });
  const languages = ["en", "pt", "es", "ja", "de", "fr"];
  const languageName = new Intl.DisplayNames(["en"], { type: "language" });
  const regionName = new Intl.DisplayNames(["en"], { type: "region" });
  const country = (code) => `${cell(regionName.of(code) ?? code)} (${cell(code)})`;
  // A ratio over a tiny usual week ("6,464× the usual" over 8 views) is true and misleading: the lists need a real base.
  const usual = (weekly) => weekly.slice(0, -1).reduce((a, b) => a + b, 0) / (weekly.length - 1);
  const minimumUsualViews = 1000;
  const stale = (Date.now() - Date.parse(`${trendsManifest.referencePeriod.to}T23:59:59Z`)) / 86_400_000 > 9;
  const section = (language) => {
    const rows = observations.filter((row) => row.scope === "language" && row.language === language);
    const ordered = hasBaseline ? [...rows].filter((row) => row.baselineRatio !== null && usual(row.weeklyViews) >= minimumUsualViews).sort((a, b) => b.baselineRatio - a.baselineRatio).slice(0, 10) : rows.slice(0, 10);
    return [
      `### ${languageName.of(language)} Wikipedia`, "",
      ...ordered.map((row, index) => hasBaseline
        ? `${index + 1}. ${link(row)} — ${ratio(row.baselineRatio)} times the usual\\\n   ${row.weeklyViews.at(-1).toLocaleString("en-US")} views this week, ${Math.round(usual(row.weeklyViews)).toLocaleString("en-US")} in a usual week`
        : `${row.rank}. ${link(row)} — ${row.views.toLocaleString("en-US")} views`),
      "",
    ].join("\n");
  };
  // What Brazil read: the country list, by views. The Portuguese Wikipedia is read in Portugal and Brazil alike.
  const brazil = observations.filter((row) => row.scope === "country" && row.countryCode === "BR").sort((a, b) => a.rank - b.rank).slice(0, 10);
  const covered = (hasBaseline ? [...news].filter((row) => row.articles >= 5000 && row.baselineRatio !== null).sort((a, b) => b.baselineRatio - a.baselineRatio) : news).slice(0, 10);
  await write("this-week", { title: "Latest week", description: "What the world read and what the news covered, as data.", editUrl: false, tableOfContents: false }, [
    ...(stale ? [`:::caution`, `These are the latest data in version ${version}: the week of ${trendsManifest.referencePeriod.to} is more than nine days old, and no newer release has come out yet.`, `:::`, ""] : []),
    `The latest complete week in the data: ${trendsManifest.referencePeriod.from} to ${trendsManifest.referencePeriod.to} (Monday to Sunday, UTC), so it may have ended days ago; a new release brings newer weeks. From \`@getpanorama/data/trends\` ${version}. ${hasBaseline ? `The language lists are sorted by how far each article is from its usual level: the reference week divided by the average of the four weeks before, for articles with at least ${minimumUsualViews.toLocaleString("en-US")} views in a usual week.` : "The most read articles of the week."}`,
    "",
    "The lists show what people read, including adult, violent and crime topics, and traffic Wikimedia did not recognize as automated, as the sources report them. Check a surprising row before you publish it.",
    "",
    ...(brazil.length ? ["## Most read in Brazil", "", "By views, all languages, from Wikimedia's list for readers in Brazil; (en) or (pt) after a title is the Wikipedia edition. Views are rounded by Wikimedia. The Portuguese Wikipedia list below is a different one: it counts readers in Portugal, Brazil and everywhere else.", "", ...brazil.map((row) => `${row.rank}. ${link(row)} (${row.language}) — ${row.views.toLocaleString("en-US")} views`), ""] : []),
    "",
    "## Wikipedia", "",
    ...languages.map(section),
    "## News attention", "",
    "Countries with at least 5,000 articles this week, sorted by times their usual coverage. GDELT codes news automatically and leans toward English-language sources; it measures how much was written, not how much it matters.",
    "",
    ...covered.map((row) => hasBaseline
      ? `- **${country(row.countryCode)}**: ${ratio(row.baselineRatio)} times the usual\\\n  ${row.articles.toLocaleString("en-US")} articles this week, average tone ${row.averageTone}`
      : `- **${country(row.countryCode)}**: ${row.articles.toLocaleString("en-US")} articles, average tone ${row.averageTone}`),
    "",
    "Average tone is GDELT's score for how positive or negative the coverage reads: 0 is neutral, below 0 negative; most values fall between -10 and +10.",
    "",
    "Pageview data from the Wikimedia Foundation (CC0). News event data from the [GDELT Project](https://www.gdeltproject.org/); FIPS to ISO country codes from [GeoNames](https://www.geonames.org/) (CC BY 4.0).",
  ].join("\n"));
}

// Three rows for the landing page: what stands out this week, or the most read when there is no baseline yet.
let highlights = { week: null, rows: [] };
if (existsSync(join(source, trendsPath, "observations.json"))) {
  const trendsManifest = await readJson(`${trendsPath}/manifest.json`);
  const observations = (await readJson(`${trendsPath}/observations.json`)).filter((row) => row.scope === "language");
  // Only articles with a real usual week (1,000 views or more), so the landing page never leads with "6,464×" over 8 views.
  const withBaseline = observations.filter((row) => typeof row.baselineRatio === "number" && row.weeklyViews?.at(-1) >= 20_000
    && row.weeklyViews.slice(0, -1).reduce((a, b) => a + b, 0) / (row.weeklyViews.length - 1) >= 1000);
  const picked = withBaseline.length
    ? [...withBaseline].sort((a, b) => b.baselineRatio - a.baselineRatio).slice(0, 3)
    : observations.filter((row) => row.rank === 1 && ["en", "pt", "ja"].includes(row.language));
  highlights = { week: trendsManifest.referencePeriod, rows: picked.map((row) => ({ language: row.language, title: row.title, url: row.url, views: row.weeklyViews?.at(-1) ?? row.views, baselineRatio: row.baselineRatio ?? null })) };
}
await writeFile(join(root, "src/highlights.json"), `${JSON.stringify(highlights, null, 2)}\n`);
await cp(join(source, "llms.txt"), join(root, "public/llms.txt"));
await writeFile(join(root, "src/release.json"), `${JSON.stringify({ version, tag }, null, 2)}\n`);
// The column dictionary is written by hand, one list item per column: it must list every column of every spreadsheet
// of this release, in file order (credit and import date columns left out), so a new or renamed column stops the
// build instead of going unexplained.
const dictionary = await readFile(join(root, "src/content/docs/docs/start/columns.md"), "utf8");
const metaColumns = new Set(["fonte", "fonte_dados", "snapshot_importado_em"]);
const documented = new Set();
const shipped = (await readdir(join(source, "downloads"))).filter((name) => name.endsWith(".csv"));
for (const section of dictionary.split(/^### /m).slice(1)) {
  const [heading, ...lines] = section.split("\n");
  const files = [...heading.matchAll(/([\w-]+\.csv)/g)].map((match) => match[1]);
  // Each column is a list item that starts with its name in bold: "- **`nome`**: …" (or "- **`a` to `b`**: …" for a run).
  const cells = lines.map((line) => line.match(/^- \*\*(`.+?)\*\*/)?.[1]).filter(Boolean);
  for (const file of files) {
    documented.add(file);
    // A whole file documented before the release that adds it, like a column documented ahead.
    if (!shipped.includes(file)) { console.warn(`${file}: documented ahead of ${tag}`); continue; }
    const header = (await read(`downloads/${file}`)).replace(/^\ufeff/, "").split(/\r?\n/, 1)[0].split(";").map((name) => name.replaceAll('"', ""));
    const expected = header.filter((name) => !metaColumns.has(name));
    const listed = cells.flatMap((cell) => {
      const names = [...cell.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
      if (names.length === 2 && / to /.test(cell)) return expected.slice(expected.indexOf(names[0]), expected.indexOf(names[1]) + 1);
      return names;
    });
    // Columns documented after the file's last one are for the next release: the dictionary can be merged before it ships.
    const ahead = listed.length > expected.length && JSON.stringify(listed.slice(0, expected.length)) === JSON.stringify(expected);
    if (ahead) console.warn(`${file}: documented ahead of ${tag}: ${listed.slice(expected.length).join(", ")}`);
    else if (JSON.stringify(listed) !== JSON.stringify(expected)) {
      throw new Error(`docs/start/columns.md does not match ${file} of ${tag}.\n  file:       ${expected.join(", ")}\n  dictionary: ${listed.join(", ")}`);
    }
  }
}
const undocumented = shipped.filter((name) => !documented.has(name));
if (undocumented.length) throw new Error(`docs/start/columns.md has no section for ${undocumented.join(", ")}.`);
// The home page's table states counts by hand, in Portuguese ("172.581 lugares"): keep them those of the release.
{
  const home = join(root, "src/content/docs/index.mdx");
  const cityCounts = (await readJson("datasets/geography/global-cities/manifest.json")).counts;
  const count = (value) => value.toLocaleString("pt-BR");
  const before = await readFile(home, "utf8");
  const row = `| ${count(cityCounts.places)} cidades e lugares, ${count(cityCounts.administrativeDivisions)} estados e províncias |`;
  const after = before.replace(/\| [\d.]+ cidades e lugares, [\d.]+ estados e províncias \|/, row);
  if (after === before && !before.includes(row)) throw new Error("index.mdx has no \"N cidades e lugares, N estados e províncias\" row; update scripts/sync.mjs.");
  if (after !== before) await writeFile(home, after);
}
console.log(`Synced ${Object.keys(pages).length} documents, ${datasets.length} datasets and the trends from ${tag}.`);
