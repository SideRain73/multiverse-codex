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
  // Numeri del sistema: arrivano da src/_data/sistema.js tramite la pagina, unica fonte
  let S = null;
  try { S = JSON.parse(document.getElementById("dati-sistema").textContent); } catch (e) { return; }
  const fasciaDi = (nd) => S.fasce.find((f) => nd >= f.da && nd <= f.a) || S.fasce[S.fasce.length - 1];
  const bd = (nd) => fasciaDi(nd).bd;
  const grado = (nd) => fasciaDi(nd).grado;
  const virgola = (x) => String(x).replace(".", ",");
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
    const multPF = S.costante + (nd * nd) / S.divisorePF;
    const multDanno = S.costante + (nd * nd) / S.divisoreDanno;
    const bonusCA = arrotonda(Math.round(nd * S.caPerNd * 1e6) / 1e6);
    const formulaPF = `${S.costante} + nd²/${S.divisorePF}`;
    const formulaDanno = `${S.costante} + nd²/${S.divisoreDanno}`;
    const mFor = mod(fr), mDes = mod(de), mCar = mod(car);
    const massiccia = fr >= 26;
    const modTxC = massiccia ? Math.max(mFor, mDes) : mDes;
    const tetto = S.tettoMortale + nd;

    const righe = [
      ["Grado di Divinità", grado(nd), `${nd}d`],
      ["Bonus Divino (Bd)", segno(b), "fisso per fascia di rango"],
      ["Bonus di Competenza", segno(c), `livello mortale ${lv}`],
      ["Caratteristiche Massime", String(tetto), `${S.tettoMortale + 1} a 1d, +1 per livello divino`],
      ["PF totali", num(arrotonda(pf * multPF)), `${num(pf)} × (${formulaPF}) = ${num(pf)} × ${dec(multPF)}`],
      ["Moltiplicatore danno", `×${dec(multDanno)}`, formulaDanno],
    ];
    if (!dannoVuoto) righe.push(["Danno scalato", num(arrotonda(danno * multDanno)), `${num(danno)} × ${dec(multDanno)}`]);
    righe.push(
      ["CA", String(ca + bonusCA), `${ca} + (nd × ${virgola(S.caPerNd.toFixed(2))} = ${segno(bonusCA)})`],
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
