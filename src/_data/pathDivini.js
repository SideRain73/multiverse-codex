// Dati dei Divine Path completi, letti dalle loro pagine Markdown.
// Servono al Confronto fra i path, alla Scheda del personaggio e al Contatore delle risorse:
// così i numeri restano quelli delle pagine, senza copie da tenere allineate.
import { readFileSync } from "node:fs";

const nav = JSON.parse(readFileSync("src/_data/nav.json", "utf8"));
const capitolo = nav.find((c) => c.titolo === "Classi Divine");
// Solo le pagine dei path: si riconoscono dal blocco «scheda» con la caratteristica della classe
const pagine = capitolo.pagine.filter((p) => {
  if (!p.url || p.dev) return false;
  try { return readFileSync(`src${p.url.replace(/\/$/, "")}.md`, "utf8").includes("<dt>Caratteristica della classe</dt>"); } catch (e) { return false; }
});

// Testo semplice da Markdown leggero: [[Termine|testo]], **grassetto**, *corsivo*, tag HTML
const pulisci = (s) => String(s)
  .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
  .replace(/\[\[([^\]]+)\]\]/g, "$1")
  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
  .replace(/<[^>]+>/g, "")
  .replace(/\*\*([^*]+)\*\*/g, "$1")
  .replace(/\*([^*]+)\*/g, "$1")
  .replace(/\s+/g, " ")
  .trim();

const celle = (riga) => riga.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

// Prima tabella Markdown dopo un titolo di sezione
const tabellaDopo = (md, titolo) => {
  const i = md.search(titolo);
  if (i < 0) return null;
  const righe = md.slice(i).split(/\r?\n/);
  const inizio = righe.findIndex((r) => r.startsWith("|"));
  const tab = [];
  for (let k = inizio; k < righe.length && righe[k].startsWith("|"); k++) tab.push(righe[k]);
  const [testa, , ...corpo] = tab;
  return { testa: celle(testa).map(pulisci), righe: corpo.map(celle) };
};

// «1 volta per riposo lungo», «Al massimo 2 volte per incontro», «1 volta al giorno», «1 volta ogni 7 giorni»…
const usoLimitato = (meta) => {
  const m = pulisci(meta).match(/(?:(\d+|una)\s+volt[ae]|al massimo (\d+) volte)\s+(?:per\s+(riposo lungo|riposo breve|incontro)|(al giorno)|ogni (\d+) giorni)/i);
  if (!m) return null;
  const n = m[2] || m[1];
  const periodo = m[3] ? m[3].toLowerCase() : m[4] ? "giorno" : `${m[5]} giorni`;
  return { usi: /una/i.test(n) ? 1 : Number(n), periodo };
};

// Primo costo fisso nella riga dell'abilità («4 Punti Furia», «3 Fr», «5 Lucidità»…); i costi variabili restano null
const costoFisso = (meta) => {
  // «Bd Punti Maestria»: il costo è il Bd del Rango Corrente
  if (/(^|· )Bd (Punti|PM)/.test(pulisci(meta))) return "bd";
  const m = pulisci(meta).match(/(?<![\d–-])(\d+)\s*(?:Punti Furia|Frammenti di Morte|Fr\b|Punti Maestria|PM\b|Grazia|Lucidità)/);
  return m ? Number(m[1]) : null;
};

const FASCE = [
  { nome: "Eroe Asceso", da: 1, a: 5 },
  { nome: "Divinità Minore", da: 6, a: 10 },
  { nome: "Divinità Intermedia", da: 11, a: 15 },
  { nome: "Divinità Maggiore", da: 16, a: 20 },
];

