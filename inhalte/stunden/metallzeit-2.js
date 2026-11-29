/* Stunde 2 für „metallzeit“ – Metall gewinnen */
HM.stunde("metallzeit", {
  nr: 2,
  titel: "Metall gewinnen und bearbeiten",
  ziel: "Ich kann erklären, wie Metall gewonnen wurde und wie es das Leben veränderte.",
  stationen: [
    { t: "Vom Erz zum Werkzeug",
      z: "ab ca. 2200 v. Chr. (Mitteleuropa)",
      bp: "3.1.2",
      figur: "schmied",
      rolle: "Schmied der Bronzezeit",
      hallo: "Heiß muss es sein – über 1.000 Grad! Erst dann wird das Erz flüssig und ich kann es in die Form gießen.",
      einfach: "Metall steckt im Gestein. Dieses Gestein heißt Erz. Man erhitzt das Erz in einem Ofen. Dann fließt das Metall heraus. Der Schmied gießt es in Formen oder schmiedet es mit dem Hammer.",
      txt: [
        "Metalle kommen in der Natur meist im Gestein vor, im sogenannten Erz. Bergleute bauten das Erz ab, zerkleinerten es und erhitzten es mit Holzkohle in einem Ofen. Mit Blasebälgen wurde Luft zugeführt, bis das Metall schmolz.",
        "Das flüssige Metall wurde in Formen aus Stein oder Ton gegossen – so entstanden Beile, Schwerter, Nadeln und Schmuck. Schmiede waren gefragte Spezialisten: Ihr Können war wertvoll."
      ],
      mehr: [
        "Für Bronze brauchte man Kupfer und Zinn. Zinn gab es in Mitteleuropa nur an wenigen Orten, etwa in Cornwall (England) oder im Erzgebirge. So entstanden lange Handelswege durch Europa."
      ],
      merke: "Erz wird im Ofen geschmolzen, das Metall in Formen gegossen. Schmiede wurden zu wichtigen Spezialisten.",
      begriffe: [["Erz", "Gestein, das Metall enthält"], ["Verhüttung", "Metall aus Erz durch Hitze gewinnen"], ["Gussform", "Form, in die flüssiges Metall gegossen wird"]],
      aufgabe: { typ: "reihenfolge", auftrag: "Wie wurde aus Gestein ein Bronzebeil? Ordne die Schritte.", items: ["Erz im Bergwerk abbauen", "Erz zerkleinern", "Erz mit Holzkohle im Ofen erhitzen", "Kupfer und Zinn mischen", "Flüssige Bronze in die Gussform gießen", "Beil schleifen und schärfen"] },
      f: {q:"Wie nennt man Gestein, in dem Metall steckt?",a:["Erz","Ton","Ocker"],e:"Aus Erz wird durch Hitze Metall gewonnen.",w:["Ton ist Erde zum Töpfern und enthält kein Metall.","Ocker ist farbige Erde für Malerei."]} }
  ]
});
