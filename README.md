# HistoryMap – Zeitreise durch die Geschichte

8-Bit-Lernspiel durch die Geschichte vom Urknall bis heute. Schülerinnen und Schüler laufen mit ihrem Avatar über Wege, Straßen und Plätze durch 17 Epochen-Bezirke, sprechen mit Menschen der jeweiligen Zeit (145 Stationen in 55 Stunden), lesen an Zeittoren, warum Epochen beginnen und enden, und sammeln bei den Epochen-Prüfungen Stempel im Zeitpass. Die Inhalte orientieren sich am Bildungsplan 2016 Geschichte Sek I Baden-Württemberg.

**Seite:** https://jubitwo.github.io/HistoryMap/ (nachdem GitHub Pages aktiviert wurde)

## So wird gespielt und gelernt

Jede Epoche ist ein **Level** (0 = Tutorial „Zeitwerkstatt“, 1–16 = Urknall bis Gegenwart).

1. **Chronistin fragen** – Steckbrief: Warum beginnt und endet die Epoche?
2. **Menschen besuchen** – Text lesen (Lesestufe Einfach / Normal / Experte, Vorlesefunktion), **Aufgabe** lösen, Quizfrage beantworten → **Wissenskarte**
3. **Prüfung** – Zeitstrahl ordnen + Fragen zu Stationen, Merksätzen, Fachbegriffen, Beginn und Ende (80 %)
4. **Bauteil und Zeittor** – nach bestandener Prüfung gibt es ein Bauteil für Chronas Zeitmaschine, das Zeittor öffnet sich

**Rahmengeschichte:** Professorin Chronas Zeitmaschine ist zerbrochen. Jedes Level bringt ein Bauteil zurück; in jedem Level liegt außerdem ein **Fundstück** (Sachquelle) auf dem Rundweg, das ins Museum kommt. **Spielmeister** auf dem Platz jedes Levels bieten Bonus-Minispiele (Wahr/Falsch, Sortieren, Memory, Geheimschrift, Zeitrennen).

**Aufgabenformate:** Zuordnen, Ursache und Folge, Reihenfolge, Lückentext, Quellenarbeit (u. a. Codex Hammurabi, Kant, Menschenrechte 1789, Weimarer Verfassung, Ermächtigungsgesetz), Perspektiven mit eigenem Urteil, Nachdenken. Gegen Raten: Nach einer falschen Antwort sind die anderen Antworten 4 Sekunden gesperrt; beim ersten Versuch gibt es mehr XP.

**Gedenk-Modus:** In Level 14 (NS-Zeit) und bei der Station zum Völkermord an Herero und Nama gibt es keine Punkte und keine Jubeltöne. Vor den Abschlussfragen steht eine Reflexionsfrage; Gedenkstätten in Baden-Württemberg werden vorgestellt.

**Lernweg jeder Stunde:** Am Anfang steht eine **Leitfrage** mit eigener Vermutung und eigener Frage. An jeder Station gibt es eine Aufgabe und eine Quizfrage; jede falsche Antwort bekommt eine eigene Rückmeldung („Nicht ganz: …“). Am Ende beantworten die Schüler die Leitfrage in eigenen Sätzen (Mindestlänge je nach Niveau) und können eine **Heftseite** drucken.

**Mein Zeitstrahl:** Jede neue Wissenskarte wird selbst auf einem durchgehenden Zeitstrahl eingeordnet (☰ → „Mein Zeitstrahl“). **Gedächtnistraining:** gemischte Fragen aus früheren Levels (☰ → „Gedächtnistraining“, außerdem „Aufwärmen“ bei der Chronistin).

**Niveaus:** Einfach (G) / Normal (M) / Experte (E) wirken auf Texte und Aufgaben: weniger Paare und Antwortmöglichkeiten bei G, längere Begründungen bei E.

**Schauplätze und Bildquellen:** Jede Epoche hat eigene Häuser, Ränder (Palisade, Stadtmauer, Gleise, Gletscher …) und besondere Schauplätze (Burg, Kloster, Moschee, Hafen, Schloss, Parlament, Fabrik, Schützengraben, Mauer). Jede Station öffnet mit einer Szene aus dem Spiel und der Person in Ich-Form. An 14 Stationen gibt es eine **echte Bildquelle** (z. B. Totengericht des Hunefer, Ostrakon des Themistokles, Codex Manesse, Gutenberg-Bibel, Ludwig XIV., Sturm auf die Bastille, Kinderarbeit 1908, Luftbrücke) mit der Aufgabe „Frag die Quelle“. Die Bilder werden erst nach Antippen von Wikimedia Commons geladen (dabei geht die IP-Adresse an Wikimedia); eigene Bilder: `inhalte/bilder.js`. Zur NS-Zeit werden bewusst keine Bilder eingebunden.

**Sammelalbum:** Das Wissensbuch zeigt die Wissenskarten als nummerierte Sammelkarten (Nr. 1–145) mit Schauplatz-Bild und Stern für gelöste Aufgaben.

**Musik:** Unter ☰ lässt sich eine leise Chiptune-Musik einschalten; jede Epoche hat ihre eigene Melodie (nicht in der NS-Zeit).

Oben links steht immer die aktuelle **Aufgabe** (am Handy per Tipp auf die Kopfzeile einklappbar), ein gelber Pfeil zeigt den Weg, „Weg zeigen“ läuft automatisch hin. Das **Wissensbuch** sammelt alle Kernaussagen und eigenen Notizen. Nach dem letzten Level: **großes Finale** und **Urkunde**.

