# HistoryMap – Zeitreise durch die Geschichte

8-Bit-Lernspiel durch die Geschichte vom Urknall bis heute. Schülerinnen und Schüler laufen mit ihrem Avatar über Wege, Straßen und Plätze durch 17 Epochen-Bezirke, sprechen mit Menschen der jeweiligen Zeit (103 Stationen), lesen an Zeittoren, warum Epochen beginnen und enden, und sammeln bei den Epochen-Prüfungen Stempel im Zeitpass. Die Inhalte orientieren sich am Bildungsplan 2016 Geschichte Sek I Baden-Württemberg.

**Seite:** https://jubitwo.github.io/HistoryMap/ (nachdem GitHub Pages aktiviert wurde)

## Steuerung

- Laufen: Pfeiltasten oder W A S D (Umschalt = rennen), Steuerkreuz auf Tablets – oder ein Ziel antippen, der Avatar sucht sich den Weg
- Man kann nur auf Wegen, Straßen und Plätzen laufen
- Sprechen: E, Leertaste oder Enter (Tablet: A) – oder Figur bzw. Gebäude antippen
- Weltkarte und Schnellreise: Taste M, Knopf „Karte“ oder Zeitleiste unten
- Schließen: Esc

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seite, Gestaltung, Bedienelemente |
| `epochen.js` | **alle Inhalte**: Epochen, Beginn und Ende, Stationen mit Figur, Begrüßung, Grundwissen, „Genauer hingeschaut“, Fragen, Zeitstrahl |
| `grafik.js` | Pixelgrafik: Landschaften, Wege, Gebäude, Deko, Wahrzeichen, Figuren |
| `spiel.js` | Spiel: Welt-Aufbau, Wege-Kollision, Wegfindung, Dialoge, Infoseiten, Prüfungen |
| `lernoptik/` | Schrift Lexend und Kurzanleitung zur Lernoptik „Karoheft“ |

## Weiterentwickeln

Neue Inhalte werden nur in `epochen.js` eingetragen, die Karte baut sich daraus automatisch auf.

- **Neue Station:** In der passenden Epoche bei `stationen` einen Block kopieren und anpassen. Bei der Frage steht die richtige Antwort immer an erster Stelle, die Seite mischt die Antworten selbst.
- **Neue Epoche:** Einen ganzen Epochen-Block kopieren, eine neue `id` vergeben und an der richtigen Stelle einfügen. Bezirk, Zeittore und Zeitleiste entstehen automatisch.
- **Landschaft** (`welt`): labor, all, savanne, eiszeit, dorf, wald, wueste, aegaeis, rom, mittelalter, barock, stadt19, industrie, weimar, gedenken, teilung, modern
- **Figur** (`figur`): alle verfügbaren Figuren zeigt das Spiel unter „Für Lehrkräfte“. Pro Bezirk passen bis zu 14 Stationen auf die Karte.
- **Wahrzeichen** (`bild`): start, galaxie, spuren, hoehle, langhaus, kelten, pyramide, tempel, kolosseum, burg, schiff, revolution, fabrik, parlament, gedenken, mauer, globus
- **Zeitstrahl:** `[Sortierjahr, "Anzeige", "Ereignis"]`, Jahre v. Chr. als negative Zahl.

```js
{ t:"Titel", z:"Zeitangabe", bp:"3.2.1",
  figur:"moench", rolle:"Mönch im Skriptorium",
  hallo:"Begrüßung der Figur",
  txt:["Grundwissen 1", "Grundwissen 2"],
  mehr:["Genauer hingeschaut 1", "…"],
  merke:"…", wusst:"…",
  begriffe:[["Begriff","Erklärung"]],
  f:{ q:"Frage?", a:["richtig","falsch","falsch"], e:"Erklärung" } }
```

Der Fortschritt wird nur im Browser des jeweiligen Geräts gespeichert, es werden keine Daten verschickt.
