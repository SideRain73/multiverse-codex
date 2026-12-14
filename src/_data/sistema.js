// I NUMERI DEL SISTEMA m+nd — unica fonte.
//
// Tabelle, formule nel testo delle pagine, voci del Glossario e Calcolatore di scaling
// leggono tutti da qui. Per cambiare un valore basta cambiarlo in PARAMETRI:
// alla prossima build si aggiorna ovunque.
//
// Nelle pagine (.md / .njk):   {{ sistema.testo.multDanno }}      → 2 + nd²/16
// Nel Glossario (JSON):        stessa scrittura, risolta in build dal filtro «numeri»
// Tabelle intere:              {% tabellaSistema "bd" %}           (vedi eleventy.config.js)

const PARAMETRI = {
  // Fasce di rango: Grado di Divinità e Bonus Divino (Bd)
  fasce: [
    { da: 1, a: 5, grado: "Eroe Asceso", nota: "Quasi-Divinità", bd: 2 },
    { da: 6, a: 10, grado: "Divinità Minore", bd: 3 },
    { da: 11, a: 15, grado: "Divinità Intermedia", bd: 4 },
    { da: 16, a: 20, grado: "Divinità Maggiore", bd: 6 },
  ],
  // Soglie QP: 1d = base; ×crescita tra ranghi della stessa fascia, ×salto al cambio di fascia; alla centinaia
  qp: { base: 15000, crescita: 1.4, salto: 4, arrotonda: 100 },
  // Moltiplicatori: PF × (2 + nd²/divisorePF), danno × (2 + nd²/divisoreDanno)
  moltiplicatori: { costante: 2, divisorePF: 8, divisoreDanno: 16 },
  // CA = CA_base + nd × perNd (bonus all'intero più vicino)
  ca: { perNd: 0.3 },
  // Caratteristiche Massime = tetto mortale + nd
  caratteristiche: { tettoMortale: 20 },
  overflow: {
    mortali: { base: 10, fattore: 3 },                               // slot 1 = 10 QP, ×3 per livello
    divini: { quotaNono: 0.05, fattore: 3, arrotonda: 100, ranghiEsempio: [3, 8, 14, 20] },
  },
  // Fedeli: QP per azione attiva di fede (preghiera, rito, offerta)
  fedeli: [
    { categoria: "Fedele comune", fascia: "Mortale", qp: 1 },
    { categoria: "Vero credente", fascia: "Mortale", qp: 5 },
    { categoria: "Sacerdote / Suora", fascia: "Mortale", qp: 10 },
    { categoria: "Chierico / Paladino", fascia: "Mortale", qp: 50 },
    { categoria: "Arcivescovo", fascia: "Mortale", qp: 100 },
    { categoria: "Papa", fascia: "Mortale", qp: 1000 },
    { categoria: "Apostolo", fascia: "1d–5d", qp: 5000 },
    { categoria: "Divinità Minore", fascia: "6d–10d", qp: 10000 },
    { categoria: "Divinità Intermedia", fascia: "11d–15d", qp: 50000 },
    { categoria: "Divinità Maggiore", fascia: "16d–20d", qp: 100000 },
  ],
  fanatico: 5, // QP in più per azione, oltre alla categoria
  // Luoghi sacri attivi: QP passivi al giorno
  luoghiSacri: [
    { tipo: "Edicola / altare di strada", qp: 10 },
    { tipo: "Cappella / santuario minore", qp: 100 },
    { tipo: "Tempio medio", qp: 500 },
    { tipo: "Tempio maggiore", qp: 1000 },
    { tipo: "Cattedrale / complesso sacro", qp: 5000 },
  ],
  // Ranghi mostrati nella tabella «Moltiplicatori di riferimento»
  ranghiEsempio: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20],
};

// ---------- Calcoli ----------
const P = PARAMETRI;
const arrotonda = (x) => Math.floor(Math.round(x * 1e6) / 1e6 + 0.5); // all'intero più vicino, ,5 per eccesso
const RANGHI = Array.from({ length: 20 }, (_, i) => i + 1);

