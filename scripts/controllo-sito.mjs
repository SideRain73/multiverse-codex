// Controllo del sito compilato (_site/), prima della pubblicazione.
//
// Cerca:
//   - residui che non devono arrivare ai giocatori (note per il DM, marcatori interni, formattazione non risolta);
//   - link interni verso pagine o sezioni che non esistono.
// Se trova qualcosa esce con errore: su GitHub Actions il sito non viene pubblicato.
//
// Uso:  npm run controllo   (dopo npm run build)
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const RADICE = "_site";
const PREFISSO = "/multiverse-codex/";

// Testi vietati, cercati così come sono
const VIETATI = [
  "[[", "{%", "{{", "**", "sistema.testo",
  "DM ONLY", "DM LAYER", "SDB-", "CV-", "FL-", "Gestione Animali", "Potenza stimata", "Valutazione finale",
  "Precisazioni per il DM", "Note per il Dungeon Master", "da confermare dal DM",
  "QP doppi", "minimo 100", "mai sotto 100", "arrotondata per difetto",
  "UNIVERSAL_SCHEMA", "RULEBOOK", "GLOSSARIO_", "Changelog",
  "sessione dedicata", "sessioni dedicate",
];
// Parole vietate che sarebbero uno spoiler già solo a scriverle qui: si confronta l'impronta SHA-256
// della parola in minuscolo. Per aggiungerne una:
//   node -e "console.log(require('crypto').createHash('sha256').update('parola').digest('hex'))"
const IMPRONTE_VIETATE = new Set([
  "e739d7ed229a0cf0b7866dff9992f69f2a373f186d411496c17cee2f1a94cc57",
]);

if (!existsSync(RADICE)) { console.error("Manca _site/: lancia prima npm run build."); process.exit(1); }

const pagine = [];
(function giro(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (f !== "pagefind") giro(p); }
    else if (p.endsWith(".html")) pagine.push(p);
  }
})(RADICE);

const idDi = new Map();
const ids = (f) => {
  if (!idDi.has(f)) idDi.set(f, new Set([...readFileSync(f, "utf8").matchAll(/id="([^"]+)"/g)].map((m) => m[1])));
  return idDi.get(f);
};
const soloTesto = (h) => h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
const impronta = (s) => createHash("sha256").update(s).digest("hex");

let problemi = 0;
const segnala = (tipo, f, dettaglio) => { console.log(`${tipo.padEnd(8)} ${f.replace(/\\/g, "/")}  ${dettaglio}`); problemi++; };

for (const f of pagine) {
  const h = readFileSync(f, "utf8");
  // I rimandi degli indirizzi vecchi sono paginette tecniche: solo i link
  const t = soloTesto(h);
  for (const v of VIETATI) {
    const i = t.indexOf(v);
    if (i >= 0) segnala("RESIDUO", f, `«${v}» in: …${t.slice(Math.max(0, i - 60), i + 40).replace(/\s+/g, " ")}…`);
  }
  for (const parola of new Set(t.toLowerCase().match(/\p{L}+/gu) || [])) {
    if (IMPRONTE_VIETATE.has(impronta(parola))) segnala("SPOILER", f, "contiene una parola vietata (vedi IMPRONTE_VIETATE)");
  }
  for (const m of h.matchAll(/href="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:)/.test(u)) continue;
    const [percorso, ancora] = u.split("#");
    let file;
    if (!percorso) file = f;
    else {
      if (!percorso.startsWith(PREFISSO)) { if (percorso.startsWith("/")) segnala("PREFISSO", f, u); continue; }
      const rel = percorso.slice(PREFISSO.length);
      file = join(RADICE, rel);
      if (!rel || rel.endsWith("/")) file = join(file, "index.html");
    }
    if (!existsSync(file)) { segnala("PAGINA", f, u); continue; }
    if (ancora && file.endsWith(".html") && !ids(file).has(decodeURIComponent(ancora))) segnala("ANCORA", f, u);
  }
}

console.log(`\nControllate ${pagine.length} pagine: ${problemi ? `${problemi} problemi` : "nessun problema"}.`);
process.exit(problemi ? 1 : 0);
