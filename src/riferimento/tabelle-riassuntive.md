---
layout: pagina.njk
title: Tabelle riassuntive
sezione: Riferimento
occhiello: Riferimento · Appendice A
sottotitolo: Tutti i numeri del sistema m+nd in un posto solo.
stampabile: true
permalink: /riferimento/tabelle-riassuntive/
---
## Bonus Divino per fascia

{% tabellaSistema "bd-gradi" %}

## Soglie QP per Rango Divino

{% tabellaSistema "qp" %}

## Caratteristiche Massime per nd

{% tabellaSistema "caratteristiche" %}

## Costi QP dell'Overflow Casting

{% insviluppo "In sviluppo — regola in vigore, aperta a revisione" %}
Vedi [Overflow Casting](/sistema/quintessenza/#overflow-casting).
{% endinsviluppo %}

**Chierici e Paladini mortali** (QP della propria divinità, costo fisso):

{% tabellaSistema "overflow-mortali", 3, "QP" %}

**Incantatori divini** (QP Correnti propri; slot di 9° = {{ sistema.testo.overflowQuotaNono }} della soglia del Rango Corrente, ÷3 per livello, alla centinaia):

{% tabellaSistema "overflow-divini" %}

Costo minimo in revisione. **—** = senza un costo minimo, questi slot arrotonderebbero a zero.
{.nota-tabella}

## Formule di scaling

Valgono per gli esseri divini, PG inclusi. Dettagli in [Scaling divino](/sistema/scaling-divino/).

<div class="tabella-scroll">

| Valore | Formula |
|---|---|
| PF totali | {{ sistema.testo.pf }} |
| Moltiplicatore danno | {{ sistema.testo.multDanno }} — su attacchi, incantesimi, cure in dadi e abilità di Divine Path; non su % dei PF né su valori derivati già scalati |
| CA | {{ sistema.testo.ca }}, bonus arrotondato all'intero più vicino |
| TxC | **mod Destrezza** + Bonus Competenza + Bd *(FOR ≥ 26: migliore tra FOR e DES)* |
| Bonus al danno | **mod Forza** |
| CD | 8 + mod caratteristica + Bonus Competenza + Bd |
| TS | mod caratteristica + Bonus Competenza (se competenti) + Bd, su **tutti** i TS |
| Arrotondamento | All'intero più vicino (,5 per eccesso), per ogni formula, metà e terzi compresi; deroghe registrate: tetto CR in Addestrare Animali per difetto, Animali Addestrati in missione per eccesso |

</div>

## Moltiplicatori di riferimento per nd

{% tabellaSistema "moltiplicatori" %}
