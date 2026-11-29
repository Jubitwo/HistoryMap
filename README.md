# HistoryMap – Zeitreise durch die Geschichte

Begehbare Geschichtskarte vom Urknall bis heute. Schülerinnen und Schüler laufen mit einem Avatar durch die Epochen, öffnen Stationen und Zeittore und sammeln Stempel im Zeitpass. Die Inhalte orientieren sich am Bildungsplan 2016 Geschichte Sek I Baden-Württemberg.

**Seite:** https://jubitwo.github.io/HistoryMap/ (nachdem GitHub Pages aktiviert wurde)

## Steuerung

- Laufen: Pfeiltasten oder W A S D (mit Umschalt schneller) oder auf die Karte klicken bzw. tippen
- Öffnen: E, Leertaste oder Enter oder direkt auf Station, Wahrzeichen oder Zeittor tippen
- Gesamtkarte: Taste M oder Knopf „Karte“
- Schließen: Esc

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Karte, Avatar, Steuerung, Quiz und Prüfungen (Spiellogik) |
| `epochen.js` | **alle Inhalte**: Epochen, Beginn und Ende, Stationen, Fragen, Zeitstrahl |
| `lernoptik/` | Schrift Lexend und Kurzanleitung zur Lernoptik „Karoheft“ |

## Weiterentwickeln

Neue Inhalte werden nur in `epochen.js` eingetragen, die Karte baut sich daraus automatisch auf.

- **Neue Station:** In der passenden Epoche bei `stationen` einen Block kopieren und anpassen. Bei der Frage steht die richtige Antwort immer an erster Stelle, die Seite mischt die Antworten selbst.
- **Neue Epoche:** Einen ganzen Epochen-Block kopieren, eine neue `id` vergeben und an der richtigen Stelle einfügen. Bezirk, Zeittore und Zeitleiste entstehen automatisch.
- **Wahrzeichen** (`bild`): start, galaxie, spuren, hoehle, langhaus, kelten, pyramide, tempel, kolosseum, burg, schiff, revolution, fabrik, parlament, gedenken, mauer, globus
- **Zeitstrahl:** `[Sortierjahr, "Anzeige", "Ereignis"]`, Jahre v. Chr. als negative Zahl.

```js
{ t:"Titel", z:"Zeitangabe", bp:"3.2.1",
  txt:["Absatz 1", "Absatz 2"],
  merke:"…", wusst:"…",
  begriffe:[["Begriff","Erklärung"]],
  f:{ q:"Frage?", a:["richtig","falsch","falsch"], e:"Erklärung" } }
```

Der Fortschritt wird nur im Browser des jeweiligen Geräts gespeichert, es werden keine Daten verschickt.
