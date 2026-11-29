/* Level 3: Altsteinzeit
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"altsteinzeit", name:"Altsteinzeit", kurz:"Altsteinzeit", zeit:"vor ca. 2,6 Mio. Jahren bis ca. 10.000 v. Chr.",
  farbe:"#8a6d3b", bild:"hoehle", welt:"eiszeit", bp:"3.1.0 / 3.1.2 (Vergleich Steinzeit)",
  bauteil:"Feuerstein-Zünder",
  fund:{name:"Faustkeil",art:"Sachquelle",text:"Ein Faustkeil ist ein Allzweck-Werkzeug aus Stein: zum Schneiden, Schaben und Hacken. Die Kanten wurden mit Schlagsteinen geformt. Faustkeile wurden über eine Million Jahre lang benutzt."},
  minispiel:{typ:"sortieren",titel:"Stein-Sortierer",text:"Altsteinzeit oder Jungsteinzeit?",kategorien:["Altsteinzeit","Jungsteinzeit"],items:[["Mammutjagd",0],["Ackerbau",1],["Zelt aus Fellen",0],["Tontopf",1],["Faustkeil",0],["Langhaus im Dorf",1],["Höhlenmalerei",0],["Kuh im Stall",1],["Sammeln von Beeren und Wurzeln",0],["Webstuhl",1]]},
  beginn:{ ereignis:"Erste Steinwerkzeuge (vor ca. 2,6 Mio. Jahren)", grund:"Frühmenschen schlagen Steine gezielt zu scharfen Werkzeugen. Stein ist das wichtigste Material – daher der Name." },
  ende:{ ereignis:"Ende der letzten Eiszeit (um 10.000 v. Chr.)", grund:"Das Klima wird wärmer. Menschen beginnen, Pflanzen anzubauen und Tiere zu halten – sie werden sesshaft. Das ist der Beginn der Jungsteinzeit." },
  zeitstrahl:[[-2600000, "vor ca. 2,6 Mio. J.", "Erste Steinwerkzeuge"], [-300000, "vor ca. 300.000 J.", "Homo sapiens entsteht in Afrika"], [-40000, "vor ca. 40.000 J.", "Löwenmensch und Knochenflöten"], [-10000, "um 10.000 v. Chr.", "Ende der letzten Eiszeit"]],
  stunden:[
  { nr:1, titel:"Leben als Jäger und Sammler",
    ziel:"Ich kann beschreiben, wie Menschen in der Altsteinzeit lebten, jagten und mit Werkzeug und Feuer umgingen.",
    stationen:[
      { t:"Werkzeuge und Feuer",
        z:"ab ca. 2,6 Mio. Jahren",
        bp:"3.1.2",
        figur:"fell",
        rolle:"Werkzeugmacher",
        hallo:"Siehst du, wie ich den Feuerstein schlage? Ein falscher Schlag – und alles ist kaputt.",
        einfach:"Die Menschen machten Werkzeuge aus Stein, zum Beispiel den Faustkeil. Später lernten sie, Feuer zu nutzen. Feuer gab Wärme, Licht, Schutz und gekochtes Essen.",
        txt:[
          "Die ersten Werkzeuge waren einfache, scharfkantige Steine. Später entstand der Faustkeil – ein Allzweckwerkzeug zum Schneiden, Schaben und Hacken.",
          "Der Homo erectus („aufgerichteter Mensch“) nutzte Feuer. Feuer gab Wärme und Licht, schützte vor Tieren und machte Fleisch durch Garen bekömmlicher."],
        mehr:[
          "Die ältesten Werkzeuge waren Geröllsteine mit abgeschlagenen Kanten. Der Faustkeil kam vor etwa 1,7 Millionen Jahren auf und wurde über eine Million Jahre benutzt. Besonders gut eignete sich Feuerstein (Silex), weil er beim Schlagen messerscharfe Kanten bildet.",
          "Sichere Spuren von Feuernutzung sind etwa eine Million Jahre alt. Feuer entzünden konnte man später, indem man Feuerstein auf Schwefelkies (Pyrit) schlug und die Funken mit Zunder auffing."],
        merke:"Feuer veränderte alles: Wärme, Schutz, gekochtes Essen und Gemeinschaft am Lagerfeuer.",
        begriffe:[["Faustkeil", "handlicher, zugeschlagener Stein für viele Arbeiten"]],
        aufgabe:{typ:"zuordnen",auftrag:"Wofür nutzten die Menschen was?",links:"Werkzeug / Hilfsmittel",rechts:"Nutzen",paare:[["Faustkeil","Schneiden, Schaben, Hacken"],["Feuer","Wärme, Licht, Schutz, Garen"],["Knochennadel","Kleidung aus Fell nähen"],["Speer","Jagd auf große Tiere"]]},
        f:{q:"Wofür nutzten Menschen das Feuer NICHT?",a:["Zum Schmieden von Eisen","Zum Wärmen","Zum Schutz vor Tieren"],e:"Eisen konnten Menschen erst viel später verarbeiten.",w:["Doch: Feuer wärmte die Menschen.","Doch: Feuer hielt wilde Tiere fern."]} },
      { t:"Jäger und Sammler",
        z:"ca. 2,6 Mio. Jahre bis 10.000 v. Chr.",
        bp:"3.1.2",
        figur:"fell_frau",
        rolle:"Sammlerin",
        hallo:"Heute haben wir Beeren, Wurzeln und Pilze gefunden. Die Jäger sind seit drei Tagen unterwegs.",
        einfach:"In der Altsteinzeit jagten die Menschen Tiere und sammelten Pflanzen. Sie hatten kein festes Zuhause. Sie zogen den Tieren hinterher. Solche Menschen nennt man Nomaden.",
        txt:[
          "Die Menschen lebten in kleinen Gruppen von etwa 20 bis 30 Personen. Sie jagten Tiere und sammelten Beeren, Nüsse, Wurzeln und Pilze.",
          "Weil sie den Tierherden folgten, zogen sie umher. Sie waren Nomaden und wohnten in Zelten aus Fellen oder in Höhleneingängen."],
        mehr:[
          "Lagerplätze lagen dort, wo es Wasser, Holz und Tiere gab – oft kehrte die Gruppe je nach Jahreszeit an dieselben Plätze zurück. Die Beute wurde geteilt. Wissen über Pflanzen, Tiere und Wege gab man mündlich weiter.",
          "Lange hieß es: Männer jagen, Frauen sammeln. Neuere Forschungen zeigen, dass die Arbeitsteilung vielfältiger war – auch Frauen konnten jagen."],
        merke:"Altsteinzeit = Jäger und Sammler, die als Nomaden umherziehen.",
        begriffe:[["Nomade", "Mensch ohne festen Wohnort"]],
        aufgabe:{typ:"luecke",auftrag:"Fülle die Lücken. Tippe zuerst auf ein Wort unten.",text:"In der Altsteinzeit lebten die Menschen als [Jäger] und [Sammler]. Sie zogen den Tieren hinterher und hatten keinen festen Wohnort – sie waren [Nomaden]. Ihre Werkzeuge stellten sie aus [Stein], Knochen und Holz her.",extra:["Bauern","Metall","sesshaft"]},
        f:{q:"Warum zogen die Menschen umher?",a:["Sie folgten den Tierherden und der Nahrung","Sie wollten neue Länder entdecken","Ihre Häuser waren zu klein"],e:"Die Nahrung bestimmte den Lagerplatz.",w:["Sie zogen nicht aus Abenteuerlust umher, sondern um Nahrung zu finden.","Sie hatten keine festen Häuser, sondern Zelte und Unterstände."]} },
      { t:"Leben in der Eiszeit",
        z:"bis ca. 10.000 v. Chr.",
        bp:"3.1.2",
        figur:"fell",
        rolle:"Jäger",
        hallo:"Ein Mammut versorgt unsere ganze Gruppe wochenlang mit Fleisch, Fett, Fell und Knochen.",
        einfach:"Damals war es oft sehr kalt. Das nennt man Eiszeit. Die Menschen jagten Mammuts und Rentiere. Sie trugen Kleidung aus Fell und wohnten in Zelten oder unter Felsdächern.",
        txt:[
          "In der letzten Kaltzeit war es in Mitteleuropa viel kälter als heute. Gletscher reichten von den Alpen bis weit ins Vorland.",
          "Es lebten Mammuts, Wollnashörner, Rentiere und Höhlenbären. Die Menschen nutzten alles vom Tier: Fleisch, Fell für Kleidung, Knochen und Geweih für Nadeln und Speerspitzen."],
        mehr:[
          "Auf dem Höhepunkt der letzten Kaltzeit vor rund 20.000 Jahren war es weltweit im Schnitt etwa 5 bis 6 Grad kälter als heute. Der Meeresspiegel lag rund 120 Meter tiefer, weil viel Wasser im Eis gebunden war – man konnte von Frankreich nach England laufen.",
          "Jäger nutzten Speere und Speerschleudern, gegen Ende der Altsteinzeit auch Pfeil und Bogen. In den Höhlen der Alb fand man Knochen von Mammuts, Wildpferden und Rentieren, die die Menschen gejagt hatten."],
        wusst:"Mit Nadeln aus Knochen nähten Menschen schon vor über 30.000 Jahren passgenaue Fellkleidung.",
        aufgabe:{typ:"zuordnen",auftrag:"Was machten die Menschen aus dem Rentier?",links:"Teil des Tieres",rechts:"Verwendung",paare:[["Fleisch","Nahrung"],["Fell","Kleidung und Zeltwände"],["Knochen","Nadeln und Werkzeuge"],["Geweih","Speerspitzen"]]},
        f:{q:"Welches Tier lebte in der Eiszeit in Europa?",a:["Mammut","Dinosaurier","Kamel"],e:"Mammuts lebten in der Eiszeit.",w:["Dinosaurier starben 66 Millionen Jahre vor der Eiszeit aus.","Kamele lebten in der Eiszeit nicht in Europa – es war viel zu kalt."]} }
    ] },
  { nr:2, titel:"Neandertaler, Homo sapiens und Eiszeitkunst",
    ziel:"Ich kann Neandertaler und Homo sapiens vergleichen und die Eiszeitkunst der Schwäbischen Alb einordnen.",
    stationen:[
      { t:"Neandertaler und Homo sapiens",
        z:"vor ca. 300.000 bis 40.000 Jahren",
        bp:"3.1.2",
        figur:"fell",
        rolle:"Neandertaler (so könnte er gewesen sein)",
        hallo:"Ich bin keine Keule schwingende Witzfigur! Ich mache Werkzeuge, Feuer und kümmere mich um Verletzte.",
        einfach:"Der Neandertaler lebte lange in Europa. Dann kam der Homo sapiens aus Afrika. Das ist der heutige Mensch. Beide lebten eine Zeit lang nebeneinander. Der Neandertaler starb aus.",
        txt:[
          "Der Neandertaler lebte vor etwa 400.000 bis 40.000 Jahren in Europa. Benannt ist er nach dem Neandertal bei Düsseldorf, wo man 1856 Knochen fand. Er war gut an die Kälte angepasst.",
          "Der moderne Mensch, Homo sapiens („weiser Mensch“), entstand vor etwa 300.000 Jahren in Afrika und kam vor rund 45.000 Jahren nach Europa. Beide begegneten sich – viele Menschen haben heute noch ein wenig Neandertaler-Erbgut."],
        mehr:[
          "Neandertaler waren kräftig gebaut und hatten ein ebenso großes Gehirn wie wir. Sie bestatteten manchmal ihre Toten, stellten Birkenpech als Klebstoff her und pflegten Kranke – das zeigen verheilte Knochenbrüche.",
          "Warum sie vor etwa 40.000 Jahren ausstarben, ist nicht ganz geklärt: Wahrscheinlich wirkten Klimaschwankungen, kleine Gruppen und die Konkurrenz mit dem Homo sapiens zusammen. Für die Entschlüsselung des Neandertaler-Erbguts erhielt Svante Pääbo 2022 den Nobelpreis."],
        merke:"Wir alle sind Homo sapiens.",
        aufgabe:{typ:"zuordnen",auftrag:"Neandertaler oder Homo sapiens?",links:"Merkmal",rechts:"Menschenart",paare:[["entstand vor ca. 300.000 Jahren in Afrika","Homo sapiens"],["lebte schon lange in Europa, gut an Kälte angepasst","Neandertaler"],["Fundort 1856 bei Düsseldorf gab den Namen","Neandertaler (Namensgeber)"],["Das sind wir heute","Homo sapiens (heute)"]]},
        f:{q:"Woher kam der Homo sapiens?",a:["Aus Afrika","Aus dem Neandertal","Aus Asien"],e:"Homo sapiens entstand in Afrika.",w:["Im Neandertal fand man Knochen des Neandertalers, nicht des Homo sapiens.","Der Homo sapiens entstand in Afrika und wanderte dann nach Asien und Europa."]} },
      { t:"Eiszeitkunst auf der Schwäbischen Alb",
        z:"vor ca. 40.000 Jahren",
        bp:"3.1.2 + Landeskunde",
        figur:"forscherin",
        rolle:"Archäologin auf der Alb",
        hallo:"Den Löwenmenschen haben wir aus Hunderten Bruchstücken wieder zusammengesetzt – ein Riesenpuzzle!",
        einfach:"In Höhlen auf der Schwäbischen Alb hat man sehr alte Kunst gefunden. Es gibt kleine Figuren aus Elfenbein und Flöten aus Knochen. Sie sind etwa 40.000 Jahre alt.",
        txt:[
          "In Höhlen der Schwäbischen Alb wurden einige der ältesten Kunstwerke der Welt gefunden: der Löwenmensch aus dem Hohlenstein-Stadel (aus Mammut-Elfenbein), die Venus vom Hohle Fels und Flöten aus Vogelknochen aus dem Geißenklösterle.",
          "Seit 2017 sind die „Höhlen und Eiszeitkunst der Schwäbischen Alb“ UNESCO-Welterbe. Auch in Frankreich gibt es berühmte Höhlenmalereien, z. B. in Lascaux."],
        mehr:[
          "Der Löwenmensch wurde 1939 im Hohlenstein-Stadel im Lonetal entdeckt; viele Teile fand man erst Jahrzehnte später bei neuen Grabungen. Heute steht er im Museum Ulm. Die Venus vom Hohle Fels bei Schelklingen ist nur 6 Zentimeter groß und eine der ältesten Menschendarstellungen der Welt.",
          "Die Flöten aus dem Geißenklösterle und dem Hohle Fels sind aus Vogelknochen und Mammut-Elfenbein geschnitzt. Viele Originale zeigt das Urgeschichtliche Museum in Blaubeuren."],
        merke:"Die ältesten Musikinstrumente der Welt stammen von der Schwäbischen Alb!",
        wusst:"Der Löwenmensch ist etwa 31 cm groß und halb Mensch, halb Löwe – vielleicht ein Wesen aus dem Glauben der Menschen.",
        aufgabe:{typ:"quelle",auftrag:"Untersuche die Sachquelle.",quelle:"Eine etwa 31 cm hohe Figur aus Mammut-Elfenbein: Der Körper ist der eines Menschen, der Kopf der eines Höhlenlöwen. Gefunden 1939 in der Höhle Hohlenstein-Stadel im Lonetal, etwa 40.000 Jahre alt.",herkunft:"Beschreibung des „Löwenmenschen“, heute im Museum Ulm",fragen:[{q:"Welche Art von Quelle ist der Löwenmensch?",a:["Eine Sachquelle","Eine Schriftquelle","Eine mündliche Quelle"],e:"Er ist ein Gegenstand aus der Zeit selbst."},{q:"Was kann man aus der Figur über die Menschen damals schließen?",a:["Sie hatten Fantasie und vermutlich religiöse Vorstellungen","Sie konnten schon schreiben","Sie lebten als Bauern in Dörfern"],e:"Ein Mischwesen gibt es nicht in der Natur – es entstand im Kopf der Menschen."}]},
        f:{q:"Was wurde auf der Schwäbischen Alb gefunden?",a:["Der Löwenmensch und Flöten aus Knochen","Die Pyramiden von Gizeh","Die ersten Fahrräder"],e:"Die Alb-Höhlen sind UNESCO-Welterbe.",w:["Die Pyramiden stehen in Ägypten.","Das Fahrrad wurde erst 1817 erfunden."]} }
    ] }
  ]
});
