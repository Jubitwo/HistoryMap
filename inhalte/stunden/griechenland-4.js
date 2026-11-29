/* Stunde 4 für „griechenland“ – Leben in Athen */
HM.stunde("griechenland", {
  nr: 4,
  titel: "Leben in der Polis Athen",
  ziel: "Ich kann den Alltag in einem athenischen Haushalt beschreiben und das Scherbengericht erklären.",
  stationen: [
    { t: "Das Scherbengericht",
      z: "487 bis ca. 417 v. Chr.",
      bp: "3.1.3",
      figur: "grieche",
      rolle: "Bürger auf der Agora",
      hallo: "Heute stimmen wir ab! Wer der Demokratie gefährlich wird, muss für zehn Jahre die Stadt verlassen.",
      einfach: "In Athen gab es das Scherbengericht. Die Bürger ritzten den Namen eines Politikers in eine Tonscherbe. Wer die meisten Stimmen hatte, musste Athen für zehn Jahre verlassen. So wollte man einen Tyrannen verhindern.",
      txt: [
        "Einmal im Jahr konnte die Volksversammlung in Athen ein Scherbengericht abhalten. Jeder Bürger ritzte den Namen eines Politikers, den er für gefährlich hielt, in eine Tonscherbe (griechisch: Ostrakon).",
        "Wurden mindestens 6.000 Scherben abgegeben, musste der Mann mit den meisten Stimmen Athen für zehn Jahre verlassen. Er behielt aber sein Vermögen und durfte danach zurückkehren. So sollte verhindert werden, dass ein Einzelner zu mächtig wird und sich zum Tyrannen macht."
      ],
      mehr: [
        "Archäologen haben in Athen tausende solcher Scherben gefunden – darunter viele mit dem Namen des Feldherrn Themistokles. Manche Scherben sind in derselben Handschrift beschrieben: Vielleicht wurden sie vorbereitet und an Bürger verteilt, die nicht schreiben konnten."
      ],
      merke: "Beim Scherbengericht konnten die Bürger Athens einen Politiker für zehn Jahre verbannen – zum Schutz vor Tyrannen.",
      begriffe: [["Ostrakon", "Tonscherbe für die Abstimmung"], ["Tyrann", "Alleinherrscher, der die Macht an sich gerissen hat"], ["Agora", "Markt- und Versammlungsplatz"]],
      aufgabe:{typ:"luecke",auftrag:"Fülle die Lücken.",text:"Beim Scherbengericht ritzten die Bürger einen Namen in eine [Tonscherbe]. Bei mindestens [6.000] Stimmen musste der Politiker mit den meisten Stimmen Athen für [zehn] Jahre verlassen. So sollte verhindert werden, dass sich jemand zum [Tyrannen] macht.",extra:["Holztafel","600","König"]},
      f: {q:"Wozu diente das Scherbengericht?",a:["Um zu verhindern, dass einer zu mächtig wird","Um Diebe zu bestrafen","Um den Olympiasieger zu wählen"],e:"Der Verbannte durfte nach zehn Jahren zurückkehren.",w:["Diebe wurden vor Gericht bestraft, nicht mit Scherben.","Olympiasieger wurden im Wettkampf ermittelt."]} },
    { t: "Im Haus eines Atheners",
      z: "5. Jh. v. Chr.",
      bp: "3.1.3",
      figur: "philosoph",
      rolle: "Hausherr Sosibios",
      hallo: "Mein Oikos – das ist mein Haus mit Frau, Kindern und Sklaven. Ich gehe zur Agora, meine Frau bleibt im Haus.",
      einfach: "Ein Haushalt hieß in Griechenland Oikos. Dazu gehörten der Hausherr, seine Frau, die Kinder und die Sklaven. Der Mann ging zur Versammlung. Die Frau führte den Haushalt und blieb meist im Haus. Sklaven machten viele Arbeiten.",
      txt: [
        "Ein griechischer Haushalt hieß Oikos. Zu ihm gehörten der Hausherr, seine Frau, die Kinder und die Sklavinnen und Sklaven. Der Hausherr vertrat die Familie nach außen, ging zur Agora und zur Volksversammlung.",
        "Die Frau leitete den Haushalt: Vorräte, Weben, Erziehung der kleinen Kinder. Sie verließ das Haus nur selten, etwa zu religiösen Festen. Sklaven arbeiteten im Haus, in Werkstätten, auf Feldern oder in Bergwerken – ohne eigene Rechte."
      ],
      mehr: [
        "Jungen aus wohlhabenden Familien lernten ab etwa sieben Jahren Lesen, Schreiben, Musik und Sport. Mädchen lernten meist nur das, was sie für den Haushalt brauchten. In Athen lebten vermutlich zehntausende Sklaven – viele waren Kriegsgefangene."
      ],
      merke: "Im Oikos hatten Männer, Frauen und Sklaven ganz verschiedene Rollen – nur freie Männer bestimmten in der Polis mit.",
      begriffe: [["Oikos", "griechischer Haushalt"], ["Sklave", "Mensch, der einem anderen als Eigentum gehört"]],
      aufgabe: { typ: "zuordnen", auftrag: "Wer hatte im Oikos welche Aufgabe?", links: "Person", rechts: "Aufgabe", paare: [["Hausherr", "geht zur Volksversammlung"], ["Ehefrau", "leitet den Haushalt"], ["Sohn", "lernt Lesen, Musik und Sport"], ["Sklave", "arbeitet ohne Rechte und Lohn"]] },
      f: {q:"Wer durfte im Oikos in der Volksversammlung mitbestimmen?",a:["Nur der Hausherr als freier Bürger","Die Ehefrau","Die Sklaven"],e:"Frauen und Sklaven waren von der Politik ausgeschlossen.",w:["Frauen durften in Athen nicht abstimmen.","Sklaven hatten keine politischen Rechte."]} }
  ]
});
