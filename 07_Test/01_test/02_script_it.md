---
source: Claude
date: 2026-12-14 21:18
method: generated
status: draft
grade: n/a
confidence: n/a
tags: [design, internal, script, disruption, usual-trip]
related: [01_script.md, 01_session_01_notes.md, SPEC-01_foundation.md, SPEC-05_ways-out-when-the-trip-breaks.md, SPEC-17_trips.md]
---

# Script del test utente: viaggio frequente e alternativa

Versione italiana di [01_script.md](01_script.md), che resta la versione di riferimento. I nomi di pulsanti e schermate sono in inglese, come appaiono nell'app.

**Obiettivo del test** (di Marco, invariato): *Can a commuter configure his frequent trip[s] and select an alternative when a problem comes up?* Cioè: un pendolare riesce a configurare i suoi viaggi frequenti e a scegliere un'alternativa quando nasce un problema?

**Durata:** 12 minuti, con il tester che pensa ad alta voce. Introduzione 1 min · Compito 1 3½ min · Compito 2 1½ min · Compito 3 2 min · Compito 4 2½ min · Domande finali 1½ min.

**Link per il tester:** <https://mpzz80.github.io/TAG-TEST/05_Prototype/archive/test_prototype/index.html>. Per ripartire da zero, aggiungere `?reset`: <https://mpzz80.github.io/TAG-TEST/05_Prototype/archive/test_prototype/index.html?reset>

**Versione testata:** il prototipo per i tester, `05_Prototype/archive/test_prototype/index.html` (SPEC-01, Architecture, "The test prototype"), su un telefono, online. Trova percorsi reali per qualsiasi luogo (Transitous, OSRM), quindi il tester può usare un suo viaggio vero. Non mostra prezzi e cancella una tratta 10 secondi dopo l'avvio del viaggio.

**Prima della sessione (moderatore, fuori dal tempo):** aprire il link con `?reset` sul telefono del tester, completare la registrazione e consentire la posizione, così il tester parte dalla mappa. Chiedere al tester di pensare a un viaggio che fa spesso e che includa almeno un autobus, tram, metropolitana o treno. Un viaggio solo a piedi o in auto non riceve la tratta cancellata nel Compito 3.

## 1. Introduzione

Da leggere ad alta voce:

> Grazie per aiutarci oggi. Stiamo mettendo alla prova l'app, non te: non ci sono risposte sbagliate, e se qualcosa è difficile la colpa è dell'app. Mentre procedi, pensa ad alta voce: dimmi cosa stai guardando, cosa ti aspetti che succeda e cosa ti sorprende. Ti leggerò quattro brevi situazioni e durante i compiti potrei non rispondere alle domande, perché voglio vedere come funziona l'app senza di me.

## 2. Compiti

### Compito 1: far conoscere all'app un viaggio frequente (3½ min)

**Scenario (da leggere ad alta voce):**

> Pensa al viaggio che fai più spesso, per esempio per andare al lavoro o a studiare. Fai in modo che l'app conosca questo viaggio e i giorni in cui lo fai.

**Percorso atteso:**

1. Scheda Trips, la mappa (`today.html`, `<home-map>`) → "Search destination" (`<dest-search>`) → la destinazione digitata e scelta tra i suggerimenti.
2. From e To in alto (`<trip-ends>`) e i percorsi trovati nel cassetto (`<way-drawer>`, `<way-list>`) → un percorso toccato.
3. Dettaglio del percorso (`way.html?way=&dest=`, `<way-drawer>` con `<way-legs>`) → "Save to your trips".
4. Save a trip (`save.html?way=&dest=`, `<trip-save>`): un nome facoltativo, la data, poi "Repeat" (`<repeat-pick>`): "Every week", oppure "Custom…" per più giorni della settimana → "Save".
5. Di nuovo sul dettaglio del percorso, con il banner "Trip saved"; il pulsante ora dice "Delete from saved trips".

