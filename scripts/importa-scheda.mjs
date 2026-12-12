// Importa la scheda m+nd (file HTML esportato, con le pagine impacchettate)
// e la trasforma in pagine statiche per il wiki.
//
//   node scripts/importa-scheda.mjs "percorso/Scheda m+nd v4.html"
//
// Scrive:
//   src/_includes/scheda-mnd.html      le pagine A4, già compilate dai modelli
//   src/assets/css/scheda-mnd.css      gli stili di ogni pagina, limitati alla scheda
//   src/assets/fonts/…                 Archivo Narrow e Spectral (OFL)
//
// Da rilanciare quando la scheda cambia versione.
import { readFileSync, writeFileSync } from "node:fs";
import zlib from "node:zlib";

const sorgente = process.argv[2];
if (!sorgente) { console.error("Uso: node scripts/importa-scheda.mjs <scheda.html>"); process.exit(1); }

// Pagine escluse dal wiki: il path dell'Evocatore è ancora in sviluppo
const ESCLUSE = new Set(["9-E"]);

const tagScript = (html, tipo) => {
  const m = html.match(new RegExp(`<script type="__bundler/${tipo}">([\\s\\S]*?)</script>`));
  return m ? JSON.parse(m[1].trim()) : null;
};
const decodifica = (voce) => {
  let b = Buffer.from(voce.data, "base64");
  if (voce.compressed) b = zlib.gunzipSync(b);
  return b;
};

const radice = readFileSync(sorgente, "utf8");
const manifesto = tagScript(radice, "manifest");
const ordine = tagScript(radice, "page_order");
if (!manifesto || !ordine) throw new Error("File non riconosciuto: mancano manifest o page_order");

