/* Stunde 4 für „industrie“ – Der Erste Weltkrieg genauer */
HM.stunde("industrie", {
  nr: 4,
  titel: "Der Erste Weltkrieg",
  ziel: "Ich kann Ursachen und Anlass des Ersten Weltkriegs unterscheiden, die neue Art der Kriegsführung beschreiben und erklären, warum 1917 ein Epochenjahr ist.",
  stationen: [
    { t: "Ursachen und Anlass",
      z: "1871 bis 1914",
      bp: "3.2.6",
      figur: "reporter",
      rolle: "Zeitungsreporter in Sarajevo",
      hallo: "28. Juni 1914: Schüsse in Sarajevo! Der österreichische Thronfolger ist tot. Ganz Europa hält den Atem an.",
      einfach: "Am 28. Juni 1914 wurde der Thronfolger von Österreich-Ungarn in Sarajevo erschossen. Das war der Anlass für den Krieg. Die Ursachen waren älter: Wettrüsten, Bündnisse, Nationalismus und der Streit um Kolonien.",
      txt: [
        "Der Anlass des Krieges war das Attentat von Sarajevo: Am 28. Juni 1914 erschoss ein serbischer Nationalist den österreichischen Thronfolger Franz Ferdinand und seine Frau. Österreich-Ungarn erklärte Serbien den Krieg – Deutschland hatte ihm volle Unterstützung zugesagt.",
        "Die Ursachen lagen tiefer: Die Großmächte rüsteten auf (Wettrüsten, z. B. bei den Kriegsflotten), sie hatten sich in Bündnissen zusammengeschlossen, der Nationalismus war stark und sie stritten um Kolonien. So wurde aus einem regionalen Konflikt in wenigen Tagen ein Weltkrieg."
      ],
      mehr: [
        "Bündnisse 1914: Mittelmächte (Deutschland, Österreich-Ungarn, später Osmanisches Reich) gegen Entente (Frankreich, Russland, Großbritannien). Viele Menschen zogen 1914 begeistert in den Krieg und glaubten, er sei Weihnachten vorbei – ein schrecklicher Irrtum."
      ],
      merke: "Anlass: Attentat von Sarajevo (28.6.1914). Ursachen: Wettrüsten, Bündnisse, Nationalismus, Kampf um Kolonien.",
      begriffe: [["Anlass", "Ereignis, das etwas unmittelbar auslöst"], ["Ursache", "tieferer Grund"], ["Entente", "Bündnis aus Frankreich, Russland und Großbritannien"]],
      aufgabe: { typ: "zuordnen", auftrag: "Ursache oder Anlass? Ordne zu.", links: "Ereignis", rechts: "Einordnung", paare: [["Attentat in Sarajevo", "Anlass – der Funke"], ["Wettrüsten der Großmächte", "Ursache – Militarismus"], ["Streit um Kolonien", "Ursache – Imperialismus"], ["Feste Bündnisse", "Ursache – Bündnissysteme"]] },
      f: {q:"Was war der Anlass für den Ersten Weltkrieg?",a:["Das Attentat von Sarajevo","Die Erfindung des Autos","Der Bau der Berliner Mauer"],e:"Die Ursachen lagen tiefer: Wettrüsten, Bündnisse, Nationalismus, Imperialismus.",w:["Das Auto wurde 1886 erfunden und war kein Kriegsanlass.","Die Mauer wurde erst 1961 gebaut."]} },
    { t: "Grabenkrieg und Verdun",
      z: "1914 bis 1918",
      bp: "3.2.6",
      figur: "soldat_pr",
      rolle: "Soldat im Schützengraben",
      hallo: "Seit Monaten liegen wir im Schlamm. Ratten, Granaten, Giftgas – und der Feind nur 100 Meter entfernt.",
      einfach: "An der Westfront gruben sich die Soldaten in Schützengräben ein. Die Front bewegte sich kaum. Neue Waffen wie Maschinengewehre, Giftgas, Panzer und Flugzeuge töteten sehr viele Menschen. Bei Verdun starben 1916 Hunderttausende.",
      txt: [
        "Nach wenigen Wochen erstarrte die Westfront: Von der Nordsee bis zur Schweiz gruben sich die Armeen in Schützengräben ein. Angriffe über das Niemandsland kosteten Tausende Leben und brachten kaum Geländegewinn.",
        "Neue Waffen machten den Krieg industriell: Maschinengewehre, schwere Artillerie, Giftgas, später Panzer, Flugzeuge und U-Boote. In der Schlacht um Verdun 1916 starben oder wurden verwundet rund 700.000 deutsche und französische Soldaten – ohne dass sich die Front wesentlich verschob."
      ],
      mehr: [
        "Der Erste Weltkrieg war ein „totaler“ Krieg: Fabriken arbeiteten für die Rüstung, Frauen ersetzten die Männer in vielen Berufen. Insgesamt starben etwa 17 Millionen Menschen, darunter rund 2 Millionen deutsche Soldaten."
      ],
      merke: "Grabenkrieg, Materialschlachten wie Verdun (1916) und neue Waffen machten den Ersten Weltkrieg zu einem industriellen Massenkrieg.",
      begriffe: [["Schützengraben", "in die Erde gegrabene Stellung"], ["Materialschlacht", "Schlacht mit riesigem Einsatz von Waffen und Munition"], ["Niemandsland", "Gelände zwischen den Fronten"]],
      aufgabe:{typ:"ursache",auftrag:"Warum war der Krieg so verlustreich?",links:"Ursache",rechts:"Folge",paare:[["Maschinengewehre verteidigen die Gräben","Angriffe über das Niemandsland scheitern"],["Beide Seiten graben sich ein","Die Front bewegt sich jahrelang kaum"],["Giftgas und schwere Artillerie","Massenhafte Tote und Verwundete"]]},
      f: {q:"Was kennzeichnete die Westfront im Ersten Weltkrieg?",a:["Ein Stellungskrieg in Schützengräben","Schnelle Reiterangriffe","Kämpfe mit Schwertern"],e:"Die Front bewegte sich jahrelang kaum.",w:["Reiterangriffe scheiterten an Maschinengewehren.","Schwerter spielten keine Rolle mehr."]} },
    { t: "Feldpost und Heimatfront",
      z: "1914 bis 1918",
      bp: "3.2.6",
      figur: "arbeiterin",
      rolle: "Frau in der Munitionsfabrik",
      hallo: "Mein Mann schreibt aus Frankreich, dass alles gut sei. Aber zwischen den Zeilen lese ich etwas anderes …",
      einfach: "Soldaten schrieben Briefe nach Hause. Diese heißen Feldpost. Manche Briefe wurden kontrolliert. Zu Hause mussten Frauen in Fabriken arbeiten. Es gab immer weniger zu essen. Im Winter 1916/17 aßen viele nur noch Steckrüben.",
      txt: [
        "Millionen Briefe gingen zwischen Front und Heimat hin und her – die Feldpost. Sie sind heute wichtige Quellen. Weil die Post kontrolliert wurde und Soldaten ihre Familien nicht beunruhigen wollten, verschwiegen sie oft das Schlimmste.",
        "Die Heimat wurde zur „Heimatfront“: Frauen arbeiteten in Rüstungsfabriken, Lebensmittel wurden rationiert. Wegen der britischen Seeblockade und schlechter Ernten hungerten viele; im „Steckrübenwinter“ 1916/17 gab es kaum noch Kartoffeln."
      ],
      mehr: [
        "Feldpostbriefe muss man kritisch lesen: Wer schreibt an wen? Was darf und will er sagen? Was verschweigt er? Viele Archive in Baden-Württemberg bewahren solche Briefe auf."
      ],
      merke: "Feldpostbriefe sind wichtige, aber kritisch zu lesende Quellen. In der Heimat herrschten Mangel, Hunger und Frauenarbeit in der Rüstung.",
      begriffe: [["Feldpost", "Briefe zwischen Front und Heimat"], ["Heimatfront", "Einsatz der Bevölkerung zu Hause für den Krieg"], ["Zensur", "staatliche Kontrolle von Briefen und Zeitungen"]],
      aufgabe: { typ: "quelle", auftrag: "Lies den Ausschnitt aus einem Feldpostbrief (typischer Inhalt, sinngemäß zusammengestellt).", quelle: "Liebe Mutter, mir geht es gut, mach dir keine Sorgen. Wir haben ein paar ruhige Tage. Das Essen ist knapp, aber wir halten durch. Grüß die Geschwister. Wann ist dieser Krieg nur vorbei?", herkunft: "Feldpostbrief eines Soldaten von der Westfront, 1916 (sinngemäß, nachgestellt)", fragen: [{ q: "Warum schreibt der Soldat „mir geht es gut“?", a: ["Er will die Mutter nicht beunruhigen, und die Post wird kontrolliert", "Weil es an der Front immer gemütlich war", "Weil er nicht schreiben konnte"], e: "Feldpost verschweigt oft die Wirklichkeit." }, { q: "Welcher Satz verrät, wie es ihm wirklich geht?", a: ["„Wann ist dieser Krieg nur vorbei?“", "„Grüß die Geschwister.“", "„Liebe Mutter“"], e: "Zwischen den Zeilen steht oft die eigentliche Botschaft." }] },
      f: {q:"Warum muss man Feldpostbriefe kritisch lesen?",a:["Weil Soldaten vieles verschwiegen und die Post kontrolliert wurde","Weil sie alle gefälscht sind","Weil sie erst 2000 geschrieben wurden"],e:"Wer schreibt an wen – und was darf er sagen?",w:["Nicht gefälscht – aber oft geschönt.","Sie entstanden 1914–1918."]} },
    { t: "1917 – das Epochenjahr",
      z: "1917 bis 1918",
      bp: "3.2.6",
      figur: "abgeordneter",
      rolle: "Diplomat in Washington",
      hallo: "1917 ändert sich alles: Die USA treten in den Krieg ein, und in Russland stürzt die Revolution den Zaren!",
      einfach: "1917 traten die USA in den Krieg ein. Im selben Jahr gab es in Russland eine Revolution, die Kommunisten kamen an die Macht. 1918 verlor Deutschland den Krieg. Am 11. November 1918 schwiegen die Waffen.",
      txt: [
        "1917 traten die USA in den Krieg ein, nachdem deutsche U-Boote auch amerikanische Schiffe versenkt hatten. Im selben Jahr stürzte in Russland eine Revolution den Zaren; im Oktober übernahmen die Kommunisten (Bolschewiki) unter Lenin die Macht und schlossen Frieden mit Deutschland.",
        "Damit standen sich zwei neue Ideen gegenüber: die Demokratie der USA und der Kommunismus der Sowjetunion. Diese Spaltung prägte das ganze 20. Jahrhundert. Am 11. November 1918 unterzeichnete Deutschland den Waffenstillstand – der Krieg war verloren."
      ],
      mehr: [
        "US-Präsident Wilson verkündete 1918 seine „Vierzehn Punkte“ für einen gerechten Frieden, darunter das Selbstbestimmungsrecht der Völker und einen Völkerbund. Viele Historiker sehen den Ersten Weltkrieg als „Urkatastrophe des 20. Jahrhunderts“."
      ],
      merke: "1917: Kriegseintritt der USA und Russische Revolution – Demokratie und Kommunismus prägen das 20. Jahrhundert. 11.11.1918: Waffenstillstand.",
      begriffe: [["Bolschewiki", "russische Kommunisten unter Lenin"], ["Waffenstillstand", "Einstellen der Kämpfe"], ["Vierzehn Punkte", "Friedensplan von US-Präsident Wilson"]],
      aufgabe:{typ:"zuordnen",auftrag:"Was geschah 1917 wo?",links:"Land",rechts:"Ereignis",paare:[["USA","Kriegseintritt gegen Deutschland"],["Russland (Februar)","Sturz des Zaren"],["Russland (Oktober)","Kommunisten unter Lenin übernehmen die Macht"],["Deutschland","Hunger nach dem Steckrübenwinter"]]},
      f: {q:"Welche zwei Ereignisse machen 1917 zum Epochenjahr?",a:["Kriegseintritt der USA und Russische Revolution","Erfindung des Buchdrucks und Reformation","Mauerfall und Deutsche Einheit"],e:"Demokratie und Kommunismus standen sich ab da gegenüber.",w:["Buchdruck und Reformation liegen um 1500.","Mauerfall und Einheit waren 1989/90."]} }
  ]
});
