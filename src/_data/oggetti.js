// Legge le schede degli oggetti in fonti/oggetti/ (già ripulite da
// scripts/prepara-fonti.mjs) e le ripulisce di nuovo per sicurezza.
// Per aggiornare un oggetto: metti la scheda in fonti-originali/oggetti/ e lancia `npm run fonti`.
import { readFileSync, readdirSync } from "node:fs";
import { pulisciOggetto } from "../../scripts/pulizia.mjs";

const slug = (s) => String(s)
  .normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const RARITA = {
  "Pipa_dell_allucinazione_iridescente.md": "Molto raro",
  "Sandevistan_Motore_della_Distorsione_Temporale.md": "Molto raro",
  "Maschera_delle_Identita_Incompiute.md": "Molto raro",
  "Mantello_dei_Mille_Silenzi.md": "Molto raro",
  "Viola_delle_Emozioni_Recise.md": "Molto raro",
  "Bastone_del_Furore_del_Focolare_Divino.md": "Leggendario",
  "Anelli_della_Gravita_Discordante.md": "Leggendario",
  "Astrolabio_delle_Possibilita_Spezzate.md": "Leggendario",
};

export default function () {
  return readdirSync("fonti/oggetti")
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { titolo, tipo, corpo } = pulisciOggetto(readFileSync(`fonti/oggetti/${file}`, "utf8"));
      return { file, titolo, tipo, corpo, rarita: RARITA[file] || "Da classificare", slug: slug(titolo) };
    })
    .sort((a, b) => a.titolo.localeCompare(b.titolo, "it"));
}
