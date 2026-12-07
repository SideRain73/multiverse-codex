// Legge le schede degli oggetti in fonti/oggetti/ (già ripulite da
// scripts/prepara-fonti.mjs) e le ripulisce di nuovo per sicurezza.
// Per aggiungere o aggiornare un oggetto: metti la scheda in fonti-originali/oggetti/ e lancia `npm run fonti`.
//
// Ogni scheda comincia così:
//   # Nome dell'oggetto
//   *Oggetto meraviglioso, molto raro (richiede sintonia da parte di un bardo)*
// Da quella riga si ricavano categoria, rarità e sintonia: non servono altri elenchi.
import { readFileSync, readdirSync } from "node:fs";
import { pulisciOggetto } from "../../scripts/pulizia.mjs";
import { schedaDaTipo } from "../../scripts/schede-oggetti.mjs";

const slug = (s) => String(s)
  .normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default function () {
  return readdirSync("fonti/oggetti")
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { titolo, tipo, corpo } = pulisciOggetto(readFileSync(`fonti/oggetti/${file}`, "utf8"));
      const scheda = schedaDaTipo(tipo);
      if (!tipo) console.warn(`[oggetti] ${file}: manca la riga del tipo (es. *Oggetto meraviglioso, raro*)`);
      else if (scheda.rarita === "Da classificare") console.warn(`[oggetti] ${file}: rarità non riconosciuta in «${tipo}»`);
      return { file, titolo, tipo, corpo, ...scheda, slug: slug(titolo) };
    })
    .sort((a, b) => a.titolo.localeCompare(b.titolo, "it"));
}
