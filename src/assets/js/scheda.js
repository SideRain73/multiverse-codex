// Scheda del personaggio: compila la pagina 9 (Divine Path) e aggiunge le abilità del path
(() => {
  const form = document.querySelector("[data-prepara-scheda]");
  const scheda = document.querySelector("[data-scheda]");
  if (!form || !scheda) return;

  const BASE = (document.documentElement.dataset.base || "/").replace(/\/$/, "");
  const PATH = JSON.parse(document.getElementById("dati-path").textContent);
  const FASCE = JSON.parse(document.getElementById("dati-fasce").textContent);
  const CHIAVE = "codex-scheda";
  const fogli = [...scheda.querySelectorAll(".scheda-foglio")];
  const foglio = (num) => fogli.find((f) => f.dataset.foglio === num);
  const stato = form.querySelector("[data-s-stato]");
  const campi = Object.fromEntries([...form.querySelectorAll("[data-s]")].map((el) => [el.dataset.s, el]));

  // ---------- Scelta delle pagine ----------
  const AUTOMATICHE = new Set(["9", "9-N"]); // la 9 diventa 9-N col Negromante
  const SPENTE_DI_SOLITO = new Set(["10-B"]);
  const boxPagine = form.querySelector("[data-scelta-pagine]");
  for (const f of fogli) {
    if (AUTOMATICHE.has(f.dataset.foglio)) continue;
    const id = `s-pag-${f.dataset.foglio}`;
    const etichetta = document.createElement("label");
    etichetta.htmlFor = id;
    etichetta.innerHTML = `<input type="checkbox" id="${id}" data-pagina="${f.dataset.foglio}"> <span></span>`;
    etichetta.querySelector("span").textContent = `${f.dataset.foglio} · ${f.dataset.titolo}`;
    boxPagine.append(etichetta);
  }
  const caselle = [...boxPagine.querySelectorAll("[data-pagina]")];

  // ---------- Salvataggio nel browser ----------
  const leggi = () => { try { return JSON.parse(localStorage.getItem(CHIAVE)) || null; } catch (e) { return null; } };
  const salva = (v) => { try { localStorage.setItem(CHIAVE, JSON.stringify(v)); } catch (e) {} };
  const predefinite = () => {
    let nd = "1";
    try { nd = localStorage.getItem("codex-rango") || "1"; } catch (e) {}
    return { nome: "", path: "", nd, pagine: {} };
  };
  const applicaStato = (s) => {
    campi.nome.value = s.nome || "";
    campi.path.value = PATH.some((p) => p.chiave === s.path) ? s.path : "";
    campi.nd.value = String(Math.min(20, Math.max(1, Number(s.nd) || 1)));
    for (const c of caselle) {
      const v = s.pagine ? s.pagine[c.dataset.pagina] : undefined;
      c.checked = v === undefined ? !SPENTE_DI_SOLITO.has(c.dataset.pagina) : v;
    }
  };
  const statoAttuale = () => ({
    nome: campi.nome.value.trim(),
    path: campi.path.value,
    nd: campi.nd.value,
    pagine: Object.fromEntries(caselle.map((c) => [c.dataset.pagina, c.checked])),
  });

  // ---------- Scrittura sulla scheda ----------
  const scrivi = (el, testo, classe = "") => {
    if (!el || testo === "" || testo == null) return;
    const s = document.createElement("span");
    s.className = `scritto${classe ? " " + classe : ""}`;
    s.textContent = testo;
    el.append(s);
  };
  const testo = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");
  const campo = (radice, etichetta) => {
    const f = [...radice.querySelectorAll(".f")].find((x) => testo(x.querySelector(".lb")) === etichetta);
    return f ? f.querySelector(".ln") : null;
  };
  const box = (radice, didascalia) => {
    const cap = [...radice.querySelectorAll(".cap")].find((c) => testo(c).startsWith(didascalia));
    return cap ? cap.closest(".bx") : null;
  };
  const spegni = (el) => el && el.classList.add("spento");

  const pulisci = () => {
    scheda.querySelectorAll(".scritto").forEach((e) => e.remove());
    scheda.querySelectorAll(".spento").forEach((e) => e.classList.remove("spento"));
    scheda.querySelectorAll(".pieno").forEach((e) => e.classList.remove("pieno"));
    scheda.querySelectorAll("[data-cap-originale]").forEach((e) => { e.firstChild.textContent = e.dataset.capOriginale; });
  };

  const compilaSlot = (f, p) => {
    const slot = f.querySelector(".bd > .row .bx");
    if (!slot) return;
    scrivi(campo(slot, "Nome path"), p.titolo);
    scrivi(campo(slot, "Classe base"), p.baseMortale);
    scrivi(campo(slot, "Caratteristica primaria"), p.caratteristica);
    if (p.tipo === "Path di patrono") {
      const cap = slot.querySelector(".cap");
      if (!cap.dataset.capOriginale) cap.dataset.capOriginale = cap.firstChild.textContent;
      cap.firstChild.textContent = "Patrono";
    }
  };

  const compilaUsi = (f, p, nd) => {
    const b = box(f, "Usi Limitati");
    if (!b) return;
    const usi = p.abilita.filter((a) => a.uso && a.nd <= nd);
    const righe = [...b.querySelectorAll(".tr")];
    usi.forEach((a, k) => {
      const r = righe[k];
      if (!r) return;
      const [nome, freq] = r.querySelectorAll(":scope > i");
      scrivi(nome, `${a.nd}d · ${a.nome.replace(/^Tratto · /, "")}`);
      const periodo = /giorn/.test(a.uso.periodo) ? (a.uso.periodo === "giorno" ? "al giorno" : `ogni ${a.uso.periodo}`) : `per ${a.uso.periodo}`;
      scrivi(freq, `${a.uso.usi} ${periodo}`);
      [...r.querySelectorAll(".uso > span")].forEach((s, i) => { if (i >= a.uso.usi) spegni(s); });
    });
  };

  const compilaApc = (f, nd) => {
    const b = box(f, "APC Divini");
    if (!b) return;
    b.querySelectorAll("span").forEach((s) => {
      const m = testo(s).match(/^(\d+)d$/);
      if (m && Number(m[1]) > nd) spegni(s.parentElement);
    });
  };

  const compilaRisorsa = (f, p, rango) => {
    const r = p.risorse[0];
    const max = rango.risorse[0];
    const b = box(f, "Risorsa Principale");
    if (!b) return;
    scrivi(campo(b, "Nome risorsa"), r.nome);
    scrivi(campo(b, "Massimo attuale"), String(max));
    b.querySelectorAll(".sq").forEach((q, i) => { if (i >= max) spegni(q); });
    const righe = b.querySelector(".lines");
    if (righe) scrivi(righe, `${r.recupero}.${r.combattimento ? ` In combattimento: ${r.combattimento}.` : ""}`, "scritto-righe");
  };

  const compilaNegromante = (f, p, rango) => {
    const [fr, slot] = rango.risorse;
    const bFr = box(f, "Frammenti di Morte");
    if (bFr) {
      const tot = [...bFr.querySelectorAll(".lb")].find((l) => testo(l) === "Totale");
      scrivi(tot && tot.nextElementSibling, String(fr));
      bFr.querySelectorAll(".sq").forEach((q, i) => { if (i >= fr) spegni(q); });
    }
    const bSlot = box(f, "Slot Evocazioni");
    if (bSlot) {
      [...bSlot.children[0].children].forEach((riga) => {
        const n = Number(testo(riga.firstElementChild));
        if (n > slot) spegni(riga);
      });
    }
  };

  const compilaRango = (rango) => {
    const f = foglio("7");
    if (!f) return;
    const fascia = FASCE.find((x) => rango.nd >= x.da && rango.nd <= x.a);
    const ck = [...f.querySelectorAll(".ckl")].find((c) => fascia && testo(c).startsWith(fascia.grado));
    if (ck) ck.querySelector(".ck").classList.add("pieno");
    const [vbBd, vbCar] = f.querySelectorAll(".vb");
    scrivi(vbBd, rango.bd, "scritto-grande");
    scrivi(vbCar, String(rango.carMax), "scritto-grande");
  };

  const compilaNome = (nome) => {
    if (!nome) return;
    scheda.querySelectorAll(".np i").forEach((i) => scrivi(i, nome));
    const f1 = foglio("1");
    const lb = f1 && [...f1.querySelectorAll(".lb")].find((l) => testo(l) === "Nome Personaggio");
    scrivi(lb && lb.previousElementSibling, nome, "scritto-grande");
    scheda.querySelectorAll("[data-nome-flusso]").forEach((i) => scrivi(i, nome));
  };

  const compilaNotazione = (nd) => {
    const f1 = foglio("1");
    const lb = f1 && [...f1.querySelectorAll(".lb")].find((l) => testo(l) === "Notazione m+nd");
    const linee = lb ? lb.parentElement.querySelectorAll(".ln") : [];
    scrivi(linee[1], String(nd));
  };

  // ---------- Abilità del path (lette dalla pagina del path) ----------
  const cache = new Map();
  const caricaPagina = (p) => {
    if (!cache.has(p.url)) {
      cache.set(p.url, fetch(BASE + p.url)
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then((html) => new DOMParser().parseFromString(html, "text/html"))
        .catch((e) => { cache.delete(p.url); throw e; }));
    }
    return cache.get(p.url);
  };
  const pagAbilita = foglio("9-A");
  const elenco = pagAbilita.querySelector("[data-abilita-elenco]");
  const titoloAbilita = pagAbilita.querySelector("[data-abilita-titolo]");
  let richiesta = 0;
  const compilaAbilita = async (p, nd) => {
    const mia = ++richiesta;
    elenco.replaceChildren();
    titoloAbilita.textContent = `${p.titolo} · abilità da 1d a ${nd}d`;
    try {
      const doc = await caricaPagina(p);
      if (mia !== richiesta) return;
      const schede = [...doc.querySelectorAll("article.abilita")].filter((a) => {
        const r = parseInt(testo(a.querySelector(".abilita-rango")), 10);
        return r <= nd && !testo(a.querySelector("h3")).startsWith("APC");
      });
      for (const a of schede) {
        const c = document.importNode(a, true);
        c.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
        c.querySelectorAll('a[href^="#"]').forEach((l) => { l.href = BASE + p.url + l.getAttribute("href"); });
        c.querySelectorAll(".sticker, button").forEach((e) => e.remove());
        elenco.append(c);
      }
    } catch (e) {
      if (mia === richiesta) titoloAbilita.textContent = "Non riesco a caricare le abilità: controlla la connessione e riprova.";
    }
  };

  // ---------- Aggiornamento ----------
  let caricamento = Promise.resolve();
  const aggiorna = () => {
    const s = statoAttuale();
    salva(s);
    const p = PATH.find((x) => x.chiave === s.path);
    const nd = Number(s.nd);
    const negromante = p && p.chiave.startsWith("negromante");

    for (const f of fogli) {
      const n = f.dataset.foglio;
      if (n === "9") f.hidden = !!negromante;
      else if (n === "9-N") f.hidden = !negromante;
      else if (n === "9-A") f.hidden = !p || !s.pagine["9-A"];
      else f.hidden = !s.pagine[n];
    }

    pulisci();
    compilaNome(s.nome);
    if (p) {
      const rango = p.ranghi.find((r) => r.nd === nd);
      const f9 = foglio(negromante ? "9-N" : "9");
      compilaSlot(f9, p);
      if (negromante) compilaNegromante(f9, p, rango);
      else compilaRisorsa(f9, p, rango);
      compilaUsi(f9, p, nd);
      compilaApc(f9, nd);
      compilaRango(rango);
      compilaNotazione(nd);
      caricamento = s.pagine["9-A"] ? compilaAbilita(p, nd) : Promise.resolve();
    }

    const visibili = fogli.filter((f) => !f.hidden).length;
    stato.textContent = p
      ? `${p.titolo} a ${nd}d · ${visibili} pagine pronte da stampare.`
      : `Scheda vuota · ${visibili} pagine pronte da stampare.`;
  };

  // Le pagine A4 si rimpiccioliscono per stare nella colonna del testo
  const scala = () => scheda.style.setProperty("--scala", String(Math.min(1, scheda.clientWidth / 794)));
  window.addEventListener("resize", scala);

  form.addEventListener("input", aggiorna);
  form.addEventListener("change", aggiorna);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("reset", (e) => {
    e.preventDefault();
    applicaStato(predefinite());
    aggiorna();
  });
  form.querySelector("[data-s-stampa]").addEventListener("click", async () => {
    await caricamento.catch(() => {});
    window.print();
  });

  applicaStato(leggi() || predefinite());
  aggiorna();
  scala();
})();
