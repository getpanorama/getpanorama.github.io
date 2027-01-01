// Opens the built Explore page in a headless browser and asks it questions people ask, in Portuguese and in English.
// Each answer must contain a phrase; a page error fails too. Numbers are not checked: the data changes every release.
// Usage: npm run build && node scripts/check-explore.mjs   (CHROME=<path> picks the browser; default: installed Chrome)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };

// A business day inside the PTAX history (the last 365 days), whatever day the check runs.
const past = new Date(Date.now() - 30 * 86400000);
past.setUTCDate(past.getUTCDate() - ((past.getUTCDay() + 1) % 7)); // back to a Friday
const day = `${String(past.getUTCDate()).padStart(2, "0")}/${String(past.getUTCMonth() + 1).padStart(2, "0")}/${past.getUTCFullYear()}`;

const cases = [
  ["pt-BR", "Salvador", "Lugar · Bahia"],
  ["pt-BR", "Alemanha", "Alemanha · Germany"],
  ["pt-BR", "Buenos Aires", "Argentina · capital Buenos Aires"],
  ["pt-BR", "Bom Jesus, Piauí", "Lugar · Piauí"],
  ["pt-BR", "Georgia, EUA", "US-GA"],
  ["pt-BR", "Baviera", "Baviera · Bavaria"],
  ["pt-BR", "Munique", "Munique · Munich"],
  ["pt-BR", "Springfield, EUA", "Missouri"],
  ["pt-BR", `dólar ${day}`, "Dólar americano"],
  ["pt-BR", "DDD 21", "BR-RJ"],
  ["pt-BR", "que horas são em Tóquio", "Japão"],
  ["pt-BR", "xyzw", "Nada encontrado"],
  ["pt-BR", "100 dólares em reais", "100 USD = R$"],
  ["pt-BR", "cidade de São Paulo", "Lugar · São Paulo"],
  ["pt-BR", "fuso horário de Manaus", "Lugar · Amazonas"],
  ["pt-BR", "Londres", "Londres, cidade"],
  ["pt-BR", "maior cidade da Bahia", "Maiores cidades"],
  ["pt-BR", "Portugal", "(Lisboa)"],
  ["pt-BR", "Alemanha", "Como citar"],
  ["pt-BR", "München", "Munique · Munich"],
  ["pt-BR", "Nova York", "New York City, cidade"],
  ["pt-BR", "euro ontem", "Euro (EUR)"],
  ["pt-BR", "Los Angeles", "Lugar · Califórnia"],
  ["en-US", "population of Lagos", "Lagos, city in Nigeria"],
  ["en-US", "largest city of Texas", "Houston"],
  ["en-US", "100 dollars", "100 USD = R$"],
  ["pt-BR", "ddd 76", "não é um DDD brasileiro"],
  ["pt-BR", "qual a capital da australia", "Camberra"],
  ["pt-BR", "argentna", "Você quis dizer Argentina"],
  ["pt-BR", "1000 reais em dolar", "R$ 1.000,00 = "],
  ["pt-BR", "euro", "Euro (EUR)"],
  ["pt-BR", "peso argentino", "só tem as cotações PTAX"],
  ["pt-BR", "capital de minas", "Belo Horizonte"],
  ["pt-BR", "bom jesus", "Qual deles?"],
  ["en-US", "rome italy", "National capital"],
  ["en-US", "cusco", "State or province"],
  ["pt-BR", "ddd 71 é de onde", "DDD 71"],
  ["pt-BR", "paises da america do sul", "use as planilhas"],
  ["en-US", "Japan", "Country or territory"],
  ["en-US", "Czechia", "Czechia · Tchéquia"],
  ["en-US", "time in Tokyo", "Japan · capital Tokyo"],
  ["en-US", "Texas", "State or province of"],
];

const server = createServer(async (request, response) => {
  try {
    let path = join(dist, normalize(decodeURIComponent(new URL(request.url, "http://x").pathname)));
    if (!path.startsWith(dist)) throw new Error("outside");
    if ((await stat(path)).isDirectory()) path = join(path, "index.html");
    response.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
    response.end(await readFile(path));
  } catch {
    response.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" });
const failures = [];
for (const [locale, query, expected] of cases) {
  const page = await (await browser.newContext({ locale })).newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/explore/?q=${encodeURIComponent(query)}`);
  const found = await page.waitForFunction((text) => document.querySelector("#explore-result")?.textContent?.includes(text), expected, { timeout: 20000 }).then(() => true, () => false);
  const shown = (await page.locator("#explore-result").innerText()).replace(/\s+/g, " ").slice(0, 100);
  if (!found || errors.length) failures.push(`${locale} "${query}": expected "${expected}", got "${shown}"${errors.length ? `; page errors: ${errors.join("; ")}` : ""}`);
  await page.context().close();
}
await browser.close();
server.close();
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`Explore: ${cases.length} questions answered.`);
