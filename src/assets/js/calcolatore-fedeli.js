/* Calcolatore dei fedeli: QP al giorno e tempo per i prossimi ranghi.
   Valori da src/_data/sistema.js (categorie, fanatico, luoghi sacri, soglie QP). */
(function () {
  "use strict";
  const form = document.querySelector("[data-fedeli]");
  if (!form) return;
  let S;
  try { S = JSON.parse(document.getElementById("dati-sistema").textContent); } catch (e) { return; }
  const CHIAVE = "codex-fedeli";
  const campi = [...form.querySelectorAll("[data-f]")];
  const campo = (k) => form.querySelector(`[data-f="${k}"]`);
  const val = (k) => { const v = Number(campo(k).value); return Number.isFinite(v) && v > 0 ? v : 0; };
  const num = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const ris = (k) => form.querySelector(`[data-f-ris="${k}"]`);
  const totaleEl = document.querySelector("[data-f-totale]");
  const rangoEl = document.querySelector("[data-f-rango]");
  const tabella = document.querySelector("[data-f-tabella]");
  const avviso = form.querySelector("[data-f-avviso]");

  const tempo = (giorni) => {
    if (!Number.isFinite(giorni)) return "—";
    if (giorni <= 0) return "raggiunto";
    if (giorni < 60) return `${giorni} ${giorni === 1 ? "giorno" : "giorni"}`;
    if (giorni < 730) return `${giorni} giorni (circa ${Math.round(giorni / 30)} mesi)`;
    return `${num(giorni)} giorni (circa ${String(Math.round(giorni / 36.5) / 10).replace(".", ",")} anni)`;
  };

  function calcola() {
    let totale = 0;
    S.fedeli.forEach((f, i) => {
      const q = val(`n-${i}`) * val(`a-${i}`) * f.qp;
      ris(i).textContent = num(q);
      totale += q;
    });
    const fan = val("n-fanatici") * val("a-fanatici") * S.fanatico;
    ris("fanatici").textContent = num(fan);
    totale += fan;
    S.luoghiSacri.forEach((l, i) => {
      const q = val(`l-${i}`) * l.qp;
      ris(`l-${i}`).textContent = num(q);
      totale += q;
    });
    totale += val("altro");
    totaleEl.textContent = num(totale);

    const qp = val("qp");
    const rango = S.soglieQP.filter((s) => qp >= s).length; // 0 = non ancora 1d
    rangoEl.textContent = rango
      ? `Con ${num(qp)} QP Massimi il tuo Rango Massimo è ${rango}d.`
      : `Con ${num(qp)} QP non hai ancora raggiunto il 1d (soglia ${num(S.soglieQP[0])} QP).`;

    const righe = [];
    for (let nd = rango + 1; nd <= Math.min(20, rango + 5); nd++) {
      const soglia = S.soglieQP[nd - 1];
      const manca = soglia - qp;
      const giorni = totale > 0 ? Math.ceil(manca / totale) : Infinity;
      const tr = document.createElement("tr");
      [`${nd}d`, num(soglia), num(manca), totale > 0 ? tempo(giorni) : "serve almeno 1 QP al giorno"].forEach((t, k) => {
        const c = document.createElement(k ? "td" : "th");
        if (!k) c.scope = "row";
        c.textContent = t;
        tr.append(c);
      });
      righe.push(tr);
    }
    if (!righe.length) {
      const tr = document.createElement("tr");
      const c = document.createElement("td");
      c.colSpan = 4;
      c.textContent = "Sei al 20d: non ci sono ranghi oltre.";
      tr.append(c);
      righe.push(tr);
    }
    tabella.replaceChildren(...righe);
    avviso.textContent = "";
    try { localStorage.setItem(CHIAVE, JSON.stringify(Object.fromEntries(campi.map((c) => [c.dataset.f, c.value])))); } catch (e) {}
  }

  try {
    const salvati = JSON.parse(localStorage.getItem(CHIAVE) || "null");
    if (salvati) for (const c of campi) if (salvati[c.dataset.f] != null) c.value = salvati[c.dataset.f];
  } catch (e) {}

  form.addEventListener("input", calcola);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(calcola, 0));
  calcola();
})();
