// Prepara le fonti per il repository pubblico.
//
// Le schede originali (con le parti per il DM) stanno in fonti-originali/,
// che git ignora. Questo script le ripulisce e scrive in fonti/ solo la
// versione per i giocatori: è l'unica che finisce su GitHub.
//
// Uso:  npm run fonti
//   1. metti le schede nuove o aggiornate in fonti-originali/ (o fonti-originali/oggetti/)
//   2. lancia lo script
//   3. controlla e committa fonti/
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { pulisciOggetto, componiOggetto, pulisciIncantesimi } from "./pulizia.mjs";

const ORIG = "fonti-originali";
const DEST = "fonti";

if (!existsSync(ORIG)) {
  console.error(`Manca la cartella ${ORIG}/: mettici le schede originali e riprova.`);
  process.exit(1);
}

mkdirSync(`${DEST}/oggetti`, { recursive: true });

const incantesimi = `${ORIG}/INCANTESIMI_HOMEBREW_50.md`;
if (existsSync(incantesimi)) {
  writeFileSync(`${DEST}/INCANTESIMI_HOMEBREW_50.md`, pulisciIncantesimi(readFileSync(incantesimi, "utf8")));
  console.log("incantesimi: ok");
}

if (existsSync(`${ORIG}/oggetti`)) {
  const originali = readdirSync(`${ORIG}/oggetti`).filter((f) => f.endsWith(".md"));
  // Un oggetto tolto dagli originali sparisce anche da fonti/
  for (const f of readdirSync(`${DEST}/oggetti`)) {
    if (f.endsWith(".md") && !originali.includes(f)) { rmSync(`${DEST}/oggetti/${f}`); console.log(`rimosso: ${f}`); }
  }
  for (const f of originali) {
    const pulito = pulisciOggetto(readFileSync(`${ORIG}/oggetti/${f}`, "utf8"));
    writeFileSync(`${DEST}/oggetti/${f}`, componiOggetto(pulito));
    console.log(`oggetto: ${f}`);
  }
}
