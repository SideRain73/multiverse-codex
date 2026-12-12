---
layout: pagina.njk
title: Regole dei Divine Path
sezione: Classi Divine
occhiello: Classi Divine · Capitolo 5
sottotitolo: Struttura dei path, risorse, creazione del personaggio divino e Scheda di Ascensione.
stampabile: true
permalink: /classi-divine/regole-dei-divine-path/
---
{% inbreve %}
Ascendendo prendi una strada, che prosegue la storia del tuo personaggio. Ogni path ha i suoi poteri e una risorsa propria per usarli, separata dalla Quintessenza.
{% endinbreve %}

## Struttura a tre path

Ogni personaggio divino può avere **al massimo 3 [[Divine Path]]**:

<div class="tabella-scroll">

| Slot | Tipo | Stato |
|---|---|---|
| 1 | **Sottoclasse** — legato alla sottoclasse mortale · oppure **Patrono** — legato a una divinità ([sotto](#path-di-patrono)). Uno dei due è obbligatorio | Path di sottoclasse: [Berserker Divino](/classi-divine/berserker-divino/), [Negromante Divino](/classi-divine/negromante-divino/), [Maestro di Battaglia Divino](/classi-divine/maestro-di-battaglia-divino/), [Chierico della Vita Divino](/classi-divine/chierico-della-vita-divino/) · Path di patrono: [Paladino Divino dei Sogni](/classi-divine/paladino-divino-dei-sogni/) |
| 2 | **Razziale** | In sviluppo |
| 3 | **Categoria** | In sviluppo |

</div>

Le meccaniche core di ogni path sono identiche in tutti i settori; cambia solo il [[flavor layer]] (vedi [I Settori](/sistema/settori/)).

### Path di patrono

{% inbreve %}
Non tutti ascendono lungo la propria strada. Puoi legarti a una divinità con un giuramento, un patto o un contratto, e ricevere da lei la tua via divina: finché il legame regge, quel potere è tuo.
{% endinbreve %}

Il path di sottoclasse è la via normale: ogni sottoclasse ha il suo Divine Path. Il **[[path di patrono]]** è un'alternativa facoltativa, legata a una **divinità patrona** invece che a una sottoclasse.

<div class="tabella-scroll">

| Voce | Regola |
|---|---|
| **Patrono** | Un'entità divina di Rango ≥ 1d |
| **Slot** | Prendi il path di patrono **al posto** del path di sottoclasse, mai insieme. Il limite di tre path non cambia |
| **Condizioni** | Ogni path di patrono dichiara la classe base e il legame col patrono (giuramento, patto o contratto). Il DM riconosce il legame e giudica se il path è coerente col personaggio |
| **Legame spezzato** | Le abilità del path restano **sospese**, non perse, finché il legame non si ripristina. Rango e QP non cambiano |
| **QP** | Il path non dà QP al patrono e non ne riceve ([[Regola d'Oro]]) |

</div>

Primo path di patrono: [Paladino Divino dei Sogni](/classi-divine/paladino-divino-dei-sogni/).

## La risorsa locale del path

Ogni path con abilità Attive ha una [[risorsa locale di path|risorsa dedicata]]:

<div class="tabella-scroll">

| Parametro | Valore standard |
|---|---|
| Base a 1d | 5 |
| Aumento | +1 per livello divino |
| Massimo a 20d | 24 |
| Rigenerazione | Specifica del path |

</div>

{% riquadro "Regola d'Oro" %}
Le risorse del path sono **locali**: non si sovrappongono mai alla Quintessenza, che governa esclusivamente il Rango Divino.
{% endriquadro %}

Il Negromante Divino ha, oltre alla risorsa standard ([[Frammenti di Morte]]), gli **[[Slot Evocazioni]]**: 1 a 1d, +1 per livello divino, 20 a 20d. Gli slot non si spendono: sono i contenitori dei suoi servitori.

## Tipologie di abilità

<div class="tabella-scroll">

| Tipo | Attivazione | Costo |
|---|---|---|
| **Passiva** | Sempre attiva | Nessuno |
| **Attiva** | Azione o Azione Bonus | In risorsa del path (o utilizzi limitati) |
| **Reazione** | Trigger specifico | Variabile |

</div>

La distribuzione Passive/Attive non si alterna regolarmente: dipende dalle esigenze del path.

**Cicli.** Le abilità misurano durate e ricariche in round, riposi, giorni o cicli di gioco. **[[Incontro]]** è lo scontro intero, dall'iniziativa alla fine del combattimento («per combattimento» è un sinonimo): una durata «per 1 incontro» copre tutto lo scontro, un uso «1 per incontro» si ricarica alla fine dello scontro. **[[Giornata d'avventura]]** è il tempo fino al riposo lungo successivo.

## Struttura standard delle tabelle di progressione

Tutte le tabelle 1d–20d condividono le stesse colonne: Livello Divino (nd) · Bd · Risorsa del path · Caratteristiche Massime · Abilità Principale · Tipo · Costo · Requisiti. Le colonne Bd, Caratteristiche Massime e Requisiti sono **identiche per tutti i path**. Il Bonus di Competenza non compare mai (resta nella tabella base 5e).

## Path razziali e di categoria

{% insviluppo %}
Questa sezione è in lavorazione e arriverà con un prossimo aggiornamento.
{% endinsviluppo %}

## Creare il personaggio divino (1d)

Procedura per il giocatore che ascende:

1. **Verifica dei requisiti** — livello mortale 15+, primo Credente, monumento sacro (vedi [L'Ascensione Divina](/sistema/ascensione-divina/)).
2. **Raggiungimento della soglia QP** — **15.000 QP** accumulati (vedi [Soglie QP](/sistema/quintessenza/#soglie-qp-per-rango-divino)).
3. **Scelta del Divine Path sottoclasse o di patrono** — obbligatorio. Il path di sottoclasse è coerente con la sottoclasse mortale (es. Barbaro, Cammino del Berserker → Berserker Divino); in alternativa, se ne rispetti le condizioni, un [path di patrono](#path-di-patrono) (es. un Paladino legato a una divinità del sogno → Paladino Divino dei Sogni). Gli slot razziale e categoria restano vuoti (in sviluppo).
4. **Applicazione dei benefici di 1d** — Bd {{ sistema.testo.bd1 }}, stat cap {{ sistema.testo.capMin }}, risorsa del path al valore base, abilità di livello 1d.
5. **Ricalcolo dei valori di scaling** — PF, moltiplicatore danno, CA, TxC/CD/TS con le [formule di scaling](/sistema/scaling-divino/).
6. **Compilazione della Scheda di Ascensione** (sotto).

Il ricalcolo dei punti 4–5 si ripete a ogni avanzamento di nd.

## La Scheda di Ascensione

La Scheda di Ascensione **si affianca** alla scheda D&D 5e classica senza sostituirla: la scheda base continua a gestire tutto il lato mortale (m), questa gestisce esclusivamente il lato divino (nd). Sette blocchi, più uno opzionale. Usa **Versione stampabile** in alto per stamparla.

### Blocco 1 — Identità Divina

<div class="tabella-scroll">

| Campo | Valore |
|---|---|
| Nome / Epiteto divino | |
| Rango Divino (nd) | |
| Grado di Divinità | |
| Bd corrente | |
| Caratteristiche Massime correnti | |

</div>

### Blocco 2 — Settore di Provenienza

<div class="tabella-scroll">

| Campo | Valore |
|---|---|
| Settore d'origine (A-001…A-005) | |
| Energia del settore | |
| Nome risorsa energetica | |
| Note del profilo cosmologico (slot / Ki / dèi — vedi [I Settori](/sistema/settori/)) | |

</div>

### Blocco 3 — Quintessenza

<div class="tabella-scroll">

| Campo | Valore |
|---|---|
| QP attuali | |
| Soglia del prossimo rango | |
| QP/giorno stimati dal culto | |
| Conteggio fedeli per categoria | |

</div>

### Blocco 4 — Fondamenta dell'Ascensione

<div class="tabella-scroll">

| Campo | Valore |
|---|---|
| Primo Credente (nome) | |
| Fedeltà del Credente | In sviluppo |
| Monumento sacro (tipo · qualità · ubicazione) | |

</div>

### Blocco 5 — Divine Path e Risorsa

<div class="tabella-scroll">

| Campo | Valore |
|---|---|
| Path sottoclasse o di patrono | |
| Patrono e legame (solo path di patrono) | |
| Path razziale | In sviluppo |
| Path categoria | In sviluppo |
| Risorsa locale (nome) | |
| Risorsa attuale / massima | |
| Regola di rigenerazione | |

</div>

### Blocco 6 — Abilità Divine

<div class="tabella-scroll">

| Abilità | nd di sblocco | Tipo | Costo | Effetto sintetico |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

</div>

### Blocco 7 — Valori di Scaling

<div class="tabella-scroll">

| Valore | Formula | Risultato |
|---|---|---|
| PF divini | {{ sistema.testo.pf }} | |
| Moltiplicatore danno | {{ sistema.testo.multDanno }} | |
| CA divina | {{ sistema.testo.ca }}, bonus arrotondato all'intero più vicino | |
| TxC | **mod DES** + Comp + Bd | |
| Bonus danno | **mod FOR** | |
| CD | 8 + mod + Comp + Bd | |
| TS | mod + Comp (se competente) + Bd, su tutti e sei | |

</div>

### Blocco opzionale — Avatar

Solo per chi manifesta avatar; vedi [Avatar](/sistema/avatar/).

<div class="tabella-scroll">

| Campo | Valore |
|---|---|
| Settore di manifestazione | |
| QP allocati | |
| nd derivato | |
| Stato (attivo / morto / richiamato) | |
| Pool QP locale | |

</div>

## Servitori

{% inbreve %}
Le creature che evochi o leghi a te combattono per te, ma restano ciò che sono: la tua divinità non passa a loro, salvo quando un tuo potere gliela presta. Ogni path dichiara quante e quanto forti puoi tenerne.
{% endinbreve %}

Le creature evocate, rianimate o vincolate da un'abilità di Divine Path (per esempio i non-morti del Negromante) usano il **proprio statblock** e **non ereditano** le formule divine del loro padrone, salvo ciò che l'abilità concede in modo esplicito (per esempio un +Bd), mai sopra il Rango Corrente del padrone. Un [[servitore]] che ha un Rango Divino proprio usa il suo.

Ogni abilità che crea servitori dichiara **due tetti**: il CR massimo **per servitore** e un tetto **per pool**. I tetti si leggono sul Rango Corrente del padrone: se scende, i servitori sopra il nuovo tetto restano legati ma non si possono manifestare finché il rango non risale. I tetti del Negromante Divino sono nelle sue [Regole del path](/classi-divine/negromante-divino/#regole-del-path).