**Criterio di successo:** il viaggio è salvato, senza aiuto, con una ripetizione che corrisponde ai giorni indicati dal tester. Salvato con "Does not repeat" vale come successo parziale: annotarlo.

**Cosa osservare:** se il tester cerca i giorni prima o dopo aver scelto un percorso; se trova "Custom…" per più di un giorno della settimana; lo stato vuoto "Where do you start from?" se la posizione non è nota.

### Compito 2: ritrovare il viaggio (1½ min)

**Scenario (da leggere ad alta voce):**

> Qualche giorno dopo vuoi controllare i viaggi che hai indicato all'app e quando è il prossimo.

**Percorso atteso (uno dei due):**

- Dalla mappa: la pillola "Next trip · <giorno> · <nome>" (`<next-trip>`) → il viaggio salvato (`save.html?trip=&from=map`, `<trip-save>`).
- Dall'icona del profilo in alto a destra → Profile (`profile.html`, `<saved-trips>`: "1 trip saved", "Manage") → l'elenco (`profile.html?show=trips`) → "See more" → il viaggio salvato (`save.html?trip=`).

Sul viaggio salvato: le sue tratte (`<way-legs>`), "The trip will start automatically on <giorno>", "Start the trip", "Delete this trip".

**Criterio di successo:** il tester apre il viaggio salvato e dice in quale giorno verrà fatto la prossima volta.

**Cosa osservare:** dove guarda per primo il tester. I viaggi salvati stanno nel Profile, non nella scheda Trips.

### Compito 3: qualcosa va storto (2 min)

**Scenario (da leggere ad alta voce):**

> È il giorno di quel viaggio e stai per partire. Usa l'app per seguire il viaggio mentre lo fai, e dimmi se cambia qualcosa.

Dopo che il tester ha avviato il viaggio, il moderatore resta in silenzio. La cancellazione arriva 10 secondi dopo l'avvio.

**Percorso atteso:**

1. Il viaggio salvato (`save.html?trip=`) → "Start the trip" → la vista dal vivo (`today.html?live=`, `<home-map>`, `<trip-live>`: le tratte come schede da scorrere sopra la barra delle schede, "On time" sotto "← Back to trip details").
2. Dopo 10 secondi una tratta viene cancellata (stato non ideale: **cancelled**). Il tester vede uno di questi:
   - la pillola con un triangolo giallo sotto Back, "<tratta> cancelled" (prende il posto di "On time");
   - il triangolo e "<tratta> cancelled" sulla scheda di quella tratta in `<trip-live>`, e nel suo "More details";
   - il punto rosso sulla scheda Notifications → Notifications (`alerts.html`, `<trip-notices>`): "On your trip to <destinazione>", l'ora, "<tratta> cancelled".

**Criterio di successo:** entro circa un minuto dalla cancellazione, il tester dice ad alta voce quale parte del viaggio non si farà.

**Se non se ne accorge:** dopo 1 minuto dire "Qualcosa è cambiato nel tuo viaggio" e annotarlo come insuccesso.

### Compito 4: scegliere un'altra strada (2½ min)

**Scenario (da leggere ad alta voce):**

> Quella parte del viaggio oggi non si farà, ma devi comunque arrivare. Usa l'app per continuare il viaggio in un altro modo.

**Percorso atteso (uno qualsiasi):**