// ---------- Mini-motore dei modelli (sc-for, sc-if, {{ }}) ----------
const valore = (espr, ambito) => {
  espr = espr.trim();
  if (espr === "false") return false;
  if (espr === "true") return true;
  return espr.split(".").reduce((o, k) => (o == null ? undefined : o[k]), ambito);
};
const interpola = (s, ambito) => s.replace(/\{\{([^}]+)\}\}/g, (m, e) => {
  const v = valore(e, ambito);
  if (v === undefined) throw new Error(`Valore sconosciuto nel modello: ${e}`);
  return String(v);
});
// Trova il tag di chiusura che corrisponde, contando gli annidamenti
const chiusura = (s, nome, da) => {
  const re = new RegExp(`<(/?)${nome}\\b[^>]*>`, "g");
  re.lastIndex = da;
  let prof = 1, m;
  while ((m = re.exec(s))) {
    prof += m[1] ? -1 : 1;
    if (prof === 0) return { inizio: m.index, fine: re.lastIndex };
  }
  throw new Error(`<${nome}> non chiuso`);
};
const rendi = (s, ambito) => {
  let out = "", i = 0;
  const apre = /<sc-(for|if)\b([^>]*)>/g;
  let m;
  while ((m = apre.exec(s))) {
    out += interpola(s.slice(i, m.index), ambito);
    const nome = `sc-${m[1]}`;
    const c = chiusura(s, nome, apre.lastIndex);
    const dentro = s.slice(apre.lastIndex, c.inizio);
    const attr = Object.fromEntries([...m[2].matchAll(/([\w-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
    if (m[1] === "for") {
      const lista = valore(attr.list.replace(/^\{\{|\}\}$/g, ""), ambito);
      for (const el of lista) out += rendi(dentro, { ...ambito, [attr.as]: el });
    } else if (valore(attr.value.replace(/^\{\{|\}\}$/g, ""), ambito)) {
      out += rendi(dentro, ambito);
    }
    i = c.fine;
    apre.lastIndex = c.fine;
  }
  return out + interpola(s.slice(i), ambito);
};

// renderVals() del componente di pagina, eseguito con una base vuota
const valoriPagina = (html) => {
  const m = html.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return {};
  const Classe = new Function("DCLogic", `${m[1]}\nreturn Component;`)(class {});
  return new Classe().renderVals();
};

// ---------- CSS limitato alla scheda ----------
const limitaCss = (css, ambito) => css
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .split("}")
  .map((r) => r.trim())
  .filter(Boolean)
  .map((r) => {
    const [sel, decl] = r.split("{");
    const selettori = sel.split(",").map((x) => x.trim()).map((x) => {
      if (x === "body") return ambito;
      if (x === "*") return `${ambito} *`;
      return `${ambito} ${x}`;
    });
    return `${selettori.join(",")}{${decl.trim().replace(/\s*\n\s*/g, "")}}`;
  })
  .join("\n");

// ---------- Caratteri ----------
const CARATTERI = [
  { famiglia: "Archivo Narrow", peso: "400 700", file: "archivo-narrow-latin-wght-normal.woff2" },
  { famiglia: "Spectral", peso: "500", file: "spectral-latin-500-normal.woff2" },
  { famiglia: "Spectral", peso: "600", file: "spectral-latin-600-normal.woff2" },
];
const caratteriTrovati = new Map();

const pagine = [];
const stili = [];
for (const id of ordine) {
  const html = decodifica(manifesto[id]).toString("utf8");
  const man = tagScript(html, "manifest");
  const tpl = tagScript(html, "template");

  // Blocchi @font-face latini: ricava i file dei caratteri
  for (const ff of tpl.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
    const corpo = ff[1];
    if (!/unicode-range:\s*U\+0000-00FF/.test(corpo)) continue;
    const fam = corpo.match(/font-family:\s*'([^']+)'/)[1];
    const peso = corpo.match(/font-weight:\s*(\d+)/)[1];
    const uuid = corpo.match(/src:\s*url\("([0-9a-f-]{36})"\)/);
    if (!uuid || !man[uuid[1]]) continue;
    const car = CARATTERI.find((c) => c.famiglia === fam && (c.peso === peso || (c.peso.includes(" ") && fam === "Archivo Narrow")));
    if (car) caratteriTrovati.set(car.file, decodifica(man[uuid[1]]));
  }

  const corpo = tpl.slice(tpl.indexOf("</helmet>") + "</helmet>".length, tpl.indexOf("</x-dc>"));
  const css = [...tpl.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).filter((s) => !s.includes("@font-face")).join("\n");
  const html2 = rendi(corpo, valoriPagina(tpl))
    .replace(/<(\/?)sc-raw-(\w+)/g, "<$1$2")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\n\s*\n/g, "\n")
    .trim();
  if (/\{\{|\{%|<sc-/.test(html2)) throw new Error(`Modello non risolto nella pagina ${id}`);

  const num = html2.match(/<div class="ttl"><b>([^<]+)<\/b>([^<]+)<\/div>/);
  const pagina = { num: num[1], titolo: num[2].trim() };
  if (ESCLUSE.has(pagina.num)) { console.log(`esclusa: ${pagina.num} ${pagina.titolo}`); continue; }
  const chiave = `p${pagina.num.toLowerCase().replace(/[^a-z0-9]/g, "")}`;
  pagine.push(`<section class="scheda-foglio" data-foglio="${pagina.num}" data-titolo="${pagina.titolo.replace(/"/g, "&quot;")}" aria-label="Pagina ${pagina.num} · ${pagina.titolo.replace(/"/g, "&quot;")}">\n<div class="scheda-scala">\n${html2}\n</div>\n</section>`);
  stili.push(limitaCss(css, `.scheda-mnd [data-foglio="${pagina.num}"]`));
  console.log(`pagina ${pagina.num}: ${pagina.titolo}`);
}

for (const c of CARATTERI) {
  if (!caratteriTrovati.has(c.file)) throw new Error(`Carattere non trovato: ${c.famiglia} ${c.peso}`);
  writeFileSync(`src/assets/fonts/${c.file}`, caratteriTrovati.get(c.file));
}
const fontFace = CARATTERI.map((c) => `@font-face{font-family:'${c.famiglia}';font-style:normal;font-weight:${c.peso};font-display:swap;src:url("../fonts/${c.file}") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}`).join("\n");

const avviso = "File generato da scripts/importa-scheda.mjs: non modificarlo a mano.";
writeFileSync("src/_includes/scheda-mnd.html", `<!-- ${avviso} -->\n${pagine.join("\n")}\n`);
// Azzera gli stili del wiki (tabelle, paragrafi) dentro la scheda: le regole delle pagine, più specifiche, vincono comunque
const azzera = ".scheda-mnd :is(table,th,td,tr,p){margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;width:auto;line-height:inherit;text-align:inherit;vertical-align:baseline}\n.scheda-mnd table{border-collapse:collapse}";
writeFileSync("src/assets/css/scheda-mnd.css", `/* ${avviso} */\n${fontFace}\n${azzera}\n${stili.join("\n")}\n`);
console.log(`Scritte ${pagine.length} pagine.`);
