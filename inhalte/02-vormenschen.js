/* Level 2: Die ersten Menschen
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"vormenschen", name:"Die ersten Menschen", kurz:"Erste Menschen", zeit:"vor ca. 7 Mio. bis 2,6 Mio. Jahren",
  farbe:"#a5652d", bild:"spuren", welt:"savanne", bp:"3.1.0 / 3.1.2 (Vorgeschichte)",
  bauteil:"Gelenkhebel",
  fund:{name:"Abguss der Fußspuren von Laetoli",art:"Sachquelle",text:"In Tansania blieben vor etwa 3,6 Millionen Jahren Fußspuren in Vulkanasche erhalten. Sie beweisen: Vormenschen gingen schon damals aufrecht auf zwei Beinen."},
  minispiel:{typ:"memory",titel:"Forscher-Memory",text:"Finde die Paare: Begriff und Erklärung.",paare:[["Fossil","versteinerter Rest eines Lebewesens"],["Archäologie","Wissenschaft von Funden aus dem Boden"],["Vorgeschichte","Zeit ohne Schrift"],["Lucy","Vormensch aus Äthiopien"],["aufrechter Gang","Gehen auf zwei Beinen"],["Afrika","Wiege der Menschheit"]]},
  beginn:{ ereignis:"Vormenschen in Afrika (vor ca. 7 Mio. Jahren)", grund:"In Afrika entwickeln sich aus affenähnlichen Vorfahren die ersten Vormenschen. Sie beginnen, auf zwei Beinen zu gehen." },
  ende:{ ereignis:"Die ersten Steinwerkzeuge (vor ca. 2,6 Mio. Jahren)", grund:"Frühmenschen stellen gezielt Werkzeuge aus Stein her. Damit beginnt die Altsteinzeit – benannt nach dem Material Stein." },
  zeitstrahl:[[-7000000, "vor ca. 7 Mio. J.", "Erste Vormenschen"], [-3600000, "vor ca. 3,6 Mio. J.", "Fußspuren von Laetoli"], [-3200000, "vor ca. 3,2 Mio. J.", "Lucy lebt"], [-2600000, "vor ca. 2,6 Mio. J.", "Erste Steinwerkzeuge"]],
  stunden:[
  { nr:1, titel:"Die Wiege der Menschheit",
    ziel:"Ich kann erklären, wo und wie sich die ersten Vormenschen entwickelten und woher wir das wissen.",
    stationen:[
      { t:"Afrika – Wiege der Menschheit",
        z:"vor ca. 7 Mio. Jahren",
        bp:"3.1.2",
        figur:"forscherin",
        rolle:"Paläoanthropologin",
        hallo:"Ich suche nach Knochen unserer Vorfahren – am liebsten im Ostafrikanischen Grabenbruch.",
        einfach:"Die ersten Vorfahren der Menschen lebten in Afrika. Dort hat man die ältesten Knochen gefunden. Alle Menschen auf der Welt stammen ursprünglich aus Afrika.",
        txt:[
          "Die ältesten Spuren von Vormenschen hat man in Afrika gefunden. Dort wurde das Klima trockener, Wälder wichen offenen Graslandschaften (Savanne).",
          "Menschen stammen nicht vom Schimpansen ab – aber Menschen und Schimpansen haben gemeinsame Vorfahren."],
        mehr:[
          "Der älteste bekannte Kandidat für einen Vormenschen ist Sahelanthropus („Toumaï“) aus dem Tschad, rund 7 Millionen Jahre alt. Viele Funde stammen aus Ostafrika: Dort hat Vulkanasche Knochen gut erhalten, und Erosion legt alte Erdschichten frei.",
          "Die Entwicklung des Menschen verlief nicht wie eine gerade Leiter, sondern wie ein verzweigter Busch: Oft lebten mehrere Menschenarten gleichzeitig, viele Zweige starben aus."],
        merke:"Alle Menschen haben ihre Wurzeln in Afrika.",
        aufgabe:{typ:"ursache",auftrag:"Was folgte woraus?",links:"Ursache",rechts:"Folge",paare:[["Das Klima in Afrika wird trockener","Wälder werden zu Savannen"],["In der Savanne lohnt sich der aufrechte Gang","Die Hände werden frei"],["Die ältesten Funde stammen aus Afrika","Afrika gilt als Wiege der Menschheit"]]},
        f:{q:"Wo lebten die ersten Vormenschen?",a:["In Afrika","In Europa","In Amerika"],e:"Alle frühen Funde stammen aus Afrika.",w:["Die ältesten Funde stammen aus Afrika. Nach Europa kamen Menschen erst viel später.","Amerika erreichten Menschen erst vor wenigen zehntausend Jahren."]} },
      { t:"Lucy",
        z:"vor ca. 3,2 Mio. Jahren",
        bp:"3.1.2",
        figur:"forscher",
        rolle:"Mitglied des Grabungsteams",
        hallo:"Am 24. November 1974 entdeckten wir in Hadar in Äthiopien einen kleinen Armknochen – und dann immer mehr Teile eines Skeletts!",
        einfach:"Lucy ist ein berühmtes Skelett aus Äthiopien in Afrika. Sie lebte vor etwa 3,2 Millionen Jahren. Lucy konnte schon aufrecht auf zwei Beinen gehen.",
        txt:[
          "1974 fanden Forscher in Äthiopien das Skelett einer jungen Vormenschen-Frau. Sie nannten sie „Lucy“ – nach einem Beatles-Lied, das im Lager lief.",
          "Lucy war etwa 1,10 m groß. Ihr Becken und ihre Beine zeigen: Sie ging aufrecht. Ihr Gehirn war aber noch so klein wie das eines Schimpansen."],
        mehr:[
          "Lucy gehört zur Art Australopithecus afarensis („Südaffe aus der Afar-Region“). Etwa 40 Prozent ihres Skeletts sind erhalten – für einen so alten Fund sehr viel. Sie war ausgewachsen, wog vermutlich um die 30 Kilogramm und konnte aufrecht gehen und gut klettern.",
          "In Äthiopien heißt sie „Dinkinesh“ – das bedeutet „du bist wunderbar“. Das Original liegt im Nationalmuseum in Addis Abeba."],
        begriffe:[["Fossil", "versteinerter Rest eines Lebewesens"]],
        aufgabe:{typ:"quelle",auftrag:"Untersuche die Sachquelle.",quelle:"Ein Skelett, zu etwa 40 Prozent erhalten: kleiner Schädel, Becken und Beinknochen wie bei einem aufrecht gehenden Wesen, etwa 1,10 m groß, rund 3,2 Millionen Jahre alt.",herkunft:"Beschreibung des Fundes „Lucy“, Hadar (Äthiopien), gefunden 1974",fragen:[{q:"Woran erkennen Forschende, dass Lucy aufrecht ging?",a:["An Becken und Beinknochen","An ihrer Kleidung","An einer Inschrift"],e:"Die Form von Becken und Oberschenkel verrät die Gangart."},{q:"Was zeigt der kleine Schädel?",a:["Ihr Gehirn war noch etwa so klein wie das eines Schimpansen","Sie konnte schon sprechen und schreiben","Sie war ein Kind"],e:"Aufrechter Gang kam vor dem großen Gehirn."}]},
        f:{q:"Was verrät Lucys Skelett?",a:["Sie ging schon aufrecht","Sie konnte schreiben","Sie benutzte Feuer"],e:"Becken und Beine zeigen den aufrechten Gang.",w:["Schrift gibt es erst seit etwa 5000 Jahren – Lucy lebte vor 3,2 Millionen Jahren.","Feuer nutzten erst viel spätere Menschen. Lucys Skelett zeigt vor allem den aufrechten Gang."]} },
      { t:"Warum aufrecht gehen?",
        z:"vor ca. 4 Mio. Jahren",
        bp:"3.1.2",
        figur:"urmensch",
        rolle:"Ein Vormensch (so könnte er gewesen sein)",
        hallo:"Hmm … auf zwei Beinen sehe ich die Raubkatzen im hohen Gras schon von Weitem!",
        einfach:"Die Vorfahren der Menschen gingen irgendwann auf zwei Beinen. So hatten sie die Hände frei. Mit freien Händen konnten sie tragen und Werkzeuge benutzen.",
        txt:[
          "Auf zwei Beinen konnte man in der Savanne über das hohe Gras schauen und Feinde früher sehen.",
          "Vor allem wurden die Hände frei: zum Tragen von Nahrung, für Kinder – und später zum Herstellen von Werkzeugen."],
        mehr:[
          "Der aufrechte Gang hatte auch Nachteile: Er belastet Rücken und Knie – Rückenschmerzen sind gewissermaßen ein Erbe dieser Entwicklung. Forschende vermuten, dass aufrechtes Gehen auf langen Strecken Energie spart und der Körper weniger Sonne abbekommt.",
          "Wichtig ist die Reihenfolge: Zuerst kam der aufrechte Gang, viel später erst das große Gehirn."],
        merke:"Freie Hände waren der Schlüssel für Werkzeuge.",
        aufgabe:{typ:"ursache",auftrag:"Was folgt woraus? Ordne zu.",links:"Ursache",rechts:"Folge",paare:[["Aufrechter Gang auf zwei Beinen","Die Hände werden frei"],["Freie Hände","Werkzeuge herstellen und Dinge tragen"],["Es gibt keine Schrift","Wissen kommt nur aus Funden wie Knochen und Werkzeugen"]]},
        f:{q:"Welcher Vorteil des aufrechten Gangs war am wichtigsten?",a:["Die Hände wurden frei","Man konnte schneller schwimmen","Man brauchte weniger Schlaf"],e:"Freie Hände ermöglichten Tragen und Werkzeuge.",w:["Schwimmen hat mit dem aufrechten Gang nichts zu tun.","Für den Schlaf brachte der aufrechte Gang keinen Vorteil."]} },
      { t:"Wie wissen wir das?",
        bp:"3.1.1",
        figur:"geologe",
        rolle:"Datierungs-Experte",
        hallo:"Ohne Altersbestimmung wüssten wir nicht, ob ein Knochen tausend oder drei Millionen Jahre alt ist.",
        einfach:"Aus dieser Zeit gibt es keine Schrift. Forscherinnen und Forscher graben Knochen und Werkzeuge aus. Daraus finden sie heraus, wie die Menschen damals gelebt haben.",
        txt:[
          "Aus dieser Zeit gibt es keine Schrift. Forscher arbeiten mit Fossilien, Fußspuren (z. B. in Laetoli, Tansania, ca. 3,6 Mio. Jahre alt) und Steinwerkzeugen.",
          "Mit naturwissenschaftlichen Methoden bestimmen sie das Alter der Funde. Jeder neue Fund kann unser Bild verändern."],
        mehr:[
          "Die Fußspuren von Laetoli entstanden, als Vormenschen über feuchte Vulkanasche liefen, die danach hart wurde. Das Alter solcher Ascheschichten lässt sich über den Zerfall radioaktiver Stoffe bestimmen, z. B. mit der Kalium-Argon-Methode.",
          "Die bekannte C14-Methode reicht nur etwa 50.000 Jahre zurück – für Vormenschen ist sie zu „kurz“. Heute helfen außerdem Untersuchungen des Erbguts (DNA), Verwandtschaften zu verstehen."],
        merke:"Die Zeit ohne Schrift heißt Vorgeschichte.",
        aufgabe:{typ:"zuordnen",auftrag:"Was verrät welcher Fund?",links:"Fund",rechts:"Was er verrät",paare:[["Fußspuren von Laetoli","Vormenschen gingen aufrecht"],["Steinwerkzeuge","Sie stellten Werkzeuge her"],["Feuerstellen mit Asche","Sie nutzten das Feuer"],["Tierknochen mit Schnittspuren","Sie zerlegten Fleisch"]]},
        f:{q:"Warum spricht man von „Vorgeschichte“?",a:["Es gibt noch keine schriftlichen Quellen","Es war vor dem Urknall","Damals gab es noch keine Menschen"],e:"Vorgeschichte = Zeit vor der Schrift.",w:["Vor dem Urknall gab es nichts. Vorgeschichte meint die Zeit der Menschen ohne Schrift.","Es gab schon Menschen – nur noch keine Schrift."]} }
    ] }
  ]
});
