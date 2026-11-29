/* =====================================================================
   VORLAGE für eine zusätzliche Unterrichtsstunde
   ---------------------------------------------------------------------
   1. Diese Datei kopieren und umbenennen, z. B. "mittelalter-4.js"
      (Epochen-Kürzel + Nummer der Stunde).
   2. Unten die Epoche (id) und die Inhalte eintragen.
   3. In inhalte/liste.js die Zeile  "stunden/mittelalter-4.js",  ergänzen.
   Tipp: Einfacher geht es mit dem Stunden-Baukasten im Spiel
   (Menü ☰ → Für Lehrkräfte → Baukasten öffnen). Er erzeugt diesen Code.

   Epochen-Kürzel: start, urknall, vormenschen, altsteinzeit, jungsteinzeit,
   metallzeit, aegypten, griechenland, rom, mittelalter, neuzeit,
   revolutionen, industrie, weimar, ns, teilung, gegenwart

   Gibt es die Stundennummer schon, wird die vorhandene Stunde ersetzt.
   Bei der Quizfrage steht die RICHTIGE Antwort immer an erster Stelle.
   ===================================================================== */
HM.stunde("mittelalter", {
  nr: 4,
  titel: "Titel der Stunde",
  ziel: "Ich kann … erklären.",
  stationen: [
    { t: "Titel der Station",
      z: "Zeitangabe, z. B. um 1200",
      figur: "buerger_ma",          // Figuren-Liste: im Spiel unter „Für Lehrkräfte“ → Baukasten
      rolle: "Wer ist die Figur?",
      hallo: "Was die Figur zur Begrüßung sagt.",
      txt: [
        "Grundwissen, Absatz 1.",
        "Grundwissen, Absatz 2."
      ],
      mehr: [
        "Genauer hingeschaut (freiwillig)."
      ],
      merke: "Merksatz – erscheint als Wissenskarte.",
      wusst: "Wusstest du? (freiwillig)",
      begriffe: [["Begriff", "Erklärung"]],
      f: { q: "Quizfrage?", a: ["richtige Antwort", "falsche Antwort", "falsche Antwort"], e: "Erklärung" } }
  ]
});