const leggiPath = ({ titolo, url }) => {
  const file = `src${url.replace(/\/$/, "")}.md`;
  const md = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const fm = Object.fromEntries([...md.split("---")[1].matchAll(/^(\w+):\s*(.+)$/gm)].map((m) => [m[1], m[2].trim()]));

  const scheda = Object.fromEntries([...md.matchAll(/<dt>([^<]+)<\/dt><dd>([\s\S]*?)<\/dd>/g)].map((m) => [m[1], pulisci(m[2])]));
  const inBreve = pulisci((md.match(/\{% inbreve %\}([\s\S]*?)\{% endinbreve %\}/) || [])[1] || "");

  // Risorse: tabella «Aspetto | Valore» oppure «Risorsa | … | Recupero» (Negromante)
  const tr = tabellaDopo(md, /^## Risors/m);
  let risorse;
  if (tr.testa[0] === "Risorsa") {
    const iRec = tr.testa.indexOf("Recupero");
    risorse = tr.righe.map((r) => {
      const rec = pulisci(r[iRec]);
      const [recupero, ...comb] = rec.split(/ · (?=in combattimento)/);
      return { nome: pulisci(r[0]), recupero, combattimento: comb.join(" ").replace(/^in combattimento\s*/, "") };
    });
  } else {
    const val = Object.fromEntries(tr.righe.map((r) => [pulisci(r[0]), pulisci(r[1])]));
    risorse = [{ nome: scheda["Risorsa di path"], recupero: val["Recupero"], combattimento: val["In combattimento"] || "" }];
  }
  for (const r of risorse) {
    r.siSpende = !/non si spendono/i.test(r.recupero);
    r.breve = /met[àa][^·]*riposo breve/i.test(r.recupero) ? "meta" : "nessuno";
  }

  // Tabella 1d → 20d
  const tp = tabellaDopo(md, /^## Tabella 1d/m);
  const iBd = tp.testa.indexOf("Bd");
  const iCar = tp.testa.indexOf("Car. Max");
  const colRisorse = tp.testa.slice(iBd + 1, iCar);
  const col = (nome) => tp.testa.indexOf(nome);
  const ranghi = tp.righe.map((r) => ({
    nd: Number(pulisci(r[0]).replace("d", "")),
    bd: pulisci(r[iBd]),
    risorse: colRisorse.map((_, k) => Number(pulisci(r[iBd + 1 + k]))),
    carMax: Number(pulisci(r[iCar])),
    abilita: pulisci(r[col("Abilità del rango")]),
    tipo: pulisci(r[col("Tipo")]),
    costo: pulisci(r[col("Costo")]),
  }));
  // Ordine delle risorse come nelle colonne della tabella (Frammenti, Slot…)
  const risorseOrdinate = colRisorse.map((c, k) => {
    const r = risorse.find((x) => x.nome.toLowerCase().startsWith(c.toLowerCase().split(" ")[0])) || risorse[k];
    return { ...r, colonna: c };
  });

  const abilita = [...md.matchAll(/\{% abilita "(\d+)d", "([^"]+)", "([^"]*)", "([^"]*)" %\}/g)].map((m) => ({
    nd: Number(m[1]),
    nome: m[2],
    id: m[3],
    meta: pulisci(m[4]),
    apc: m[2].startsWith("APC"),
    uso: usoLimitato(m[4]),
    costo: costoFisso(m[4]),
  }));

  return {
    titolo,
    url,
    chiave: url.split("/").filter(Boolean).pop(),
    sottotitolo: (fm.sottotitolo || "").split(" · ")[0],
    tipo: scheda["Tipo di path"] || "Sottoclasse",
    patrono: scheda["Patrono"] || "",
    baseMortale: scheda["Base mortale"],
    caratteristica: scheda["Caratteristica della classe"],
    cd: scheda["CD delle abilità"],
    inBreve,
    risorse: risorseOrdinate,
    gradiFuria: /^## Gradi di Furia/m.test(md),
    ranghi,
    abilita,
    usiLimitati: abilita.filter((a) => a.uso).length,
    fasce: FASCE.map((f) => ({ ...f, abilita: abilita.filter((a) => !a.apc && a.nd >= f.da && a.nd <= f.a) })),
  };
};

const pathDivini = pagine.map(leggiPath);

// Controlli: se una pagina cambia forma, meglio fermare la build che pubblicare numeri sbagliati
for (const p of pathDivini) {
  if (p.ranghi.length !== 20) throw new Error(`[pathDivini] ${p.titolo}: la tabella 1d → 20d ha ${p.ranghi.length} righe`);
  if (!p.risorse.length || p.risorse.some((r) => !r.nome || !r.recupero)) throw new Error(`[pathDivini] ${p.titolo}: risorsa non letta`);
  if (!p.caratteristica || !p.baseMortale) throw new Error(`[pathDivini] ${p.titolo}: scheda non letta`);
  if (p.ranghi.some((r) => r.risorse.some((v) => !Number.isFinite(v)))) throw new Error(`[pathDivini] ${p.titolo}: valori di risorsa non numerici`);
}

export default pathDivini;
