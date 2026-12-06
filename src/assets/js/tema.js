/* Applica tema e dimensione del testo salvati prima del disegno della pagina
   (caricato in <head> senza defer, così non c'è il lampo del tema sbagliato). */
(function () {
  try {
    var t = localStorage.getItem("codex-tema"); if (t) document.documentElement.dataset.theme = t;
    var s = localStorage.getItem("codex-testo"); if (s) document.documentElement.dataset.size = s;
  } catch (e) {}
})();
