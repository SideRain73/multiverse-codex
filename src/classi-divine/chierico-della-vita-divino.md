---
layout: pagina.njk
title: Chierico della Vita Divino
sezione: Classi Divine
occhiello: Classe Divina · Divine Path
sottotitolo: L'Incarnazione della Vita · Progressione divina 1d–20d
stampabile: true
permalink: /classi-divine/chierico-della-vita-divino/
---
{% inbreve %}
La vita non ti attraversa: sgorga da te. Curi, proteggi, annulli le ferite prima che accadano. Al vertice puoi rendere immortale un'intera terra, legando la tua legge a un tempio e a un artefatto.
{% endinbreve %}

<dl class="scheda">
<div><dt>Base mortale</dt><dd><a href="https://www.dndbeyond.com/classes/cleric">Chierico (Dominio della Vita)</a></dd></div>
<div><dt>Caratteristica della classe</dt><dd><strong>SAG</strong></dd></div>
<div><dt>Risorsa di path</dt><dd>[[Grazia]]</dd></div>
<div><dt>CD delle abilità</dt><dd><strong>8 + mod SAG + Bonus di Competenza + [[Bd]]</strong></dd></div>
</dl>

{% riquadro "Regola d'Oro" %}
La Grazia è una [[risorsa di path]]: non si sovrappone mai ai [[QP]] né agli slot incantesimo. Fa eccezione solo *Il Ritorno* (5d), il cui costo è una perdita di [[Rango Corrente]]: è un'[[eccezione dichiarata]].
{% endriquadro %}

{% vaialrango %}

## Risorsa del path

<div class="tabella-scroll">

| Aspetto | Valore |
|---|---|
| **Base a 1d** | 5 |
| **Crescita** | +1 per livello divino |
| **A 20d** | 24 |
| **Recupero** | Tutta con un riposo lungo |
| **In combattimento** | +1 quando un alleato che puoi vedere scende a 0 PF, mai oltre il pool |

</div>

Ogni abilità attiva costa Grazia, salvo *Il Ritorno*.

**Slot incantesimo e QP.** Il Chierico resta un incantatore completo. Gli slot costano **zero QP**; i QP Correnti si consumano solo con l'[[Overflow Casting]] a slot esauriti, in rapporto 1:1, al costo di un incantatore divino. Nessuna abilità del path spende Grazia per lanciare incantesimi, e nessun incantesimo spende Grazia.

## Tabella 1d → 20d

<div class="tabella-scroll progressione" data-pagefind-ignore>

