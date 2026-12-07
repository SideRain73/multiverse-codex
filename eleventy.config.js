import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import markdownItAttrs from "markdown-it-attrs";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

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

  // Glossario ridotto per le anteprime: id → { t: termine, d: definizione in testo semplice }
  eleventyConfig.addFilter("glossarioMini", (g) => {
    const out = {};
    for (const s of g.sezioni) for (const v of s.voci) {
      out[v.id] = { t: v.termine, d: v.def.replace(/\*\*|\*/g, ""), dev: !!v.dev };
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

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: "/multiverse-codex/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
