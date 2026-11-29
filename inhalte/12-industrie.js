/* Level 12: Industrialisierung & Kaiserreich
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"industrie", name:"Industrialisierung & Kaiserreich", kurz:"Industrie", zeit:"1871 bis 1918 (Industrialisierung ab ca. 1835)",
  farbe:"#5c5c5c", bild:"fabrik", welt:"industrie", bp:"3.2.5 / 3.2.6",
  bauteil:"Zündkerze",
  fund:{name:"Fabrikordnung",art:"Schriftquelle",text:"In Fabrikordnungen standen strenge Regeln: Wer zu spät kam, verlor einen Teil seines Lohns. Wer redete oder sang, wurde bestraft. Sie zeigen, wie stark Arbeitende kontrolliert wurden."},
  minispiel:{typ:"memory",titel:"Erfinder-Memory",text:"Wer erfand was?",paare:[["Karl Drais","Laufmaschine (1817)"],["Carl Benz","Motorwagen (1886)"],["Gottlieb Daimler","schnelllaufender Motor"],["Robert Bosch","Zündung für Motoren"],["Ferdinand von Zeppelin","Luftschiff"],["James Watt","verbesserte Dampfmaschine"]]},
  beginn:{ ereignis:"Reichsgründung (1871) – mitten in der Industrialisierung", grund:"Das neue Kaiserreich wird schnell zu einer der größten Industriemächte. Die Industrialisierung begann in England um 1770, in Deutschland um 1835 mit der ersten Eisenbahn." },
  ende:{ ereignis:"Niederlage im Ersten Weltkrieg, Kaiser dankt ab (November 1918)", grund:"Nach vier Jahren Krieg ist Deutschland erschöpft. Matrosen und Arbeiter erheben sich, Kaiser Wilhelm II. flieht. Die Monarchie endet." },
  zeitstrahl:[[1769, "1769", "Watts Dampfmaschine"], [1835, "1835", "Erste deutsche Eisenbahn"], [1883, "1883", "Krankenversicherung"], [1886, "1886", "Benz-Motorwagen"], [1914, "1914", "Beginn Erster Weltkrieg"], [1918, "1918", "Ende Erster Weltkrieg"]],
  stunden:[
  { nr:1, titel:"Die Industrialisierung",
    ziel:"Ich kann erklären, wie die Industrialisierung Arbeit und Leben veränderte und welche Antworten es auf die soziale Frage gab.",
    stationen:[
      { t:"Die Industrielle Revolution",
        z:"ab ca. 1770 (England)",
        bp:"3.2.5",
        figur:"lokfuehrer",
        rolle:"Lokführer",
        hallo:"Meine Lok heißt „Adler“ und kommt aus England. Mit rund 30 Kilometern pro Stunde fahren wir von Nürnberg nach Fürth!",
        einfach:"Mit der Dampfmaschine wurde vieles anders. Maschinen machten jetzt die Arbeit in Fabriken. Es gab Eisenbahnen. Viele Menschen zogen vom Land in die Städte.",
        txt:[
          "James Watt verbesserte 1769 die Dampfmaschine. Jetzt konnten Maschinen in Fabriken viel mehr herstellen als Menschen mit der Hand. Es begann in England mit Spinn- und Webmaschinen.",
          "In Deutschland fuhr 1835 die erste Eisenbahn von Nürnberg nach Fürth. Kohle, Eisen und Eisenbahn trieben die Industrialisierung voran."],
        mehr:[
          "England hatte viel Kohle und Eisenerz, Geld aus dem Handel und eine wachsende Bevölkerung. In Deutschland behinderten Zollgrenzen zwischen den vielen Staaten lange den Handel – erst der Deutsche Zollverein (1834) schuf einen gemeinsamen Markt.",
          "Die Eisenbahn brauchte Kohle, Stahl und Maschinen und trieb so andere Industrien an. In Baden fuhr der erste Zug 1840 von Mannheim nach Heidelberg, in Württemberg 1845 von Cannstatt nach Untertürkheim."],
        merke:"Von der Handarbeit zur Maschinenarbeit: Dampfmaschine, Fabrik, Eisenbahn.",
        aufgabe:{typ:"ursache",auftrag:"Was folgt woraus?",links:"Ursache",rechts:"Folge",paare:[["Die Dampfmaschine","Fabriken brauchen keinen Fluss mehr als Antrieb"],["Die Eisenbahn","Waren und Menschen reisen schnell und billig"],["Fabriken entstehen in den Städten","Viele Menschen ziehen vom Land in die Stadt"]]},
        f:{q:"Welche Erfindung war der Motor der Industrialisierung?",a:["Die Dampfmaschine","Das Smartphone","Der Buchdruck"],e:"Die Dampfmaschine lieferte Energie für Fabriken und Bahnen.",w:["Das Smartphone gibt es erst seit 2007.","Der Buchdruck war 300 Jahre früher."]} },
      { t:"Die soziale Frage",
        z:"19. Jahrhundert",
        bp:"3.2.5",
        figur:"arbeiterin",
        rolle:"Textilarbeiterin",
        hallo:"Ich stehe von sechs Uhr morgens bis acht Uhr abends an der Spinnmaschine. Meine Kinder arbeiten auch – sonst reicht das Geld nicht.",
        einfach:"Die Arbeit in den Fabriken war hart. Man arbeitete bis zu 16 Stunden am Tag, auch Kinder. Der Lohn war sehr niedrig. Die Wohnungen waren eng und schmutzig.",
        txt:[
          "Millionen Menschen zogen vom Land in die Städte (Urbanisierung). Arbeiter schufteten 12 bis 16 Stunden täglich, auch Kinder. Die Löhne waren niedrig, es gab keinen Schutz bei Krankheit oder Unfall.",
          "Familien lebten in engen, dunklen Mietskasernen. Diese Not der Arbeiter nannte man die „soziale Frage“."],
        mehr:[
          "Fabrikarbeit war gefährlich: Ungeschützte Maschinen verursachten Unfälle, die Luft war voller Staub. Wer krank wurde, verlor oft Arbeit und Lohn. In Preußen wurde 1839 Fabrikarbeit für Kinder unter neun Jahren verboten – das Gesetz wurde aber oft umgangen.",
          "Die Städte wuchsen rasant: Berlin hatte 1850 etwa 400.000, um 1900 fast zwei Millionen Einwohner. Viele Familien lebten in einem einzigen Zimmer und vermieteten sogar Betten an „Schlafgänger“."],
        begriffe:[["Urbanisierung", "Verstädterung"], ["Proletariat", "Arbeiterschaft ohne Besitz"]],
        aufgabe:{typ:"perspektive",auftrag:"Drei Menschen um 1860 in einer Spinnerei.",sichten:[["Arbeiterin","Wir arbeiten 14 Stunden am Tag. Wer krank wird, verliert seine Arbeit und hat kein Geld mehr."],["Fabrikbesitzer","Ohne lange Arbeitszeiten und niedrige Löhne bin ich nicht billig genug gegen die Konkurrenz aus England."],["Junge, 10 Jahre","Ich krieche unter die Maschinen und knote gerissene Fäden. In die Schule gehe ich kaum."]],frage:"Wie beurteilst du die Arbeitsbedingungen? Wer hätte etwas ändern müssen – und wie?"},
        f:{q:"Was meint die „soziale Frage“?",a:["Die Not der Arbeiter in der Industrialisierung","Eine Quizfrage im Fernsehen","Den Streit um Bischöfe"],e:"Arbeitsbedingungen, Wohnungsnot, Armut.",w:["Gemeint ist kein Quiz, sondern die Not der Arbeiter.","Der Streit um Bischöfe war der Investiturstreit im Mittelalter."]} },
      { t:"Antworten auf die soziale Frage",
        z:"ab ca. 1850",
        bp:"3.2.5",
        figur:"arbeiter",
        rolle:"Gewerkschafter",
        hallo:"Allein ist ein Arbeiter machtlos. Gemeinsam können wir streiken und bessere Löhne verlangen!",
        einfach:"Arbeiter gründeten Gewerkschaften und kämpften gemeinsam für bessere Löhne. Auch Kirchen und manche Unternehmer halfen. Der Staat führte Versicherungen bei Krankheit und Unfall ein.",
        txt:[
          "Arbeiter gründeten Gewerkschaften und die Sozialdemokratische Partei (SPD). Kirchen halfen, z. B. Adolph Kolping mit Gesellenvereinen. Manche Unternehmer sorgten für ihre Arbeiter – Robert Bosch in Stuttgart führte 1906 den Achtstundentag ein.",
          "Reichskanzler Bismarck führte die Sozialversicherung ein: Krankenversicherung (1883), Unfallversicherung (1884), Renten- und Invalidenversicherung (1889). Sie gibt es bis heute."],
        mehr:[
          "Karl Marx und Friedrich Engels riefen 1848 im „Kommunistischen Manifest“ zum Umsturz auf. Die Sozialdemokraten wollten Verbesserungen durch Wahlen und Gesetze erreichen. Bismarck bekämpfte sie mit dem Sozialistengesetz (1878–1890) und führte zugleich die Sozialversicherung ein, um die Arbeiter an den Staat zu binden.",
          "Robert Bosch wird der Satz zugeschrieben: „Ich zahle nicht gute Löhne, weil ich viel Geld habe, sondern ich habe viel Geld, weil ich gute Löhne bezahle.“"],
        merke:"Selbsthilfe (Gewerkschaften), Kirche, Unternehmer und Staat (Sozialversicherung) antworteten auf die soziale Frage.",
        aufgabe:{typ:"zuordnen",auftrag:"Wer antwortete wie auf die soziale Frage?",links:"Wer?",rechts:"Antwort",paare:[["Arbeiter","Gewerkschaften und SPD"],["Kirche","Adolph Kolping: Gesellenvereine"],["Unternehmer Robert Bosch","Achtstundentag (1906)"],["Staat (Bismarck)","Kranken-, Unfall- und Rentenversicherung"]]},
        f:{q:"Was führte Bismarck ein?",a:["Die Sozialversicherung","Das Frauenwahlrecht","Den Euro"],e:"Kranken-, Unfall- und Rentenversicherung.",w:["Das Frauenwahlrecht kam erst 1918.","Den Euro gibt es seit 2002."]} },
      { t:"Erfinderland Baden-Württemberg",
        z:"1886–1900",
        bp:"3.2.5 + Landeskunde",
        figur:"ingenieur",
        rolle:"Mechaniker in Cannstatt",
        hallo:"Herr Daimler und Herr Maybach tüfteln im Gartenhaus an einem kleinen, schnellen Motor. Die Nachbarn hielten sie erst für Geldfälscher!",
        einfach:"Viele wichtige Erfindungen kommen aus Baden-Württemberg. Carl Benz baute das erste Auto. Gottlieb Daimler baute Motoren. Robert Bosch gründete eine große Firma.",
        txt:[
          "Carl Benz baute 1886 in Mannheim den ersten Motorwagen mit Benzinmotor. Seine Frau Bertha Benz fuhr 1888 damit über 100 km nach Pforzheim – die erste Fernfahrt mit einem Auto. In Cannstatt entwickelten Gottlieb Daimler und Wilhelm Maybach schnelllaufende Motoren.",
          "In Friedrichshafen stieg 1900 das erste Zeppelin-Luftschiff auf. Robert Bosch machte mit der Zündung für Motoren eine Weltfirma groß."],
        mehr:[
          "1885 bauten Daimler und Maybach den „Reitwagen“, einen Vorläufer des Motorrads. Bertha Benz fuhr 1888 ohne Wissen ihres Mannes mit ihren zwei Söhnen von Mannheim nach Pforzheim. Unterwegs kaufte sie Benzin in einer Apotheke in Wiesloch – sie gilt als erste Tankstelle der Welt.",
          "Graf Ferdinand von Zeppelin ließ sein erstes Luftschiff LZ 1 im Jahr 1900 über dem Bodensee aufsteigen. Robert Bosch gründete 1886 in Stuttgart seine Werkstätte für Feinmechanik und Elektrotechnik."],
        aufgabe:{typ:"zuordnen",auftrag:"Wer erfand oder leistete was?",links:"Person",rechts:"Leistung",paare:[["Carl Benz","Motorwagen mit Benzinmotor (1886)"],["Bertha Benz","erste Fernfahrt nach Pforzheim (1888)"],["Gottlieb Daimler","schnelllaufender Motor"],["Ferdinand Graf von Zeppelin","Luftschiff (1900)"]]},
        f:{q:"Wer baute 1886 in Mannheim das erste Auto mit Benzinmotor?",a:["Carl Benz","James Watt","Johannes Gutenberg"],e:"Der Benz Patent-Motorwagen Nr. 1.",w:["James Watt verbesserte die Dampfmaschine in England.","Gutenberg erfand um 1450 den Buchdruck."]} }
    ] },
  { nr:2, titel:"Kaiserreich, Imperialismus, Erster Weltkrieg",
    ziel:"Ich kann das Kaiserreich beschreiben und erklären, wie Imperialismus und Erster Weltkrieg zusammenhängen.",
    stationen:[
      { t:"Das Kaiserreich",
        z:"1871–1918",
        bp:"3.2.5",
        figur:"frauenrechtlerin",
        rolle:"Frauenrechtlerin",
        hallo:"Wir Frauen dürfen nicht wählen und lange auch nicht studieren. Das muss sich ändern!",
        einfach:"Im Kaiserreich hatte der Kaiser viel Macht. Es gab einen Reichstag, aber nur Männer durften wählen. Das Militär war sehr wichtig. Die Menschen sollten gehorchen.",
        txt:[
          "Der Kaiser ernannte den Reichskanzler – nicht das Parlament. Männer ab 25 durften den Reichstag wählen, Frauen nicht. Das Militär war hoch angesehen, Gehorsam wurde großgeschrieben (Obrigkeitsstaat).",
          "Gegen Jüdinnen und Juden verbreitete sich ein neuer, rassistischer Antisemitismus, obwohl sie seit 1871 rechtlich gleichgestellt waren. Kaiser Wilhelm II. (ab 1888) wollte Deutschland zur Weltmacht machen."],
        mehr:[
          "Baden ließ im Jahr 1900 als erstes deutsches Land Frauen regulär zum Studium zu. Erst das Reichsvereinsgesetz von 1908 erlaubte Frauen, Mitglied in politischen Parteien zu werden.",
          "Uniformen genossen enormes Ansehen: 1906 verkleidete sich ein Schuster als Hauptmann und besetzte mit gehorsamen Soldaten das Rathaus von Köpenick. Antisemitische Verbände verbreiteten Hass; jüdische Deutsche wurden zum Beispiel im Militär kaum befördert."],
        begriffe:[["Antisemitismus", "Feindschaft gegen Jüdinnen und Juden"], ["Obrigkeitsstaat", "Staat, der Gehorsam verlangt"]],
        aufgabe:{typ:"zuordnen",auftrag:"Wer hatte im Kaiserreich welche Macht?",links:"Wer?",rechts:"Macht",paare:[["Kaiser","ernennt den Reichskanzler, Oberbefehl über das Heer"],["Reichskanzler","leitet die Regierung, nur dem Kaiser verantwortlich"],["Reichstag","beschließt Gesetze und den Haushalt"],["Wähler","Männer ab 25 Jahren"]]},
        f:{q:"Wer durfte im Kaiserreich den Reichstag wählen?",a:["Männer ab 25 Jahren","Alle ab 16","Nur der Adel"],e:"Frauen durften erst ab 1918/19 wählen.",w:["Wählen ab 16 gibt es heute in manchen Ländern – im Kaiserreich nicht.","Der Reichstag wurde von Männern aller Stände gewählt, nicht nur vom Adel."]} },
      { t:"Imperialismus", ernst:true,
        z:"ca. 1880–1914",
        bp:"3.2.6",
        figur:"forscherin",
        rolle:"Historikerin aus Windhoek",
        hallo:"In Namibia erinnern wir uns bis heute an den Völkermord. Viele Nachfahren der Opfer fordern eine echte Entschuldigung und Wiedergutmachung.",
        einfach:"Europäische Länder eroberten Gebiete in Afrika und Asien. Diese Gebiete heißen Kolonien. Auch Deutschland hatte Kolonien. In Namibia ermordeten deutsche Truppen viele Herero und Nama.",
        txt:[
          "Europäische Staaten teilten fast ganz Afrika und große Teile Asiens unter sich auf. Auf der Berliner Konferenz 1884/85 wurden Grenzen am Tisch gezogen – ohne die Menschen vor Ort zu fragen. Begründet wurde das mit Rassismus: Europäer hielten sich für „höherwertig“.",
          "Auch Deutschland hatte Kolonien, z. B. Deutsch-Südwestafrika (heute Namibia). Dort verübten deutsche Truppen 1904–1908 einen Völkermord an den Herero und Nama."],
        mehr:[
          "Deutschland erwarb ab 1884 Kolonien in Afrika (Deutsch-Südwestafrika, Kamerun, Togo, Deutsch-Ostafrika) und im Pazifik. Die einheimische Bevölkerung verlor Land und Vieh und musste Zwangsarbeit leisten.",
          "Als sich die Herero 1904 wehrten, befahl General von Trotha ihre Vernichtung: Viele wurden in die Wüste getrieben und verdursteten, Überlebende kamen in Lager. Schätzungen zufolge starben bis zu 80 Prozent der Herero und etwa die Hälfte der Nama. Auch in Deutsch-Ostafrika forderte die Niederschlagung des Maji-Maji-Aufstands (1905–1907) sehr viele Opfer."],
        merke:"Imperialismus = Streben nach Weltherrschaft durch Kolonien – mit Ausbeutung und Gewalt.",
        aufgabe:{typ:"nachdenken",auftrag:"Die Bundesregierung hat die Verbrechen an den Herero und Nama 2021 als Völkermord anerkannt. Viele Nachfahren fordern bis heute eine direkte Beteiligung an Gesprächen und Wiedergutmachung.",frage:"Warum ist es wichtig, dass ein Staat Verantwortung für Verbrechen in seiner Vergangenheit übernimmt?"},
        f:{q:"Was geschah 1904–1908 in Deutsch-Südwestafrika?",a:["Ein Völkermord an Herero und Nama","Die Gründung der EU","Die Erfindung der Eisenbahn"],e:"Deutschland hat dies 2021 als Völkermord anerkannt.",w:["Die EU wurde erst 1993 gegründet.","Die Eisenbahn wurde Anfang des 19. Jahrhunderts erfunden."]} },
      { t:"Der Erste Weltkrieg",
        z:"1914–1918",
        bp:"3.2.6",
        figur:"soldat14",
        rolle:"Soldat an der Westfront",
        hallo:"Im Schützengraben steht das Wasser knöcheltief. Seit Wochen haben wir keinen Meter Boden gewonnen.",
        einfach:"1914 begann der Erste Weltkrieg. Er dauerte bis 1918. Soldaten kämpften jahrelang in Schützengräben. Etwa 17 Millionen Menschen starben. Deutschland verlor den Krieg.",
        txt:[
          "Die Großmächte rüsteten auf und bildeten Bündnisse. Am 28. Juni 1914 wurde der österreichische Thronfolger in Sarajevo ermordet. Durch die Bündnisse wurde daraus ein Weltkrieg.",
          "An der Westfront erstarrte der Krieg in Schützengräben (z. B. Verdun 1916). Neue Waffen wie Maschinengewehre, Giftgas und Panzer forderten Millionen Opfer – etwa 17 Millionen Tote. 1917 kam es in Russland zur Oktoberrevolution, und die USA traten in den Krieg ein. Am 11. November 1918 endete der Krieg mit einem Waffenstillstand."],
        mehr:[
          "Viele zogen 1914 begeistert in den Krieg und glaubten, er sei bis Weihnachten vorbei. In der Schlacht um Verdun (1916) starben in zehn Monaten rund 300.000 Soldaten. Zu Hause herrschte Hunger: Im „Steckrübenwinter“ 1916/17 fehlten Kartoffeln und Brot.",
          "Frauen arbeiteten in Fabriken, auch in der Rüstungsindustrie. Im November 1918 meuterten Matrosen in Kiel; die Revolution breitete sich aus, und Kaiser Wilhelm II. floh in die Niederlande."],
        merke:"Der Erste Weltkrieg gilt als „Urkatastrophe des 20. Jahrhunderts“.",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Ereignisse des Ersten Weltkriegs.",items:["Attentat von Sarajevo (28.6.1914)","Kriegsbeginn (August 1914)","Schlacht um Verdun (1916)","Kriegseintritt der USA (1917)","Waffenstillstand (11.11.1918)"]},
        f:{q:"Welches Ereignis löste den Ersten Weltkrieg aus?",a:["Das Attentat von Sarajevo 1914","Der Sturm auf die Bastille","Der Mauerfall"],e:"Die Ermordung von Franz Ferdinand am 28. Juni 1914.",w:["Der Sturm auf die Bastille war 1789.","Die Mauer fiel 1989."]} }
    ] }
  ]
});