| nd | Bd | Grazia | Car. Max | SAG raggiungibile | Abilità del rango | Tipo | Costo | Requisiti |
|---|---|---|---|---|---|---|---|---|
| [1d](#rango-1d) | +2 | 5 | 21 | 21 | **APC** · Sorgente di Grazia | Attiva (azione bonus) | 1 | lv base 15+ |
| [2d](#rango-2d) | +2 | 6 | 22 | 22 | Benedizione del Vivente | Attiva (azione bonus) | 3 | lv base 15+ |
| [3d](#rango-3d) | +2 | 7 | 23 | 22 | Verdetto Radiante | Passiva | — | lv base 15+ |
| [4d](#rango-4d) | +2 | 8 | 24 | 24 | **APC** · Marchio della Mortalità | Attiva | 4 | lv base 15+ |
| [5d](#rango-5d) | +2 | 9 | 25 | 24 | Il Ritorno | Passiva | 2 Ranghi Correnti | lv base 15+ |
| [6d](#rango-6d) | +3 | 10 | 26 | 24 | Marea Vitale | Attiva | 5 | lv base 20 |
| [7d](#rango-7d) | +3 | 11 | 27 | 24 | Egida della Fede | Reazione | 3 | lv base 20 |
| [8d](#rango-8d) | +3 | 12 | 28 | 26 | **APC** · Condanna della Carne | Attiva | 3 | lv base 20 |
| [9d](#rango-9d) | +3 | 13 | 29 | 26 | Alba Purificatrice | Attiva | 6 | lv base 20 |
| [10d](#rango-10d) | +3 | 14 | 30 | 26 | Inversione della Ferita | Reazione | 4 | lv base 20 |
| [11d](#rango-11d) | +4 | 15 | 31 | 26 | Dono della Vita | Attiva (rituale) | 6 | lv base 20 |
| [12d](#rango-12d) | +4 | 16 | 32 | 28 | **APC** · Sigillo dell'Ultimo Respiro | Attiva | 7 | lv base 20 |
| [13d](#rango-13d) | +4 | 17 | 33 | 28 | Restituzione Totale | Attiva | 10 | lv base 20 |
| [14d](#rango-14d) | +4 | 18 | 34 | 28 | Giudizio della Vita | Attiva | 8 | lv base 20 |
| [15d](#rango-15d) | +4 | 19 | 35 | 28 | Incarnazione della Vita | Attiva | 11 | lv base 20 |
| [16d](#rango-16d) | +6 | 20 | 36 | 30 | **APC** · Comunione Divina | Attiva | 12 | lv base 20 |
| [17d](#rango-17d) | +6 | 21 | 37 | 30 | Sovrabbondanza | Attiva | 12 | lv base 20 |
| [18d](#rango-18d) | +6 | 22 | 38 | 30 | Revoca del Privilegio | Attiva | 13 | lv base 20 |
| [19d](#rango-19d) | +6 | 23 | 39 | 30 | Il Raccolto | Attiva | 13 | lv base 20 |
| [20d](#rango-20d) | +6 | 24 | 40 | 32 | **APC** · Il Respiro Trattenuto | Attiva · rituale | 14 · — | lv base 20 |

</div>

Il costo è in Grazia. A 20d *Il Respiro Trattenuto* costa 14 Grazia; la modalità *Legge della Vita* è un rituale senza costo.
{.nota-tabella}

**SAG raggiungibile.** È la SAG massima con SAG iniziale 20 e tutti gli APC sulla SAG. A 1d il tetto è 21: l'APC dà +1 subito e +1 accantonato, applicato a 2d. Da lì ogni APC porta +2, fino a **32** a 20d. La colonna **Car. Max** resta il tetto di sistema del Rango Corrente (21 → 40).

## Regole del path

**CD delle abilità.** Sempre **8 + mod SAG + Bonus di Competenza + [[Bd]]**. Nessuna CD fissa in tutta la classe.

**Cura di Grazia.** Termine usato da più abilità. Vale **(10 + nd/2)% dei PF massimi del bersaglio**, all'intero più vicino. Non funziona su non-morti e costrutti. È in % dei PF, quindi non riceve il [[moltiplicatore danno]].

<div class="tabella-scroll">

| nd | 1d | 2d | 3d | 4d | 5d | 6d | 7d | 8d | 9d | 10d |
|---|---|---|---|---|---|---|---|---|---|---|
| **Cura** | 11% | 11% | 12% | 12% | 13% | 13% | 14% | 14% | 15% | 15% |

</div>

<div class="tabella-scroll">

| nd | 11d | 12d | 13d | 14d | 15d | 16d | 17d | 18d | 19d | 20d |
|---|---|---|---|---|---|---|---|---|---|---|
| **Cura** | 16% | 16% | 17% | 17% | 18% | 18% | 19% | 19% | 20% | 20% |

</div>

**Composizione delle cure.** In un round una creatura riceve al massimo **una** cura del Chierico, di path o di incantesimo. Vale anche sulle tue auto-cure. I PF temporanei non sono cure.

**Una sola attiva d'azione per turno.** In ogni tuo turno usi al massimo **un'abilità attiva** di path che richiede un'azione. Le reazioni e le abilità in azione bonus non rientrano nel limite. Gli incantesimi restano liberi.

**Dono Vitale.** Vale **il 10% dei PF massimi del donatore**. Lo usa *Dono della Vita* (11d).

**Rango e Grado.** Il [[Rango Massimo]] è il rango più alto mai raggiunto da una creatura e non scende mai; un mortale ha Rango 0. Il [[Grado di Divinità]] è la sua fascia: Eroe Asceso (1d–5d), Divinità Minore (6d–10d), Intermedia (11d–15d), Maggiore (16d–20d). Le abilità possono riferirsi all'uno o all'altro.

**Origine.** Gli effetti di [[origine mortale]] sono quelli lanciati o prodotti da un mortale; gli incantesimi di un essere divino sono di origine divina.

**Moltiplicatore danno.** Tutti i dadi e i valori fissi di danno delle abilità sono **dadi base**: si applica il moltiplicatore di sistema. Non si applica ai valori in % dei PF, danni e cure, né ai valori derivati già scalati. Le cure in dadi dei tuoi **incantesimi** ricevono il moltiplicatore.

**Cicli.** *[[Incontro]]* = lo scontro intero · *[[giornata d'avventura]]* = fino al riposo lungo successivo.

**Note di interazione.**

- *Sorgente di Grazia* e *Benedizione del Vivente* sono in azione bonus: si usano nello stesso turno di un'attiva d'azione o di un incantesimo.
- *Egida della Fede* dà PF temporanei, non cure.
- *Inversione della Ferita* e *Restituzione Totale* riportano indietro gli eventi: non sono resurrezioni.

## Fascia 1d–5d · Eroe Asceso

{% abilita "1d", "APC — Aumento Punteggio Caratteristica", "rango-1d", "Passiva · Nessun costo" %}
Aumenti di 2 punti un punteggio a tua scelta, oppure di 1 punto due punteggi diversi, entro le [[Caratteristiche Massime]] del Rango Corrente. I punti che il tetto non ti consente di applicare si accantonano e li applichi in un rango successivo, appena il tetto lo permette. Gli [[APC divini|APC]] si ottengono a **1d, 4d, 8d, 12d, 16d, 20d**: sei in totale, +12 punti.
{% endabilita %}

{% abilita "1d", "Sorgente di Grazia", "sorgente-di-grazia", "Attiva · Azione bonus · 1 Grazia" %}
La vita non ti attraversa: sgorga da te. Indichi una creatura, e ciò che era rotto smette di esserlo.
{.narrativa}

Una creatura entro **18 m** recupera PF pari alla **Cura di Grazia**. Inoltre puoi terminare **una** di queste cose che la affligge:

- una condizione;
- una malattia;
- una maledizione;
- un livello di esaurimento.

Se i suoi PF massimi erano ridotti, tornano al loro valore.

Conta come cura per la composizione delle cure: la creatura non riceve un'altra tua cura nello stesso round.
{% endabilita %}

{% abilita "2d", "Benedizione del Vivente", "rango-2d", "Attiva · Azione bonus · 3 Grazia · Dura 1 incontro" %}
Presti a un altro un frammento di ciò che sei. Per lui, per un po', il mondo arriva un istante più tardi.
{.narrativa}

Un alleato entro **18 m** ottiene, per **1 incontro**:

- **+1 [[GV]]** a tiri per colpire, prove di caratteristica e TS;
- gli attacchi contro di lui hanno **−1 GV**.

Un solo alleato per volta: benedirne un altro termina la benedizione precedente.
{% endabilita %}

{% abilita "3d", "Verdetto Radiante", "rango-3d", "Passiva · Nessun costo" %}
Ciò che ha rubato la vita non merita di tenerla, e chi cade sotto la tua luce non serve più nessun padrone.
{.narrativa}

- I tuoi attacchi e i tuoi trucchetti infliggono **+1d8 danni radiosi**.
- Contro **non-morti, immondi e creature riportate in vita** da qualunque effetto infliggono invece **+2d8 danni radiosi**.

**Il verdetto.** Una creatura che muore per un tuo danno radioso **non può essere rianimata, posseduta né trasformata in non-morto** da mezzi di origine mortale, né da mezzi divini di Rango Massimo inferiore al tuo.
{% endabilita %}

{% abilita "4d", "APC — Aumento Punteggio Caratteristica", "rango-4d", "Passiva · Nessun costo" %}
Come al 1d: +2 a un punteggio o +1 a due punteggi diversi, entro le Caratteristiche Massime del Rango Corrente.
{% endabilita %}

{% abilita "4d", "Marchio della Mortalità", "marchio-della-mortalita", "Attiva · Azione · 4 Grazia" %}
Gli ricordi che è mortale. Anche se non lo è mai stato.
{.narrativa}

Una creatura entro **18 m** fa un **TS su CAR** contro la tua CD.

- **Fallimento:** per **1 incontro** perde **ogni rigenerazione e ogni recupero automatico di PF**; le sue **resistenze ai danni sono annullate** e le sue **immunità ai danni scendono a resistenze**.
- **Successo:** gli stessi effetti, fino alla fine del tuo prossimo turno.

Non rimuove le immunità del tutto: quello è il compito della *Revoca del Privilegio* (18d).
{% endabilita %}

{% abilita "5d", "Il Ritorno", "rango-5d", "Passiva · Costo: 2 Ranghi Correnti, nessun costo in Grazia · Eccezione dichiarata" %}
La morte è una porta che, per te, si apre da entrambi i lati.
{.narrativa}

Quando muori, il tuo corpo diventa **inviolabile**: non può essere distrutto, disintegrato, divorato, animato, rubato né alterato da alcun effetto, divino compreso. **Al termine del quinto giorno (120 ore)** torni in vita nello stesso luogo, con PF massimi.

**Costo.** Il tuo **Rango Corrente scende di 2**. Vengono consumati i QP Correnti pari alla differenza fra la soglia del tuo Rango Corrente e quella di due ranghi sotto, calcolata sulle [soglie in vigore](/sistema/quintessenza/). Poiché i tuoi QP Correnti sono sempre almeno pari alla soglia del Rango Corrente, il costo si può sempre pagare.

**Cosa perdi e cosa no.** Il **Rango Massimo non cambia**: conservi **tutte** le abilità sbloccate, comprese quelle dei due ranghi persi. Calano invece PF, moltiplicatore danno, CA, Bd e tetto di caratteristiche, che dipendono dal Rango Corrente. Si risale accumulando QP, cioè tornando dai fedeli.

**Quando non si attiva.** Se al momento della morte il tuo **Rango Corrente è inferiore a 2d**, non ci sono due ranghi da cedere: l'abilità non si attiva e resti morto. Un Overflow Casting spinto poco prima di morire può farti scendere sotto quella soglia.

Nessun limite d'uso: il costo cresce da solo, di ordini di grandezza.

*Esempio sulle soglie attuali:*

<div class="tabella-scroll">

| Muore a | Torna a | QP Correnti consumati | Bd |
|---|---|---|---|
| 5d | 3d | 28.200 | +2 → +2 |
| 8d | 6d | 221.300 | +3 → +3 |
| 11d | 9d | 2.909.400 | **+4 → +3** |
| 15d | 13d | 6.664.400 | +4 → +4 |
| 16d | 14d | **44.707.200** | **+6 → +4** |
| 20d | 18d | **102.408.200** | +6 → +6 |

</div>
{% endabilita %}

## Fascia 6d–10d · Divinità Minore

{% abilita "6d", "Marea Vitale", "rango-6d", "Attiva · Azione · 5 Grazia · 1 volta per incontro" %}
Non guarisci una persona. Guarisci un momento, e il terreno su cui accade se ne ricorda per sempre.
{.narrativa}

**La marea.** Ogni alleato entro **1 km** che puoi vedere riceve una **Cura di Grazia** e, se vuoi, termina **una** condizione malevola che lo affligge.

**Terra Viva.** Il terreno entro **30 m** da te diventa **Terra Viva** in modo permanente:

- le malattie non vi attecchiscono;
- le creature viventi che vi fanno un riposo breve recuperano il **doppio** dei dadi vita spesi;
- i non-morti non vi rigenerano e non vi si possono creare.

Se la Terra Viva si sovrappone alla terra morta di un Negromante (*Ondata Funebre*), prevale l'effetto di chi ha il Rango Massimo più alto.
{% endabilita %}

{% abilita "7d", "Egida della Fede", "rango-7d", "Reazione · 3 Grazia · Una volta per round" %}
La fede si mette in mezzo prima che il colpo arrivi, e il colpo, quando arriva, trova meno di quanto cercava.
{.narrativa}

Reazione, quando tu o un alleato entro **18 m** subite danni. Il bersaglio:

- ha **resistenza a tutti i danni** fino all'inizio del tuo prossimo turno, compresi i danni che hanno attivato la reazione;
- riceve **PF temporanei** pari alla **Cura di Grazia**.

I PF temporanei **non si cumulano** con sé stessi né con *Sovrabbondanza*: si applica il valore più alto. Sono PF temporanei, non una cura: la composizione delle cure non li limita. **Mai immunità.**
{% endabilita %}

{% abilita "8d", "APC — Aumento Punteggio Caratteristica", "rango-8d", "Passiva · Nessun costo" %}
Come al 1d: +2 a un punteggio o +1 a due punteggi diversi, entro le Caratteristiche Massime del Rango Corrente.
{% endabilita %}

{% abilita "8d", "Condanna della Carne", "condanna-della-carne", "Attiva · Azione · 3 Grazia" %}
Non gli togli la vita. Gli togli la *quantità* di vita che gli spetta.
{.narrativa}

Una creatura entro 18 m effettua un **TS su COS**. Fallendo, riceve un **Marchio della Condanna** e i suoi **PF massimi calano del 10%**; i PF correnti calano della stessa cifra.

- **Marchi 1°–4°.** Svaniscono **tutti insieme** se la creatura completa un **riposo lungo**, e con essi la riduzione. Per accumularli devi incalzare il bersaglio senza dargli tregua.
- **5° marchio.** La riduzione del 10% diventa **permanente**. L'unico modo per riguadagnare quei PF è ottenere la rimozione del marchio da **un'altra divinità della Vita di Rango Massimo pari o superiore** a quello di chi lo ha inflitto.
- **Una sola riduzione permanente per creatura.** Raggiunto il quinto marchio, ulteriori imposizioni su quella creatura non hanno alcun effetto.

Si applica **anche ai personaggi giocanti**. Una condanna permanente inflitta a un PG è un gancio diplomatico, non una condanna a morte: esiste sempre una divinità della Vita a cui chiedere.
{% endabilita %}

{% abilita "9d", "Alba Purificatrice", "rango-9d", "Attiva · Azione · 6 Grazia · 1 volta per incontro" %}
La stessa luce che brucia l'uno rimargina l'altro. Non è misericordia: è la stessa cosa vista da due lati.
{.narrativa}

Un'alba si accende intorno a te, fino a **1 km**.

- Ogni **nemico** nell'area fa un **TS su DES** contro la tua CD: **30d8** danni radiosi se fallisce, metà se riesce. Contro **non-morti e immondi** i danni sono **60d8** e il TS ha **svantaggio**.
- Ogni **alleato** nell'area riceve una **Cura di Grazia**.

**Terra consacrata.** Per **7 giorni** l'area resta consacrata: i non-morti non vi possono entrare né esservi creati, e gli immondi vi hanno svantaggio ai TS.
{% endabilita %}

{% abilita "10d", "Inversione della Ferita", "rango-10d", "Reazione · 4 Grazia" %}
Non curi la ferita. Torni all'istante prima, e la ferita non c'è mai stata.
{.narrativa}

Reazione, quando un alleato entro **18 m** subisce danni o un effetto che ne altera lo stato.

**Annulli l'evento, non i PF.** Il mondo torna all'**istante prima**: l'evento non è mai avvenuto, e con esso non avviene nulla di ciò che portava con sé: la condizione applicata, la riduzione di PF massimi, la perdita di risorse e la **morte stessa**, se l'evento l'avrebbe causata.

**È un riavvolgimento, non una resurrezione.** Per questo non la fermano gli effetti che impediscono di tornare in vita (un marchio, un sigillo, una clausola contro la resurrezione): la creatura non torna in vita, perché non è mai morta.

**Frequenza.**

- Annullare un evento qualsiasi: **1 volta per incontro**.
- Annullare una **morte**: **1 volta per riposo lungo**.

**Limiti.** Non funziona se l'evento viene da una creatura di **Grado di Divinità superiore** al tuo, né su effetti generati da un'abilità di rango 20d, né su *Il Respiro Trattenuto*.
{% endabilita %}

## Fascia 11d–15d · Divinità Intermedia

{% abilita "11d", "Dono della Vita", "rango-11d", "Attiva · Rituale di 1 ora · 6 Grazia · Ricarica 30 giorni" %}
Non curi una ferita. Aggiungi vita che prima non esisteva, e la togli a te per darla a un altro.
{.narrativa}

Una creatura consenziente riceve un **aumento permanente dei PF massimi** pari al **Dono Vitale**: **10% dei TUOI PF massimi**. Aumenta anche la sua longevità naturale in proporzione.

**Ricarica: 30 giorni (720 ore).** Una sola creatura per uso.

**Cumulabile senza limite di numero.** L'unico limite è la ricarica.

**Valori di esempio**

<div class="tabella-scroll">

| nd | I tuoi PF max | **Dono per uso** | Su un alleato mortale da 150 PF | Su un PG divino di pari rango |
|---|---|---|---|---|
| 3d | 634 | **+63** | +42% | +10% |
| 8d | 2.030 | **+203** | +135% | +10% |
| 14d | 5.380 | **+538** | +359% | +10% |
| 20d | 10.556 | **+1.056** | +704% | +10% |

</div>
{% endabilita %}

{% abilita "12d", "APC — Aumento Punteggio Caratteristica", "rango-12d", "Passiva · Nessun costo" %}
Come al 1d: +2 a un punteggio o +1 a due punteggi diversi, entro le Caratteristiche Massime del Rango Corrente.
{% endabilita %}

{% abilita "12d", "Sigillo dell'Ultimo Respiro", "sigillo-dell-ultimo-respiro", "Attiva · Azione · 7 Grazia" %}
Chiudi la porta da cui è entrato, e ne butti via la chiave.
{.narrativa}

Una creatura entro 18 m effettua un **TS su CAR**. Fallendo, per **1 giornata d'avventura**:

- **non può recuperare PF in alcun modo**: né cure, né rigenerazione, né vampirismo, né riposo;
- se muore in quell'intervallo, **non può essere riportata in vita** da alcun effetto di rango inferiore al tuo Rango Massimo.

È lo specchio esatto di ciò che la classe fa per gli alleati, rivolto contro un nemico.
{% endabilita %}

{% abilita "13d", "Restituzione Totale", "rango-13d", "Attiva · Azione · 10 Grazia · 1 volta per riposo lungo" %}
Riavvolgi lo scontro fino al momento in cui nessuno di loro era ancora ferito, e ciò che hanno speso ricomincia a esserci.
{.narrativa}

Ogni alleato entro **18 m**, **escluso te**:

- torna ai **PF** e ai **PF temporanei** che aveva all'inizio dell'incontro. Un alleato **morto durante l'incontro** torna vivo, com'era all'inizio dell'incontro;
- vede terminare le **condizioni e gli effetti malevoli** subiti durante l'incontro; i benefici restano;
- recupera **1 uso di ogni singola fonte** che ha speso durante l'incontro: uno slot incantesimo (sceglie lui di quale livello, fra quelli spesi), 1 punto di ogni risorsa di path, 1 dado superiorità, 1 Ira, 1 carica di **ogni** oggetto magico, 1 uso di **ogni** abilità con usi al giorno o per riposo.

Non ripristina gli oggetti consumati, né gli alleati morti **prima** dell'inizio dell'incontro.

Il ritorno dei PF conta come cura per la composizione delle cure.
{% endabilita %}

{% abilita "14d", "Giudizio della Vita", "rango-14d", "Attiva · Azione · 8 Grazia · 1 volta per incontro" %}
Più vita ha accumulato, più ne pesa il giudizio. E ciò che il giudizio toglie non torna.
{.narrativa}

Una creatura entro 18 m effettua un **TS su COS** contro la tua CD. Subisce danni radiosi pari al **10% dei suoi PF massimi**, metà se riesce. Contro i non-morti la percentuale **raddoppia** al 20%.

Ignora resistenze e riduzioni del danno. **Non può portare il bersaglio sotto 1 PF.**

**La vita tolta.** I PF che *Giudizio* toglie **riducono anche i PF massimi** del bersaglio:

- in modo **permanente**, se il suo Rango Massimo è inferiore al tuo;
- fino al suo prossimo **riposo lungo**, se è pari o superiore.

Nessun mezzo di origine mortale ripara la riduzione.
{% endabilita %}

{% abilita "15d", "Incarnazione della Vita", "rango-15d", "Attiva · Azione · 11 Grazia · 1 volta per riposo lungo" %}
Per tre respiri, nel raggio della tua presenza, la morte semplicemente non si verifica.
{.narrativa}

Per **3 round**, ogni alleato entro **18 m** da te:

- **non può morire**: qualunque danno lo porterebbe sotto 1 PF lo lascia a **1 PF**;
- recupera PF pari al **3% dei propri PF massimi** all'inizio di ogni suo turno.

**Non protegge te stesso.**

Alla fine della durata gli effetti rinviati **non** si applicano retroattivamente: chi è sopravvissuto è sopravvissuto. Il recupero di PF conta come cura per la composizione delle cure.
{% endabilita %}

## Fascia 16d–20d · Divinità Maggiore

{% abilita "16d", "APC — Aumento Punteggio Caratteristica", "rango-16d", "Passiva · Nessun costo" %}
Come al 1d: +2 a un punteggio o +1 a due punteggi diversi, entro le Caratteristiche Massime del Rango Corrente.
{% endabilita %}

{% abilita "16d", "Comunione Divina", "comunione-divina", "Attiva · Azione · 12 Grazia · 1 volta per riposo lungo" %}
Non li rendi dèi. Presti loro, per un attimo, la matematica di uno.
{.narrativa}

Per **1 incontro**, fino a **3 alleati mortali** (Rango 0) entro 18 m usano le [formule di scaling divino](/sistema/scaling-divino/) del tuo **Rango Corrente**: PF totali, moltiplicatore danno e bonus CA.

**Non** ottengono QP, **né** Bd, **né** abilità divine, **né** i tetti di caratteristica divini.

Un alleato che scende a 0 PF durante l'effetto perde immediatamente il beneficio; i PF eccedenti svaniscono.
{% endabilita %}

{% abilita "17d", "Sovrabbondanza", "rango-17d", "Attiva · Azione · 12 Grazia · 1 volta per riposo lungo" %}
La vita eccede il vaso che la contiene, e trabocca su chi ti sta intorno.
{.narrativa}

Tu e ogni alleato entro 18 m ricevete **PF temporanei pari al 20% dei rispettivi PF massimi**, per **1 giornata d'avventura**.

Non si cumula con sé stessa né con l'*Egida della Fede*: si applica il valore più alto.
{% endabilita %}

{% abilita "18d", "Revoca del Privilegio", "rango-18d", "Attiva · Azione · 13 Grazia · 1 volta per riposo lungo" %}
Ciò che lo rendeva speciale gli è stato concesso. Tu lo revochi.
{.narrativa}

Una creatura entro 18 m effettua un **TS su CAR**. Fallendo, per **1 incontro** perde:

- **immunità ai danni e alle condizioni**, che diventano resistenze e vulnerabilità normali;
- **resistenza magica**;
- **azioni leggendarie** e **resistenze leggendarie**.

Contro una creatura di **Rango Massimo superiore al tuo**, il TS ha vantaggio e la durata scende a **1 round**.
{% endabilita %}

{% abilita "19d", "Il Raccolto", "rango-19d", "Attiva · Azione · 13 Grazia · 1 volta per riposo lungo" %}
Il grano maturo si taglia. Quello che è ancora verde resta.
{.narrativa}

Ogni **nemico** entro **1 km** che si trovi al **15% o meno dei propri PF massimi** viene mietuto. Nessun TS.

- Se il suo Rango Massimo è **inferiore** al tuo, viene **annientato**: il corpo si dissolve, e nessun mezzo lo riporta in vita.
- Se è **pari o superiore**, scende a **0 PF** e muore come una creatura comune.

Per ogni nemico mietuto, un alleato a tua scelta entro 1 km recupera PF pari al **10% dei propri PF massimi**. Conta come cura per la composizione delle cure: ogni alleato ne riceve al massimo una.
{% endabilita %}

{% abilita "20d", "APC — Aumento Punteggio Caratteristica", "rango-20d", "Passiva · Nessun costo" %}
Come al 1d: +2 a un punteggio o +1 a due punteggi diversi, entro le Caratteristiche Massime del Rango Corrente. È il sesto e ultimo APC divino: +12 punti in totale.
{% endabilita %}

{% abilita "20d", "Il Respiro Trattenuto", "il-respiro-trattenuto", "Attiva · Rituale o azione · <em>Il Respiro Trattenuto</em>: 14 Grazia, 1 volta per riposo lungo" %}
Per tutta la tua esistenza hai dato la vita. Adesso ne scrivi le leggi, o la trattieni.
{.narrativa}

Scegli **una** delle due modalità.

#### Modalità Legge della Vita (rituale, 1 giorno)

Dichiari una **legge della vita**, valida in un raggio a tua scelta **da 1 m a 100 km** intorno a un punto che tocchi, e da quel momento è vera. Esempi, non un elenco chiuso:

- *«Qui chi nasce, nasce sano.»*
- *«Qui le ferite si chiudono da sole.»*
- *«Qui nessuno muore.»*

**Immortalità.** Una legge può rendere immortali le creature nella zona. Una creatura immortale che scende a 0 PF cade priva di sensi e stabile, e **non muore né invecchia** finché resta nella zona. Portata fuori, segue le regole normali: tiri salvezza contro la morte, e può essere uccisa.

**Per chi vale.** Una legge vale per **tutte** le creature nella zona, ostili comprese e qualunque sia il loro Rango. Anche un nemico di Rango Massimo superiore al tuo, dentro una zona d'immortalità, non può morire finché vi resta.

**Quante leggi.** Le leggi sono **permanenti** e non hanno limite di numero. Puoi dichiararne una nuova **ogni 30 giorni**. In uno stesso punto possono valere al massimo **tre** tue *Leggi della Vita*, ognuna col proprio fulcro e la propria legge (per esempio una legge di 50 km e, a 10 m dal suo fulcro, una seconda legge di 50 km con un altro fulcro).

**Il fulcro.** Ogni legge si regge su un **fulcro**, uno per legge.

- **Che cos'è.** Un **artefatto**: una reliquia divina con proprietà proprie, non per forza legate alla vita. Di norma esiste già nel mondo e va procurato; può anche crearlo una divinità. Il fulcro in sé non costa QP; creare un artefatto può costarne (regola [in sviluppo](/riferimento/in-sviluppo/)).
- **Dove sta.** Il rituale lega l'artefatto a un **tempio consacrato a te**, dentro la zona della legge. Un'edicola o un altare di strada non bastano. Finché la legge esiste, il tempio può essere danneggiato ma **non distrutto né sconsacrato**: è parte del fulcro.
- **Non si muove.** Il fulcro non si può spostare né distruggere senza prima sciogliere il rituale. Si sposta solo se si sposta **tutta l'area** della legge, o una più grande: se il continente su cui sta si alza in volo, il fulcro vola con lui. Per portarlo su un altro piano bisogna portarci tutta l'area insieme; altrimenti è impossibile.
- **Si vede.** Il fulcro è visibile. Puoi proteggerlo o nasconderlo con altri effetti.
- **Proprietà.** Finché fa da fulcro, le proprietà dell'artefatto restano **dormienti**.

**Il raggio.** Con un rituale di **10 minuti**, eseguito **sul fulcro**, cambi il raggio della legge, sempre fra 1 m e 100 km.

**Come si disattiva.** Solo tu puoi revocare una tua legge a comando. L'unico altro modo è un **contro-rituale** di circa **6 ore**, eseguito sul fulcro, che lo scollega: può farlo solo una creatura di **Grado di Divinità almeno pari** al tuo. Nessun altro mezzo, divino compreso, la disattiva. Scollegato, l'artefatto torna libero, con le sue proprietà di base.

**Le leggi restano.** Una legge resta in vigore anche se muori, con *Il Ritorno* o in modo definitivo, e anche se il tuo Rango Corrente scende. Se sei morto in modo definitivo, resta solo il contro-rituale.

**Leggi in conflitto.** Se una tua legge contraddice la legge locale o l'effetto permanente di terreno di un'altra divinità, vale la regola del [conflitto fra leggi locali divine](/sistema/scaling-divino/#conflitto-fra-leggi-locali-divine): prevale chi ha il Rango Massimo più alto; a pari Rango Massimo valgono entrambe, e i loro effetti si combinano.

Il DM ha diritto di veto sulle formulazioni che riscrivono il canone del settore invece che una regione: nessuna legge crea o cancella QP, altera il Rango altrui o tocca ciò che è canonico a livello di multiverso.

#### Modalità Il Respiro Trattenuto (azione, 14 Grazia)

Per **1 minuto**, in un raggio di **500 m** centrato su di te, ogni **nemico**:

- **non può recuperare PF** in alcun modo;
- **non può essere resuscitato né rianimato**;
- vede i propri **PF massimi calare del 10% all'inizio di ogni suo turno**, cumulativamente. Alla fine dell'effetto la riduzione si recupera, salvo per le creature di Rango Massimo inferiore al tuo, per cui è **permanente**;
- subisce danni necrotici pari al **5% dei propri PF massimi** all'inizio del proprio turno.

Gli alleati nell'area **non sono toccati**.
{% endabilita %}

## Note

**APC (Aumento Punteggio Caratteristica).** Sei occorrenze: 1d, 4d, 8d, 12d, 16d, 20d. Ognuna dà +2 a un punteggio o +1 a due punteggi diversi, entro le Caratteristiche Massime del Rango Corrente; i punti che il tetto non consente di applicare si accantonano. Totale **+12 punti**.

**Requisiti.** Livello mortale 15+ per il primo livello divino; dal 6d serve il livello mortale 20.
