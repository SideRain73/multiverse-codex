---
layout: pagina.njk
title: Signore delle Bestie
sezione: Classi e sottoclassi
occhiello: Classe homebrew · Progressione mortale 1–20
sottotitolo: Il maestro del legame tra mortale e creatura selvatica.
stampabile: true
permalink: /classi/signore-delle-bestie/
---
{% inbreve %}
Non comandi le bestie con la paura o con la magia: le guidi con un legame di fiducia, fatto di fischi, gesti e sguardi. Più cresci, più creature e più potenti si fidano di te.
{% endinbreve %}

Il Signore delle Bestie è un maestro del legame tra mortale e creatura selvatica. Attraverso anni di osservazione, pazienza e rispetto per il mondo naturale, impara a stabilire un vincolo quasi mistico con le bestie e, col tempo, con creature sempre più esotiche e potenti.

A differenza di un addestratore o di un ranger, il Signore non comanda per paura o magia: guida attraverso un legame di fiducia reciproca che, all'apice del suo potere, sfida la definizione di semplice «uomo con degli animali». Un ordine, per lui, è spesso un fischio, un gesto, uno sguardo: una lingua che le bestie capiscono e che i suoi nemici non sanno leggere.

<dl class="scheda">
<div><dt>Dado vita</dt><dd><strong>d10</strong></dd></div>
<div><dt>Caratteristica primaria</dt><dd><strong>Saggezza</strong> (dominio, addestramento)</dd></div>
<div><dt>Caratteristica secondaria</dt><dd>Forza o Destrezza (combattimento)</dd></div>
<div><dt>Tiri salvezza</dt><dd>Saggezza, Forza</dd></div>
<div><dt>Competenze armi</dt><dd>Armi semplici, armi da guerra, balestre, fruste</dd></div>
<div><dt>Competenze armature</dt><dd>Armature leggere e medie, scudi</dd></div>
<div><dt>Competenze abilità</dt><dd>Scegli 4 tra: Addestrare Animali, Natura, Percezione, Sopravvivenza, Atletica, Intimidire, Furtività, Medicina</dd></div>
<div><dt>Risorsa principale</dt><dd>[[Punti Dominio]] (PD)</dd></div>
<div><dt>CD della classe</dt><dd><strong>8 + Bonus di Competenza + mod SAG</strong> (+ [[Bd]] se il Signore ha livelli divini)</dd></div>
</dl>