## Für Lehrkräfte

- **Level freigeben (Klassen-Link):** Im Lehrkräfte-Bereich Level ankreuzen (oder Vorschlag „Klasse 7/8/9/10“ wählen), Reihenfolge festlegen („nacheinander“ oder „alle sofort spielbar“) und „Link erzeugen“. Beispiel: `…/HistoryMap/?level=9,10,11&modus=reihe`. Schüler sehen dann nur diese Level; das Gerät merkt sich die Freigabe. `?level=alle` hebt sie auf. Am Ende der freigegebenen Level gibt es eine eigene Abschlussprüfung mit Urkunde. Für alle Geräte gleichzeitig: `freigabe` in `inhalte/einstellungen.js`.

- **PIN:** Lehrkräfte-Bereich, Baukasten und „Fortschritt zurücksetzen“ sind mit einem PIN geschützt. Standard-PIN: **2026**. Neuer PIN: im Lehrkräfte-Bereich „PIN ändern“ → die erzeugte Zeile in `inhalte/einstellungen.js` eintragen. (Hinweis: Der Schutz verhindert Herumspielen, ist aber kein Datenschutz-Sicherheitssystem.)
- **Spielstand-Code:** Schülerinnen und Schüler sichern ihren Stand unter ☰ → „Spielstand sichern & Lernnachweis“ als Code und laden ihn auf einem anderen Gerät wieder.
- **Lernnachweis:** druckbar, mit Wissenskarten, Prüfungsergebnissen, Notizen, Urteilen und Reflexion. Im Lehrkräfte-Bereich kann ein Spielstand-Code eingefügt werden, um den Lernstand anzusehen.
- **Ton** ist beim ersten Start aus (`ton` in `inhalte/einstellungen.js`).

## Steuerung

- Computer: Pfeiltasten oder W A S D (Umschalt = rennen), E/Leertaste = sprechen, Klick auf Weg oder Person
- Handy/Tablet: auf den Weg tippen = hinlaufen, auf eine Person tippen = hinlaufen und sprechen, A-Knopf = sprechen, Menü ☰
- Tasten: M = Karte, B = Wissensbuch, Q = Weg zeigen, H = Hilfe
- Man kann nur auf Wegen, Straßen und Plätzen laufen

## Aufbau

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Seite, Gestaltung, Bedienelemente |
| `inhalte/einstellungen.js` | Lehrkraft-PIN (verschlüsselt) und Ton-Voreinstellung |
| `inhalte/liste.js` | **Ladeliste**: welche Inhaltsdateien das Spiel lädt |
| `inhalte/00-start.js` … `16-gegenwart.js` | je Epoche: Beginn/Ende, Zeitstrahl, Bauteil, Fundstück, Minispiel und **Stunden** mit Lernziel und Stationen |
| `inhalte/stunden/` | zusätzliche Stunden als eigene Dateien (`VORLAGE.js` zum Kopieren) – u. a. 18 Stunden mit 42 Stationen, ergänzt aus dem eigenen Unterrichtsmaterial (z. B. Totengericht, Legionäre, Wikinger, Bad Saulgau, Azteken, Verdun, Novemberrevolution, Grafeneck, Flucht und Vertreibung) |
| `grafik.js` | Pixelgrafik: Landschaften, Gebäude, Deko, Wahrzeichen, Figuren, Pixelschrift |
| `spiel.js` | Spiel: Laden, Welt, Steuerung, Aufgaben, Stunden-Links, Baukasten, Prüfungen |
| `lernoptik/` | Schrift Lexend und Kurzanleitung zur Lernoptik „Karoheft“ |

## Inhalte stundenweise ergänzen

Aufbau: **Level** (Epoche) → **Stunden** (Titel + Lernziel „Ich kann …“) → **Stationen** (Person, Text, Text in einfacher Sprache, „Genauer hingeschaut“, Merksatz = Wissenskarte, optional eine Aufgabe, Quizfrage). Pro Level ist Platz für bis zu 34 Stationen.

**Am einfachsten – Stunden-Baukasten im Spiel:** Menü ☰ → „Für Lehrkräfte“ → „Baukasten öffnen“. Formular ausfüllen, „Im Spiel testen“ (Entwurf nur auf diesem Gerät), dann „Code erzeugen“:
1. Datei `inhalte/stunden/<epoche>-<nr>.js` im Repository anlegen und den Code einfügen.
2. In `inhalte/liste.js` die Zeile `"stunden/<epoche>-<nr>.js",` ergänzen.

**Von Hand:** `inhalte/stunden/VORLAGE.js` kopieren und ausfüllen – oder in der Epochen-Datei bei `stunden` einen Block anhängen.

## Stunden-Links für den Unterricht

Jede Stunde hat einen eigenen Link, z. B. `https://jubitwo.github.io/HistoryMap/#mittelalter-2`. Schülerinnen und Schüler landen damit direkt im Level, sehen das Lernziel und bearbeiten genau die Stationen dieser Stunde. Alle Links stehen im Spiel unter „Für Lehrkräfte“ (mit Kopier-Knopf).

Der Fortschritt wird nur im Browser des jeweiligen Geräts gespeichert, es werden keine Daten verschickt. Zum Gerätewechsel dient der Spielstand-Code.