const fasciaDi = (nd) => P.fasce.find((f) => nd >= f.da && nd <= f.a);
const bd = (nd) => fasciaDi(nd).bd;
const multPF = (nd) => P.moltiplicatori.costante + (nd * nd) / P.moltiplicatori.divisorePF;
const multDanno = (nd) => P.moltiplicatori.costante + (nd * nd) / P.moltiplicatori.divisoreDanno;
const bonusCA = (nd) => arrotonda(nd * P.ca.perNd);
const caratteristicheMassime = (nd) => P.caratteristiche.tettoMortale + nd;

const soglieQP = (() => {
  let v = P.qp.base;
  return RANGHI.map((nd) => {
    if (nd > 1) v *= fasciaDi(nd).da === nd ? P.qp.salto : P.qp.crescita;
    return Math.round(v / P.qp.arrotonda) * P.qp.arrotonda;
  });
})();
const sogliaQP = (nd) => soglieQP[nd - 1];

const costoMortale = (slot) => P.overflow.mortali.base * Math.pow(P.overflow.mortali.fattore, slot - 1);
const costoDivino = (nd, slot) => {
  const d = P.overflow.divini;
  const x = (sogliaQP(nd) * d.quotaNono) / Math.pow(d.fattore, 9 - slot);
  return arrotonda(x / d.arrotonda) * d.arrotonda; // 0 = arrotonderebbe a zero (costo minimo in revisione)
};

// ---------- Scrittura all'italiana ----------
const migliaia = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const decimali = (x, cifre) => x.toFixed(cifre).replace(".", ",");
const decimaliCorti = (x) => decimali(x, 2).replace(/,?0+$/, ""); // 6,50 → 6,5 · 18,00 → 18
const segno = (n) => (n >= 0 ? "+" : "−") + Math.abs(n);

const m = P.moltiplicatori;
const testo = {
  multPF: `${m.costante} + nd²/${m.divisorePF}`,
  multDanno: `${m.costante} + nd²/${m.divisoreDanno}`,
  pf: `PF_base × (${m.costante} + nd²/${m.divisorePF})`,
  caBonus: `nd × ${decimali(P.ca.perNd, 2)}`,
  ca: `CA_base + (nd × ${decimali(P.ca.perNd, 2)})`,
  esempiCA: [1, 2, 3, 5, 10, 15, 20].map((nd) => `${nd}d → ${segno(bonusCA(nd))}`).join(" · "),
  bdFasce: P.fasce.map((f) => `${f.da}d–${f.a}d **${segno(f.bd)}**`).join(" · "),
  gradiFasce: P.fasce.map((f) => `${f.da}d–${f.a}d **${f.grado}**${f.nota ? ` (${f.nota})` : ""}`).join(" · "),
  bd1: segno(bd(1)),
  capMin: String(caratteristicheMassime(1)),
  capMax: String(caratteristicheMassime(20)),
  tettoMortale: String(P.caratteristiche.tettoMortale),
  qpBase: migliaia(P.qp.base),
  qpCrescita: `×${decimaliCorti(P.qp.crescita)}`,
  qpCrescitaPercento: `${Math.round((P.qp.crescita - 1) * 100)}%`,
  qpSalto: `×${decimaliCorti(P.qp.salto)}`,
  overflowQuotaNono: `${Math.round(P.overflow.divini.quotaNono * 100)}%`,
  overflowFattore: `×${P.overflow.mortali.fattore}`,
};

// Valori per il Calcolatore (pagina calcolatore-di-scaling, letto da calcolatore.js)
const perCalcolatore = {
  fasce: P.fasce.map(({ da, a, grado, bd }) => ({ da, a, grado, bd })),
  costante: m.costante, divisorePF: m.divisorePF, divisoreDanno: m.divisoreDanno,
  caPerNd: P.ca.perNd, tettoMortale: P.caratteristiche.tettoMortale,
  soglieQP, fedeli: P.fedeli, fanatico: P.fanatico, luoghiSacri: P.luoghiSacri,
};

export default {
  parametri: PARAMETRI,
  testo,
  perCalcolatore,
  ranghi: RANGHI,
  fasce: P.fasce,
  // Funzioni usate dalle tabelle in eleventy.config.js
  calcoli: { fasciaDi, bd, multPF, multDanno, bonusCA, caratteristicheMassime, sogliaQP, costoMortale, costoDivino },
  formato: { migliaia, decimali, decimaliCorti, segno },
};
