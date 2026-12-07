/* Filtri dell'elenco oggetti: tutto nel browser, nessun server. */
(function () {
  "use strict";
  const form = document.querySelector("[data-filtri-oggetti]");
  if (!form) return;
  const voci = [...document.querySelectorAll(".voce-oggetto")];
  const gruppi = [...document.querySelectorAll("[data-gruppo]")];
  const conteggio = form.querySelector("[data-conteggio]");
  const nessuno = document.querySelector("[data-nessuno]");
  const CHIAVE = "codex-filtri-oggetti";
  const campo = (n) => form.querySelector(`[data-f="${n}"]`);

  const applica = () => {
    const nome = campo("nome").value.trim().toLowerCase();
    const filtri = ["rarita", "categoria", "sintonia"].map((k) => [k, campo(k).value]).filter(([, v]) => v);
    let visibili = 0;
    voci.forEach((li) => {
      const ok = (!nome || li.dataset.nome.includes(nome)) && filtri.every(([k, v]) => li.dataset[k] === v);
      li.hidden = !ok;
      if (ok) visibili++;
    });
    // Un gruppo di rarità senza oggetti visibili sparisce, titolo compreso
    gruppi.forEach((g) => { g.hidden = !g.querySelector(".voce-oggetto:not([hidden])"); });
    conteggio.textContent = visibili === 1 ? "1 oggetto" : `${visibili} oggetti`;
    nessuno.hidden = visibili !== 0;
    try {
      const stato = {};
      form.querySelectorAll("[data-f]").forEach((el) => { stato[el.dataset.f] = el.value; });
      sessionStorage.setItem(CHIAVE, JSON.stringify(stato));
    } catch (e) {}
  };

  // Ripristina i filtri della sessione (utile tornando indietro da una scheda)
  try {
    const salvato = JSON.parse(sessionStorage.getItem(CHIAVE) || "null");
    if (salvato) form.querySelectorAll("[data-f]").forEach((el) => { if (el.dataset.f in salvato) el.value = salvato[el.dataset.f]; });
  } catch (e) {}

  form.addEventListener("input", applica);
  form.addEventListener("change", applica);
  form.addEventListener("reset", () => setTimeout(applica, 0));
  form.addEventListener("submit", (e) => e.preventDefault());
  applica();
})();