1. La pillola sotto Back → il viaggio di oggi (`save.html?trip=active&on=`, `<trip-save>` con l'avviso e `<way-legs>`) → "Search for alternatives" accanto alla tratta cancellata. Oppure: "More details" sulla scheda della tratta (`<trip-live>`) → "Search for alternatives". Oppure: la notifica in `<trip-notices>` → lo stesso viaggio di oggi, scorso fino alla tratta.
2. I percorsi trovati di nuovo, senza quello cancellato (`today.html?dest=&exclude=&switch=active`, `<way-drawer>`, `<way-list>`) → un percorso toccato.
3. Dettaglio del percorso (`way.html?…&switch=active`) → "Switch to this for today" → la finestra (`<confirm-choice>`) "Switch to this way for today?" → "Switch".
4. La vista dal vivo sul nuovo percorso (`today.html?live=`): il punto si muove da solo lungo il percorso, poi "You have arrived" e "End trip".

Solo per un **autobus** cancellato, un percorso più breve: "More details" → "Take the next <bus>" → la finestra "Take the next <bus>?" → "Take it".

**Criterio di successo:** il tester conferma un altro percorso (o l'autobus successivo) e la vista dal vivo mostra il viaggio che prosegue così. Non serve arrivare a "You have arrived".

**Cosa osservare:** se il tester si fida che il nuovo percorso sostituisca il vecchio solo per oggi; se legge la finestra di conferma o la supera senza leggerla.

## 3. Domande finali

1. Quando il viaggio si è interrotto, quanto eri sicuro che l'app avesse capito cosa stava succedendo? Cosa ti ha reso sicuro o insicuro?
2. Come si confronta l'impostazione dei giorni del viaggio con il modo in cui oggi tieni traccia dei tuoi viaggi abituali?
3. C'è qualcosa che ti aspettavi che l'app facesse per te e che non ha fatto?

## Non ancora testabile

Le specifiche promettono queste cose, ma la versione per i tester non può mostrarle. Nessun compito le riguarda.

**Non costruito affatto:**

- **L'app che si apre sul viaggio abituale** (SPEC-01 Start page, "Once a trip is saved"; SPEC-04): la pagina del viaggio di oggi è stata tolta dal prototipo il 2026-12-14. Oggi la pagina iniziale è la mappa con la pillola "Next trip".
- **Un treno in ritardo nella versione per i tester:** il test simula solo una cancellazione. "Late" esiste solo negli scenari simulati del prototipo principale.
- **Un messaggio fuori dall'app quando il viaggio si interrompe** (SPEC-05, "The user receives"): non c'è né push né email. C'è solo il punto rosso su Notifications (e la finta schermata di blocco del prototipo principale).

**Costruito solo nel prototipo principale (`05_Prototype/archive/nycta_prototype/`, dati simulati), non nella versione per i tester:**

- **L'elenco dei viaggi con "Follow today", e Edit trip** (SPEC-17, PG-16 e PG-22, `trips.html`, `trip.html`): non sono tra le pagine della versione per i tester, e la sua navigazione non vi porta.
- **Costo, validità del biglietto e affollamento previsto di ogni percorso** (SPEC-05 regole 2 e 7, alternative su Run, `run.html`): i percorsi reali della versione per i tester non hanno prezzo, biglietto né affollamento.
- **L'ora dopo la quale nessun percorso raggiunge la porta** (SPEC-05 regola 3): solo dati simulati su Run.
- **Le impostazioni degli avvisi sul viaggio abituale** (SPEC-03, `alerts.html` nel prototipo principale): nella versione per i tester quella pagina mostra solo le Notifications.

## Connections

- [01_script.md](01_script.md): la versione inglese di riferimento di questo script.
- [01_session_01_notes.md](01_Human/01_session_01_notes.md): le note di Marco sulla sessione 1, condotta con questo script.
- [SPEC-01_foundation.md](../../04_Specifications/SPEC-01_foundation.md): la pagina iniziale, Save a trip, il viaggio avviato e il prototipo di test su cui gira questo script.
- [SPEC-05_ways-out-when-the-trip-breaks.md](../../04_Specifications/SPEC-05_ways-out-when-the-trip-breaks.md): le vie d'uscita quando una tratta si interrompe, testate nei Compiti 3 e 4.
- [SPEC-17_trips.md](../../04_Specifications/SPEC-17_trips.md): tenere più di un viaggio e quanto spesso viene fatto ciascuno, testato in parte nei Compiti 1 e 2.
