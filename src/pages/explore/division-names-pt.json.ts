// Portuguese names of states and provinces outside Brazil ("Nova Iorque", "Baviera"), where they differ from the name the
// data gives: the Explore search fetches this list only when a query is not a country or a Brazilian state.
import { administrativeDivisions } from "@getpanorama/data/global/divisions";
import { getDivisionName } from "@getpanorama/data/global/names";

const fold = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’\-]/g, " ").replace(/\s+/g, " ").trim();

export async function GET() {
  const rows: [string, string][] = [];
  for (const division of administrativeDivisions) {
    if (division.countryCode === "BR") continue;
    const name = await getDivisionName(division.code, "pt-BR");
    if (name && fold(name) !== fold(division.name)) rows.push([name, division.code]);
  }
  return new Response(JSON.stringify(rows), { headers: { "content-type": "application/json" } });
}
