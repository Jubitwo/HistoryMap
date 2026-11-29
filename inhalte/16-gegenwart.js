/* Level 16: Gegenwart: vereintes Deutschland in einer vernetzten Welt
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"gegenwart", name:"Gegenwart: vereintes Deutschland in einer vernetzten Welt", kurz:"Gegenwart", zeit:"1990 bis heute",
  farbe:"#2e8b57", bild:"globus", welt:"modern", bp:"3.3.2 (Europäische Integration)",
  bauteil:"Mikrochip",
  fund:{name:"Euro-Münze",art:"Sachquelle",text:"Seit dem 1. Januar 2002 gibt es Euro-Bargeld. Die Vorderseite ist überall gleich, die Rückseite zeigt ein Motiv des Landes – auf deutschen Münzen etwa den Bundesadler oder das Brandenburger Tor."},
  minispiel:{typ:"zeitrennen",titel:"Gegenwarts-Rennen",text:"Ordne – das früheste zuerst!",sekunden:60,items:[["1957","Römische Verträge"],["1969","Erste Mondlandung"],["1990","Deutsche Einheit"],["2002","Euro-Bargeld"],["2007","Erstes iPhone"],["2015","Pariser Klimaabkommen"]]},
  beginn:{ ereignis:"Wiedervereinigung (1990) und Ende der Sowjetunion (1991)", grund:"Der Kalte Krieg ist vorbei. Europa wächst zusammen, die Welt wird durch Handel und Internet immer stärker vernetzt." },
  ende:{ ereignis:"offen – die Geschichte geht weiter", grund:"Welche Wendepunkte unsere Zeit einmal beenden, werden Menschen erst im Rückblick sagen können. Vielleicht schreibst du mit!" },
  zeitstrahl:[[1991, "1991", "World Wide Web wird öffentlich"], [1992, "1992", "Vertrag von Maastricht (EU)"], [2002, "2002", "Euro-Bargeld"], [2007, "2007", "Erstes modernes Smartphone"], [2020, "2020", "Corona-Pandemie"], [2022, "2022", "Russischer Angriff auf die Ukraine"]],
  stunden:[
  { nr:1, titel:"Europa und digitale Welt",
    ziel:"Ich kann erklären, wie und warum Europa zusammengewachsen ist und wie die Digitalisierung unser Leben verändert.",
    stationen:[
      { t:"Europa wächst zusammen",
        z:"1951 bis heute",
        bp:"3.3.2",
        figur:"eu",
        rolle:"Europaabgeordnete",
        hallo:"Im Europäischen Parlament sitzen 720 Abgeordnete aus 27 Ländern. Wir tagen in Straßburg – direkt an der Grenze zu Baden-Württemberg.",
        einfach:"Nach den Kriegen wollten die Länder Europas zusammenarbeiten. Daraus wurde die Europäische Union (EU). Man kann ohne Grenzkontrollen reisen. Viele Länder zahlen mit dem Euro.",
        txt:[
          "Nach zwei Weltkriegen wollten europäische Staaten Frieden durch Zusammenarbeit: 1951 gründeten sechs Staaten die Montanunion (Kohle und Stahl), 1957 mit den Römischen Verträgen die Europäische Wirtschaftsgemeinschaft.",
          "1992 entstand mit dem Vertrag von Maastricht die Europäische Union (EU). Seit 2002 bezahlen wir mit Euro-Bargeld. 2004 traten viele Staaten aus Osteuropa bei, 2020 verließ Großbritannien die EU. Heute hat die EU 27 Mitglieder."],
        mehr:[
          "Die Idee stammte unter anderem vom französischen Außenminister Robert Schuman (1950): Wer Kohle und Stahl gemeinsam verwaltet, kann keinen Krieg mehr gegeneinander führen. Gründerstaaten waren Frankreich, die Bundesrepublik, Italien, Belgien, die Niederlande und Luxemburg.",
          "Wichtige Organe der EU sind das Parlament, die Kommission und der Rat. Mit dem Schengener Abkommen fielen an vielen Grenzen die Kontrollen weg. 2012 erhielt die EU den Friedensnobelpreis."],
        merke:"Die EU ist ein Friedensprojekt: Reisen ohne Grenzkontrollen, gemeinsamer Markt, gemeinsame Regeln.",
        wusst:"Dank EU kannst du in vielen Ländern ohne Pass-Kontrolle reisen und mit dem Euro bezahlen.",
        aufgabe:{typ:"ursache",auftrag:"Ordne die Jahreszahlen den Schritten der europäischen Einigung zu.",links:"Jahr",rechts:"Ereignis",paare:[["1957","Römische Verträge: Gründung der EWG"],["1993","Vertrag von Maastricht: die EU entsteht"],["1995","Schengen: Reisen ohne Grenzkontrollen"],["2002","Euro-Münzen und -Scheine im Geldbeutel"]]},
        f:{q:"Was war der Grundgedanke der europäischen Einigung?",a:["Frieden durch Zusammenarbeit","Ein gemeinsamer Kaiser","Krieg gegen Amerika"],e:"Nach zwei Weltkriegen sollte Krieg in Europa unmöglich werden.",w:["Einen gemeinsamen Kaiser gab es in der EU nie.","Die europäische Einigung war mit den USA verbündet."]} },
      { t:"Die digitale Revolution",
        z:"ab 1991",
        bp:"Ergänzung",
        figur:"informatikerin",
        rolle:"Informatikerin",
        hallo:"In deiner Hosentasche steckt heute mehr Rechenleistung, als die NASA für die erste Mondlandung hatte.",
        einfach:"Computer, Internet und Smartphones haben unser Leben stark verändert. Man kann weltweit sofort Nachrichten schicken. Dabei gibt es auch Gefahren, zum Beispiel Falschmeldungen.",
        txt:[
          "1991 machte Tim Berners-Lee das World Wide Web öffentlich. Ab 2007 brachten Smartphones das Internet in die Hosentasche. Soziale Netzwerke veränderten, wie Menschen kommunizieren und sich informieren.",
          "Heute verändert Künstliche Intelligenz Arbeit und Schule. Wie bei Buchdruck und Dampfmaschine gilt: Neue Technik bringt Chancen und Risiken."],
        mehr:[
          "Das World Wide Web entstand am Forschungszentrum CERN bei Genf; 1991 ging die erste Website online. Suchmaschinen, Online-Handel und soziale Netzwerke veränderten Wirtschaft, Politik und Alltag.",
          "Digitale Medien liefern blitzschnell Informationen, verbreiten aber auch Falschmeldungen. Darum ist Quellenkritik heute wichtiger denn je – mit denselben Fragen wie in der Geschichte: Wer hat das gemacht? Wann? Mit welchem Ziel?"],
        aufgabe:{typ:"nachdenken",auftrag:"Im Internet verbreiten sich Nachrichten in Sekunden – auch falsche.",frage:"Woran erkennst du, ob eine Nachricht im Internet vertrauenswürdig ist? Nenne mindestens zwei Prüfschritte, die du auch bei historischen Quellen anwenden würdest."},
        f:{q:"Welche frühere Erfindung veränderte die Verbreitung von Wissen ähnlich stark wie das Internet?",a:["Der Buchdruck","Das Rad","Die Bronze"],e:"Beides sind Medienrevolutionen.",w:["Das Rad veränderte den Transport, nicht die Verbreitung von Wissen.","Bronze war ein Werkstoff der Metallzeit."]} }
    ] },
  { nr:2, titel:"Herausforderungen unserer Zeit",
    ziel:"Ich kann aktuelle Herausforderungen nennen und erklären, wie heutige Ereignisse zu Geschichte werden.",
    stationen:[
      { t:"Globalisierung und Klimawandel",
        z:"seit ca. 1990",
        bp:"Ergänzung",
        figur:"klimaforscherin",
        rolle:"Klimaforscherin",
        hallo:"Seit Beginn der Industrialisierung ist es auf der Erde im Schnitt schon um mehr als 1 Grad wärmer geworden.",
        einfach:"Die Länder der Welt sind heute eng verbunden. Waren kommen aus der ganzen Welt. Gleichzeitig wird es auf der Erde wärmer. Gegen den Klimawandel müssen alle Länder zusammenarbeiten.",
        txt:[
          "Waren werden heute weltweit hergestellt und gehandelt – dein Handy besteht aus Teilen aus vielen Ländern. Das nennt man Globalisierung.",
          "Der Ausstoß von Treibhausgasen seit der Industrialisierung erwärmt die Erde. Im Pariser Klimaabkommen (2015) vereinbarten fast alle Staaten, die Erwärmung zu begrenzen."],
        mehr:[
          "Containerschiffe transportieren heute den größten Teil des Welthandels. Globalisierung bringt Austausch und Wohlstand, aber auch Abhängigkeiten – das zeigte sich, als während der Corona-Pandemie Lieferketten unterbrochen waren.",
          "Im Pariser Abkommen (2015) einigten sich fast alle Staaten darauf, die Erwärmung deutlich unter 2 Grad zu halten, möglichst bei 1,5 Grad."],
        begriffe:[["Globalisierung", "weltweite Vernetzung von Wirtschaft und Kultur"]],
        aufgabe:{typ:"ursache",auftrag:"Ursachen und Folgen des Klimawandels",links:"Ursache",rechts:"Folge",paare:[["Verbrennen von Kohle, Öl und Gas seit der Industrialisierung","Mehr Treibhausgase in der Luft"],["Mehr Treibhausgase","Die Erde erwärmt sich"],["Erwärmung","Mehr Hitze, Dürren und Starkregen"],["Pariser Klimaabkommen 2015","Staaten wollen die Erwärmung begrenzen"]]},
        f:{q:"Seit wann steigt der Ausstoß von Treibhausgasen stark an?",a:["Seit der Industrialisierung","Seit der Steinzeit","Seit dem Jahr 2020"],e:"Kohle, Öl und Gas seit dem 19. Jahrhundert.",w:["In der Steinzeit verbrannte man nur Holz – kaum Treibhausgase.","Der Anstieg begann schon vor über 150 Jahren."]} },
      { t:"Krisen unserer Zeit",
        z:"2001 bis heute",
        bp:"Ergänzung",
        figur:"reporterin",
        rolle:"Reporterin",
        hallo:"Ich erlebe Geschichte live. Später werden Historiker meine Berichte als Quellen nutzen.",
        einfach:"Auch heute gibt es große Krisen, zum Beispiel Kriege, Pandemien oder Flucht. Seit 2022 führt Russland Krieg gegen die Ukraine. Was heute passiert, ist morgen Geschichte.",
        txt:[
          "Am 11. September 2001 verübten Terroristen Anschläge in den USA. 2008 erschütterte eine weltweite Finanzkrise die Wirtschaft. 2015 suchten viele Menschen, die vor Krieg flohen, Schutz in Europa.",
          "2020 veränderte die Corona-Pandemie den Alltag weltweit – auch Schulen wurden geschlossen. Am 24. Februar 2022 begann Russland einen Angriffskrieg gegen die Ukraine – Krieg kehrte nach Europa zurück."],
        mehr:[
          "Nach den Anschlägen vom 11. September 2001 mit fast 3.000 Toten führten die USA und Verbündete Krieg in Afghanistan; auch die Bundeswehr war dort bis 2021 im Einsatz. 2015 suchten fast 900.000 Geflüchtete, viele aus Syrien, Schutz in Deutschland.",
          "Die Corona-Pandemie führte 2020/21 zu Schulschließungen und zu schnell entwickelten Impfstoffen – einer davon kam vom Mainzer Unternehmen Biontech. Seit dem russischen Angriff auf die Ukraine 2022 sind Millionen Menschen aus der Ukraine geflohen, viele nach Deutschland."],
        merke:"Geschichte ist nicht vorbei – auch heute erleben wir Ereignisse, die später im Geschichtsbuch stehen.",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Ereignisse unserer Zeit.",items:["Anschläge vom 11. September in den USA (2001)","Weltweite Finanzkrise (2008)","Viele Geflüchtete suchen Schutz in Europa (2015)","Corona-Pandemie (ab 2020)","Russland überfällt die Ukraine (24. Februar 2022)"]},
        f:{q:"Welches Ereignis veränderte 2020 den Schulalltag weltweit?",a:["Die Corona-Pandemie","Der Mauerfall","Die Pest"],e:"Schulschließungen und Fernunterricht.",w:["Die Mauer fiel 1989.","Die Pest wütete im Mittelalter."]} },
      { t:"Du schreibst Geschichte",
        z:"heute",
        bp:"3.1.1",
        figur:"schuelerin",
        rolle:"Schülerin",
        hallo:"Wir machen ein Projekt: Wir interviewen Zeitzeugen aus unserem Ort. Machst du mit?",
        einfach:"Auch du bist ein Teil der Geschichte. Du kannst mitbestimmen, zum Beispiel in der Schule oder später bei Wahlen. Demokratie braucht Menschen, die mitmachen.",
        txt:[
          "Frag deine Großeltern oder Eltern: Wie war es, als die Mauer fiel? Wie war die Schule früher? Damit sammelst du mündliche Quellen.",
          "Überlege: Welches Ereignis aus deinem Leben würdest du in 100 Jahren ins Geschichtsbuch schreiben? Welche Quelle würde davon erzählen?"],
        mehr:[
          "So gelingt ein Zeitzeugen-Interview: Fragen vorher aufschreiben, offene Fragen stellen („Wie war es, als …?“), das Gespräch nur mit Erlaubnis aufnehmen und danach aufschreiben.",
          "Erinnerungen sind persönlich und können sich mit der Zeit verändern. Vergleiche sie deshalb mit anderen Quellen, etwa alten Zeitungen im Stadtarchiv. Viele Gemeinden haben Heimatmuseen und Archive, die gerne helfen."],
        aufgabe:{typ:"nachdenken",auftrag:"In 100 Jahren lesen Schülerinnen und Schüler über unsere Zeit.",frage:"Welches Ereignis aus deinem Leben sollte in einem Geschichtsbuch stehen – und welche Quelle (Foto, Nachricht, Gegenstand, Erzählung) würde davon berichten? Begründe."},
        f:{q:"Was ist ein Gespräch mit deinen Großeltern über früher?",a:["Eine mündliche Quelle (Zeitzeugenbericht)","Eine Sachquelle","Eine Darstellung aus dem Schulbuch"],e:"Zeitzeugen liefern mündliche Quellen.",w:["Eine Sachquelle ist ein Gegenstand.","Das Schulbuch ist eine Darstellung – Großeltern berichten als Zeitzeugen."]} }
    ] }
  ]
});
