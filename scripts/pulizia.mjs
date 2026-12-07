// Regole di pulizia delle fonti: tolgono tutto ciò che è per il DM.
// Usate da scripts/prepara-fonti.mjs (prima del commit) e dai loader di
// src/_data (a ogni build, come seconda rete di sicurezza).

const SEZIONI_DM_OGGETTI = /Precisazioni per il|Note per il Dungeon|Valutazione|Nota di bilanciamento|Nota per il DM|Changelog/i;
const RIGHE_DM_OGGETTI = /Potenza stimata|Valutazione indicativa|^\*?\*?Sistema:|^\*?\*?Versione:|^\*Nota per il DM|Obiettivo di potenza/i;
// Rimandi ai file di progetto, es. «(UNIVERSAL_SCHEMA §3.4)»: per i giocatori non significano nulla
const RIMANDI_PROGETTO = /\s*\([A-Z][A-Z_]+(?:\s+v[\d.]+)?\s+§[^)]*\)/g;

/** Scheda di un oggetto → { titolo, tipo, corpo } senza le parti per il DM. */
export function pulisciOggetto(testo) {
  const righe = testo.replace(/\r\n/g, "\n").split("\n");
  const titolo = (righe.find((r) => r.startsWith("# ")) || "").replace(/^# /, "").trim();
  const out = [];
  let tipo = "";
  let salta = 0; // livello del titolo della sezione esclusa (0 = nessuna)
  let primaSezione = true;
  let numero = 0; // rinumera le sezioni "## N." dopo aver tolto quelle per il DM

  for (let r of righe) {
    if (r.startsWith("# ")) continue;
    const h = r.match(/^(#{2,6}) (.+)$/);
    if (h) {
      const livello = h[1].length;
      if (salta && livello <= salta) salta = 0;
      if (!salta && SEZIONI_DM_OGGETTI.test(h[2])) { salta = livello; continue; }
      primaSezione = false;
      if (!salta && livello === 2 && /^\d+\.\s/.test(h[2])) {
        r = `## ${++numero}. ${h[2].replace(/^\d+\.\s+/, "")}`;
      }
    }
    if (salta) continue;
    if (RIGHE_DM_OGGETTI.test(r.trim())) continue;
    // Riga del tipo (prima della prima sezione): diventa il sottotitolo
    // È la prima riga in corsivo o grassetto che nomina una rarità (rara/raro, leggendario, comune, artefatto)
    if (primaSezione && !tipo && /^[*_]{1,2}[^*_«»]/.test(r.trim()) &&/\b(rar[oa]|leggendari[oa]|comune|artefatto)\b/i.test(r)) {
      tipo = r.replace(/[*_]/g, "").trim();
      continue;
    }
    out.push(r.replace(RIMANDI_PROGETTO, ""));
  }

  const corpo = out.join("\n")
    .replace(/(\n\s*-{3,}\s*)+$/s, "")
    .replace(/^\s*(-{3,}\s*\n)+/s, "")
    .trim();
  return { titolo, tipo, corpo };
}

/** Riscrive la scheda pulita in un formato che pulisciOggetto rilegge uguale. */
export function componiOggetto({ titolo, tipo, corpo }) {
  return `# ${titolo}\n\n${tipo ? `*${tipo}*\n\n` : ""}${corpo}\n`;
}

/** File degli incantesimi: toglie versione, appendice sui governor e changelog. */
export function pulisciIncantesimi(testo) {
  const righe = testo.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let salta = false;
  for (const r of righe) {
    if (/^## /.test(r)) salta = /^## (APPENDICE B|CHANGELOG)/i.test(r);
    if (/^# /.test(r)) salta = false;
    if (salta) continue;
    if (/^\*\*Versione:\*\*/.test(r.trim())) continue;
    out.push(r.replace(RIMANDI_PROGETTO, ""));
  }
  return out.join("\n").replace(/(\n\s*-{3,}\s*)+$/s, "").trim() + "\n";
}
