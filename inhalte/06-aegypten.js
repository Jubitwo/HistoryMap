/* Level 6: Ägypten & frühe Hochkulturen
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"aegypten", name:"Ägypten & frühe Hochkulturen", kurz:"Ägypten", zeit:"ca. 3000 bis 30 v. Chr.",
  farbe:"#c99a2e", bild:"pyramide", welt:"wueste", bp:"3.1.2",
  bauteil:"Papyrus-Schaltplan",
  fund:{name:"Skarabäus-Amulett",art:"Sachquelle",text:"Der Mistkäfer rollt eine Kugel vor sich her – für die Ägypter ein Bild für den Sonnengott, der die Sonne über den Himmel rollt. Skarabäen sollten Glück und Schutz bringen, auch im Jenseits."},
  minispiel:{typ:"geheimschrift",titel:"Hieroglyphen knacken",text:"Die Ägypter schrieben Laute mit Bildzeichen – Vokale ließen sie meist weg. Für dieses Spiel benutzen wir eine vereinfachte Zeichentabelle mit unseren Buchstaben.",art:"tabelle",tabelle:[["🦅","A"],["🦶","B"],["✋","D"],["🐍","F"],["🏠","H"],["🌿","I"],["🧺","K"],["🦁","L"],["🦉","M"],["🌊","N"],["🪑","P"],["👄","R"],["🧵","S"],["🍞","T"],["🐤","U"]],woerter:[["NIL","Der Fluss Ägyptens"],["TUT","Anfang eines berühmten Pharaonennamens"],["PAPIRUS","Material zum Schreiben (vereinfacht geschrieben)"],["RA","Name des Sonnengottes"]]},
  beginn:{ ereignis:"Reichseinigung Ägyptens (um 3000 v. Chr.)", grund:"Ober- und Unterägypten werden zu einem Reich unter einem Pharao vereint. Für die Bewässerung am Nil braucht man Organisation, Verwaltung und Schrift – eine Hochkultur entsteht." },
  ende:{ ereignis:"Ägypten wird römische Provinz (30 v. Chr.)", grund:"Nach dem Tod Kleopatras erobert Rom Ägypten. Das Reich der Pharaonen endet nach rund 3000 Jahren." },
  zeitstrahl:[[-3300, "um 3300 v. Chr.", "Keilschrift in Mesopotamien"], [-3000, "um 3000 v. Chr.", "Reichseinigung Ägyptens"], [-2580, "um 2580 v. Chr.", "Bau der Cheops-Pyramide"], [-1750, "um 1750 v. Chr.", "Gesetze Hammurabis"], [-30, "30 v. Chr.", "Ägypten wird römisch"]],
  stunden:[
  { nr:1, titel:"Der Nil und die Hochkultur",
    ziel:"Ich kann erklären, warum am Nil eine Hochkultur entstand, und ihre Merkmale nennen.",
    stationen:[
      { t:"Ägypten – Geschenk des Nils",
        z:"ab ca. 5000 v. Chr.",
        bp:"3.1.2",
        figur:"bauer_eg",
        rolle:"Bauer am Nil",
        hallo:"Wenn der Stern Sirius im Sommer wieder am Morgenhimmel auftaucht, kommt bald die Flut. Dann ruht die Arbeit auf den Feldern.",
        einfach:"Ägypten liegt in der Wüste. Der Fluss Nil trat jedes Jahr über die Ufer. Danach war der Boden sehr fruchtbar. So konnten die Menschen viel Getreide anbauen.",
        txt:[
          "Ägypten liegt in der Wüste. Nur am Nil kann man leben. Jedes Jahr trat der Nil über die Ufer (Nilschwemme) und hinterließ fruchtbaren Schlamm.",
          "Um das Wasser zu nutzen, bauten die Menschen Kanäle, Deiche und Speicherbecken. Das schafft keiner allein – man brauchte Planung, Beamte und einen Kalender, der die Flut vorhersagte."],
        mehr:[
          "Die Ägypter teilten ihr Jahr in drei Jahreszeiten zu je vier Monaten: Überschwemmung, Aussaat und Ernte. Ihr Kalender hatte 365 Tage – 12 Monate mit je 30 Tagen plus 5 Zusatztage.",
          "Mit Nilometern – Treppen mit Messmarken am Ufer – maßen Beamte die Höhe der Flut. Daraus berechneten sie, wie gut die Ernte werden würde und wie viel Steuer die Bauern zahlen mussten."],
        merke:"Die Nilschwemme machte Ägypten fruchtbar und zwang zur Zusammenarbeit.",
        begriffe:[["Nilschwemme", "jährliche Überschwemmung des Nils"]],
        aufgabe:{typ:"ursache",auftrag:"Warum entstand am Nil eine Hochkultur?",links:"Ursache",rechts:"Folge",paare:[["Der Nil tritt jedes Jahr über die Ufer","Fruchtbarer Schlamm für reiche Ernten"],["Wasser muss verteilt werden","Kanäle und Deiche werden gemeinsam gebaut"],["Gemeinsame Arbeit muss geplant werden","Beamte, Schrift und Kalender entstehen"]]},
        f:{q:"Warum war die Nilschwemme wichtig?",a:["Sie brachte fruchtbaren Schlamm für die Felder","Sie vertrieb die Feinde","Sie lieferte Gold"],e:"Der Schlamm düngte die Felder.",w:["Gegen Feinde schützte die Wüste, nicht die Flut.","Gold kam aus Bergwerken, nicht aus der Nilflut."]} },
      { t:"Merkmale einer Hochkultur",
        z:"ab ca. 3000 v. Chr.",
        bp:"3.1.2",
        figur:"schreiber",
        rolle:"Beamter",
        hallo:"Ohne Organisation keine Bewässerung, ohne Bewässerung keine Ernte. Darum braucht unser Land Beamte wie mich.",
        einfach:"Eine Hochkultur hat bestimmte Merkmale: einen Herrscher und eine Verwaltung, eine Schrift, Städte, Arbeitsteilung, eine Religion und Wissenschaft. Ägypten hatte all das.",
        txt:[
          "Eine Hochkultur erkennt man an mehreren Merkmalen: ein Staat mit Herrscher und Verwaltung, Schrift, Städte und große Bauwerke, Arbeitsteilung, eine gemeinsame Religion, Kalender und Wissenschaft.",
          "Vergleich: Während in Ägypten Pyramiden gebaut wurden, lebten die Menschen in Mitteleuropa noch in Dörfern der Jungsteinzeit – ohne Schrift."],
        mehr:[
          "Hochkulturen entstanden ungefähr zur gleichen Zeit an großen Flüssen: am Nil, an Euphrat und Tigris, am Indus und am Gelben Fluss in China. Die Flüsse lieferten Wasser und fruchtbaren Boden, verlangten aber gemeinsame Planung.",
          "Überschüsse an Getreide machten es möglich, dass nicht mehr alle Bauern sein mussten: Es entstanden Handwerker, Händler, Priester und Beamte. Die Geschichte Ägyptens teilt man in Altes Reich (Pyramidenzeit), Mittleres Reich und Neues Reich (z. B. Tutanchamun, Ramses II.)."],
        merke:"Hochkultur = Herrscher & Verwaltung, Schrift, Städte, Arbeitsteilung, Religion, Wissenschaft.",
        aufgabe:{typ:"zuordnen",auftrag:"Ordne jedem Merkmal einer Hochkultur ein Beispiel aus Ägypten zu.",paare:[["Schrift","Hieroglyphen"],["Herrscher","Pharao"],["Verwaltung","Schreiber zählen Ernte und Steuern"],["Religion","Götter und Totenkult"],["Wissenschaft","Kalender nach der Nilflut"]]},
        f:{q:"Welches ist KEIN Merkmal einer Hochkultur?",a:["Leben als Nomaden ohne festen Wohnort","Schrift","Verwaltung"],e:"Hochkulturen sind sesshaft und organisiert.",w:["Schrift ist ein typisches Merkmal einer Hochkultur.","Verwaltung ist ein typisches Merkmal einer Hochkultur."]} },
      { t:"Zur selben Zeit: Mesopotamien",
        z:"ab ca. 3300 v. Chr.",
        bp:"3.1.2",
        figur:"schreiber_meso",
        rolle:"Schreiber aus Uruk",
        hallo:"Ich drücke meinen Griffel aus Schilfrohr in feuchten Ton. Getrocknet halten meine Tafeln Tausende Jahre.",
        einfach:"Auch zwischen den Flüssen Euphrat und Tigris entstand eine Hochkultur. Das Land heißt Mesopotamien. Dort wurde die Keilschrift erfunden. König Hammurabi schrieb Gesetze auf.",
        txt:[
          "Zwischen Euphrat und Tigris (heute Irak) entstanden ebenfalls Hochkulturen, z. B. die Sumerer. Sie erfanden die Keilschrift, die man mit einem Griffel in Tontafeln drückte – eine der ersten Schriften der Welt.",
          "König Hammurabi von Babylon ließ um 1750 v. Chr. Gesetze in eine Steinsäule meißeln. Sie galten für alle."],
        mehr:[
          "In Uruk (heute Irak) entstanden um 3300 v. Chr. erste Schriftzeichen – zuerst, um Vorräte und Abgaben zu notieren. Die Sumerer rechneten im 60er-System: Darum hat eine Stunde 60 Minuten und ein Kreis 360 Grad.",
          "Der Codex Hammurabi enthält rund 280 Gesetze, etwa nach dem Grundsatz „Auge um Auge, Zahn um Zahn“. Die Strafen hingen aber davon ab, ob jemand frei, abhängig oder Sklave war."],
        aufgabe:{typ:"quelle",auftrag:"Lies den Gesetzestext und beantworte die Fragen.",quelle:"Wenn ein Mann das Auge eines freien Mannes zerstört, so soll man sein Auge zerstören.",herkunft:"Codex Hammurabi, § 196, Babylon, um 1750 v. Chr. (übersetzt)",fragen:[{q:"Welcher Grundsatz steckt in diesem Gesetz?",a:["Gleiches wird mit Gleichem vergolten","Jede Tat wird nur mit Geld bestraft","Der König entscheidet jedes Mal neu"],e:"Man nennt das „Auge um Auge“ (Talionsprinzip)."},{q:"Warum wurden die Gesetze auf einer großen Steinsäule veröffentlicht?",a:["Damit sie dauerhaft galten und bekannt waren","Weil es kein anderes Material gab","Damit nur der König sie lesen konnte"],e:"Feste, aufgeschriebene Gesetze sind ein Merkmal von Hochkulturen."}]},
        f:{q:"Welche Schrift entstand in Mesopotamien?",a:["Die Keilschrift","Die Hieroglyphen","Das lateinische Alphabet"],e:"Keilschrift auf Tontafeln.",w:["Hieroglyphen sind die Schrift der Ägypter.","Das lateinische Alphabet stammt von den Römern."]} }
    ] },
  { nr:2, titel:"Pharao, Gesellschaft und Pyramiden",
    ziel:"Ich kann den Aufbau der ägyptischen Gesellschaft beschreiben und erklären, wie und wofür Pyramiden gebaut wurden.",
    stationen:[
      { t:"Pharao und Gesellschaft",
        z:"ca. 3000–30 v. Chr.",
        bp:"3.1.2",
        figur:"priester",
        rolle:"Priester",
        hallo:"Der Pharao sorgt dafür, dass die Weltordnung erhalten bleibt – wir nennen sie Maat. Wir Priester helfen ihm dabei.",
        einfach:"Der König in Ägypten hieß Pharao. Die Menschen glaubten, er sei ein Gott. Unter ihm standen Priester und Beamte. Die meisten Menschen waren Bauern.",
        txt:[
          "An der Spitze stand der Pharao. Er galt als Sohn des Sonnengottes und besaß das ganze Land. Unter ihm kamen Wesir, Priester und Beamte, dann Schreiber, Handwerker und Händler.",
          "Die meisten Menschen waren Bauern. Sie mussten Abgaben zahlen und während der Nilflut auf den Großbaustellen arbeiten. Ganz unten standen Sklaven. Man stellt das oft als Pyramide dar."],
        mehr:[
          "Die Maat stand für Ordnung, Wahrheit und Gerechtigkeit. Der Pharao galt als Vermittler zwischen Göttern und Menschen. Auch Frauen konnten Pharao werden: Hatschepsut regierte etwa 1479–1458 v. Chr.",
          "Frauen in Ägypten durften Besitz haben, Verträge schließen und vor Gericht gehen – mehr Rechte als in vielen anderen antiken Kulturen. Die meisten Bauern blieben jedoch arm und mussten große Teile ihrer Ernte abgeben."],
        begriffe:[["Hierarchie", "Rangordnung von oben nach unten"], ["Wesir", "höchster Beamter"]],
        aufgabe:{typ:"reihenfolge",auftrag:"Baue die Gesellschaftspyramide Ägyptens – von oben nach unten.",items:["Pharao","Priester und hohe Beamte","Schreiber","Handwerker und Händler","Bauern","Sklaven"]},
        f:{q:"Welche Gruppe war am größten?",a:["Die Bauern","Die Priester","Die Beamten"],e:"Unten in der Gesellschaftspyramide stehen die meisten Menschen.",w:["Priester waren mächtig, aber nur wenige.","Beamte waren wichtig, aber nur ein kleiner Teil des Volkes."]} },
      { t:"Pyramiden",
        z:"um 2580 v. Chr. (Cheops)",
        bp:"3.1.2",
        figur:"arbeiter_eg",
        rolle:"Arbeiter an der Pyramide",
        hallo:"Wir kommen aus den Dörfern am Nil. Während die Flut unsere Felder bedeckt, ziehen wir hier Steinblöcke – und bekommen dafür Brot und Bier.",
        einfach:"Pyramiden sind riesige Gräber für Pharaonen. Tausende Arbeiter bauten viele Jahre daran. Die größte Pyramide steht in Gizeh. Sie ist über 4.500 Jahre alt.",
        txt:[
          "Pyramiden waren Grabmäler der Pharaonen. Die Cheops-Pyramide war ursprünglich etwa 146 m hoch und besteht aus über 2 Millionen Steinblöcken.",
          "Gebaut haben sie vor allem bezahlte Arbeiter und Bauern, die während der Nilflut nicht auf ihren Feldern arbeiten konnten – nicht hauptsächlich Sklaven, wie man lange dachte."],
        mehr:[
          "Bei den Pyramiden von Gizeh fanden Archäologen eine Arbeitersiedlung mit Bäckereien und Brauereien sowie Gräber von Arbeitern. Die meisten Steinblöcke wogen 2 bis 3 Tonnen. Wie genau sie nach oben kamen, ist nicht völlig geklärt – wahrscheinlich über Rampen, auf Schlitten gezogen.",
          "Ein Papyrus, das Tagebuch des Beamten Merer, berichtet, wie Kalksteinblöcke per Boot über den Nil und Kanäle zur Baustelle gebracht wurden. Es ist der älteste bekannte beschriftete Papyrus."],
        wusst:"Die Cheops-Pyramide war fast 4000 Jahre lang das höchste Bauwerk der Welt.",
        aufgabe:{typ:"zuordnen",auftrag:"Mythos oder Forschungsstand?",links:"Aussage",rechts:"Bewertung",paare:[["Sklaven bauten die Pyramiden.","Mythos – lange geglaubt"],["Bezahlte Arbeiter und Bauern bauten mit.","Forschung: Arbeiterdörfer gefunden"],["Pyramiden waren Gräber der Pharaonen.","Forschung: Grabkammern belegt"]]},
        f:{q:"Wofür wurden Pyramiden gebaut?",a:["Als Gräber für Pharaonen","Als Wohnhäuser","Als Kornspeicher"],e:"Pyramiden sind Grabmäler.",w:["In Pyramiden wohnte niemand – sie waren Gräber.","Getreide lagerte in Speichern, nicht in Pyramiden."]} }
    ] },
  { nr:3, titel:"Schrift und Totenkult",
    ziel:"Ich kann erklären, wozu Schrift und Schreiber gebraucht wurden und was die Ägypter über den Tod glaubten.",
    stationen:[
      { t:"Hieroglyphen und Schreiber",
        z:"ab ca. 3200 v. Chr.",
        bp:"3.1.2",
        figur:"schreiber",
        rolle:"Schreiber",
        hallo:"Ich habe jahrelang in der Schreiberschule gelernt. Hunderte Zeichen muss ich auswendig können!",
        einfach:"Die Ägypter schrieben mit Bildzeichen. Sie heißen Hieroglyphen. Nur wenige Menschen konnten lesen und schreiben. Das waren die Schreiber. Sie waren sehr wichtig für die Verwaltung.",
        txt:[
          "Die Ägypter schrieben mit Bildzeichen, den Hieroglyphen. Sie schrieben auf Papyrus, einem Papier aus der Papyrus-Pflanze.",
          "Schreiber waren hoch angesehen: Sie zählten Ernten, berechneten Steuern und schrieben Befehle auf. Erst 1822 gelang es dem Franzosen Champollion mit Hilfe des „Steins von Rosette“, die Hieroglyphen zu entziffern."],
        mehr:[
          "Hieroglyphen sind keine reine Bilderschrift: Manche Zeichen stehen für ganze Wörter, andere für Laute. Vokale wurden nicht geschrieben. Königsnamen standen in einem ovalen Rahmen, der Kartusche. Im Alltag nutzten Schreiber eine schnellere Schreibschrift, das Hieratische.",
          "Der Stein von Rosette (196 v. Chr.) enthält denselben Text in Hieroglyphen, in demotischer Schrift und auf Griechisch. Durch den Vergleich konnte Champollion die Hieroglyphen entschlüsseln."],
        aufgabe:{typ:"luecke",auftrag:"Fülle die Lücken.",text:"Die Ägypter schrieben mit Bildzeichen, den [Hieroglyphen], auf [Papyrus]. [Schreiber] zählten Ernten und berechneten Steuern. Erst 1822 entzifferte [Champollion] die Schrift mit Hilfe des Steins von Rosette.",extra:["Keilschrift","Pergament","Pharaonen"]},
        f:{q:"Warum waren Schreiber wichtig?",a:["Sie verwalteten Steuern, Ernten und Befehle","Sie bauten die Pyramiden allein","Sie waren die Könige"],e:"Ohne Schreiber keine Verwaltung.",w:["Die Pyramiden bauten Tausende Arbeiter, nicht die Schreiber.","Könige waren die Pharaonen. Schreiber waren Beamte."]} },
      { t:"Totenkult und Götter",
        z:"ca. 3000–30 v. Chr.",
        bp:"3.1.2",
        figur:"priester",
        rolle:"Balsamierer",
        hallo:"Eine Mumifizierung dauert etwa 70 Tage. Jeder Schritt ist genau festgelegt.",
        einfach:"Die Ägypter glaubten an viele Götter. Sie glaubten an ein Leben nach dem Tod. Deshalb machten sie aus Toten Mumien. Sie gaben ihnen Dinge ins Grab mit.",
        txt:[
          "Die Ägypter glaubten an viele Götter (z. B. Re, Osiris, Anubis) und an ein Leben nach dem Tod. Damit die Seele zurückkehren konnte, musste der Körper erhalten bleiben: Er wurde mumifiziert.",
          "Im Totengericht wurde das Herz gegen eine Feder gewogen. Nur wer gerecht gelebt hatte, durfte ins Jenseits."],
        mehr:[
          "Zuerst entfernten die Balsamierer Gehirn und innere Organe. Leber, Lunge, Magen und Darm wurden in Krügen (Kanopen) aufbewahrt, das Herz blieb meist im Körper. Dann trocknete man den Körper etwa 40 Tage mit Natronsalz und wickelte ihn in Leinenbinden.",
          "Ins Grab kamen Speisen, Möbel und kleine Dienerfiguren (Uschebtis), die im Jenseits arbeiten sollten. Das Totenbuch – eine Sammlung von Sprüchen – sollte dem Toten den Weg ins Jenseits erleichtern."],
        begriffe:[["Mumie", "haltbar gemachter Körper"], ["Totenkult", "Bräuche rund um Tod und Jenseits"]],
        aufgabe:{typ:"reihenfolge",auftrag:"Wie wurde eine Mumie hergestellt? Ordne die Schritte.",items:["Innere Organe entnehmen","Körper mit Natronsalz austrocknen","Mit Ölen und Harz einreiben","In Leinenbinden wickeln","In den Sarg legen und bestatten"]},
        f:{q:"Warum mumifizierten die Ägypter ihre Toten?",a:["Der Körper sollte für das Leben nach dem Tod erhalten bleiben","Um Krankheiten zu heilen","Weil es Gesetz der Römer war"],e:"Glaube an ein Leben nach dem Tod.",w:["Mumifizieren war keine Heilmethode – die Menschen waren ja schon tot.","Die Römer kamen viel später. Der Totenkult war ägyptischer Glaube."]} }
    ] }
  ]
});
