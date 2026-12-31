// Portuguese names the data gives for states and provinces outside Brazil ("Nova Iorque", "Baviera") and for their
// capitals ("Munique", "Nápoles"), where they differ from the names the data uses: the Explore search fetches this only
// when a query is not a country or a Brazilian state. A capital is linked to its city only when the state has one seat.
import { administrativeDivisions } from "@getpanorama/data/global/divisions";
import { getDivisionCapitalName, getDivisionName } from "@getpanorama/data/global/names";
import { loadCities } from "@getpanorama/data/global/cities/load";

const fold = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’\-]/g, " ").replace(/\s+/g, " ").trim();

export async function GET() {
  const divisions: [string, string][] = [];
  const places: [string, string, string, string][] = []; // Portuguese name, place, the name the data uses, state
  for (const division of administrativeDivisions) {
    if (division.countryCode === "BR") continue;
    const name = await getDivisionName(division.code, "pt-BR");
    if (name && fold(name) !== fold(division.name)) divisions.push([name, division.code]);
    const [capital, english] = await Promise.all([getDivisionCapitalName(division.code, "pt-BR"), getDivisionCapitalName(division.code, "en")]);
    if (!capital || !english || fold(capital) === fold(english)) continue;
    // National capitals are left out: their name already opens the country ("Londres").
    const seats = (await loadCities(division.countryCode)).filter((place) => place.administrativeCodes.level1 === division.admin1Code && /^PPL(A|C)$/.test(place.featureCode));
    const named = seats.filter((place) => [place.name, place.asciiName].some((label) => fold(label) === fold(english)));
    const seat = named.length === 1 ? named[0] : seats.length === 1 ? seats[0] : undefined;
    if (seat && seat.featureCode === "PPLA") places.push([capital, `place:${division.countryCode}:${seat.sourceId}`, seat.name, division.code]);
  }
  return new Response(JSON.stringify({ divisions, places }), { headers: { "content-type": "application/json" } });
}
