# HistoryMap – Zeitreise durch die Geschichte

8-Bit-Lernspiel durch die Geschichte vom Urknall bis heute. Schülerinnen und Schüler laufen mit ihrem Avatar über Wege, Straßen und Plätze durch 17 Epochen-Bezirke, sprechen mit Menschen der jeweiligen Zeit (103 Stationen), lesen an Zeittoren, warum Epochen beginnen und enden, und sammeln bei den Epochen-Prüfungen Stempel im Zeitpass. Die Inhalte orientieren sich am Bildungsplan 2016 Geschichte Sek I Baden-Württemberg.

**Seite:** https://jubitwo.github.io/HistoryMap/ (nachdem GitHub Pages aktiviert wurde)

## So wird gespielt und gelernt

Jede Epoche ist ein **Level** (0 = Tutorial „Zeitwerkstatt“, 1–16 = Urknall bis Gegenwart).

1. **Chronistin fragen** – Steckbrief: Warum beginnt und endet die Epoche?
2. **Menschen besuchen** – Text lesen, Quizfrage lösen → **Wissenskarte**
3. **Prüfung** – Zeitstrahl ordnen + Fragen (80 %), erst mit allen Karten möglich
4. **Zeittor** – öffnet sich erst nach bestandener Prüfung

Oben links steht immer die aktuelle **Aufgabe**, ein gelber Pfeil zeigt den Weg, „Weg zeigen“ läuft automatisch hin. Das **Wissensbuch** sammelt alle Kernaussagen. Nach dem letzten Level: **großes Finale** und **Urkunde**. Lehrkräfte können unter „Lehrkräfte“ alle Level freischalten.

## Steuerung

- Computer: Pfeiltasten oder W A S D (Umschalt = rennen), E/Leertaste = sprechen, Klick auf Weg oder Person
- Handy/Tablet: auf den Weg tippen = hinlaufen, auf eine Person tippen = hinlaufen und sprechen, A-Knopf = sprechen, Menü ☰
- Tasten: M = Karte, B = Wissensbuch, Q = Weg zeigen, H = Hilfe
- Man kann nur auf Wegen, Straßen und Plätzen laufen

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Seite, Gestaltung, Bedienelemente |
| `inhalte/liste.js` | **Ladeliste**: welche Inhaltsdateien das Spiel lädt |
| `inhalte/00-start.js` … `16-gegenwart.js` | je Epoche: Beginn/Ende, Zeitstrahl und **Stunden** mit Lernziel und Stationen |
| `inhalte/stunden/` | zusätzliche Stunden als eigene Dateien (`VORLAGE.js` zum Kopieren) |
| `grafik.js` | Pixelgrafik: Landschaften, Gebäude, Deko, Wahrzeichen, Figuren, Pixelschrift |
| `spiel.js` | Spiel: Laden, Welt, Steuerung, Aufgaben, Stunden-Links, Baukasten, Prüfungen |
| `lernoptik/` | Schrift Lexend und Kurzanleitung zur Lernoptik „Karoheft“ |

## Inhalte stundenweise ergänzen

Aufbau: **Level** (Epoche) → **Stunden** (Titel + Lernziel „Ich kann …“) → **Stationen** (Person, Text, „Genauer hingeschaut“, Merksatz = Wissenskarte, Quizfrage). Pro Level ist Platz für bis zu 34 Stationen.

**Am einfachsten – Stunden-Baukasten im Spiel:** Menü ☰ → „Für Lehrkräfte“ → „Baukasten öffnen“. Formular ausfüllen, „Im Spiel testen“ (Entwurf nur auf diesem Gerät), dann „Code erzeugen“:
1. Datei `inhalte/stunden/<epoche>-<nr>.js` im Repository anlegen und den Code einfügen.
2. In `inhalte/liste.js` die Zeile `"stunden/<epoche>-<nr>.js",` ergänzen.

**Von Hand:** `inhalte/stunden/VORLAGE.js` kopieren und ausfüllen – oder in der Epochen-Datei bei `stunden` einen Block anhängen.

## Stunden-Links für den Unterricht

Jede Stunde hat einen eigenen Link, z. B. `https://jubitwo.github.io/HistoryMap/#mittelalter-2`. Schülerinnen und Schüler landen damit direkt im Level, sehen das Lernziel und bearbeiten genau die Stationen dieser Stunde. Alle Links stehen im Spiel unter „Für Lehrkräfte“ (mit Kopier-Knopf).

Der Fortschritt wird nur im Browser des jeweiligen Geräts gespeichert, es werden keine Daten verschickt.
