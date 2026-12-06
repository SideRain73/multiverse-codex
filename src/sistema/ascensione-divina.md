---
layout: pagina.njk
title: L'Ascensione Divina
sezione: Il sistema m+nd
occhiello: Il sistema m+nd · Capitolo 2
sottotitolo: Requisiti, Rango Divino, Bonus Divino e Caratteristiche Massime.
permalink: /sistema/ascensione-divina/
---
{% inbreve %}
Diventare dio richiede tre cose: essere arrivato in alto come mortale, avere qualcuno che crede in te senza riserve e un luogo consacrato al tuo nome. Poi serve abbastanza fede da varcare la soglia.
{% endinbreve %}

## I tre requisiti per il primo livello divino (1d)

Prima di poter acquisire livelli divini, qualsiasi personaggio originariamente mortale deve soddisfare **tutti e tre** i requisiti:

1. **Il Credente** — almeno un singolo essere vivente che creda ciecamente in lui. La statistica Fedeltà del credente è in sviluppo.
2. **Il Monumento sacro** — almeno uno tra: edicola sacra o votiva, mausoleo, chiesa, statua, presepe, tabernacolo.
3. **Livello mortale 15+**.

Soddisfatti i requisiti, il passaggio a 1d avviene al raggiungimento della soglia di **15.000 [[QP]]** (vedi [Quintessenza](/sistema/quintessenza/)).

## Qualità del monumento

Il [[monumento sacro|monumento]] conta come requisito solo se qualità e condizione lo giustificano — la valutazione è del DM. Scala di qualità di riferimento: **povero · modesto · buono · eccellente · magnifico**. Un'edicola diroccata e dimenticata potrebbe non contare; una statua modesta ma curata sì.

## Rango Divino e Gradi di Divinità

{% inbreve %}
Ciò che sei diventato non si perde: è il tuo Rango Massimo. Quanto sei forte adesso, invece, può calare se spendi la tua Quintessenza, e risale con la fede. Un dio indebolito è ancora un dio.
{% endinbreve %}

<div class="tabella-scroll">

| Fascia nd | Grado di Divinità |
|---|---|
| 1d – 5d | **Eroe Asceso** (Quasi-Divinità) |
| 6d – 10d | **Divinità Minore** |
| 11d – 15d | **Divinità Intermedia** |
| 16d – 20d | **Divinità Maggiore** |

</div>

Il [[Rango Divino]] si articola in due valori:

- **[[Rango Massimo]]** — derivato dai QP Massimi Raggiunti (il picco storico, che non scende mai). **Permanente**: la perdita di fedeli blocca l'accumulo futuro ma non riduce né i QP Massimi né le abilità di Divine Path già sbloccate a quel rango.
- **[[Rango Corrente]]** — derivato dai QP Correnti (il pool spendibile in questo momento — vedi [Overflow Casting](/sistema/quintessenza/#overflow-casting) e [Donazione di QP](/sistema/quintessenza/#donazione-di-qp-tra-divinita)). Determina le formule di scaling *attuali*: PF, danno, CA, Bd, TS, stat cap. Non può mai superare il Rango Massimo.

> Esempio: un personaggio con Rango Massimo 10d (tutte le abilità fino a 10d sbloccate per sempre) che scende a 500.000 QP Correnti ha Rango Corrente 8d: usa le formule di scaling da 8d finché non rigenera QP, ma resta in grado di usare le abilità di 9d e 10d, semplicemente con numeri più deboli finché il Corrente non risale.

{% insviluppo "In sviluppo — Flusso Divino" %}
Il [[Flusso Divino]], meccanica separata che agisce **solo sul Rango Corrente**, sarà completato in una sessione dedicata.
{% endinsviluppo %}

## Bonus Divino (Bd)

{% inbreve %}
La tua natura divina ti rende più preciso, più difficile da resistere e più saldo contro ogni minaccia. Il bonus cresce a ogni Grado di Divinità e vale su tutti i tiri salvezza.
{% endinbreve %}

Il [[Bd]] si somma a **tiri per colpire, CD degli incantesimi/abilità e a tutti i tiri salvezza**, con o senza competenza, in aggiunta al Bonus di Competenza dove presente. È fisso e identico per tutti i Divine Path:

<div class="tabella-scroll">

| Fascia nd | Bd |
|---|---|
| 1d – 5d | **+2** |
| 6d – 10d | **+3** |
| 11d – 15d | **+4** |
| 16d – 20d | **+6** |

</div>

## Caratteristiche Massime (stat cap)

Per i mortali ascesi, il limite massimo dei punteggi di caratteristica parte da **21 a 1d** e aumenta di **+1 per livello divino**, fino a **40 a 20d**. Il valore esatto per ogni nd è nella tabella di progressione di ciascun Divine Path (colonna sempre identica) e nelle [Tabelle riassuntive](/riferimento/tabelle-riassuntive/).

**APC e tetto.** Se un [[APC divini|APC divino]] porterebbe un punteggio oltre il tetto del rango, i punti in eccesso **non si perdono**: si accantonano e si applicano in un rango successivo, appena il tetto lo consente. Esempio: con la primaria a 20, l'APC di 1d (tetto 21) dà +1 subito e +1 accantonato, che si applica a 2d (tetto 22).

**Tetto mortale.** Prima dell'ascensione, e per la parte mortale di ogni punteggio, il [[tetto mortale|tetto]] è **20** per qualsiasi classe e razza mortale. Lo alzano solo **Tomi, Manuali, *Desiderio*** e le **creazioni del DM**. Unica eccezione di classe: **Campione Primordiale** (Barbaro, livello 20) dà +4 a FOR e COS e alza il loro tetto a 24.

**Parte mortale e parte divina.** Il punteggio di un mortale asceso ha due parti:

- la **parte mortale** (progressione mortale, capstone, Tomi, Manuali, *Desiderio*, creazioni del DM) non viene mai tagliata dalle Caratteristiche Massime;
- la **parte divina** (APC divini, eccezioni dichiarate come *Riflessi Precognitivi*) vale solo fino alle Caratteristiche Massime del **Rango Corrente**.

{% riquadro "Punteggio effettivo" %}
Il maggiore fra **(parte mortale)** e **(parte mortale + parte divina, al massimo le Caratteristiche Massime del Rango Corrente)**.
{% endriquadro %}

Esempio: un Barbaro con FOR 24 da *Campione Primordiale* resta a FOR 24 anche a 1d (tetto 21); un APC divino su FOR si accantona finché il tetto non lo consente. Se il **Rango Corrente scende**, la parte divina sopra il nuovo tetto resta **sospesa** e torna quando il rango risale.

**Oggetti che fissano un punteggio** (es. *Cintura della Forza dei Giganti*): il valore vale finché indossi l'oggetto, ma non è il tuo punteggio reale e non conta per il tetto né per gli APC.

Il cap regola solo i personaggi che crescono. Le creature di natura divina *nata* non vi sono soggette: i loro punteggi biologici precedono l'ascensione. I PNG non hanno tetto: i loro punteggi li assegna il DM.

## Requisiti di livello base per fascia

<div class="tabella-scroll">

| Livelli divini | Requisito |
|---|---|
| 1d – 5d | Livello mortale 15+ |
| 6d – 20d | Livello mortale 20 |

</div>

Un personaggio 15+5d che vuole raggiungere 6d deve prima completare la progressione mortale fino al livello 20.

## Statistica Fedeltà del Credente

{% insviluppo %}
Questa sezione sarà completata in una sessione dedicata.
{% endinsviluppo %}
