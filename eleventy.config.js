import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import markdownItAttrs from "markdown-it-attrs";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { ORDINE_RARITA } from "./scripts/schede-oggetti.mjs";
import sistema from "./src/_data/sistema.js";

const PREFISSO = "/multiverse-codex";
const FILE_INDIRIZZI = "indirizzi.json";

const glossario = JSON.parse(readFileSync("src/_data/glossario.json", "utf8"));

// Indice dei termini del glossario: chiave in minuscolo → id della voce
const indiceTermini = new Map();
for (const sezione of glossario.sezioni) {
  for (const voce of sezione.voci) {
    for (const chiave of [voce.termine, ...(voce.alias || [])]) {
      indiceTermini.set(chiave.toLowerCase(), voce.id);
    }
  }
}

const slug = (s) => String(s)
  .normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/<[^>]+>/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Sticker decorativi (alt vuoto: non aggiungono informazioni). Le mascotte
// "wrech-*" sono più grandi delle icone generiche (scudo, spade, orco).
const sticker = (nome, classe = "") => {
  const lato = nome.startsWith("wrech-") ? 240 : 112;
  return `<img class="sticker ${nome.startsWith("wrech-") ? "sticker-mascotte" : "sticker-icona"}${classe ? " " + classe : ""}" src="/assets/sticker/${nome}.png" alt="" width="${lato}" height="${lato}" loading="lazy" decoding="async">`;
};

