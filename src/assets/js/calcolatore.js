/* Calcolatore di scaling: formule di /sistema/scaling-divino/
   e /sistema/ascensione-divina/. Arrotondamento all'intero più vicino (,5 per eccesso). */
(function () {
  "use strict";
  const form = document.querySelector("[data-calcolatore]");
  const corpo = document.querySelector("[data-c-risultati]");
  const avviso = document.querySelector("[data-c-avviso]");
  if (!form || !corpo) return;

  const campo = (n) => form.querySelector(`[data-c="${n}"]`);
  const leggi = (n, min, max, def) => {
    const v = Number(campo(n).value);
    if (campo(n).value === "" || !Number.isFinite(v)) return def;
    return Math.min(max, Math.max(min, Math.round(v)));
  };
  const arrotonda = (x) => Math.floor(x + 0.5);
  const num = (x) => x.toLocaleString("it-IT");
  const dec = (x) => x.toLocaleString("it-IT", { minimumFractionDigits: 0, maximumFractionDigits: 4 });
  const segno = (x) => (x >= 0 ? "+" : "−") + Math.abs(x);
  const mod = (p) => Math.floor((p - 10) / 2);
  const bd = (nd) => (nd <= 5 ? 2 : nd <= 10 ? 3 : nd <= 15 ? 4 : 6);
  const grado = (nd) => (nd <= 5 ? "Eroe Asceso" : nd <= 10 ? "Divinità Minore" : nd <= 15 ? "Divinità Intermedia" : "Divinità Maggiore");
  const comp = (lv) => 2 + Math.floor((lv - 1) / 4);

  const cella = (testo, tag = "td") => { const c = document.createElement(tag); c.textContent = testo; return c; };

  function calcola() {
    const lv = leggi("livello", 1, 20, 20);
    const nd = leggi("nd", 1, 20, 1);
    const pf = leggi("pf", 1, 1e7, 1);
    const ca = leggi("ca", 0, 60, 10);
    const fr = leggi("for", 1, 40, 10);
    const de = leggi("des", 1, 40, 10);
    const car = leggi("car", 1, 40, 10);
    const dannoVuoto = campo("danno").value === "";
    const danno = leggi("danno", 0, 1e7, 0);

    const b = bd(nd), c = comp(lv);
    const multPF = 2 + (nd * nd) / 8;
    const multDanno = 2 + (nd * nd) / 16;
    const bonusCA = arrotonda((nd * 3) / 10);
    const mFor = mod(fr), mDes = mod(de), mCar = mod(car);
    const massiccia = fr >= 26;
    const modTxC = massiccia ? Math.max(mFor, mDes) : mDes;
    const tetto = 20 + nd;

    const righe = [
      ["Grado di Divinità", grado(nd), `${nd}d`],
      ["Bonus Divino (Bd)", segno(b), "fisso per fascia di rango"],
      ["Bonus di Competenza", segno(c), `livello mortale ${lv}`],
      ["Caratteristiche Massime", String(tetto), "21 a 1d, +1 per livello divino"],
      ["PF totali", num(arrotonda(pf * multPF)), `${num(pf)} × (2 + nd²/8) = ${num(pf)} × ${dec(multPF)}`],
      ["Moltiplicatore danno", `×${dec(multDanno)}`, "2 + nd²/16"],
    ];
    if (!dannoVuoto) righe.push(["Danno scalato", num(arrotonda(danno * multDanno)), `${num(danno)} × ${dec(multDanno)}`]);
    righe.push(
      ["CA", String(ca + bonusCA), `${ca} + (nd × 0,30 = ${segno(bonusCA)})`],
      ["Tiro per Colpire", segno(modTxC + c + b), massiccia ? `migliore fra mod FOR e DES (FOR ≥ 26) ${segno(modTxC)} + Comp ${segno(c)} + Bd ${segno(b)}` : `mod DES ${segno(mDes)} + Comp ${segno(c)} + Bd ${segno(b)}`],
      ["Bonus al danno", segno(mFor), "mod FOR"],
      ["CD (abilità e incantesimi)", String(8 + mCar + c + b), `8 + mod ${segno(mCar)} + Comp ${segno(c)} + Bd ${segno(b)}`],
      ["TS con competenza", segno(mCar + c + b), `sulla caratteristica di classe: mod ${segno(mCar)} + Comp + Bd`],
      ["TS senza competenza", segno(mCar + b), "il Bd vale su tutti i TS"],
    );

    corpo.replaceChildren(...righe.map(([v, r, f]) => {
      const tr = document.createElement("tr");
      tr.append(cella(v, "th"), cella(r), cella(f));
      tr.firstChild.scope = "row";
      return tr;
    }));

    const avvisi = [];
    if (nd <= 5 && lv < 15) avvisi.push("Da 1d a 5d serve il livello mortale 15 o più.");
    if (nd >= 6 && lv < 20) avvisi.push("Da 6d in poi serve il livello mortale 20.");
    if (Math.max(fr, de, car) > tetto) avvisi.push(`Un punteggio supera le Caratteristiche Massime (${tetto}): vale solo se la parte oltre il tetto è mortale.`);
    avviso.textContent = avvisi.join(" ");
  }

  form.addEventListener("input", calcola);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(calcola, 0));
  calcola();
})();
