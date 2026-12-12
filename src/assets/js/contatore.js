// Contatore delle risorse di path: spese, ricariche, usi limitati, round, Gradi di Furia
(() => {
  const radice = document.querySelector("[data-contatore]");
  const scelta = document.querySelector("[data-contatore-scelta]");
  if (!radice || !scelta) return;

  const PATH = JSON.parse(document.getElementById("dati-path").textContent);
  const CHIAVE = "codex-contatore";
  const selPath = scelta.querySelector('[data-k="path"]');
  const selNd = scelta.querySelector('[data-k="nd"]');

  const GRADI = [
    { n: 0, quando: "Sopra il 75% dei PF" },
    { n: 1, quando: "Sotto il 75%" },
    { n: 2, quando: "Sotto il 50%" },
    { n: 3, quando: "Sotto il 25%" },
  ];
  const RESET = {
    incontro: ["incontro"],
    breve: ["riposo breve"],
    lungo: ["riposo breve", "riposo lungo", "incontro"],
  };

  // ---------- Stato ----------
  const leggi = () => { try { return JSON.parse(localStorage.getItem(CHIAVE)) || null; } catch (e) { return null; } };
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) {} };
  const pathDi = (s) => PATH.find((p) => p.chiave === s.path) || PATH[0];
  const rangoDi = (s) => pathDi(s).ranghi.find((r) => r.nd === s.nd);
  const nuovo = (chiave, nd) => {
    const s = { path: chiave, nd, valori: [], round: 1, grado: 0, usati: {}, ricaricaRound: 0 };
    s.valori = rangoDi(s).risorse.map((max, i) => (pathDi(s).risorse[i].siSpende ? max : 0));
    return s;
  };

  let stato = leggi();
  if (!stato || !PATH.some((p) => p.chiave === stato.path) || !Array.isArray(stato.valori) || stato.valori.length !== pathDi(stato).risorse.length || !rangoDi(stato)) {
    let nd = 1;
    try { nd = Number(localStorage.getItem("codex-rango")) || 1; } catch (e) {}
    stato = nuovo(PATH[0].chiave, nd);
  }
  const storia = [];
  const azione = (fn, messaggio) => {
    storia.push(JSON.stringify(stato));
    if (storia.length > 30) storia.shift();
    fn();
    salva();
    disegna(messaggio);
  };

  // ---------- Utilità ----------
  const el = (tag, attr = {}, ...figli) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attr)) {
      if (k === "testo") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    e.append(...figli.filter(Boolean));
    return e;
  };
  const bottone = (testo, onclick, extra = {}) => el("button", { type: "button", class: "pulsante-secondario", testo, onclick, ...extra });
  const periodoTesto = (u) => (u.periodo === "giorno" ? "al giorno" : /giorni/.test(u.periodo) ? `ogni ${u.periodo}` : `per ${u.periodo}`);
  const costoDi = (a, rango) => (a.costo === "bd" ? Number(String(rango.bd).replace("+", "")) : a.costo);
  const usiRimasti = (a) => a.uso.usi - (stato.usati[a.id] || 0);
  const limitePerRound = (r) => /al massimo \+1 per round/i.test(r.combattimento || "");

  // ---------- Disegno ----------
  const annuncio = el("p", { class: "nascosto", role: "status", "aria-live": "polite" });

  const disegna = (messaggio = "") => {
    const p = pathDi(stato);
    const rango = rangoDi(stato);
    selPath.value = p.chiave;
    selNd.value = String(stato.nd);
    const abilita = p.abilita.filter((a) => a.nd <= stato.nd);
    const blocchi = [];

    // Risorse
    p.risorse.forEach((r, i) => {
      const max = rango.risorse[i];
      const v = stato.valori[i];
      const cambia = (d, testo) => azione(() => { stato.valori[i] = Math.max(0, Math.min(max, stato.valori[i] + d)); }, testo);
      if (!r.siSpende) {
        blocchi.push(el("section", { class: "contatore-blocco", "aria-label": r.nome },
          el("h2", { class: "contatore-titolo", testo: r.nome }),
          el("p", { class: "contatore-numero" }, el("span", { testo: String(v) }), el("small", { testo: ` / ${max} occupati` })),
          el("div", { class: "contatore-comandi" },
            bottone("−1", () => cambia(-1, `${r.nome}: uno slot liberato`), { "aria-label": `Libera uno slot di ${r.nome}`, disabled: v <= 0 }),
            bottone("+1", () => cambia(1, `${r.nome}: uno slot occupato`), { "aria-label": `Occupa uno slot di ${r.nome}`, disabled: v >= max })),
          el("p", { class: "contatore-nota", testo: r.recupero })));
        return;
      }
      const spese = abilita.filter((a) => a.costo != null);
      const ricaricaBloccata = limitePerRound(r) && stato.ricaricaRound === stato.round;
      blocchi.push(el("section", { class: "contatore-blocco contatore-risorsa", "aria-label": r.nome },
        el("h2", { class: "contatore-titolo", testo: r.nome }),
        el("p", { class: "contatore-numero" }, el("span", { testo: String(v) }), el("small", { testo: ` / ${max}` })),
        el("div", { class: "contatore-barra", style: `--pieno:${max ? (v / max) * 100 : 0}%`, "aria-hidden": "true" }),
        el("div", { class: "contatore-comandi" },
          bottone("−1", () => cambia(-1, `${r.nome}: −1`), { "aria-label": `Spendi 1 ${r.nome}`, disabled: v <= 0 }),
          bottone("+1", () => cambia(1, `${r.nome}: +1`), { "aria-label": `Recupera 1 ${r.nome}`, disabled: v >= max }),
          r.combattimento ? bottone(ricaricaBloccata ? "+1 già preso in questo round" : "+1 in combattimento", () => azione(() => {
            stato.valori[i] = Math.min(max, stato.valori[i] + 1);
            stato.ricaricaRound = stato.round;
          }, `${r.nome}: +1 in combattimento`), { class: "pulsante-secondario contatore-ricarica", disabled: ricaricaBloccata || v >= max, title: r.combattimento }) : null),
        r.combattimento ? el("p", { class: "contatore-nota", testo: `In combattimento: ${r.combattimento}` }) : null,
        spese.length ? el("div", { class: "contatore-spese" },
          el("p", { class: "contatore-sottotitolo", testo: "Spendi per un'abilità" }),
          el("div", { class: "contatore-chip" }, ...spese.map((a) => {
            const c = costoDi(a, rango);
            const finiti = a.uso && usiRimasti(a) <= 0;
            return el("button", {
              type: "button", class: "chip-abilita",
              disabled: finiti || c > v,
              title: a.meta,
              onclick: () => azione(() => {
                stato.valori[i] -= c;
                if (a.uso) stato.usati[a.id] = (stato.usati[a.id] || 0) + 1;
              }, `${a.nome}: −${c} ${r.nome}`),
            }, el("span", { class: "chip-rango", testo: `${a.nd}d` }), ` ${a.nome} `, el("strong", { testo: `−${c}` }));
          }))) : null));
    });

    // Combattimento
    const combattimento = el("section", { class: "contatore-blocco", "aria-label": "Combattimento" },
      el("h2", { class: "contatore-titolo", testo: "Combattimento" }),
      el("p", { class: "contatore-numero" }, el("small", { testo: "Round " }), el("span", { testo: String(stato.round) })),
      el("div", { class: "contatore-comandi" },
        bottone("Round successivo", () => azione(() => { stato.round += 1; }, `Round ${stato.round + 1}`), { class: "pulsante-secondario contatore-principale" }),
        bottone("Nuovo incontro", () => azione(() => {
          stato.round = 1;
          stato.grado = 0;
          stato.ricaricaRound = 0;
          for (const a of p.abilita) if (a.uso && RESET.incontro.includes(a.uso.periodo)) delete stato.usati[a.id];
        }, "Nuovo incontro: round 1"))));
    if (p.gradiFuria) {
      combattimento.append(
        el("p", { class: "contatore-sottotitolo", testo: "Grado di Furia" }),
        el("div", { class: "contatore-gradi", role: "group", "aria-label": "Grado di Furia" }, ...GRADI.map((g) => el("button", {
          type: "button",
          class: "grado",
          "aria-pressed": String(stato.grado === g.n),
          onclick: () => azione(() => { stato.grado = g.n; }, `Grado di Furia ${g.n}`),
        }, el("strong", { testo: String(g.n) }), el("span", { testo: g.quando })))),
        el("p", { class: "contatore-nota", testo: "Il Grado dipende dai PF più bassi toccati nell'incontro e non scende fino alla fine dell'incontro." }));
    }
    blocchi.push(combattimento);

    // Usi limitati
    const limitate = abilita.filter((a) => a.uso);
    if (limitate.length) {
      blocchi.push(el("section", { class: "contatore-blocco", "aria-label": "Usi limitati" },
        el("h2", { class: "contatore-titolo", testo: "Usi limitati" }),
        el("ul", { class: "contatore-usi" }, ...limitate.map((a) => {
          const usati = stato.usati[a.id] || 0;
          return el("li", { class: usati >= a.uso.usi ? "esaurita" : "" },
            el("span", { class: "uso-nome" }, el("span", { class: "chip-rango", testo: `${a.nd}d` }), ` ${a.nome.replace(/^Tratto · /, "")}`),
            el("span", { class: "uso-periodo", testo: `${a.uso.usi} ${a.uso.usi === 1 ? "volta" : "volte"} ${periodoTesto(a.uso)}` }),
            el("span", { class: "uso-caselle" }, ...Array.from({ length: a.uso.usi }, (_, k) => el("button", {
              type: "button",
              class: "uso-casella",
              "aria-pressed": String(k < usati),
              "aria-label": `${a.nome}: uso ${k + 1} ${k < usati ? "speso" : "disponibile"}`,
              onclick: () => azione(() => { stato.usati[a.id] = k < usati ? k : k + 1; if (!stato.usati[a.id]) delete stato.usati[a.id]; }, `${a.nome}: usi aggiornati`),
            }))));
        }))));
    }

    // Riposi
    const breve = p.risorse.some((r) => r.siSpende && r.breve === "meta");
    blocchi.push(el("section", { class: "contatore-blocco", "aria-label": "Riposi" },
      el("h2", { class: "contatore-titolo", testo: "Riposi" }),
      el("div", { class: "contatore-comandi" },
        bottone("Riposo breve", () => azione(() => {
          p.risorse.forEach((r, i) => {
            if (r.siSpende && r.breve === "meta") stato.valori[i] = Math.min(rango.risorse[i], stato.valori[i] + Math.ceil(rango.risorse[i] / 2));
          });
          for (const a of p.abilita) if (a.uso && RESET.breve.includes(a.uso.periodo)) delete stato.usati[a.id];
        }, breve ? "Riposo breve: recuperata metà della risorsa" : "Riposo breve: la risorsa non si recupera")),
        bottone("Riposo lungo", () => azione(() => {
          p.risorse.forEach((r, i) => { if (r.siSpende) stato.valori[i] = rango.risorse[i]; });
          stato.round = 1;
          stato.grado = 0;
          stato.ricaricaRound = 0;
          for (const a of p.abilita) if (a.uso && RESET.lungo.includes(a.uso.periodo)) delete stato.usati[a.id];
        }, "Riposo lungo: tutto al massimo"))),
      ...p.risorse.filter((r) => r.siSpende).map((r) => el("p", { class: "contatore-nota", testo: `${r.nome}: ${r.recupero}.` }))));

    // Annulla
    blocchi.push(el("div", { class: "contatore-fondo" },
      bottone("Annulla l'ultima azione", () => {
        if (!storia.length) return;
        stato = JSON.parse(storia.pop());
        salva();
        disegna("Azione annullata");
      }, { disabled: !storia.length }),
      el("a", { href: (document.documentElement.dataset.base || "/").replace(/\/$/, "") + p.url, testo: `Regole complete: ${p.titolo}` })));

    radice.replaceChildren(annuncio, ...blocchi);
    annuncio.textContent = messaggio;
  };

  // ---------- Cambio di path o rango ----------
  selPath.addEventListener("change", () => azione(() => { stato = nuovo(selPath.value, stato.nd); }, `${selPath.selectedOptions[0].textContent}: risorsa al massimo`));
  selNd.addEventListener("change", () => azione(() => {
    const prima = rangoDi(stato);
    stato.nd = Number(selNd.value);
    const dopo = rangoDi(stato);
    // Chi era al massimo resta al massimo; gli altri valori restano, senza superare il nuovo tetto
    stato.valori = stato.valori.map((v, i) => (v === prima.risorse[i] && pathDi(stato).risorse[i].siSpende ? dopo.risorse[i] : Math.min(v, dopo.risorse[i])));
  }, `Rango ${selNd.value}d`));
  scelta.addEventListener("submit", (e) => e.preventDefault());

  disegna();
})();