const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  let libreriaMd = null;
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ html: true, typographer: false });
    md.use(markdownItAttrs, { allowedAttributes: ["id", "class"] });
    // ID automatici sui titoli (per l'indice della pagina e i link condivisibili)
    md.core.ruler.push("id_titoli", (state) => {
      const usati = new Set();
      const t = state.tokens;
      for (let i = 0; i < t.length; i++) {
        if (t[i].type !== "heading_open" || t[i].attrGet("id")) continue;
        const testo = (t[i + 1].children || []).map((c) => c.content).join("");
        const base = slug(testo) || "sezione";
        let id = base, n = 2;
        while (usati.has(id)) id = `${base}-${n++}`;
        usati.add(id);
        t[i].attrSet("id", id);
      }
    });
    libreriaMd = md;
  });
  eleventyConfig.addFilter("renderMd", (s) => (libreriaMd ? libreriaMd.renderInline(String(s)) : s));
  eleventyConfig.addFilter("renderMdBlock", (s) => (libreriaMd ? libreriaMd.render(String(s)) : s));

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // [[Termine]] o [[Termine|testo mostrato]] → link al glossario con anteprima
  eleventyConfig.addPreprocessor("glossario", "md", (data, content) => {
    return content.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (intero, termine, testo) => {
      const id = indiceTermini.get(termine.trim().toLowerCase());
      if (!id) {
        console.warn(`[glossario] termine non trovato: "${termine}" in ${data.page.inputPath}`);
        return testo || termine;
      }
      return `<a class="gloss" href="/riferimento/glossario/#${id}" data-gloss="${id}">${escapeHtml(testo || termine)}</a>`;
    });
  });

  // Riquadro di un'abilità di classe
  eleventyConfig.addPairedShortcode("abilita", (contenuto, rango, nome, id, meta) => {
    const attrId = id ? ` id="${id}"` : "";
    return `\n<article class="abilita">\n<header class="abilita-testa"><span class="abilita-rango">${rango}</span><h3${attrId}>${nome}</h3></header>\n<p class="abilita-meta">${meta}</p>\n\n${contenuto.trim()}\n\n</article>\n`;
  });

  eleventyConfig.addShortcode("sticker", (nome, classe) => sticker(nome, classe));
  eleventyConfig.addFilter("sticker", (nome, classe) => sticker(nome, classe));

  // Sticker accanto ai titoli di sezione: front matter `stickerSezioni: { id-titolo: nome }`
  eleventyConfig.addFilter("stickerSezioni", (html, mappa) => {
    if (!mappa) return html;
    let out = String(html);
    for (const [id, nome] of Object.entries(mappa)) {
      const re = new RegExp(`(<h([23]) id="${id}"[^>]*>)([\\s\\S]*?)(</h\\2>)`);
      if (!re.test(out)) console.warn(`[sticker] titolo non trovato: #${id}`);
      out = out.replace(re, (m, apre, liv, testo, chiude) => `${apre}${testo} ${sticker(nome, "sticker-sezione")}${chiude}`);
    }
    return out;
  });

  // Riquadro "In sviluppo"
  eleventyConfig.addPairedShortcode("insviluppo", (contenuto, titolo) => {
    return `\n<aside class="riquadro riquadro-sviluppo">\n${sticker("wrech-dorme", "sticker-sviluppo")}\n<p class="riquadro-titolo">${titolo || "In sviluppo"}</p>\n\n${contenuto.trim()}\n\n</aside>\n`;
  });

  // Riquadro «In breve»: cos'è, come lo vive il personaggio, perché esiste.
  // In cima alla pagina o alla sezione, prima delle regole.
  eleventyConfig.addPairedShortcode("inbreve", (contenuto, titolo) => {
    return `\n<aside class="riquadro riquadro-breve" aria-label="In breve">\n<p class="riquadro-titolo">${titolo ? `In breve · ${titolo}` : "In breve"}</p>\n\n${contenuto.trim()}\n\n</aside>\n`;
  });

  // Riquadro di regola (es. Regola d'Oro)
  eleventyConfig.addPairedShortcode("riquadro", (contenuto, titolo) => {
    return `\n<aside class="riquadro">\n<p class="riquadro-titolo">${titolo}</p>\n\n${contenuto.trim()}\n\n</aside>\n`;
  });

  // Barra "Vai al rango": 20 ranghi divisi nelle 4 fasce
  eleventyConfig.addShortcode("vaialrango", (prefissoDato) => {
    // Senza argomenti Nunjucks passa una stringa vuota: il default va applicato qui
    const prefisso = typeof prefissoDato === "string" && prefissoDato ? prefissoDato : "rango-";
    const fasce = ["Eroe Asceso", "Divinità Minore", "Divinità Intermedia", "Divinità Maggiore"];
    const blocchi = fasce.map((nome, g) => {
      const link = [1, 2, 3, 4, 5].map((k) => {
        const n = g * 5 + k;
        return `<a href="#${prefisso}${n}d">${n}d</a>`;
      }).join("");
      return `<div class="fascia"><p class="fascia-nome">${nome}</p><div class="ranghi">${link}</div></div>`;
    }).join("\n");
    // «Il mio rango»: attenua le abilità oltre il rango scelto (app.js, salvato nel browser)
    const opzioni = Array.from({ length: 20 }, (_, i) => `<option value="${i + 1}">${i + 1}d</option>`).join("");
    const mioRango = `<div class="mio-rango" data-mio-rango hidden>\n<label for="mio-rango">Il mio rango</label>\n<select id="mio-rango"><option value="">Mostra tutto</option>${opzioni}</select>\n<p class="mio-rango-stato" role="status" data-mio-rango-stato></p>\n</div>`;
    return `\n\n<section class="vai-al-rango" aria-labelledby="vai-al-rango" data-pagefind-ignore>\n<h2 id="vai-al-rango">Vai al rango</h2>\n<p class="nota">Scegli un livello divino per leggere le abilità che sblocca, oppure imposta il tuo rango: le abilità che non hai ancora restano visibili ma attenuate.</p>\n${mioRango}\n<div class="fasce">\n${blocchi}\n</div>\n</section>\n\n`;
  });

  // ---------- Numeri del sistema (src/_data/sistema.js) ----------
  // Nel Glossario (JSON, non passa da Nunjucks) {{ sistema.testo.x }} si risolve con questo filtro
  const numeri = (s) => String(s).replace(/\{\{\s*sistema\.testo\.(\w+)\s*\}\}/g, (intero, k) => {
    if (!(k in sistema.testo)) { console.warn(`[sistema] valore sconosciuto: ${k}`); return intero; }
    return sistema.testo[k];
  });
  eleventyConfig.addFilter("numeri", numeri);

  // Tabelle generate dai numeri del sistema: {% tabellaSistema "nome" %}
  const tabellaMd = (intestazioni, righe) =>
    `\n\n<div class="tabella-scroll">\n\n| ${intestazioni.join(" | ")} |\n|${intestazioni.map(() => "---").join("|")}|\n` +
    righe.map((r) => `| ${r.join(" | ")} |`).join("\n") + `\n\n</div>\n\n`;
  const { calcoli: C, formato: F, parametri: PS } = sistema;
  const fascia = (f) => `${f.da}d – ${f.a}d`;
  const grassetto = (s, si) => (si ? `**${s}**` : s);
  const TABELLE = {
    "bd-gradi": () => tabellaMd(["Fascia nd", "Bd", "Grado di Divinità"], PS.fasce.map((f) => [fascia(f), F.segno(f.bd), f.grado])),
    "bd": () => tabellaMd(["Fascia nd", "Bd"], PS.fasce.map((f) => [fascia(f), `**${F.segno(f.bd)}**`])),
    "gradi": () => tabellaMd(["Fascia nd", "Grado di Divinità"], PS.fasce.map((f) => [fascia(f), `**${f.grado}**${f.nota ? ` (${f.nota})` : ""}`])),
    "qp": (col1 = "nd", col2 = "QP") => {
      // Grassetto sulle soglie che aprono una fascia e sul 20d
      const cella = (nd) => { const si = C.fasciaDi(nd).da === nd || nd === 20; return [grassetto(`${nd}d`, si), grassetto(F.migliaia(C.sogliaQP(nd)), si)]; };
      return tabellaMd([col1, col2, col1, col2], Array.from({ length: 10 }, (_, i) => [...cella(i + 1), ...cella(i + 11)]));
    },
    "fedeli": () => tabellaMd(["Categoria", "Fascia", "QP / azione"], PS.fedeli.map((f) => [f.categoria, f.fascia, F.migliaia(f.qp)])),
    "luoghi-sacri": () => tabellaMd(["Tipo luogo", "QP passivi / giorno"], PS.luoghiSacri.map((l) => [l.tipo, F.migliaia(l.qp)])),
    "caratteristiche": () => tabellaMd(["nd", "Cap", "nd", "Cap", "nd", "Cap", "nd", "Cap"],
      Array.from({ length: 5 }, (_, i) => [1, 6, 11, 16].flatMap((inizio) => [`${inizio + i}d`, String(C.caratteristicheMassime(inizio + i))]))),
    "overflow-mortali": (colonne = 3, titolo = "QP") => {
      const n = Number(colonne), perColonna = Math.ceil(9 / n);
      return tabellaMd(Array.from({ length: n }, () => ["Slot", titolo]).flat(),
        Array.from({ length: perColonna }, (_, r) => Array.from({ length: n }, (_, c) => {
          const s = c * perColonna + r + 1;
          return s <= 9 ? [String(s), F.migliaia(C.costoMortale(s))] : ["", ""];
        }).flat()));
    },
    "overflow-divini": () => {
      const ranghi = PS.overflow.divini.ranghiEsempio;
      return tabellaMd(["Slot", ...ranghi.map((nd) => `${nd}d`)],
        [9, 8, 7, 6, 5, 4, 3, 2, 1].map((s) => [String(s), ...ranghi.map((nd) => { const c = C.costoDivino(nd, s); return c ? F.migliaia(c) : "—"; })]));
    },
    "moltiplicatori": () => {
      const r = PS.ranghiEsempio, meta = Math.ceil(r.length / 2);
      const celle = (nd) => [`${nd}d`, `×${F.decimali(C.multPF(nd), 2)}`, `×${F.decimali(C.multDanno(nd), 2)}`];
      return tabellaMd(["nd", "Mult. PF", "Mult. danno", "nd", "Mult. PF", "Mult. danno"],
        Array.from({ length: meta }, (_, i) => [...celle(r[i]), ...(r[i + meta] ? celle(r[i + meta]) : ["", "", ""])]));
    },
    "moltiplicatori-fascia": () => {
      const intervallo = (fn, f) => `×${F.decimaliCorti(fn(f.da))} – ×${F.decimaliCorti(fn(f.a))}`;
      const c = PS.moltiplicatori.costante;
      return tabellaMd(["Grado di Divinità", "Range nd", "Mult. danno", "Mult. PF"], [
        ["Mortale", "lv 1–20", `×1 – ×${c}`, `×1 – ×${c}`],
        ...PS.fasce.map((f) => [f.grado, fascia(f), intervallo(C.multDanno, f), intervallo(C.multPF, f)]),
      ]);
    },
  };
  // ---------- Condizioni della 5e: anteprima al passaggio del mouse ----------
  // Nelle pagine delle regole la prima occorrenza di ogni condizione, per scheda d'abilità
  // o per sezione, diventa un link alla sua voce del Glossario (sezione «Condizioni»).
  const CONDIZIONI = [
    ["cond-accecato", "accecat[oaie]"], ["cond-affascinato", "affascinat[oaie]"], ["cond-afferrato", "afferrat[oaie]"],
    ["cond-assordato", "assordat[oaie]"], ["cond-avvelenato", "avvelenat[oaie]"], ["cond-esaurimento", "esaurimento"],
    ["cond-incapacitato", "incapacitat[oaie]"], ["cond-invisibile", "invisibil[ei]"], ["cond-paralizzato", "paralizzat[oaie]"],
    ["cond-pietrificato", "pietrificat[oaie]"], ["cond-privo-di-sensi", "priv[oaie] di sensi"], ["cond-prono", "pron[oaie]"],
    ["cond-spaventato", "spaventat[oaie]"], ["cond-stordito", "stordit[oaie]"], ["cond-trattenuto", "trattenut[oaie]"],
  ];
  const reCondizioni = new RegExp(`(?<![\\p{L}\\d-])(${CONDIZIONI.map(([, r]) => `(${r})`).join("|")})(?![\\p{L}\\d-])`, "giu");
  const AREE_CONDIZIONI = ["/classi-divine/", "/classi/", "/sistema/", "/sistemi/", "/iniziare/"];
  const SALTA = new Set(["a", "h1", "h2", "h3", "h4", "h5", "h6", "script", "style", "code", "em", "i", "nav", "button", "label", "select", "textarea", "summary", "aside"]);
  eleventyConfig.addTransform("condizioni", function (html) {
    const url = this.page.url || "";
    if (!this.page.outputPath || !String(this.page.outputPath).endsWith(".html")) return html;
    if (!AREE_CONDIZIONI.some((a) => url.startsWith(a))) return html;
    const inizio = html.indexOf("<main"), fine = html.indexOf("</main>");
    if (inizio < 0 || fine < 0) return html;
    let salta = 0, narrativa = false;
    let visti = new Set();
    const pezzi = html.slice(inizio, fine).split(/(<[^>]+>)/);
    for (let i = 0; i < pezzi.length; i++) {
      const p = pezzi[i];
      if (p.startsWith("<")) {
        const m = p.match(/^<(\/?)([a-zA-Z0-9]+)/);
        if (!m) continue;
        const nome = m[2].toLowerCase();
        if (!m[1] && /^(article|h2|h3|section)$/.test(nome)) visti = new Set();
        if (SALTA.has(nome) && !p.endsWith("/>")) salta += m[1] ? -1 : 1;
        // I paragrafi narrativi raccontano, non danno regole: niente link
        if (nome === "p") narrativa = !m[1] && /class="[^"]*narrativa/.test(p);
        continue;
      }
      if (salta > 0 || narrativa || !p.trim()) continue;
      pezzi[i] = p.replace(reCondizioni, (parola, ...gruppi) => {
        const k = gruppi.slice(1, CONDIZIONI.length + 1).findIndex((g) => g !== undefined);
        const id = CONDIZIONI[k][0];
        if (visti.has(id)) return parola;
        visti.add(id);
        return `<a class="gloss" href="${PREFISSO}/riferimento/glossario/#${id}" data-gloss="${id}">${parola}</a>`;
      });
    }
    return html.slice(0, inizio) + pezzi.join("") + html.slice(fine);
  });

  eleventyConfig.addFilter("migliaia", (n) => F.migliaia(n));
  eleventyConfig.addShortcode("tabellaSistema", (nome, ...argomenti) => {
    if (!TABELLE[nome]) throw new Error(`[sistema] tabella sconosciuta: ${nome}`);
    return TABELLE[nome](...argomenti.filter((a) => a !== undefined && a !== ""));
  });

  // Glossario ridotto per le anteprime: id → { t: termine, d: definizione in testo semplice }
  // Dati dei Divine Path per gli strumenti nel browser (scheda e contatore): solo ciò che serve
  eleventyConfig.addFilter("perScheda", (path) => path.map((p) => ({
    titolo: p.titolo, url: p.url, chiave: p.chiave, tipo: p.tipo,
    baseMortale: p.baseMortale, caratteristica: p.caratteristica, gradiFuria: p.gradiFuria,
    risorse: p.risorse, ranghi: p.ranghi.map(({ nd, bd, risorse, carMax }) => ({ nd, bd, risorse, carMax })),
    abilita: p.abilita.filter((a) => !a.apc).map(({ nd, nome, id, meta, uso, costo }) => ({ nd, nome, id, meta, uso, costo })),
  })));

  eleventyConfig.addFilter("glossarioMini", (g) => {
    const out = {};
    for (const s of g.sezioni) for (const v of s.voci) {
      out[v.id] = { t: v.termine, d: numeri(v.def).replace(/\*\*|\*/g, ""), dev: !!v.dev };
    }
    return out;
  });

  // «Dove si usa»: per ogni voce del glossario, le pagine che la citano con [[Termine]]
  eleventyConfig.addFilter("usiGlossario", (tutte) => {
    const usi = {};
    for (const p of tutte) {
      if (!p.inputPath.endsWith(".md") || !p.url || p.data.noIndex) continue;
      let testo = "";
      try { testo = readFileSync(p.inputPath, "utf8"); } catch (e) { continue; }
      const visti = new Set();
      for (const m of testo.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
        const id = indiceTermini.get(m[1].trim().toLowerCase());
        if (!id || visti.has(id)) continue;
        visti.add(id);
        (usi[id] ||= []).push({ titolo: p.data.title, url: p.url });
      }
    }
    for (const l of Object.values(usi)) l.sort((a, b) => a.titolo.localeCompare(b.titolo, "it"));
    return usi;
  });

  // Indice alfabetico del glossario: [{ lettera, voci: [{ id, termine }] }]
  eleventyConfig.addFilter("indiceAlfabetico", (g) => {
    const lettera = (t) => t.normalize("NFD").replace(/[^A-Za-z]/g, "").charAt(0).toUpperCase() || "#";
    const voci = g.sezioni.flatMap((s) => s.voci).sort((a, b) => a.termine.localeCompare(b.termine, "it", { sensitivity: "base" }));
    const gruppi = [];
    for (const v of voci) {
      const l = lettera(v.termine);
      if (!gruppi.length || gruppi.at(-1).lettera !== l) gruppi.push({ lettera: l, voci: [] });
      gruppi.at(-1).voci.push({ id: v.id, termine: v.termine });
    }
    const presenti = new Set(gruppi.map((x) => x.lettera));
    const lettere = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l) => ({ l, c: presenti.has(l) }));
    return { gruppi, lettere };
  });

  // Elenco oggetti: gruppi per rarità nell'ordine canonico e valori distinti di un campo
  eleventyConfig.addFilter("perRarita", (oggetti) => ORDINE_RARITA
    .map((r) => ({ rarita: r, voci: oggetti.filter((o) => o.rarita === r) }))
    .filter((g) => g.voci.length));
  eleventyConfig.addFilter("valoriDistinti", (lista, campo) => [...new Set(lista.map((x) => x[campo]))].sort((a, b) => a.localeCompare(b, "it")));

  // Area del sito per i filtri della ricerca
  eleventyConfig.addFilter("areaRicerca", (url) => {
    const u = String(url || "");
    if (u.startsWith("/riferimento/glossario/")) return "Glossario";
    if (u.startsWith("/incantesimi/")) return "Incantesimi";
    if (u.startsWith("/oggetti/")) return "Oggetti";
    if (u.startsWith("/classi/") || u.startsWith("/classi-divine/")) return "Classi";
    return "Regole";
  });

  // Data dell'ultima modifica di un file, dalla cronologia git (oggi se non ancora committato)
  // Una sola lettura della cronologia per build: file → data dell'ultimo commit che lo tocca.
  // Un percorso di cartella prende la data più recente dei file che contiene.
  let dateGit = null;
  const oggi = () => new Date().toISOString().slice(0, 10);
  eleventyConfig.on("eleventy.before", () => { dateGit = null; });
  const leggiDateGit = () => {
    const mappa = new Map();
    try {
      let data = "";
      for (const riga of execFileSync("git", ["-c", "core.quotePath=false", "log", "--format=@%cs", "--name-only"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).split("\n")) {
        const r = riga.trim();
        if (!r) continue;
        if (r.startsWith("@")) data = r.slice(1);
        else if (!mappa.has(r)) mappa.set(r, data); // il log va dal più recente: vince la prima data
      }
      // File modificati e non ancora committati: data di oggi
      for (const riga of execFileSync("git", ["-c", "core.quotePath=false", "status", "--porcelain"], { encoding: "utf8" }).split("\n")) {
        const f = riga.slice(3).trim().replace(/^"|"$/g, "");
        if (f) mappa.set(f, oggi());
      }
    } catch (e) { /* fuori da git: si usa la data di oggi */ }
    return mappa;
  };
  eleventyConfig.addFilter("dataModifica", (percorso) => {
    const p = String(percorso || "").replace(/^\.\//, "").replace(/\/$/, "");
    if (!p) return oggi();
    if (!dateGit) dateGit = leggiDateGit();
    if (dateGit.has(p)) return dateGit.get(p);
    let max = "";
    for (const [f, d] of dateGit) if (f.startsWith(p + "/") && d > max) max = d;
    return max || oggi();
  });

  // Etichette «Nuovo» / «Modificato» dalle voci recenti di Novità (ultimi 30 giorni).
  // Una voce che comincia con «Nuovo/Nuova» dà «Nuovo», le altre «Modificato».
  const aggiornamentiRecenti = (novita, url) => {
    const limite = Date.now() - 30 * 864e5;
    const out = [];
    for (const n of novita || []) {
      if (new Date(n.data).getTime() < limite) continue;
      for (const g of n.gruppi) for (const v of g.voci) {
        const tipo = /^\s*Nuov[oaie]\b/i.test(v) ? "Nuovo" : "Modificato";
        for (const m of v.matchAll(/\]\((\/[^)#\s]*)(?:#([^)\s]+))?\)/g)) {
          if (m[1] === url) out.push({ ancora: m[2] || "", tipo, data: n.data });
        }
      }
    }
    return out;
  };
  const etichetta = ({ tipo, data }) =>
    `<a class="etichetta-novita etichetta-${tipo.toLowerCase()}" href="/riferimento/novita/#aggiornamento-${data}" data-pagefind-ignore title="Vedi le Novità del ${data}">${tipo}</a>`;
  eleventyConfig.addFilter("etichetteSezioni", (html, novita, url) => {
    let out = String(html);
    const fatte = new Set();
    for (const e of aggiornamentiRecenti(novita, url)) {
      if (!e.ancora || fatte.has(e.ancora)) continue;
      fatte.add(e.ancora);
      const re = new RegExp(`(<h([23]) id="${e.ancora}"[^>]*>)([\\s\\S]*?)(</h\\2>)`);
      out = out.replace(re, (m, apre, liv, testo, chiude) => `${apre}${testo} ${etichetta(e)}${chiude}`);
    }
    return out;
  });
  eleventyConfig.addFilter("etichettaPagina", (novita, url) => {
    const e = aggiornamentiRecenti(novita, url).find((x) => !x.ancora);
    return e ? etichetta(e) : "";
  });

  // "2026-12-06" → "6 dicembre 2026"
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  eleventyConfig.addFilter("dataEstesa", (iso) => {
    const [a, m, g] = String(iso).split("-").map(Number);
    return `${g} ${MESI[m - 1]} ${a}`;
  });

  // Pagina precedente e successiva, nell'ordine dell'indice dei capitoli
  eleventyConfig.addFilter("pagineVicine", (nav, url, tutte) => {
    const lista = nav.flatMap((c) => c.pagine
      .filter((p) => p.url && !p.dev && tutte.some((x) => x.url === p.url))
      .map((p) => ({ titolo: p.titolo, url: p.url, capitolo: c.titolo })));
    const i = lista.findIndex((p) => p.url === url);
    return i < 0 ? null : { prec: lista[i - 1] || null, succ: lista[i + 1] || null };
  });

  eleventyConfig.addFilter("haPagina", (url, tutte) => tutte.some((p) => p.url === url));
  eleventyConfig.addFilter("testoSemplice", (s) => String(s).replace(/\*\*|__|\*/g, ""));

  // Link esterni: classe "ext" per l'icona ↗ e rel di sicurezza
  eleventyConfig.addTransform("linkEsterni", function (contenuto) {
    if (!(this.page.outputPath || "").endsWith(".html")) return contenuto;
    return contenuto.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a class="ext" rel="noopener" href="$1"');
  });

  // Notazione del sistema (1d, nd, m+nd…) nei titoli: Cinzel e il maiuscoletto
  // la trasformerebbero in "1D", "ND". La avvolgo in uno span con le minuscole.
  const NOTAZIONE = /(?<![\p{L}\d_])(m\+nd|nd_max|nd_cur|\d{1,2}d|nd)(?![\p{L}\d_])/gu;
  const avvolgi = (interno) => interno.split(/(<[^>]+>)/).map((pezzo) =>
    pezzo.startsWith("<") ? pezzo : pezzo.replace(NOTAZIONE, '<span class="notazione">$1</span>')
  ).join("");
  eleventyConfig.addTransform("notazione", function (contenuto) {
    if (!(this.page.outputPath || "").endsWith(".html")) return contenuto;
    return contenuto
      .replace(/<(h[1-4])([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attr, interno) => `<${tag}${attr}>${avvolgi(interno)}</${tag}>`)
      .replace(/<p class="(occhiello|menu-cap-titolo|menu-num|fascia-nome|riquadro-titolo)"([^>]*)>([\s\S]*?)<\/p>/g,
        (m, cls, attr, interno) => `<p class="${cls}"${attr}>${avvolgi(interno)}</p>`);
  });

  // ---------- Indirizzi vecchi che continuano a funzionare ----------
  // indirizzi.json (nella radice del progetto) ricorda ogni indirizzo che ciascuna pagina ha avuto.
  // Se una pagina cambia indirizzo, il vecchio diventa una paginetta che rimanda al nuovo.
  // La chiave di una pagina è il suo file sorgente; per incantesimi e oggetti, il numero o il file d'origine.
  // Pagine eliminate: si indica a mano in "rimandi" dove portare il vecchio indirizzo (null = nessun rimando).
  const indirizziOra = new Map(); // chiave → indirizzo attuale
  eleventyConfig.on("eleventy.before", () => indirizziOra.clear());
  eleventyConfig.addShortcode("registraIndirizzo", function (chiave) {
    const url = this.page && this.page.url;
    if (chiave && url && url.endsWith("/")) indirizziOra.set(String(chiave).replace(/^\.\//, ""), url);
    return "";
  });
  const paginaRimando = (verso) => {
    const dest = PREFISSO + verso;
    return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>Pagina spostata · Codex del Multiverso</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${dest}">
<meta http-equiv="refresh" content="0; url=${dest}">
<script>location.replace(${JSON.stringify(dest)} + location.hash);</script>
</head>
<body><p>Questa pagina si è spostata: <a href="${dest}">vai al nuovo indirizzo</a>.</p></body>
</html>
`;
  };
  eleventyConfig.on("eleventy.after", ({ dir, results, runMode, outputMode }) => {
    // Solo con una build completa su disco: in modalità serve i rebuild parziali non vedono tutte le pagine
    if (runMode !== "build" || (outputMode && outputMode !== "fs")) return;
    let reg = {};
    try { reg = JSON.parse(readFileSync(FILE_INDIRIZZI, "utf8")); } catch (e) { /* primo avvio */ }
    const pagine = reg.pagine || {}, manuali = reg.rimandi || {};
    const attuali = new Set(results.map((r) => r.url).filter(Boolean));
    for (const [k, u] of indirizziOra) {
      const lista = (pagine[k] ||= []);
      if (!lista.includes(u)) lista.push(u);
    }
    const rimandi = new Map(), irrisolti = [];
    for (const [k, lista] of Object.entries(pagine)) {
      for (const vecchio of lista) {
        if (attuali.has(vecchio)) continue;
        let verso = indirizziOra.get(k);
        if (vecchio in manuali) verso = manuali[vecchio];
        if (verso === null) continue; // pagina eliminata di proposito
        if (!verso) {
          // Pagina sparita: prova con una pagina attuale che finisce con lo stesso nome
          const nome = vecchio.split("/").filter(Boolean).pop();
          const simili = [...attuali].filter((u) => u.endsWith(`/${nome}/`));
          if (simili.length === 1) verso = simili[0];
        }
        if (verso && attuali.has(verso)) rimandi.set(vecchio, verso);
        else irrisolti.push(vecchio);
      }
    }
    for (const [vecchio, verso] of Object.entries(manuali)) {
      if (verso && !attuali.has(vecchio) && attuali.has(verso)) rimandi.set(vecchio, verso);
    }
    for (const [vecchio, verso] of rimandi) {
      const cartella = path.join(dir.output, ...vecchio.split("/").filter(Boolean));
      mkdirSync(cartella, { recursive: true });
      writeFileSync(path.join(cartella, "index.html"), paginaRimando(verso));
    }
    if (rimandi.size) console.log(`[indirizzi] ${rimandi.size} rimandi da indirizzi vecchi`);
    for (const u of irrisolti) console.warn(`[indirizzi] ${u} non esiste più: indica in indirizzi.json → "rimandi" dove portarlo (o null)`);
    const ordinato = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
    const nuovo = JSON.stringify({
      _nota: "Generato dalla build: ogni pagina con tutti gli indirizzi che ha avuto. In \"rimandi\" puoi indicare a mano dove portare un indirizzo vecchio (null = nessun rimando).",
      rimandi: ordinato(manuali),
      pagine: ordinato(pagine),
    }, null, 2) + "\n";
    let vecchioTesto = "";
    try { vecchioTesto = readFileSync(FILE_INDIRIZZI, "utf8"); } catch (e) {}
    if (nuovo !== vecchioTesto.replace(/\r\n/g, "\n")) writeFileSync(FILE_INDIRIZZI, nuovo);
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: PREFISSO + "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
