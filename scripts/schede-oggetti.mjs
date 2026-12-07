// Scheda di un oggetto ricavata dalla riga del tipo, es.
//   «Oggetto meraviglioso, molto raro (richiede sintonia da parte di un bardo)»
// Usato da src/_data/oggetti.js e da eleventy.config.js.

// In ordine: «molto raro» prima di «raro», «non comune» prima di «comune»
export const RARITA = [
  ["Artefatto", /\bartefatt[oi]\b/i],
  ["Leggendario", /\bleggendari[oa]\b/i],
  ["Molto raro", /\bmolto rar[oa]\b/i],
  ["Raro", /\brar[oa]\b/i],
  ["Non comune", /\bnon comune\b/i],
  ["Comune", /\bcomune\b/i],
];
export const ORDINE_RARITA = ["Comune", "Non comune", "Raro", "Molto raro", "Leggendario", "Artefatto", "Da classificare"];

const maiuscola = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Dalla riga del tipo: { categoria, rarita, sintonia: "Sì"|"No", requisito } */
export function schedaDaTipo(tipo) {
  const t = String(tipo || "");
  const rarita = (RARITA.find(([, re]) => re.test(t)) || ["Da classificare"])[0];
  // Categoria: la parte prima della prima virgola o parentesi, senza la rarità («Bastone leggendario» → «Bastone»)
  let categoria = t.split(/[,(]/)[0].trim();
  for (const [, re] of RARITA) categoria = categoria.replace(re, "").trim();
  categoria = maiuscola(categoria || "Oggetto");
  let sintonia = "No", requisito = "";
  if (/non richiede sintonia/i.test(t)) sintonia = "No";
  else {
    const m = t.match(/richiede sintonia\s*(?:da parte di|con)?\s*([^)]*)/i);
    if (m) { sintonia = "Sì"; requisito = m[1].replace(/[.)\s]+$/, "").trim(); }
  }
  return { categoria, rarita, sintonia, requisito };
}
