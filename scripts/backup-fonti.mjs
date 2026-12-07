// Copia di sicurezza di fonti-originali/.
//
// fonti-originali/ contiene le schede complete (con le parti per il DM): git la ignora
// di proposito, quindi non finisce su GitHub. Questo script ne salva una copia datata
// in una cartella privata, solo quando qualcosa è cambiato rispetto all'ultima copia.
//
// Destinazione, in ordine:
//   1. la variabile d'ambiente CODEX_BACKUP_DIR, se impostata;
//   2. altrimenti la cartella «Backup Codex del Multiverso» dentro OneDrive.
// Tiene le ultime COPIE_DA_TENERE copie e cancella solo quelle più vecchie create da lui.
//
// Parte da solo con `npm run fonti` e `npm run build`. Su GitHub Actions non c'è
// fonti-originali/, quindi non fa nulla.
import { existsSync, mkdirSync, readdirSync, readFileSync, cpSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

const ORIG = "fonti-originali";
const PREFISSO = "fonti-originali-";
const COPIE_DA_TENERE = 30;

if (!existsSync(ORIG)) process.exit(0);

const base = process.env.CODEX_BACKUP_DIR
  || (process.env.OneDrive ? path.join(process.env.OneDrive, "Backup Codex del Multiverso") : "");
if (!base) {
  console.warn("[backup] Nessuna destinazione: imposta la variabile CODEX_BACKUP_DIR. Copia non salvata.");
  process.exit(0);
}

// Impronta del contenuto: percorsi e testi di tutti i file
const tutti = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? tutti(p) : [p];
});
const file = tutti(ORIG).sort();
const hash = createHash("sha256");
for (const f of file) { hash.update(f.replace(/\\/g, "/")); hash.update(readFileSync(f)); }
const impronta = hash.digest("hex");

try {
  mkdirSync(base, { recursive: true });
  const segno = path.join(base, "ultima-impronta.txt");
  if (existsSync(segno) && readFileSync(segno, "utf8").trim() === impronta) {
    console.log("[backup] Fonti originali invariate dall'ultima copia.");
    process.exit(0);
  }
  const ora = new Date();
  const z = (n) => String(n).padStart(2, "0");
  const nome = `${PREFISSO}${ora.getFullYear()}-${z(ora.getMonth() + 1)}-${z(ora.getDate())}_${z(ora.getHours())}${z(ora.getMinutes())}${z(ora.getSeconds())}`;
  cpSync(ORIG, path.join(base, nome), { recursive: true });
  writeFileSync(segno, impronta + "\n");
  const copie = readdirSync(base).filter((n) => n.startsWith(PREFISSO)).sort();
  for (const vecchia of copie.slice(0, -COPIE_DA_TENERE)) rmSync(path.join(base, vecchia), { recursive: true, force: true });
  console.log(`[backup] ${file.length} file salvati in «${nome}» (${Math.min(copie.length, COPIE_DA_TENERE)} copie conservate).`);
} catch (e) {
  // Un backup fallito non deve bloccare la build: lo segnala e basta
  console.warn(`[backup] Copia non riuscita: ${e.message}`);
}
