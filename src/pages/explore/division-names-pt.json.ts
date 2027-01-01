// Portuguese names the data gives for states and provinces outside Brazil ("Nova Iorque", "Baviera") and for their
// capitals ("Munique", "Nápoles"), where they differ from the names the data uses: the Explore search fetches this only
// when a query is not a country or a Brazilian state. A capital is linked to its city only when the state has one seat.
import { administrativeDivisions } from "@getpanorama/data/global/divisions";
import { getDivisionCapitalName, getDivisionName } from "@getpanorama/data/global/names";
import { loadCities } from "@getpanorama/data/global/cities/load";
import { countries, getCountry } from "@getpanorama/data/global/countries";

const fold = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’\-]/g, " ").replace(/\s+/g, " ").trim();

export async function GET() {
  const divisions: ([string, string] | [string, string, 1])[] = [];
  const places: [string, string, string, string][] = []; // Portuguese name, place, the name the data uses, state
  // Local names of those capitals in a few common languages ("München", "Milano", "Sevilla"), same shape: found, not shown.
  const local: [string, string, string, string][] = [];
  // A state's namesake city ("New York" state, "New York City"): its largest place named like it, for both to be offered.
  const namesakes: [string, string, string][] = []; // state, place, the place's name
  for (const division of administrativeDivisions) {
    if (division.countryCode === "BR") continue;
    const name = await getDivisionName(division.code, "pt-BR");
    // The third field marks a name English writes the same way ("Cusco"): it finds the state without making the page Portuguese.
    if (name && fold(name) !== fold(division.name)) {
      // English writes it the same way as the state's name or its capital's ("Cusco").
      const english = [await getDivisionName(division.code, "en"), await getDivisionCapitalName(division.code, "en")];
      divisions.push(english.some((label) => label && fold(label) === fold(name)) ? [name, division.code, 1] : [name, division.code]);
    }
    const inside = (await loadCities(division.countryCode)).filter((place) => place.administrativeCodes.level1 === division.admin1Code && place.featureCode !== "PPLX");
    const biggest = inside.reduce<(typeof inside)[number] | undefined>((best, place) => (place.population ?? 0) > (best?.population ?? 0) ? place : best, undefined);
    if (biggest && (biggest.population ?? 0) >= 100_000 && [fold(division.name), `${fold(division.name)} city`].includes(fold(biggest.name))) namesakes.push([division.code, `place:${division.countryCode}:${biggest.sourceId}`, biggest.name]);
    const [capital, english] = await Promise.all([getDivisionCapitalName(division.code, "pt-BR"), getDivisionCapitalName(division.code, "en")]);
    if (!english) continue;
    // National capitals are left out: their name already opens the country ("Londres").
    const seats = (await loadCities(division.countryCode)).filter((place) => place.administrativeCodes.level1 === division.admin1Code && /^PPL(A|C)$/.test(place.featureCode));
    const named = seats.filter((place) => [place.name, place.asciiName].some((label) => fold(label) === fold(english)));
    const seat = named.length === 1 ? named[0] : seats.length === 1 ? seats[0] : undefined;
    if (!seat || seat.featureCode !== "PPLA") continue;
    const id = `place:${division.countryCode}:${seat.sourceId}`;
    if (capital && fold(capital) !== fold(english)) places.push([capital, id, seat.name, division.code]);
    const known = new Set([fold(english), fold(seat.name), fold(seat.asciiName), capital ? fold(capital) : ""]);
    // Only the languages spoken there: "München" in Germany, "Milano" in Italy, not every exonym.
    const spoken = new Set((getCountry(division.countryCode)?.languages ?? []).map((tag) => tag.split("-")[0].toLowerCase()));
    for (const language of ["de", "it", "es", "fr", "nl"].filter((tag) => spoken.has(tag))) {
      const other = await getDivisionCapitalName(division.code, language);
      if (other && !known.has(fold(other))) { known.add(fold(other)); local.push([other, id, seat.name, division.code]); }
    }
  }
  // The world's large cities (500,000 people or more, outside Brazil), so "Los Angeles" or "Sevilla" is found without
  // its country: [name the data uses, place].
  const big: [string, string][] = [];
  for (const country of countries) {
    if (country.codes.iso2 === "BR") continue;
    for (const place of await loadCities(country.codes.iso2)) {
      if ((place.population ?? 0) >= 500_000 && place.featureCode !== "PPLX") big.push([place.name, `place:${country.codes.iso2}:${place.sourceId}`]);
    }
  }
  return new Response(JSON.stringify({ divisions, places, local, namesakes, big }), { headers: { "content-type": "application/json" } });
}
