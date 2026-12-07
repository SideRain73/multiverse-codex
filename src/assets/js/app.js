/* =====================================================================
   CODEX DEL MULTIVERSO — comportamenti della pagina
   Tema, dimensione del testo, menu, indice della pagina,
   anteprime del glossario, ricerca (Pagefind), versione stampabile.
   ===================================================================== */
(function () {
  "use strict";
  const html = document.documentElement;
  const BASE = html.dataset.base || "/";

  const salva = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- Tema ---------- */
  const scuroDiSistema = () => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.querySelectorAll("[data-tema]").forEach((b) => {
    b.addEventListener("click", () => {
      const attuale = html.dataset.theme || (scuroDiSistema() ? "scuro" : "chiaro");
      const nuovo = attuale === "scuro" ? "chiaro" : "scuro";
      html.dataset.theme = nuovo;
      salva("codex-tema", nuovo);
    });
  });

  /* ---------- Dimensione del testo (3 livelli: 0, 1, 2) ---------- */
  const aggiornaTesto = () => {
    const l = Number(html.dataset.size ?? 1);
    document.querySelectorAll("[data-testo]").forEach((b) => {
      const d = Number(b.dataset.testo);
      b.disabled = (d < 0 && l <= 0) || (d > 0 && l >= 2);
    });
  };
  document.querySelectorAll("[data-testo]").forEach((b) => {
    b.addEventListener("click", () => {
      const l = Math.min(2, Math.max(0, Number(html.dataset.size ?? 1) + Number(b.dataset.testo)));
      if (l === 1) { delete html.dataset.size; salva("codex-testo", null); }
      else { html.dataset.size = String(l); salva("codex-testo", String(l)); }
      aggiornaTesto();
    });
  });
  aggiornaTesto();

  /* ---------- Menu laterale ---------- */
  const menu = document.getElementById("menu");
  const sfondo = document.querySelector("[data-sfondo-menu]");
  const apri = document.querySelector("[data-apri-menu]");
  const apriMenu = () => {
    menu.hidden = false; sfondo.hidden = false; apri.setAttribute("aria-expanded", "true");
    (menu.querySelector("[aria-current]") || menu.querySelector("button")).focus();
  };
  const chiudiMenu = () => {
    menu.hidden = true; sfondo.hidden = true; apri.setAttribute("aria-expanded", "false"); apri.focus();
  };
  if (menu && apri) {
    apri.addEventListener("click", apriMenu);
    sfondo.addEventListener("click", chiudiMenu);
    menu.querySelector("[data-chiudi-menu]").addEventListener("click", chiudiMenu);
  }

  // Testo di un titolo senza etichette (Nuovo/Modificato) e pulsanti aggiunti
  const testoTitolo = (h) => {
    const c = h.cloneNode(true);
    c.querySelectorAll(".etichetta-novita, .copia-link").forEach((x) => x.remove());
    return c.textContent.trim();
  };

  /* ---------- Indice "In questa pagina" ---------- */
  const indice = document.querySelector("[data-indice]");
  const prosa = document.querySelector(".prosa");
  if (indice && prosa) {
    const titoli = [...prosa.querySelectorAll("h2[id]")];
    if (titoli.length === 0) {
      indice.closest(".indice-pagina").querySelector("details").hidden = true;
    }
    titoli.forEach((h) => {
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = testoTitolo(h);
      indice.appendChild(a);
    });
    const box = document.querySelector("[data-indice-box]");
    const desktop = window.matchMedia("(min-width: 961px)");
    const adatta = () => { if (box) box.open = desktop.matches; };
    adatta();
    desktop.addEventListener("change", adatta);
    if (box) box.querySelector("summary").addEventListener("click", (e) => { if (desktop.matches) e.preventDefault(); });
    indice.addEventListener("click", (e) => { if (e.target.closest("a") && !desktop.matches && box) box.open = false; });

    if ("IntersectionObserver" in window && titoli.length) {
      const link = new Map([...indice.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
      const osserva = new IntersectionObserver((voci) => {
        voci.forEach((v) => {
          if (v.isIntersecting) {
            link.forEach((a) => a.classList.remove("attivo"));
            const a = link.get(v.target.id);
            if (a) a.classList.add("attivo");
          }
        });
      }, { rootMargin: "-20% 0px -70% 0px" });
      titoli.forEach((h) => osserva.observe(h));
    }
  }

  /* ---------- Anteprime del glossario ---------- */
  let glossario = {};
  try { glossario = JSON.parse(document.getElementById("dati-glossario").textContent); } catch (e) {}
  let anteprima = null, origine = null;
  const chiudiAnteprima = () => { if (anteprima) { anteprima.remove(); anteprima = null; origine = null; } };
  const mostraAnteprima = (a) => {
    const voce = glossario[a.dataset.gloss];
    if (!voce) return;
    chiudiAnteprima();
    if (typeof chiudiLink === "function") chiudiLink();
    origine = a;
    anteprima = document.createElement("div");
    anteprima.className = "anteprima-gloss";
    anteprima.setAttribute("role", "tooltip");
    anteprima.id = "anteprima-gloss";
    const t = document.createElement("strong"); t.textContent = voce.t;
    const d = document.createElement("span"); d.textContent = voce.d + (voce.dev ? " (In sviluppo)" : "");
    const l = document.createElement("a"); l.href = a.href; l.textContent = "Apri nel Glossario";
    anteprima.append(t, d, document.createElement("br"), l);
    document.body.appendChild(anteprima);
    const r = a.getBoundingClientRect();
    const larghezza = anteprima.offsetWidth;
    let x = window.scrollX + r.left;
    x = Math.min(x, window.scrollX + document.documentElement.clientWidth - larghezza - 12);
    x = Math.max(window.scrollX + 12, x);
    anteprima.style.left = x + "px";
    anteprima.style.top = (window.scrollY + r.bottom + 8) + "px";
    a.setAttribute("aria-describedby", "anteprima-gloss");
  };
  const tocco = window.matchMedia("(hover: none)");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a.gloss");
    if (a && glossario[a.dataset.gloss]) {
      // Primo tocco: anteprima. Secondo tocco sullo stesso termine: apre il Glossario.
      if (origine !== a) { e.preventDefault(); mostraAnteprima(a); }
      return;
    }
    if (anteprima && !e.target.closest(".anteprima-gloss")) chiudiAnteprima();
  });
  document.addEventListener("mouseover", (e) => {
    if (tocco.matches) return;
    const a = e.target.closest("a.gloss");
    if (a && a !== origine) mostraAnteprima(a);
  });
  document.addEventListener("focusin", (e) => {
    const a = e.target.closest && e.target.closest("a.gloss");
    if (a && a !== origine) mostraAnteprima(a);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") chiudiAnteprima(); });

  /* ---------- Ricerca (Pagefind) ---------- */
  let pagefind = null;
  const caricaPagefind = async () => {
    if (pagefind) return pagefind;
    pagefind = await import(BASE + "pagefind/pagefind.js");
    await pagefind.options({ excerptLength: 22 });
    pagefind.init();
    await pagefind.filters(); // carica l'indice dei filtri: senza, i conteggi per sezione arrivano vuoti
    return pagefind;
  };
  const sicuro = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  document.querySelectorAll(".ricerca").forEach((box) => {
    const input = box.querySelector("[data-cerca]");
    const pannello = box.querySelector("[data-risultati]");
    let timer = null, giro = 0, filtro = "";
    const SEZIONI = ["Regole", "Classi", "Incantesimi", "Oggetti", "Glossario"];

    const nascondi = () => { pannello.hidden = true; };
    const risultato = (v) =>
      `<a class="risultato" href="${v.url}">` +
      (v.percorso ? `<span class="risultato-percorso">${sicuro(v.percorso)}</span>` : "") +
      `<span class="risultato-titolo">${sicuro(v.titolo)}</span>` +
      `<span class="risultato-estratto">${v.estratto}</span></a>`;
    const cerca = async () => {
      const q = input.value.trim();
      const mio = ++giro;
      if (q.length < 2) { nascondi(); return; }
      let pf;
      try { pf = await caricaPagefind(); }
      catch (e) { pannello.innerHTML = '<p class="ricerca-vuota">La ricerca sarà disponibile sul sito pubblicato.</p>'; pannello.hidden = false; return; }
      const r = await pf.search(q, filtro ? { filters: { sezione: filtro } } : {});
      if (mio !== giro) return;
      const dati = await Promise.all(r.results.slice(0, filtro ? 8 : 10).map((x) => x.data()));
      if (mio !== giro) return;
      const totale = r.unfilteredResultCount || 0;
      if (!totale) {
        pannello.innerHTML = `<div class="ricerca-vuota ricerca-vuota-sticker"><img class="sticker" src="${BASE}assets/sticker/wrech-deluso.png" alt="" width="240" height="240"><p>Nessun risultato per «${sicuro(q)}». Prova con un'altra parola o con un termine del <a href="${BASE}riferimento/glossario/">Glossario</a>.</p></div>`;
        pannello.hidden = false;
        return;
      }
      // Filtri: «Tutto» più le sezioni che hanno almeno un risultato
      const conti = (r.totalFilters && r.totalFilters.sezione) || {};
      const chip = (nome, valore, n) =>
        `<button type="button" class="filtro-ricerca" data-filtro="${valore}" aria-pressed="${filtro === valore}">${nome} <span class="filtro-conto">${n}</span></button>`;
      const filtri = `<div class="ricerca-filtri" role="group" aria-label="Filtra per sezione">` +
        chip("Tutto", "", totale) +
        SEZIONI.filter((s) => conti[s] || filtro === s).map((s) => chip(s, s, conti[s] || 0)).join("") +
        `</div>`;
      // Risultati raggruppati per sezione, nell'ordine in cui compare il primo di ciascuna
      const gruppi = new Map();
      dati.forEach((d) => {
        const sez = (d.filters && d.filters.sezione && d.filters.sezione[0]) || "Regole";
        if (!gruppi.has(sez)) gruppi.set(sez, []);
        const voci = gruppi.get(sez);
        const titoloPagina = d.meta.title || "";
        const sotto = (d.sub_results || []).filter((s) => s.title && s.title !== titoloPagina).slice(0, 2);
        if (sotto.length) {
          sotto.forEach((s) => voci.push({ url: s.url, percorso: titoloPagina, titolo: s.title, estratto: s.excerpt }));
        } else {
          voci.push({ url: d.url, percorso: "", titolo: titoloPagina, estratto: d.excerpt });
        }
      });
      let resto = 10;
      const corpo = [...gruppi].map(([sez, voci]) => {
        const mostrate = voci.slice(0, Math.max(0, resto));
        resto -= mostrate.length;
        if (!mostrate.length) return "";
        return `<div class="ricerca-gruppo" role="group" aria-label="${sez}">` +
          (filtro ? "" : `<p class="ricerca-gruppo-titolo">${sez}</p>`) +
          mostrate.map(risultato).join("") + `</div>`;
      }).join("");
      pannello.innerHTML = filtri + (corpo || `<p class="ricerca-vuota">Nessun risultato in ${sicuro(filtro)}.</p>`);
      pannello.hidden = false;
    };
    pannello.addEventListener("click", async (e) => {
      const b = e.target.closest(".filtro-ricerca");
      if (!b) return;
      filtro = b.dataset.filtro;
      await cerca();
      const attivo = pannello.querySelector(`.filtro-ricerca[data-filtro="${filtro}"]`);
      if (attivo) attivo.focus();
    });

    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(cerca, 160); });
    input.addEventListener("focus", () => { if (input.value.trim().length >= 2) cerca(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { nascondi(); input.blur(); }
      if (e.key === "ArrowDown") { const primo = pannello.querySelector(".risultato"); if (primo) { e.preventDefault(); primo.focus(); } }
    });
    pannello.addEventListener("keydown", (e) => {
      const tutti = [...pannello.querySelectorAll(".risultato")];
      const i = tutti.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < tutti.length - 1) { e.preventDefault(); tutti[i + 1].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? tutti[i - 1] : input).focus(); }
      if (e.key === "Escape") { nascondi(); input.focus(); }
    });
    document.addEventListener("click", (e) => { if (!box.contains(e.target)) nascondi(); });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      const campo = document.querySelector("[data-cerca]");
      if (campo) { e.preventDefault(); campo.focus(); campo.select(); }
    }
  });

  /* ---------- Avviso breve (es. «Link copiato») ---------- */
  let avvisoBreve = null, timerAvviso = null;
  const mostraAvviso = (testo) => {
    if (!avvisoBreve) {
      avvisoBreve = document.createElement("div");
      avvisoBreve.className = "avviso-breve";
      avvisoBreve.setAttribute("role", "status");
      document.body.appendChild(avvisoBreve);
    }
    avvisoBreve.textContent = testo;
    avvisoBreve.classList.add("visibile");
    clearTimeout(timerAvviso);
    timerAvviso = setTimeout(() => avvisoBreve.classList.remove("visibile"), 2000);
  };

  /* ---------- Copia il link di una sezione ---------- */
  if (prosa) {
    prosa.querySelectorAll("h2[id], h3[id]").forEach((h) => {
      if (h.closest(".vai-al-rango")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "copia-link";
      b.setAttribute("aria-label", "Copia il link a questa sezione: " + testoTitolo(h));
      b.setAttribute("data-pagefind-ignore", "");
      b.textContent = "#";
      b.addEventListener("click", async () => {
        const url = location.origin + location.pathname + "#" + h.id;
        history.replaceState(null, "", "#" + h.id);
        try { await navigator.clipboard.writeText(url); mostraAvviso("Link copiato"); }
        catch (e) { mostraAvviso("Link nella barra degli indirizzi"); }
      });
      h.appendChild(b);
    });
  }

  /* ---------- Anteprima dei link interni (solo con il mouse o la tastiera) ---------- */
  const pagineCaricate = new Map(); // percorso → Promise<Document>
  const caricaPagina = (percorso) => {
    if (percorso === location.pathname) return Promise.resolve(document);
    if (!pagineCaricate.has(percorso)) {
      pagineCaricate.set(percorso, fetch(percorso, { credentials: "same-origin" })
        .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
        .then((t) => new DOMParser().parseFromString(t, "text/html"))
        .catch(() => { pagineCaricate.delete(percorso); return null; }));
    }
    return pagineCaricate.get(percorso);
  };
  const pulito = (el) => {
    if (!el) return "";
    const c = el.cloneNode(true);
    c.querySelectorAll(".etichetta-novita, .copia-link, .sticker, .riquadro-titolo").forEach((x) => x.remove());
    return c.textContent.replace(/\s+/g, " ").trim();
  };
  const accorcia = (s, max = 280) => (s.length <= max ? s : s.slice(0, s.lastIndexOf(" ", max)) + "…");
  // Dal documento di destinazione: { percorso, titolo, testo } oppure null
  const estrai = (doc, id) => {
    const pagina = pulito(doc.querySelector("main h1"));
    if (!id) {
      const breve = doc.querySelector(".prosa .riquadro-breve");
      const testo = breve ? pulito(breve) : [pulito(doc.querySelector(".sottotitolo")), pulito(doc.querySelector(".prosa > p"))].filter(Boolean).join(" · ");
      return testo ? { percorso: pulito(doc.querySelector(".occhiello")), titolo: pagina, testo: accorcia(testo) } : null;
    }
    const el = doc.getElementById(id);
    if (!el || !/^H[23]$/.test(el.tagName)) return null;
    const abilita = el.closest(".abilita");
    let testo = "";
    if (abilita) {
      testo = [pulito(abilita.querySelector(".abilita-meta")), pulito(abilita.querySelector(".abilita-meta ~ p"))].filter(Boolean).join(" · ");
    } else {
      // Primo testo dopo il titolo (anche il riquadro «In breve»), fino al titolo successivo
      let n = el.nextElementSibling;
      // Se il testo finisce con «:», prosegue con l'elenco che segue
      while (n && !/^H[1-3]$/.test(n.tagName) && (!testo || testo.endsWith(":"))) {
        if (n.matches("p, .riquadro, ul, ol")) testo = (testo + " " + pulito(n)).trim();
        n = n.nextElementSibling;
      }
    }
    return testo ? { percorso: pagina, titolo: pulito(el), testo: accorcia(testo) } : null;
  };
  let schedaLink = null, linkAttivo = null, timerLink = null;
  const chiudiLink = () => {
    clearTimeout(timerLink);
    if (schedaLink) schedaLink.remove();
    if (linkAttivo) linkAttivo.removeAttribute("aria-describedby");
    schedaLink = null; linkAttivo = null;
  };
  const linkInterno = (a) => {
    if (!a || !prosa || !prosa.contains(a)) return null;
    if (a.matches(".gloss, .copia-link, .etichetta-novita") || a.closest(".alfabeto, .vai-al-rango, .indice-alfabetico")) return null;
    let u;
    try { u = new URL(a.href); } catch (e) { return null; }
    if (u.origin !== location.origin || !u.pathname.startsWith(BASE) || !u.pathname.endsWith("/")) return null;
    if (u.pathname === location.pathname && !u.hash) return null;
    return u;
  };
  const mostraLink = async (a) => {
    const u = linkInterno(a);
    if (!u || a === linkAttivo) return;
    chiudiLink();
    chiudiAnteprima();
    linkAttivo = a;
    const doc = await caricaPagina(u.pathname);
    if (linkAttivo !== a || !doc) return;
    const dati = estrai(doc, u.hash ? decodeURIComponent(u.hash.slice(1)) : "");
    if (!dati) return;
    schedaLink = document.createElement("div");
    schedaLink.className = "anteprima-gloss anteprima-link";
    schedaLink.id = "anteprima-link";
    schedaLink.setAttribute("role", "tooltip");
    if (dati.percorso) { const p = document.createElement("span"); p.className = "anteprima-percorso"; p.textContent = dati.percorso; schedaLink.append(p); }
    const t = document.createElement("strong"); t.textContent = dati.titolo;
    const d = document.createElement("span"); d.textContent = dati.testo;
    schedaLink.append(t, d);
    schedaLink.addEventListener("mouseleave", () => { timerLink = setTimeout(chiudiLink, 200); });
    schedaLink.addEventListener("mouseenter", () => clearTimeout(timerLink));
    document.body.appendChild(schedaLink);
    const r = a.getBoundingClientRect();
    let x = window.scrollX + r.left;
    x = Math.min(x, window.scrollX + document.documentElement.clientWidth - schedaLink.offsetWidth - 12);
    schedaLink.style.left = Math.max(window.scrollX + 12, x) + "px";
    schedaLink.style.top = (window.scrollY + r.bottom + 8) + "px";
    a.setAttribute("aria-describedby", "anteprima-link");
  };
  if (prosa) {
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    prosa.addEventListener("mouseover", (e) => {
      if (!mouse.matches) return;
      const a = e.target.closest("a");
      if (!linkInterno(a) || a === linkAttivo) return;
      clearTimeout(timerLink);
      timerLink = setTimeout(() => mostraLink(a), 350);
    });
    prosa.addEventListener("mouseout", (e) => {
      const a = e.target.closest("a");
      if (!a || (e.relatedTarget && a.contains(e.relatedTarget))) return;
      clearTimeout(timerLink);
      if (a === linkAttivo) timerLink = setTimeout(chiudiLink, 200);
    });
    prosa.addEventListener("focusin", (e) => {
      const a = e.target.closest && e.target.closest("a");
      if (a && a.matches(":focus-visible")) mostraLink(a);
    });
    prosa.addEventListener("focusout", () => { if (linkAttivo) chiudiLink(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") chiudiLink(); });
    document.addEventListener("click", () => chiudiLink());
  }

  /* ---------- Cita con link: seleziona una frase, copia testo e link che la evidenzia ---------- */
  if (prosa && navigator.clipboard) {
    const bottone = document.createElement("button");
    bottone.type = "button";
    bottone.className = "cita-link";
    bottone.textContent = "Copia citazione";
    bottone.hidden = true;
    bottone.setAttribute("data-pagefind-ignore", "");
    document.body.appendChild(bottone);
    let intervallo = null;
    const lettera = (c) => !!c && /[\p{L}\p{N}]/u.test(c);
    // Testo selezionato senza le parole tagliate a metà ai bordi (i frammenti di testo vogliono parole intere)
    const testoSelezione = (r) => {
      let t = r.toString().replace(/\s+/g, " ").trim();
      const prima = r.startContainer.nodeType === 3 ? r.startContainer.data[r.startOffset - 1] : "";
      const dopo = r.endContainer.nodeType === 3 ? r.endContainer.data[r.endOffset] : "";
      const parole = t.split(" ");
      if (lettera(prima) && lettera(t[0])) parole.shift();
      if (lettera(dopo) && lettera(t[t.length - 1])) parole.pop();
      return parole.join(" ").trim();
    };
    const sezioneDi = (nodo) => {
      const el = nodo.nodeType === 1 ? nodo : nodo.parentElement;
      let trovato = null;
      for (const h of prosa.querySelectorAll("h2[id], h3[id]")) {
        if (h.closest(".vai-al-rango")) continue;
        if (h === el || h.contains(el) || (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) trovato = h;
        else break;
      }
      return trovato;
    };
    const nascondiCita = () => { bottone.hidden = true; intervallo = null; };
    const posiziona = () => {
      if (!intervallo) return;
      const rett = [...intervallo.getClientRects()].filter((x) => x.width > 1); // il triplo clic finisce all'inizio del blocco dopo, con un rettangolo vuoto
      const r = rett.length ? rett[rett.length - 1] : intervallo.getBoundingClientRect();
      bottone.hidden = false;
      const w = bottone.offsetWidth, vw = document.documentElement.clientWidth;
      bottone.style.left = Math.max(8, Math.min(r.right - w, vw - w - 8)) + "px";
      bottone.style.top = Math.min(r.bottom + 8, window.innerHeight - bottone.offsetHeight - 8) + "px";
    };
    let timerSel = null;
    document.addEventListener("selectionchange", () => {
      clearTimeout(timerSel);
      const s = window.getSelection();
      if (!s || s.isCollapsed) return nascondiCita();
      timerSel = setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) return nascondiCita();
        const r = sel.getRangeAt(0);
        const dentro = (n) => prosa.contains(n.nodeType === 1 ? n : n.parentElement);
        if (!dentro(r.startContainer) || !dentro(r.endContainer) || testoSelezione(r).length < 3) return nascondiCita();
        intervallo = r;
        posiziona();
      }, 200);
    });
    window.addEventListener("scroll", () => { if (!bottone.hidden) posiziona(); }, { passive: true });
    bottone.addEventListener("mousedown", (e) => e.preventDefault()); // non perdere la selezione
    bottone.addEventListener("click", async () => {
      if (!intervallo) return;
      const testo = testoSelezione(intervallo);
      const cod = (s) => encodeURIComponent(s).replace(/-/g, "%2D");
      const parole = testo.split(" ");
      const frammento = parole.length <= 8 ? cod(testo) : cod(parole.slice(0, 4).join(" ")) + "," + cod(parole.slice(-4).join(" "));
      const h = sezioneDi(intervallo.startContainer);
      const url = location.origin + location.pathname + "#" + (h ? h.id : "") + ":~:text=" + frammento;
      const titoloPagina = pulito(document.querySelector("main h1"));
      const fonte = titoloPagina + (h ? " › " + testoTitolo(h) : "");
      try {
        await navigator.clipboard.writeText(`«${testo}»\n— ${fonte}\n${url}`);
        mostraAvviso("Citazione copiata");
      } catch (e) { mostraAvviso("Impossibile copiare"); }
      nascondiCita();
    });
  }

  /* ---------- Torna su ---------- */
  const su = document.createElement("button");
  su.type = "button";
  su.className = "torna-su";
  su.setAttribute("aria-label", "Torna all'inizio della pagina");
  su.hidden = true;
  su.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"></path></svg>';
  su.addEventListener("click", () => {
    const fermo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: fermo ? "auto" : "smooth" });
    const inizio = document.getElementById("contenuto");
    if (inizio) { inizio.setAttribute("tabindex", "-1"); inizio.focus({ preventScroll: true }); }
  });
  document.body.appendChild(su);
  let inAttesa = false;
  window.addEventListener("scroll", () => {
    if (inAttesa) return;
    inAttesa = true;
    requestAnimationFrame(() => { su.hidden = window.scrollY < window.innerHeight * 1.2; inAttesa = false; });
  }, { passive: true });

  /* ---------- Il mio rango (pagine dei Divine Path) ---------- */
  const boxRango = document.querySelector("[data-mio-rango]");
  if (boxRango) {
    const scelta = boxRango.querySelector("select");
    const stato = boxRango.querySelector("[data-mio-rango-stato]");
    const numero = (testo) => { const m = String(testo).match(/(\d+)\s*d\b/); return m ? Number(m[1]) : null; };
    const abilita = [...document.querySelectorAll(".abilita")].map((el) => ({ el, n: numero(el.querySelector(".abilita-rango")?.textContent) })).filter((x) => x.n);
    // Righe della tabella di progressione e pulsanti della barra: il rango è nel link #rango-Nd
    const altri = [
      ...[...document.querySelectorAll('.prosa td:first-child a[href^="#rango-"]')].map((a) => ({ el: a.closest("tr"), n: numero(a.hash) })),
      ...[...boxRango.closest(".vai-al-rango").querySelectorAll('.ranghi a[href^="#rango-"]')].map((a) => ({ el: a, n: numero(a.hash) })),
    ].filter((x) => x.el && x.n);

    const applica = () => {
      const r = Number(scelta.value) || 0;
      let sbloccate = 0;
      [...abilita, ...altri].forEach(({ el, n }) => el.classList.toggle("oltre-rango", r > 0 && n > r));
      abilita.forEach(({ n }) => { if (!r || n <= r) sbloccate++; });
      stato.textContent = r
        ? `A ${r}d hai ${sbloccate} abilità su ${abilita.length}. Quelle dei ranghi successivi sono attenuate.`
        : "";
    };
    try { scelta.value = localStorage.getItem("codex-rango") || ""; } catch (e) {}
    scelta.addEventListener("change", () => { salva("codex-rango", scelta.value || null); applica(); });
    boxRango.hidden = false;
    applica();
  }

  /* ---------- Versione stampabile ---------- */
  document.querySelectorAll("[data-stampa]").forEach((b) => b.addEventListener("click", () => window.print()));
})();
