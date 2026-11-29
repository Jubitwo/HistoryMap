/* Level 7: Antikes Griechenland
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"griechenland", name:"Antikes Griechenland", kurz:"Griechenland", zeit:"ca. 800 bis 146 v. Chr.",
  farbe:"#2f7fb5", bild:"tempel", welt:"aegaeis", bp:"3.1.3",
  bauteil:"Antikythera-Zahnrad",
  fund:{name:"Ostrakon (Tonscherbe)",art:"Schriftquelle",text:"Beim Scherbengericht in Athen ritzten Bürger den Namen eines Politikers in eine Tonscherbe. Wer die meisten Stimmen bekam, musste die Stadt für zehn Jahre verlassen."},
  minispiel:{typ:"sortieren",titel:"Athen oder Sparta?",text:"Wohin passt das?",kategorien:["Athen","Sparta"],items:[["Volksversammlung aller Bürger",0],["Jungen werden ab 7 Jahren zu Soldaten erzogen",1],["Theater und Philosophie",0],["Heloten bestellen die Felder",1],["Große Flotte und Handel",0],["Zwei Könige an der Spitze",1],["Scherbengericht",0],["Strenge, einfache Lebensweise",1]]},
  beginn:{ ereignis:"Poleis entstehen, erste Olympische Spiele (776 v. Chr.)", grund:"Nach einer schriftlosen „dunklen Zeit“ entstehen viele unabhängige Stadtstaaten (Poleis). Die Griechen übernehmen das Alphabet – es gibt wieder Schriftquellen." },
  ende:{ ereignis:"Rom erobert Griechenland (146 v. Chr.)", grund:"Die Römer zerstören Korinth und machen Griechenland zur Provinz. Die griechische Kultur lebt im Römischen Reich weiter." },
  zeitstrahl:[[-776, "776 v. Chr.", "Erste Olympische Spiele"], [-508, "508/507 v. Chr.", "Reformen des Kleisthenes"], [-490, "490 v. Chr.", "Schlacht bei Marathon"], [-334, "334 v. Chr.", "Alexanderzug beginnt"], [-146, "146 v. Chr.", "Rom erobert Griechenland"]],
  stunden:[
  { nr:1, titel:"Poleis, Götter und Olympia",
    ziel:"Ich kann erklären, was eine Polis ist und was die Griechen trotz vieler Stadtstaaten verband.",
    stationen:[
      { t:"Land der Poleis",
        z:"ab ca. 800 v. Chr.",
        bp:"3.1.3",
        figur:"grieche",
        rolle:"Kolonist aus Korinth",
        hallo:"Unser Land ist steinig und knapp. Darum ziehen wir mit dem Schiff los und gründen an einer fremden Küste eine neue Stadt.",
        einfach:"Griechenland hat viele Berge und Inseln. Deshalb gab es kein großes gemeinsames Reich. Es gab viele kleine Stadtstaaten. Ein Stadtstaat heißt Polis.",
        txt:[
          "Griechenland ist gebirgig und von Meer umgeben. Deshalb entstand kein großer Staat, sondern viele kleine Stadtstaaten, die Poleis (Einzahl: Polis), z. B. Athen, Sparta, Korinth.",
          "Weil das Land knapp war, gründeten Griechen Kolonien rund um das Mittelmeer – sogar Marseille in Frankreich."],
        mehr:[
          "Zwischen etwa 750 und 550 v. Chr. gründeten Griechen über hundert Kolonien – in Süditalien, auf Sizilien (z. B. Syrakus, gegründet von Korinth), am Schwarzen Meer und in Südfrankreich (Massalia, heute Marseille).",
          "Jede Polis hatte meist eine Burg auf einem Hügel (Akropolis), einen Marktplatz (Agora), Tempel, eigene Gesetze, Münzen und Feste. Für die Bürger war die Polis Heimat und Staat zugleich."],
        merke:"Polis = Stadtstaat: eine Stadt mit ihrem Umland, unabhängig und mit eigenen Gesetzen.",
        aufgabe:{typ:"ursache",auftrag:"Was folgt woraus?",links:"Ursache",rechts:"Folge",paare:[["Gebirge und Inseln trennen die Landschaften","Viele unabhängige Stadtstaaten (Poleis)"],["Zu wenig fruchtbares Land","Griechen gründen Kolonien rund ums Mittelmeer"],["Gleiche Sprache und gleiche Götter","Gemeinsame Feste wie die Olympischen Spiele"]]},
        f:{q:"Warum entstanden in Griechenland viele kleine Stadtstaaten?",a:["Gebirge und Meer trennten die Landschaften","Ein Kaiser hat es befohlen","Die Römer teilten das Land auf"],e:"Die Geografie trennte die Siedlungen.",w:["Einen Kaiser gab es in Griechenland nicht.","Die Römer kamen erst viel später nach Griechenland."]} },
      { t:"Götter und Olympische Spiele",
        z:"ab 776 v. Chr.",
        bp:"3.1.3",
        figur:"grieche",
        rolle:"Teilnehmer in Olympia",
        hallo:"Ich trainiere seit Monaten für den Stadionlauf. Der Sieger bekommt keinen Pokal – sondern einen Kranz aus Olivenzweigen.",
        einfach:"Die Griechen glaubten an viele Götter. Der wichtigste Gott war Zeus. Zu seinen Ehren gab es in Olympia Sportwettkämpfe. Das waren die ersten Olympischen Spiele.",
        txt:[
          "Obwohl die Poleis oft verfeindet waren, fühlten sich alle als Griechen: gleiche Sprache, gleiche Götter. Die Götter wohnten nach dem Glauben auf dem Olymp, Göttervater war Zeus.",
          "Zu Ehren des Zeus fanden in Olympia alle vier Jahre Spiele statt. Währenddessen herrschte Waffenruhe. Teilnehmen durften nur freie griechische Männer."],
        mehr:[
          "In klassischer Zeit dauerten die Spiele fünf Tage. Disziplinen waren unter anderem Laufen, Ringen, Faustkampf, Wagenrennen und der Fünfkampf. Die Sportler traten nackt an. Verheiratete Frauen durften nicht zuschauen – für junge Frauen gab es eigene Wettläufe zu Ehren der Göttin Hera.",
          "Sieger wurden in ihrer Heimat wie Helden gefeiert. Um 393 n. Chr. endeten die antiken Spiele; 1896 wurden die Olympischen Spiele in Athen neu begründet."],
        aufgabe:{typ:"zuordnen",auftrag:"Ordne die griechischen Götter zu.",links:"Gott / Göttin",rechts:"Zuständig für",paare:[["Zeus","Göttervater, Himmel und Blitz"],["Poseidon","Meer"],["Athene","Weisheit, Schutzgöttin Athens"],["Apollon","Licht, Musik, Weissagung"]]},
        f:{q:"Zu Ehren welches Gottes fanden die Olympischen Spiele statt?",a:["Zeus","Jupiter","Osiris"],e:"Jupiter ist der römische Name, Osiris ein ägyptischer Gott.",w:["Jupiter ist der römische Name für den höchsten Gott.","Osiris war ein ägyptischer Gott."]} }
    ] },
  { nr:2, titel:"Athen und Sparta",
    ziel:"Ich kann die Demokratie in Athen beschreiben, sie mit heute vergleichen und Sparta gegenüberstellen.",
    stationen:[
      { t:"Demokratie in Athen",
        z:"ab 508/507 v. Chr.",
        bp:"3.1.3",
        figur:"grieche",
        rolle:"Athener Bürger",
        hallo:"Heute ist Volksversammlung auf dem Pnyx-Hügel. Jeder Bürger darf reden – wenn er sich traut!",
        einfach:"In Athen entstand die Demokratie. Die Bürger stimmten selbst über Gesetze ab. Aber nur Männer mit Bürgerrecht durften mitmachen. Frauen, Fremde und Sklaven durften nicht abstimmen.",
        txt:[
          "In Athen entwickelte sich die Demokratie („Herrschaft des Volkes“). Durch die Reformen des Kleisthenes entschied die Volksversammlung über Gesetze, Krieg und Frieden. Ämter wurden oft ausgelost. Mit dem Scherbengericht konnte man gefährliche Politiker verbannen.",
          "Aber: Mitbestimmen durften nur freie Männer mit athenischen Eltern. Frauen, Sklaven und Zugezogene (Metöken) waren ausgeschlossen – das waren die meisten Einwohner."],
        mehr:[
          "Die Volksversammlung tagte etwa 40-mal im Jahr, oft mit mehreren Tausend Bürgern. Der Rat der 500 bereitete die Beschlüsse vor; seine Mitglieder wurden ausgelost, ebenso die Richter. Damit auch Arme mitmachen konnten, gab es unter Perikles Tagegelder.",
          "Beim Scherbengericht ritzten die Bürger einen Namen in eine Tonscherbe (Ostrakon). Wer die meisten Stimmen bekam, musste für zehn Jahre die Stadt verlassen. Nur etwa jeder zehnte Einwohner Attikas besaß das volle Bürgerrecht."],
        merke:"Athens Demokratie war eine direkte Demokratie – aber nur für einen kleinen Teil der Menschen.",
        begriffe:[["Demokratie", "Herrschaft des Volkes"], ["Metöke", "zugezogener Einwohner ohne Bürgerrecht"]],
        aufgabe:{typ:"perspektive",auftrag:"Vier Menschen im Athen des 5. Jahrhunderts v. Chr. erzählen.",sichten:[["Bürger","Ich stimme in der Volksversammlung über Krieg und Gesetze ab. Jeder Bürger darf reden."],["Bürgerin","Ich bin die Tochter eines Bürgers, aber ich darf nicht abstimmen. Mein Platz ist im Haus."],["Metöke (Zugewanderter)","Ich lebe seit 20 Jahren hier und zahle Steuern – mitbestimmen darf ich nicht."],["Sklave","Ich gehöre einem anderen Menschen. Rechte habe ich keine."]],frage:"War Athen eine Demokratie für alle? Begründe dein Urteil und vergleiche mit heute."},
        f:{q:"Wer durfte in Athen in der Volksversammlung abstimmen?",a:["Nur freie Männer mit Bürgerrecht","Alle Einwohner","Frauen und Sklaven"],e:"Frauen, Sklaven und Metöken waren ausgeschlossen.",w:["Nicht alle: Frauen, Fremde und Sklaven waren ausgeschlossen.","Gerade Frauen und Sklaven durften nicht abstimmen."]} },
      { t:"Sparta – ein Kriegerstaat",
        z:"ab ca. 700 v. Chr.",
        bp:"3.1.3",
        figur:"hoplit",
        rolle:"Spartanischer Krieger",
        hallo:"Mit sieben Jahren kam ich in die Agoge, die harte Ausbildung. Wir lernten kämpfen, Hunger ertragen und gehorchen.",
        einfach:"Sparta war ein anderer Stadtstaat. Dort wurden Jungen schon als Kinder zu Soldaten erzogen. Das Leben war streng. Sklaven, die Heloten, mussten die Felder bearbeiten.",
        txt:[
          "In Sparta bestimmte das Militär das Leben. Jungen kamen mit sieben Jahren in eine harte Ausbildung. Die Arbeit auf den Feldern machten unterworfene Menschen, die Heloten.",
          "Spartas Frauen hatten mehr Rechte als in Athen: Sie trieben Sport und durften Besitz haben."],
        mehr:[
          "Die Spartiaten, die Vollbürger, waren eine kleine Minderheit. Sie lebten von der Arbeit der Heloten, die sie unterworfen hatten und oft gewaltsam unterdrückten. Daneben gab es die Periöken: freie Bewohner ohne politische Rechte, die Handel und Handwerk trieben.",
          "Sparta wurde von zwei Königen und einem Ältestenrat regiert. Im Peloponnesischen Krieg (431–404 v. Chr.) besiegte Sparta schließlich Athen."],
        aufgabe:{typ:"zuordnen",auftrag:"Athen oder Sparta?",links:"Merkmal",rechts:"Polis",paare:[["Volksversammlung entscheidet über Gesetze","Athen"],["Jungen ab 7 Jahren in harter Militärausbildung","Sparta"],["Theater, Philosophie und Handel","Athen (Kultur)"],["Heloten bestellen die Felder","Sparta (Wirtschaft)"]]},
        f:{q:"Wodurch war Sparta geprägt?",a:["Durch das Militär","Durch die Demokratie","Durch den Seehandel"],e:"Sparta war ein Kriegerstaat.",w:["Die Demokratie entstand in Athen, nicht in Sparta.","Seehandel war typisch für Athen."]} }
    ] },
  { nr:3, titel:"Kriege und Erbe der Griechen",
    ziel:"Ich kann die Perserkriege und Alexander einordnen und Beispiele für das Erbe der Griechen nennen.",
    stationen:[
      { t:"Perserkriege und Alexander",
        z:"490 v. Chr. / 336–323 v. Chr.",
        bp:"3.1.3",
        figur:"hoplit",
        rolle:"Hoplit aus Athen",
        hallo:"Bei Marathon standen wir in einer engen Reihe, Schild an Schild – das nennt man Phalanx.",
        einfach:"Das große Perserreich griff Griechenland an. Die Griechen hielten zusammen und gewannen. Später eroberte Alexander der Große ein riesiges Reich bis nach Indien.",
        txt:[
          "Das riesige Perserreich griff Griechenland an. 490 v. Chr. siegten die Athener bei Marathon, 480 v. Chr. siegte die griechische Flotte bei Salamis.",
          "Später eroberte Alexander der Große aus Makedonien ein Reich bis nach Indien. Griechische Sprache und Kultur verbreiteten sich weit (Hellenismus)."],
        mehr:[
          "480 v. Chr. hielten die Spartaner unter König Leonidas die Perser an den Thermopylen auf, kurz darauf siegte die athenische Flotte bei Salamis. Danach wurde Athen zur führenden Seemacht.",
          "Alexander der Große wurde mit 20 Jahren König von Makedonien. In nur elf Jahren eroberte er das Perserreich und Ägypten, wo er Alexandria gründete. Er starb 323 v. Chr. mit 32 Jahren in Babylon; danach zerfiel sein Reich in mehrere Königreiche."],
        wusst:"Der Marathonlauf (42 km) erinnert an einen Boten, der die Siegesnachricht nach Athen gebracht haben soll.",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Ereignisse – das früheste zuerst.",items:["Sieg der Athener bei Marathon (490 v. Chr.)","Seesieg bei Salamis (480 v. Chr.)","Alexander wird König von Makedonien (336 v. Chr.)","Alexanders Reich reicht bis Indien (um 326 v. Chr.)"]},
        f:{q:"Wer eroberte ein Reich bis nach Indien?",a:["Alexander der Große","Kleisthenes","Zeus"],e:"Alexander der Große, König von Makedonien.",w:["Kleisthenes führte in Athen die Demokratie ein.","Zeus ist ein Gott, kein Eroberer."]} },
      { t:"Das Erbe der Griechen",
        z:"ab ca. 500 v. Chr.",
        bp:"3.1.3",
        figur:"philosoph",
        rolle:"Philosoph",
        hallo:"„Ich weiß, dass ich nichts weiß“ – so soll es mein Lehrer Sokrates gesagt haben. Darum stellen wir Fragen!",
        einfach:"Vieles von den Griechen gibt es noch heute: die Demokratie, das Theater, die Olympischen Spiele, viele Wörter und die Philosophie. Auch unser Alphabet geht auf die Griechen zurück.",
        txt:[
          "Vieles stammt von den Griechen: Theater, Philosophie (Sokrates, Platon, Aristoteles), Mathematik (Satz des Pythagoras), die Idee der Demokratie und die Olympischen Spiele.",
          "Auch viele Wörter: Demokratie, Politik, Theater, Mathematik, Geografie."],
        mehr:[
          "Griechische Gelehrte suchten natürliche Erklärungen statt göttlicher: Eratosthenes berechnete um 240 v. Chr. den Erdumfang erstaunlich genau. Hippokrates gilt als Vater der Medizin; am „Eid des Hippokrates“ orientieren sich Ärzte bis heute.",
          "Im Dionysostheater in Athen sahen Tausende Zuschauer Tragödien und Komödien. Auch unser Alphabet geht über das lateinische auf das griechische zurück."],
        aufgabe:{typ:"nachdenken",auftrag:"Theater, Olympische Spiele, Demokratie, Mathematik – vieles stammt von den Griechen.",frage:"Welches Erbe der Griechen ist für dein Leben heute am wichtigsten? Begründe deine Wahl."},
        f:{q:"Welches Wort kommt aus dem Griechischen?",a:["Politik","Fenster","Keller"],e:"„Polis“ → Politik. Fenster und Keller kommen aus dem Lateinischen.",w:["„Fenster“ kommt aus dem Lateinischen (fenestra).","„Keller“ kommt aus dem Lateinischen (cellarium)."]} }
    ] }
  ]
});
