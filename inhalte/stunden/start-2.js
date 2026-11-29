/* Stunde 2 für „start“ – Quellen erforschen: Archiv, Museum, Rekonstruktion */
HM.stunde("start", {
  nr: 2,
  titel: "Wie Forschende arbeiten",
  ziel: "Ich kann erklären, wie aus Funden und Quellen ein Bild der Vergangenheit entsteht.",
  stationen: [
    { t: "Vom Fund zur Rekonstruktion",
      z: "heute",
      bp: "3.1.1",
      figur: "forscher",
      rolle: "Archäologe bei einer Ausgrabung",
      hallo: "Ein paar Scherben, ein Pfostenloch, ein Stück Holz – und daraus soll ein ganzes Haus werden? Ich zeig dir, wie das geht!",
      einfach: "Archäologen graben alte Dinge aus. Sie messen, fotografieren und zeichnen jeden Fund. Dann überlegen sie, wie es früher ausgesehen hat. Das nennt man Rekonstruktion.",
      txt: [
        "Bei einer Ausgrabung wird Schicht für Schicht abgetragen. Jeder Fund wird genau vermessen, fotografiert und beschriftet. Wichtig ist nicht nur der Fund selbst, sondern auch, wo und in welcher Schicht er lag: Tiefere Schichten sind meist älter.",
        "Aus vielen Hinweisen entsteht eine Rekonstruktion – zum Beispiel ein nachgebautes Haus im Freilichtmuseum. Eine Rekonstruktion ist aber immer eine Vermutung. Neue Funde können sie verändern."
      ],
      mehr: [
        "Mit naturwissenschaftlichen Methoden lässt sich das Alter bestimmen: Die Radiokarbonmethode (C14) misst, wie viel Kohlenstoff in Holz oder Knochen schon zerfallen ist. Bei Hölzern kann man an den Jahresringen sogar das Fälljahr erkennen (Dendrochronologie)."
      ],
      merke: "Archäologen finden Überreste. Eine Rekonstruktion ist eine begründete Vermutung, wie es früher war.",
      wusst: "In Archiven lagern alte Urkunden und Akten, in Museen Funde. Beide sind wie das Gedächtnis einer Stadt oder eines Landes.",
      begriffe: [["Rekonstruktion", "begründete Nachbildung, wie etwas früher aussah"], ["Archiv", "Ort, an dem alte Schriftstücke aufbewahrt werden"], ["Museum", "Ort, an dem Funde gesammelt und gezeigt werden"]],
      aufgabe: { typ: "reihenfolge", auftrag: "Bringe die Arbeitsschritte in die richtige Reihenfolge.", items: ["Fundstelle entdecken", "Schicht für Schicht ausgraben", "Funde vermessen und beschriften", "Alter bestimmen", "Rekonstruktion im Museum zeigen"] },
      f: {q:"Was ist eine Rekonstruktion?",a:["Eine begründete Nachbildung, wie etwas früher aussah","Ein Originalfund aus der Steinzeit","Ein Beweis, der sich nie ändert"],e:"Rekonstruktionen können sich durch neue Funde verändern.",w:["Ein Originalfund ist eine Quelle. Eine Rekonstruktion wird erst daraus gemacht.","Rekonstruktionen sind Vermutungen und können sich durch neue Funde ändern."]} },
    { t: "Geschichte vor der Haustür",
      z: "819 bis heute",
      bp: "3.1.1",
      figur: "archivar",
      rolle: "Stadtarchivar aus Oberschwaben",
      hallo: "Auch dein Wohnort hat eine Geschichte! Manche Spuren siehst du jeden Tag – du musst nur genau hinschauen.",
      einfach: "Auch in deinem Ort gibt es Spuren aus der Vergangenheit: alte Mauern, Kirchen, Straßennamen oder Denkmäler. Sie sind Quellen. Im Archiv liegen alte Urkunden über deinen Ort.",
      txt: [
        "Spuren der Geschichte findest du überall: Stadtmauern und Tore, Kirchen, Fachwerkhäuser, Straßennamen, Wappen, Gedenktafeln oder Stolpersteine. Jede dieser Spuren erzählt etwas über die Menschen, die früher hier lebten.",
        "Viele Orte in Oberschwaben werden in alten Urkunden zum ersten Mal erwähnt – Saulgau zum Beispiel in einer Urkunde, die auf das Jahr 819 datiert ist. Forscher wissen heute aber: Diese Urkunde wurde erst später gefälscht. Auch Quellen müssen also geprüft werden!"
      ],
      merke: "Spuren der Geschichte gibt es auch vor der Haustür. Jede Quelle muss kritisch geprüft werden.",
      begriffe: [["Urkunde", "amtliches Schriftstück, das ein Recht oder Ereignis bezeugt"], ["Quellenkritik", "Prüfen, ob eine Quelle echt und glaubwürdig ist"]],
      aufgabe: { typ: "nachdenken", auftrag: "Denk an deinen Schulweg oder deinen Wohnort.", frage: "Welche Spuren der Vergangenheit kennst du in deinem Ort (Gebäude, Denkmäler, Straßennamen …)? Beschreibe eine davon und überlege, was sie über früher erzählt." },
      f: {q:"Warum muss man auch alte Urkunden prüfen?",a:["Weil auch Urkunden gefälscht oder falsch sein können","Weil alte Urkunden immer stimmen","Weil man sie sonst nicht lesen darf"],e:"Ein Beispiel ist die Urkunde zur ersten Erwähnung Saulgaus, die später gefälscht wurde.",w:["Auch alte Urkunden können gefälscht sein – Saulgaus Urkunde von 819 ist ein Beispiel.","Lesen darf man sie – aber man muss prüfen, ob sie echt und glaubwürdig sind."]} }
  ]
});