Classe **mortale**: niente progressione divina. Gli APC sono quelli [[APC mortali|mortali]] 5e (livelli 4, 8, 12, 16, 19), non i sei APC divini. Un Signore con livelli divini aggiunge il Bd alle CD della classe, come per gli [incantesimi](/sistema/scaling-divino/#magia-degli-incantatori-divini).

## Punti Dominio

I Punti Dominio rappresentano la forza della volontà del Signore e la profondità del suo legame con le creature. Si esauriscono con l'uso e si recuperano col riposo.

<div class="tabella-scroll">

| Aspetto | Valore |
|---|---|
| **Lv 1** | 3 PD |
| **Aumento** | +1 per livello |
| **Lv 20** | 22 PD |
| **Recupero** | Tutti con un riposo lungo. Con un riposo breve recuperi PD pari al tuo modificatore di Saggezza (minimo 1) |
| **Rigenerazione in combattimento** | +1 PD ogni volta che un tuo Compagno riduce un nemico a 0 PF (qualsiasi CR) |
| **Overflow del budget collettivo** | Puoi togliere **1 PD** permanente dal tuo pool massimo per ogni punto di CR oltre il [budget collettivo](#budget-collettivo). Ripetibile |
| **Overflow del tetto individuale** | **Solo Specialista**, solo per il Compagno d'Élite: 1 PD permanente per ogni punto di CR oltre il tetto individuale (vedi [Compagno d'Élite](#compagno-d-elite)) |

</div>

## Regole sui Compagni

### Principio

{% riquadro "Le statistiche vengono dalla creatura" %}
PF, tiro per colpire, CA, CD e caratteristiche del [[Compagno]] si calcolano dal suo CR, dalla sua specie e dalla sua taglia, come per ogni creatura del mondo. La classe non le modifica: concede azioni, sopravvivenza, crescita e accesso. Le uniche eccezioni sono le abilità di archetipo che lo dichiarano (Specialista, *Evoluzione del Branco* del Guardiano).
{% endriquadro %}

- Il Compagno usa lo statblock della propria specie al proprio CR, con il proprio Bonus di Competenza.
- Agisce nella tua iniziativa, con un turno separato. Muoversi e agire nel proprio turno è gratuito; solo le abilità che lo dichiarano costano PD.
- Nomenclatura del *Manuale dei Mostri* 5e italiano; le fonti non MM sono marcate [[HB*]].

### Tetto individuale

Il CR massimo di un singolo Compagno che riesci a tenere legato. È un limite della classe, diverso dal **cap biologico** della specie: vale sempre il più basso dei due.

<div class="tabella-scroll">

| Lv | CR | Lv | CR | Lv | CR | Lv | CR |
|---|---|---|---|---|---|---|---|
| 1 | 4 | 6 | 7 | 11 | 10 | 16 | 13 |
| 2 | 4 | 7 | 7 | 12 | 10 | 17 | 13 |
| 3 | 5 | 8 | 8 | 13 | 11 | 18 | 14 |
| 4 | 5 | 9 | 8 | 14 | 11 | 19 | 14 |
| 5 | 6 | 10 | 9 | 15 | 12 | 20 | 15 |

</div>

Per Cacciatore e Guardiano il tetto è rigido. Lo Specialista può alzarlo per il solo [Compagno d'Élite](#compagno-d-elite).

### Budget collettivo

La somma dei CR di tutti i tuoi Compagni non supera **il tuo livello × 2**. Oltre il budget puoi andare pagando 1 PD permanente per ogni punto eccedente (vedi [Punti Dominio](#punti-dominio)).

Gli Animali Addestrati non contano nel budget.

### Famiglie ammesse

Solo le famiglie biologiche qui sotto possono dare Compagni. Tutte le altre sono escluse a ogni livello.

<div class="tabella-scroll">

| Dal Lv | Famiglie | Scala |
|---|---|---|
| **1** | Volatili · Rapaci · Equini · Bestie Comuni · Canidi · Felidi · Artropodi | A |
| **10** | Creature Marine · Rettili | A |
| **15** | Creature Fatate · Draconici Minori | B |
| **18** | **Cuccioli di Vero Drago** | C |

</div>

**Cuccioli di Vero Drago.** Dal Lv 18 puoi legare un cucciolo di Vero Drago, anche con la normale prova di addomesticamento. Il suo cap biologico è **forzato al tuo tetto individuale**: un drago cresciuto da un mortale non diventa mai un Vero Drago adulto.

### Addomesticamento

Una creatura disposta o sconfitta (non ridotta a 0 PF) diventa Compagno dopo un periodo di interazione e una prova. Scegli l'abilità in base alla creatura:

<div class="tabella-scroll">

| Abilità | Quando si usa |
|---|---|
| **Addestrare Animali** (SAG) | Creature socievoli o intelligenti |
| **Intimidire** (CAR) | Creature aggressive o predatrici |
| **Atletica** (FOR) | Sottomissione fisica, creature non intelligenti od ostili |

</div>

La prova dura più giorni consecutivi. **Ogni giorno**, nel tempo indicato, fai **3 tiri**: il giorno riesce se ne vinci almeno 2 (al meglio delle 3). L'addomesticamento riesce se vinci **la maggioranza dei giorni**. Se salti un giorno, la prova riparte da capo.

<div class="tabella-scroll">

| Famiglie | Giorni | Tempo al giorno | Tiri totali | CD |
|---|---|---|---|---|
| Del Lv 1 | **3** | 1 ora di interazione pacifica | 9 | 10 + CR |
| Del Lv 10 | **7** | Rituale di 8 ore | 21 | 10 + CR |
| Del Lv 15 e cuccioli di Vero Drago | **15** | 24 ore | 45 | 10 + CR; se fallisci, la creatura è ostile per 1d4 giorni |

</div>

La CD è la stessa in tutte le fasce: a distinguerle sono i giorni, mentre la difficoltà la decide il tuo [[Grado di Maestria]] nell'abilità usata. Le stesse prove valgono per **tutti i PG** che addomesticano (vedi [Gradi di Maestria](/sistemi/gradi-di-maestria/#addomesticare)).

### Esperienza dei Compagni

<div class="tabella-scroll">

| Regola | Valore |
|---|---|
| **Fonti** | Le uccisioni del Compagno e quelle del Signore: gli XP di un'uccisione si dividono fra il Signore e i Compagni presenti, cioè per (numero di Compagni + 1) |
| **Bonus di Legame** | Ogni Compagno legato presente riceve **+10%** degli XP dell'uccisione oltre alla sua quota. Il Signore prende la quota normale |
| **Esempi** | Signore + 1 Compagno: 50/50 → **50/60**. Signore + 2 Compagni: 33/33/33 → **33/43/43**. Signore + 1 Compagno + 1 PNG non legato: 33/33/33 → **33/43/33** |
| **Moltiplicatore di crescita** | Nessuno (×1,0) |
| **Compagno appena legato** | Conserva gli XP cumulativi del suo CR |
| **Valute** | Gli XP creatura (CR × 100) e gli XP personaggio (tabella 5e) sono pool separati. Il Bonus di Legame si applica solo agli XP creatura |

</div>

### Milestone di legame

Il legame fra Signore e Compagno è una fonte di Milestone narrativi. Non esiste una lista fissa: decide il DM, con questi limiti.

- Il legame può concedere al Compagno **una** Resistenza Leggendaria.
- Le Azioni Leggendarie arrivano solo da un Milestone maggiore, a discrezione del DM.
- Il numero di Milestone attivi per Compagno è a discrezione del DM.

**Superare il cap biologico.** Richiede un evento straordinario (una mutazione, un cambiamento dell'ecosistema, un'impresa che rovescia le leggi naturali: il topo che mangia il gatto, la viverna che abbatte un drago) e un tiro di d100: **fallisce al 99%**, al **75%** per il Compagno d'Élite dello Specialista.

### Animali Addestrati

[[Animali Addestrati|Animali]] che **non combattono**: trasporto, ricerca, messaggi, guardia. Non agiscono in iniziativa con azioni offensive, non guadagnano XP e non crescono, non contano nel budget collettivo. Rispettano il tetto individuale.

Il numero dell'archetipo **si somma** a quello del tuo Grado in Addestrare Animali (vedi [Compagni e Animali Addestrati](/sistemi/gradi-di-maestria/#compagni-e-animali-addestrati)).

<div class="tabella-scroll">

| | Animali Addestrati |
|---|---|
| **Guardiano** | **livello + mod SAG** + tabella dei Gradi |
| **Cacciatore** | **livello** + tabella dei Gradi |
| **Specialista** | **4** + tabella dei Gradi |
| **Lv 1–2** (prima dell'archetipo) | solo la tabella dei Gradi |

</div>

**In missione.** Gli Animali Addestrati che puoi mandare in missione nello stesso momento (ricognizione, messaggi, ricerca lontano da te) sono al massimo **livello / 2, arrotondato per eccesso**: 1 al Lv 1, 10 al Lv 20. Gli altri restano con te.

### Morte e recupero

- Un Compagno a 0 PF è incapacitato e può essere stabilizzato normalmente.
- Un Compagno morto non può essere sostituito fino al riposo lungo successivo.
- Dal Lv 17, *Legame Indissolubile* protegge il corpo e permette di riportarlo in vita.

## Tabella di progressione

<div class="tabella-scroll progressione" data-pagefind-ignore>

| lv | Bonus Comp. | PD | Compagni | Tetto CR | Abilità principale | Tipo | Costo |
|---|---|---|---|---|---|---|---|
| 1 | +2 | 3 | 1 | 4 | [Vincolo Primordiale](#vincolo-primordiale) · [Senso Selvatico](#senso-selvatico) · famiglie del Lv 1 | Passiva | — |
| 2 | +2 | 4 | 1 | 4 | [Comando Istintivo](#comando-istintivo) | Azione bonus | 2 |
| 3 | +2 | 5 | 1 | 5 | **[Archetipo del Signore delle Bestie](#archetipi-sottoclassi-al-livello-3)** | — | — |
| 4 | +2 | 6 | 1 | 5 | **APC** | — | — |
| 5 | +3 | 7 | 1 | 6 | [Chiamata della Preda](#chiamata-della-preda) | Azione bonus | 3 |
| 6 | +3 | 8 | 2 | 7 | [Istinto di Sopravvivenza](#istinto-di-sopravvivenza) · Secondo Compagno | Passiva | — |
| 7 | +3 | 9 | 2 | 7 | Abilità di archetipo | — | — |
| 8 | +3 | 10 | 2 | 8 | **APC** | — | — |
| 9 | +4 | 11 | 2 | 8 | [Scudo Vivente](#scudo-vivente) | Reazione | 3 |
| 10 | +4 | 12 | 2 | 9 | [Mente dell'Alfa](#mente-dell-alfa) · famiglie del Lv 10 | Passiva | — |
| 11 | +4 | 13 | 3 | 10 | Abilità di archetipo · Terzo Compagno | — | — |
| 12 | +4 | 14 | 3 | 10 | **APC** | — | — |
| 13 | +5 | 15 | 3 | 11 | [Chiamata della Preda](#chiamata-della-preda) migliorata | Passiva | — |
| 14 | +5 | 16 | 3 | 11 | [Furia del Branco](#furia-del-branco) | Azione | 4 |
| 15 | +5 | 17 | 3 | 12 | Abilità di archetipo · famiglie del Lv 15 | — | — |
| 16 | +5 | 18 | 3 | 13 | **APC** | — | — |
| 17 | +6 | 19 | 4 | 13 | [Legame Indissolubile](#legame-indissolubile) · Quarto Compagno | Passiva | — |
| 18 | +6 | 20 | 4 | 14 | Abilità di archetipo · cuccioli di Vero Drago | — | — |
| 19 | +6 | 21 | 4 | 14 | **APC** | — | — |
| 20 | +6 | 22 | 4 | 15 | [Il Signore delle Bestie Incarnato](#il-signore-delle-bestie-incarnato) | Azione | 6 |

</div>

Budget collettivo: livello × 2. Costo in PD.
{.nota-tabella}

## Archetipi (sottoclassi al livello 3)

Al 3° livello il Signore sceglie il suo Archetipo, che determina il suo stile di combattimento e il tipo di legame con i Compagni.

### Il Cacciatore

{% inbreve %}
Viene dalla caccia per sopravvivere. Per lui il Compagno è un partner di lavoro: insieme trovano la preda, la avvelenano, la finiscono.
{% endinbreve %}

Viene dalla caccia di sussistenza: tribù nomadi, battitori di confine, chi è cresciuto inseguendo prede con i cani al fianco. Per il Cacciatore il Compagno è un partner di lavoro. È lui stesso a diventare letale quando il branco gli sta vicino: trova la preda per primo, la avvelena, la finisce.

<div class="tabella-scroll">

| Lv | Abilità | Sintesi |
|---|---|---|
| 3 | [Assalto Coordinato](#assalto-coordinato) | Un attacco extra contro i nemici vicini a un tuo Compagno |
| 3 | [Pista del Branco](#pista-del-branco) | Competenza in Percezione e Sopravvivenza, vantaggio con un Compagno vicino |
| 7 | [Ira dell'Alfa](#ira-dell-alfa) | +1d8 al tuo attacco quando un Compagno viene colpito (+2d8 dal Lv 15) |
| 11 | [Rivestimento di Zanne](#rivestimento-di-zanne) | Veleno sulle armi e sulle zanne |
| 15 | [Punto di Rottura](#punto-di-rottura) | Critico con 19–20 vicino ai Compagni, dadi extra |
| 18 | [Reazione a Catena Tossica](#reazione-a-catena-tossica) | Il veleno esplode alla morte o al critico |

</div>

**Animali Addestrati:** livello + tabella dei Gradi.

### Il Guardiano

{% inbreve %}
Viene dalla custodia: pastori, guardiacaccia, sentinelle. Non combatte in prima fila: dispone il branco, legge il campo e gioca nei turni degli altri.
{% endinbreve %}

Viene dalla custodia: pastori di greggi immense, guardiacaccia, sentinelle di valichi, allevatori che crescono e vendono decine di animali. Il Guardiano non combatte, dispone: legge il campo, posiziona le creature, gioca nel turno degli altri.

<div class="tabella-scroll">

| Lv | Abilità | Sintesi |
|---|---|---|
| 3 | [Mente Tattica](#mente-tattica) | Ordini semplici a tutti, ordini complessi in autonomia |
| 3 | [Occhio dell'Alfa](#occhio-dell-alfa) | Vedi e senti attraverso un Compagno |
| 7 | [Campo di Controllo](#campo-di-controllo) | Attacchi d'opportunità dei Compagni |
| 11 | [Evoluzione del Branco](#evoluzione-del-branco) | Resistenza → immunità → assorbimento |
| 15 | [Ordine di Ritirata](#ordine-di-ritirata) | I Compagni escono dal pericolo |
| 18 | [Maestria della Difesa Tattica](#maestria-della-difesa-tattica) | Reazioni extra per riposo lungo |

</div>

**Animali Addestrati:** livello + mod SAG + tabella dei Gradi.

### Lo Specialista

{% inbreve %}
Qualità sopra quantità. Sceglie un solo animale e gli dà tutto, fino a diventare con lui una cosa sola.
{% endinbreve %}

Viene dall'allevamento d'élite e dalle linee di sangue: famiglie che da generazioni crescono un unico destriero, falconieri reali, custodi di una bestia sacra. Oppure da un legame d'infanzia, un animale cresciuto insieme, con cui si preferisce approfondire un solo legame piuttosto che averne tanti (a discrezione del DM o della storia del personaggio). Qualità sopra quantità.

<div class="tabella-scroll">

| Lv | Abilità | Sintesi |
|---|---|---|
| 3 | [Compagno d'Élite](#compagno-d-elite) | Rinunce, Crescita accelerata, Legame d'Élite, tetto alzabile |
| 3 | [Addestramento Intensivo](#addestramento-intensivo) | Competenze subito, poi ripetibile |
| 7 | [Ferita Condivisa](#ferita-condivisa) | Dividi il danno con il Compagno d'Élite |
| 11 | [Trasformazione](#trasformazione) | Il Compagno d'Élite cresce di taglia |
| 15 | [Anima Gemella](#anima-gemella) | Ogni cura vale per entrambi |
| 18 | [Apoteosi della Dualità](#apoteosi-della-dualita) | Fusione in una sola creatura |

</div>

**Animali Addestrati:** 4 + tabella dei Gradi, separati dal Compagno d'Élite.
**Superare il cap biologico:** fallimento al 75% per il Compagno d'Élite.

## Abilità di classe

{% abilita "Lv 1", "Vincolo Primordiale", "vincolo-primordiale", "Passiva · Sempre attiva · Nessun costo" %}
Il Signore delle Bestie stabilisce un legame quasi mistico con la sua prima creatura. Non è magia: è qualcosa di più antico, una lingua senza parole che il selvatico parla da sempre e che il Signore ha imparato a capire. La creatura sente la sua presenza, la sua calma, la sua volontà, e risponde.
{.narrativa}

Puoi legare Compagni con le [regole sui Compagni](#regole-sui-compagni). Il Compagno agisce nella tua iniziativa con un turno separato. Percezione condivisa passiva entro 30 m: percepisci le emozioni base dei tuoi Compagni. Il Compagno usa il **proprio** Bonus di Competenza.
{% endabilita %}

{% abilita "Lv 1", "Senso Selvatico", "senso-selvatico", "Passiva · Sempre attiva · Nessun costo" %}
Anni vissuti a contatto con le bestie affinano sensi che la civiltà aveva sopito. Ogni stormo che si alza in volo, ogni silenzio improvviso nella foresta: il Signore legge il mondo naturale come un libro aperto.
{.narrativa}

Vantaggio alle prove di Natura e Addestrare Animali. Non puoi essere sorpreso da Bestie e Mostruosità di CR ≤ al tuo livello. Percepisci automaticamente la presenza di creature selvatiche entro 30 m anche senza visibilità.
{% endabilita %}

{% abilita "Lv 2", "Comando Istintivo", "comando-istintivo", "Attiva · Azione bonus · 2 PD" %}
Un gesto, un pensiero, un impulso trasmesso lungo il filo invisibile del legame, e il Compagno risponde prima ancora che la parola sia formulata.
{.narrativa}

Come azione bonus, un tuo Compagno usa immediatamente la sua azione di attacco, senza consumare l'azione del suo prossimo turno. Una volta per turno.
{% endabilita %}

{% abilita "Lv 5", "Chiamata della Preda", "chiamata-della-preda", "Attiva · Azione bonus · 3 PD · Migliora al Lv 13" %}
Il Signore indica la preda. Il Compagno la fissa, la annusa, ne memorizza ogni dettaglio, e da quel momento non c'è più scampo.
{.narrativa}

Designa 1 nemico entro 60 m visibile da un tuo Compagno. Per 1 minuto tutti gli attacchi dei tuoi Compagni contro quel bersaglio infliggono **+2d6** danni (**+3d6** dal Lv 13). Se il bersaglio muore, puoi spostare il marchio su un altro bersaglio con un'azione bonus, senza costo.
{% endabilita %}

{% abilita "Lv 6", "Istinto di Sopravvivenza", "istinto-di-sopravvivenza", "Passiva · Nessun costo" %}
Il legame tra il Signore e i suoi Compagni è così profondo che la morte stessa può essere negata, almeno per un momento.
{.narrativa}

Quando un tuo Compagno scende a 0 PF, resta invece a 1 PF, cosciente. Una volta per combattimento **per ogni Compagno**.
{% endabilita %}

{% abilita "Lv 9", "Scudo Vivente", "scudo-vivente", "Reazione · 3 PD" %}
Nessun Compagno lascia cadere il suo Signore finché può muoversi. Il Compagno si lancia tra il pericolo e il suo alfa senza esitazione.
{.narrativa}

Quando vieni colpito da un attacco, un Compagno entro 1,5 m si interpone: l'attacco colpisce il Compagno invece di te, a danno pieno. Resistenze e immunità del Compagno si applicano normalmente.
{% endabilita %}

{% abilita "Lv 10", "Mente dell'Alfa", "mente-dell-alfa", "Passiva · Sempre attiva · Nessun costo" %}
Non è più un semplice addestratore: è l'alfa del branco. Ogni creatura che ha accolto il suo vincolo sente la sua mente in modo costante, una voce silenziosa che guida, avverte, coordina.
{.narrativa}

- Collegamento telepatico con tutti i Compagni entro 1 km (tu parli, loro ricevono).
- Percepisci le intenzioni base di qualsiasi Compagno a qualsiasi distanza.
- **Aura di 30 m:** i tuoi Compagni nell'aura sono immuni a paura, fascino e confusione da fonti non divine; se hai livelli divini, anche da fonti divine di [[Rango Massimo]] pari o inferiore al tuo.
- Se entri in un'area di paura magica, fai il TS con vantaggio.
{% endabilita %}

{% abilita "Lv 14", "Furia del Branco", "furia-del-branco", "Attiva · Azione · 4 PD" %}
Il segnale arriva a tutti nello stesso istante: c'è solo il branco, che si muove come un'unica mente verso un singolo bersaglio.
{.narrativa}

Fino a 3 tuoi Compagni entro 60 m usano subito la loro reazione per attaccare un bersaglio che designi. Se almeno 2 colpiscono, il bersaglio cade prono fino alla fine del suo prossimo turno.
{% endabilita %}

{% abilita "Lv 17", "Legame Indissolubile", "legame-indissolubile", "Passiva · Nessun costo · Richiamo: rituale di 24 ore" %}
Il legame sopravvive alla morte. L'anima del Compagno resta ancorata a quella del Signore, e nessun altro può reclamarla.
{.narrativa}

- Percepisci la morte o lo stato di incoscienza di un tuo Compagno a qualsiasi distanza.
- Il corpo di un Compagno morto non si deteriora, non può essere rianimato come non-morto, e nessun altro domatore o incantatore può spezzare il vincolo.
- **Richiamo.** Con un rituale di 24 ore richiami l'anima di un Compagno morto: torna in vita in uno spazio libero entro 9 m da te, con metà dei suoi PF massimi e FOR 3 per 2d4 giorni.
{% endabilita %}

{% abilita "Lv 20", "Il Signore delle Bestie Incarnato", "il-signore-delle-bestie-incarnato", "Attiva · Azione · 6 PD · 1 volta per riposo lungo" %}
In questo momento il Signore è il selvatico incarnato. La sua volontà scorre attraverso ogni Compagno come corrente elettrica.
{.narrativa}

Per 1 minuto: tutti i Compagni raddoppiano il loro danno e ottengono 50 PF temporanei; tu hai vantaggio a tutti i tiri di Saggezza e Carisma contro le creature.
{% endabilita %}

## Abilità del Cacciatore

{% abilita "Lv 3", "Assalto Coordinato", "assalto-coordinato", "Passiva" %}
Il Cacciatore colpisce dove il suo Compagno ha già aperto la guardia.
{.narrativa}

Quando usi l'azione di Attacco contro un nemico che si trova entro 1,5 m da un tuo Compagno, puoi fare un attacco extra con la stessa arma come parte della stessa azione.
{% endabilita %}

{% abilita "Lv 3", "Pista del Branco", "pista-del-branco", "Passiva" %}
Naso del Compagno e occhio del cacciatore: nessuna traccia resta nascosta a lungo.
{.narrativa}

Ottieni competenza in Percezione e Sopravvivenza, se non l'avevi. Finché un tuo Compagno è entro 9 m, hai vantaggio alle prove di Sopravvivenza per seguire tracce e alle prove di Percezione. Tu e i tuoi Compagni seguite una pista a velocità normale, senza penalità.
{% endabilita %}

{% abilita "Lv 7", "Ira dell'Alfa", "ira-dell-alfa", "Passiva" %}
Chi tocca il branco tocca l'alfa.
{.narrativa}

Quando un tuo Compagno entro 9 m viene colpito, il tuo prossimo attacco entro la fine del tuo turno successivo infligge **+1d8** danni (**+2d8** dal Lv 15).
{% endabilita %}

{% abilita "Lv 11", "Rivestimento di Zanne", "rivestimento-di-zanne", "Attiva · Azione bonus · 2 PD · Dura 1 minuto" %}
Il Cacciatore conosce i veleni della sua terra e sa dove spalmarli: sulla lama e sulle zanne.
{.narrativa}

Applichi un veleno sulle tue armi e sulle zanne di **tutti i tuoi Compagni entro 9 m**. Il veleno dura **1 minuto**.

- Il prossimo attacco tuo e di ogni Compagno avvelenato ha vantaggio.
- Per tutto il minuto, ogni colpo andato a segno con un'arma o una zanna avvelenata rende il bersaglio **Avvelenato**: subisce **2d6** danni da veleno all'inizio di ogni suo turno, finché non supera un TS su Costituzione (CD della classe) alla fine del suo turno.
- Ottieni resistenza ai danni da veleno.
{% endabilita %}

{% abilita "Lv 15", "Punto di Rottura", "punto-di-rottura", "Passiva" %}
Una preda accerchiata è una preda che sbaglia.
{.narrativa}

I tuoi attacchi con le armi mettono a segno un critico con 19–20 contro qualsiasi nemico adiacente a un tuo Compagno. Quando metti a segno un critico, aggiungi un dado di danno dell'arma per ogni Compagno vicino al bersaglio, massimo 2 dadi extra.
{% endabilita %}

{% abilita "Lv 18", "Reazione a Catena Tossica", "reazione-a-catena-tossica", "Passiva" %}
Il veleno del Cacciatore non muore con la preda.
{.narrativa}

Quando colpisci e uccidi una creatura **Avvelenata**, o metti a segno su una creatura **Avvelenata** un critico grazie a *Punto di Rottura*, il veleno esplode: le creature nemiche entro 6 m dal bersaglio fanno un TS su Destrezza (CD della classe) o subiscono **8d6** danni da veleno e restano Avvelenate; se lo superano subiscono metà danni.

- I tuoi attacchi contro le creature avvelenate da questa esplosione ignorano ogni resistenza ai danni.
- La catena non ha limiti.
- La tua resistenza al veleno diventa **immunità** ai danni da veleno e alla condizione Avvelenato, e i tuoi Compagni ottengono resistenza ai danni da veleno.

Le creature immuni al veleno (molti non-morti, costrutti e immondi) non possono essere Avvelenate: contro di loro la catena non parte.
{% endabilita %}

## Abilità del Guardiano

{% abilita "Lv 3", "Mente Tattica", "mente-tattica", "Attiva · Azione bonus" %}
Un fischio, un gesto, uno sguardo: per il Guardiano bastano a muovere un intero branco. Il nemico li vede, ma non li capisce.
{.narrativa}

Impartisci un ordine a tutti i tuoi Compagni entro 60 m, che lo eseguono coordinati senza prove.

<div class="tabella-scroll">

| Ordine | Esempio | Senza Mente Tattica | Con Mente Tattica |
|---|---|---|---|
| **Semplice** | «Attacca», «Vieni», «Fermo» | Un Compagno per volta | Tutti i Compagni insieme |
| **Complesso** | «Aggira da nord, poi proteggi il ferito se scende sotto metà PF» | Non eseguibile | Eseguito in autonomia per un intero round, con condizioni |

</div>
{% endabilita %}

{% abilita "Lv 3", "Occhio dell'Alfa", "occhio-dell-alfa", "Attiva · Azione bonus" %}
Il Guardiano chiude gli occhi e guarda con quelli del branco.
{.narrativa}

Vedi e senti attraverso un tuo Compagno finché vuoi. Il tuo corpo è indifeso: CA 10, con +2 se almeno un Compagno è entro 10 m da te.
{% endabilita %}

{% abilita "Lv 7", "Campo di Controllo", "campo-di-controllo", "Reazione del Compagno" %}
Quando un nemico entra in uno spazio adiacente a un tuo Compagno, quel Compagno può usare la **propria** reazione per un attacco d'opportunità.
{% endabilita %}

{% abilita "Lv 11", "Evoluzione del Branco", "evoluzione-del-branco", "Passiva · Permanente" %}
Sotto la guida del Guardiano il branco si adatta ai suoi nemici, e ciò che una volta lo feriva finisce per nutrirlo.
{.narrativa}

Ogni tuo Compagno sceglie **un** tipo di danno, in modo permanente:

<div class="tabella-scroll">

| Il Compagno ha già… | Ottiene… |
|---|---|
| Niente su quel tipo | Resistenza |
| Resistenza | Immunità |
| Immunità | **Assorbimento**: quel danno lo cura invece di ferirlo (recupera PF pari al danno che avrebbe subito) |

</div>
{% endabilita %}

{% abilita "Lv 15", "Ordine di Ritirata", "ordine-di-ritirata", "Reazione dei Compagni · 2 PD" %}
Il Guardiano vede il colpo prima che arrivi, e il branco è già altrove.
{.narrativa}

Quando un pericolo (un effetto ad area o un attacco singolo devastante) sta per colpire uno o più tuoi Compagni, spendi 2 PD: ogni Compagno coinvolto usa la propria reazione per muoversi subito del suo pieno movimento.

- **Effetto ad area:** se il Compagno esce dall'area non subisce danni; se non riesce a uscirne, subisce danni dimezzati.
- **Attacco singolo:** se a fine movimento il Compagno è fuori portata o fuori dalla linea di vista dell'attaccante, l'attacco manca; altrimenti subisce danni dimezzati.
{% endabilita %}

{% abilita "Lv 18", "Maestria della Difesa Tattica", "maestria-della-difesa-tattica", "Passiva" %}
Il Guardiano non reagisce più a una cosa alla volta: il campo intero risponde a lui.
{.narrativa}

Ottieni **reazioni extra** pari al tuo modificatore di Saggezza + il numero dei tuoi Compagni, contato al riposo lungo. Le reazioni extra si recuperano solo con un riposo lungo di gruppo (tu e i Compagni).

- Le spendi per te o per un tuo Compagno, anche per un effetto che coinvolge più soggetti (per esempio *Ordine di Ritirata* su più Compagni).
- Puoi spenderne più di una nello stesso round, ma non due sullo stesso Compagno né due sulla stessa abilità.
{% endabilita %}

## Abilità dello Specialista

{% abilita "Lv 3", "Compagno d'Élite", "compagno-d-elite", "Passiva" %}
Lo Specialista sceglie un solo animale e gli dà tutto.
{.narrativa}

- **Rinunce.** Ogni volta che il livello ti darebbe un nuovo Compagno (Lv 6, 11, 17) puoi rinunciarvi. Per ogni Compagno rinunciato il Compagno d'Élite ottiene **+1 APC, +2 Dadi Vita, +1 talento (con approvazione del DM) e +1 CA**.
- **Crescita accelerata.** Fino al Lv 6 il Compagno d'Élite riceve **+25%** di XP creatura.
- **Legame d'Élite.** Sul solo tiro per colpire, il Compagno d'Élite usa il tuo Bonus di Competenza se è più alto del suo. Dal Lv 10 anche tu puoi usare il suo, se è più alto del tuo, solo entro campo visivo (entro 18 m e senza un muro o una porta chiusa fra voi).
- **Tetto alzabile.** Puoi alzare il tetto individuale del solo Compagno d'Élite pagando 1 PD permanente per punto di CR, senza massimo: serve a farlo crescere e ad addomesticare una specie che parte da un CR più alto. Il cap biologico della specie resta valido. Se il Compagno d'Élite muore per sempre o lo sostituisci, i PD spesi tornano nel pool.
- **Animali Addestrati:** 4 + tabella dei Gradi.
{% endabilita %}

{% abilita "Lv 3", "Addestramento Intensivo", "addestramento-intensivo", "Passiva · Addestramento di 10 giorni" %}
- **Subito:** il Compagno d'Élite ottiene competenza in due abilità e in un tiro salvezza.
- **Ripetibile:** con 10 giorni consecutivi di addestramento, almeno 10 ore al giorno, il Compagno d'Élite ottiene competenza in un'altra abilità. Se salti anche un solo giorno l'addestramento fallisce e riparte da capo. Si può ripetere quando vuoi, senza massimo, solo per le abilità.
{% endabilita %}

{% abilita "Lv 7", "Ferita Condivisa", "ferita-condivisa", "Reazione · Una volta per round" %}
Quando uno sanguina, sanguinano entrambi: ma ognuno porta solo metà del peso.
{.narrativa}

Quando tu o il Compagno d'Élite subite danni, puoi trasferire all'altro fino a metà del danno subito. Chi riceve il danno applica le proprie resistenze e immunità.
{% endabilita %}

{% abilita "Lv 11", "Trasformazione", "trasformazione", "Passiva · Permanente" %}
Sotto le cure dello Specialista il Compagno d'Élite cresce oltre ciò che la sua specie dovrebbe essere.
{.narrativa}

Il Compagno d'Élite sale di una categoria di taglia e il suo Dado Vita sale di categoria. Se ha meno di 3 attacchi per turno, ne ottiene 3. Se è già Mastodontico, ottiene invece +2 a FOR e +2 a COS.
{% endabilita %}

{% abilita "Lv 15", "Anima Gemella", "anima-gemella", "Passiva" %}
Ogni guarigione ricevuta da te o dal Compagno d'Élite si applica al **100%** a entrambi.
{% endabilita %}

{% abilita "Lv 18", "Apoteosi della Dualità", "apoteosi-della-dualita", "Attiva · Azione · 7 PD · Dura 1 minuto" %}
Il Compagno d'Élite e lo Specialista non sono più due entità distinte: sono una sola carne, una sola volontà, una sola coscienza.
{.narrativa}

- Tu e il Compagno d'Élite diventate un'unica creatura per 1 minuto, con il punteggio migliore dei due in ogni caratteristica, la somma degli attacchi e tutte le abilità di entrambi. Puoi lanciare incantesimi.
- **PF:** la somma dei PF attuali di entrambi.
- **Taglia:** la scegli la prima volta che ottieni l'abilità (la tua, quella del Compagno o una via di mezzo) e resta quella.
- **Fine:** alla fine della fusione vi separate e i danni subiti durante la fusione si dividono in parti uguali fra voi due.
- Nessun limite per riposo: il limite sono i PD.
{% endabilita %}

## Divine Path del Signore delle Bestie

{% insviluppo %}
I Divine Path del Signore delle Bestie, uno per archetipo, sono in lavorazione e arriveranno con un prossimo aggiornamento.
{% endinsviluppo %}
