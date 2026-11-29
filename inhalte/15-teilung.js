/* Level 15: Geteiltes Deutschland & Kalter Krieg
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"teilung", name:"Geteiltes Deutschland & Kalter Krieg", kurz:"Teilung", zeit:"1945 bis 1990",
  farbe:"#4a6fa5", bild:"mauer", welt:"teilung", bp:"3.2.9 / 3.3.1",
  bauteil:"Satellitenantenne",
  fund:{name:"Stück der Berliner Mauer",art:"Sachquelle",text:"Nach dem 9. November 1989 schlugen Menschen mit Hammer und Meißel Stücke aus der Mauer – „Mauerspechte“ nannte man sie. Die bunte Seite war die Westseite; im Osten durfte niemand an die Mauer."},
  minispiel:{typ:"sortieren",titel:"BRD oder DDR?",text:"Wohin gehört das?",kategorien:["Bundesrepublik","DDR"],items:[["Soziale Marktwirtschaft",0],["Planwirtschaft",1],["Stasi",1],["Freie Wahlen",0],["Hauptstadt Bonn",0],["SED",1],["Mitglied der NATO",0],["Mitglied im Warschauer Pakt",1],["Trabant",1],["VW Käfer",0]]},
  beginn:{ ereignis:"Kriegsende und Besatzung (1945)", grund:"Die Siegermächte teilen Deutschland in vier Besatzungszonen. Die USA und die Sowjetunion werden zu Gegnern – die Welt teilt sich in Ost und West." },
  ende:{ ereignis:"Deutsche Wiedervereinigung (3. Oktober 1990)", grund:"Eine friedliche Revolution in der DDR bringt die Mauer zu Fall. Die DDR tritt der Bundesrepublik bei, der Kalte Krieg endet." },
  zeitstrahl:[[1945, "1945", "Vier Besatzungszonen"], [1948, "1948/49", "Berliner Luftbrücke"], [1949, "1949", "Gründung von BRD und DDR"], [1952, "1952", "Gründung Baden-Württembergs"], [1961, "1961", "Bau der Berliner Mauer"], [1989, "1989", "Mauerfall"], [1990, "1990", "Wiedervereinigung"]],
  stunden:[
  { nr:1, titel:"Nachkriegszeit und Kalter Krieg",
    ziel:"Ich kann die Lage nach 1945, den Kalten Krieg und die Gründung von BRD, DDR und Baden-Württemberg erklären.",
    stationen:[
      { t:"Deutschland nach dem Krieg",
        z:"1945–1949",
        bp:"3.2.9",
        figur:"truemmerfrau",
        rolle:"Trümmerfrau",
        hallo:"Stein für Stein klopfen wir den Mörtel ab. Aus den Ziegeln werden neue Häuser.",
        einfach:"Nach dem Krieg war Deutschland zerstört. Die Siegermächte teilten es in vier Zonen. Millionen Menschen mussten ihre Heimat verlassen. Es gab wenig zu essen.",
        txt:[
          "Viele Städte lagen in Trümmern. Frauen räumten Schutt weg („Trümmerfrauen“). Rund 12 bis 14 Millionen Deutsche flohen aus den Ostgebieten oder wurden vertrieben.",
          "Die Siegermächte USA, Sowjetunion, Großbritannien und Frankreich teilten Deutschland in vier Besatzungszonen. In den Nürnberger Prozessen wurden Hauptkriegsverbrecher verurteilt."],
        mehr:[
          "In vielen Städten war mehr als die Hälfte der Wohnungen zerstört. Lebensmittel gab es nur auf Marken; im Hungerwinter 1946/47 erfroren und verhungerten Menschen. Millionen Flüchtlinge und Vertriebene, etwa aus Schlesien, Ostpreußen und dem Sudetenland, mussten aufgenommen werden – über eine Million kamen in den Südwesten.",
          "Im Nürnberger Prozess (1945/46) wurden führende Nationalsozialisten angeklagt; zwölf wurden zum Tode verurteilt."],
        aufgabe:{typ:"zuordnen",auftrag:"Welche Siegermacht besetzte welche Zone?",links:"Siegermacht",rechts:"Zone",paare:[["USA","Süden, u. a. Nord-Württemberg und Nord-Baden"],["Frankreich","Südwesten, u. a. Südbaden und Württemberg-Hohenzollern"],["Großbritannien","Nordwesten"],["Sowjetunion","Osten"]]},
        f:{q:"In wie viele Besatzungszonen wurde Deutschland geteilt?",a:["Vier","Zwei","Zehn"],e:"USA, Sowjetunion, Großbritannien, Frankreich.",w:["Es waren vier Siegermächte – also vier Zonen.","Zehn Zonen gab es nicht."]} },
      { t:"Der Kalte Krieg",
        z:"1947–1990",
        bp:"3.2.9",
        figur:"pilot",
        rolle:"Pilot der Luftbrücke",
        hallo:"Alle paar Minuten landet ein Flugzeug in Berlin-Tempelhof. Die Kinder nennen uns „Rosinenbomber“, weil wir Süßigkeiten abwerfen.",
        einfach:"Nach dem Krieg standen sich die USA und die Sowjetunion feindlich gegenüber. Sie führten keinen direkten Krieg, aber sie rüsteten auf. Das nennt man Kalten Krieg.",
        txt:[
          "Die USA (Demokratie, Marktwirtschaft) und die Sowjetunion (kommunistische Diktatur, Planwirtschaft) wurden Gegner. Sie kämpften nicht direkt gegeneinander, sondern rüsteten mit Atomwaffen auf – darum „Kalter“ Krieg.",
          "Es entstanden Bündnisse: die NATO im Westen (1949) und der Warschauer Pakt im Osten (1955). 1948/49 blockierte die Sowjetunion West-Berlin – die Westmächte versorgten die Stadt mit der Luftbrücke."],
        mehr:[
          "Von Juni 1948 bis Mai 1949 versorgten amerikanische und britische Flugzeuge West-Berlin mit Lebensmitteln, Kohle und Medikamenten – mit über 270.000 Flügen.",
          "In der Kubakrise 1962 stand die Welt kurz vor einem Atomkrieg. Der Kalte Krieg wurde auch in Stellvertreterkriegen ausgetragen, etwa in Korea (1950–1953) und Vietnam, und im Weltall: 1957 startete der sowjetische Satellit Sputnik, 1969 landeten US-Astronauten auf dem Mond."],
        begriffe:[["Planwirtschaft", "der Staat plant die Wirtschaft"], ["Marktwirtschaft", "Angebot und Nachfrage bestimmen"]],
        aufgabe:{typ:"zuordnen",auftrag:"Ost oder West? Ordne zu.",links:"Merkmal",rechts:"Block",paare:[["NATO","Westen (USA)"],["Warschauer Pakt","Osten (Sowjetunion)"],["Marktwirtschaft und freie Wahlen","Westen: System"],["Planwirtschaft und Einparteienherrschaft","Osten: System"]]},
        f:{q:"Warum spricht man vom „Kalten“ Krieg?",a:["Die Supermächte kämpften nicht direkt gegeneinander","Er fand nur im Winter statt","Er spielte am Nordpol"],e:"Es war ein Konflikt ohne direkten Krieg zwischen USA und UdSSR.",w:["„Kalt“ meint: kein direkter Krieg – mit dem Winter hat es nichts zu tun.","Der Kalte Krieg betraf die ganze Welt, nicht nur den Nordpol."]} },
      { t:"Zwei deutsche Staaten – und Baden-Württemberg",
        z:"1949 / 1952",
        bp:"3.2.9 + Landeskunde",
        figur:"reporter",
        rolle:"Rundfunkreporter",
        hallo:"9. Dezember 1951: Volksabstimmung über den Südweststaat! In Württemberg und Nordbaden sind viele dafür, in Südbaden sind viele dagegen.",
        einfach:"1949 entstanden zwei deutsche Staaten: im Westen die Bundesrepublik, im Osten die DDR. 1952 wurde das Bundesland Baden-Württemberg gegründet.",
        txt:[
          "1949 entstanden zwei Staaten: im Westen die Bundesrepublik Deutschland mit dem Grundgesetz (23. Mai 1949), im Osten die Deutsche Demokratische Republik (DDR, 7. Oktober 1949).",
          "1952 schlossen sich Württemberg-Baden, Baden und Württemberg-Hohenzollern nach einer Volksabstimmung zum Bundesland Baden-Württemberg zusammen."],
        mehr:[
          "Nach dem Krieg teilten die USA und Frankreich den Südwesten entlang der Autobahn Karlsruhe–Ulm. So entstanden drei Länder: Württemberg-Baden (USA, Hauptstadt Stuttgart), Baden (Frankreich, Hauptstadt Freiburg) und Württemberg-Hohenzollern (Frankreich, Hauptstadt Tübingen).",
          "Insgesamt stimmte eine Mehrheit für den Zusammenschluss. Am 25. April 1952 wurde Baden-Württemberg gegründet; erster Ministerpräsident war Reinhold Maier. Das Grundgesetz war als vorläufige Verfassung gedacht und gilt seit 1990 für ganz Deutschland."],
        wusst:"Deine Region gehörte bis 1952 zu Württemberg-Hohenzollern.",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Gründungsdaten.",items:["Ende des Krieges (8. Mai 1945)","Grundgesetz – Gründung der Bundesrepublik (23. Mai 1949)","Gründung der DDR (7. Oktober 1949)","Volksabstimmung im Südwesten (Dezember 1951)","Gründung Baden-Württembergs (25. April 1952)"]},
        f:{q:"Wann wurde Baden-Württemberg gegründet?",a:["1952","1871","1990"],e:"Am 25. April 1952.",w:["1871 wurde das Deutsche Kaiserreich gegründet.","1990 kam die Deutsche Einheit – Baden-Württemberg gab es schon."]} }
    ] },
  { nr:2, titel:"Leben in Ost und West",
    ziel:"Ich kann das Leben in BRD und DDR vergleichen und die Friedliche Revolution erklären.",
    stationen:[
      { t:"Bundesrepublik: Wirtschaftswunder",
        z:"1950er–1960er",
        bp:"3.2.9",
        figur:"gastarbeiter",
        rolle:"Gastarbeiter aus Italien",
        hallo:"1956 bin ich nach Stuttgart gekommen. Ich wollte zwei Jahre bleiben – heute leben meine Enkel hier.",
        einfach:"In der Bundesrepublik ging es wirtschaftlich schnell bergauf. Es gab wieder Arbeit. Viele kauften Autos und Fernseher. Gastarbeiter aus anderen Ländern halfen beim Aufbau.",
        txt:[
          "Mit der Sozialen Marktwirtschaft (Ludwig Erhard) und Hilfe aus den USA (Marshallplan) ging es schnell aufwärts – das „Wirtschaftswunder“. Viele konnten sich Kühlschrank, Fernseher und Auto leisten.",
          "Ab 1955 kamen Gastarbeiter aus Italien, später aus Spanien, Griechenland, der Türkei und anderen Ländern. Die Bundesrepublik band sich an den Westen (NATO, Europäische Gemeinschaft)."],
        mehr:[
          "Mit der Währungsreform am 20. Juni 1948 wurde im Westen die D-Mark eingeführt; über Nacht waren die Schaufenster wieder voll. Der Marshallplan der USA half beim Wiederaufbau.",
          "1955 schloss die Bundesrepublik das erste Anwerbeabkommen mit Italien, später unter anderem mit Spanien, Griechenland, der Türkei (1961) und Jugoslawien. Viele „Gastarbeiter“ arbeiteten in der Industrie, etwa bei Autoherstellern in Baden-Württemberg, blieben und holten ihre Familien nach."],
        aufgabe:{typ:"ursache",auftrag:"Warum kam es zum Wirtschaftswunder?",links:"Ursache",rechts:"Folge",paare:[["Währungsreform 1948 (D-Mark)","Waren tauchen wieder in den Läden auf"],["Marshallplan","Kredite und Hilfe für den Wiederaufbau"],["Soziale Marktwirtschaft","Wettbewerb und sozialer Ausgleich"],["Arbeitskräftemangel","Gastarbeiter kommen ab 1955 in die Bundesrepublik"]]},
        f:{q:"Was nennt man „Wirtschaftswunder“?",a:["Den schnellen wirtschaftlichen Aufschwung nach dem Krieg","Die Inflation von 1923","Die Industrialisierung in England"],e:"1950er Jahre in der Bundesrepublik.",w:["1923 verlor das Geld seinen Wert – das Gegenteil eines Wunders.","Die Industrialisierung in England war im 18./19. Jahrhundert."]} },
      { t:"DDR: Leben in der Diktatur",
        z:"1949–1989",
        bp:"3.2.9",
        figur:"ddr_jugend",
        rolle:"Jugendliche aus Leipzig",
        hallo:"Bei uns gibt es keine Arbeitslosen – aber auch keine freien Wahlen. Und auf ein Auto warten meine Eltern seit über zehn Jahren.",
        einfach:"Die DDR war eine Diktatur. Eine Partei, die SED, bestimmte alles. Die Stasi überwachte die Menschen. 1961 baute die DDR eine Mauer, damit niemand in den Westen fliehen konnte.",
        txt:[
          "In der DDR bestimmte die SED (Partei). Freie Wahlen, Pressefreiheit und Reisefreiheit gab es nicht. Die Staatssicherheit (Stasi) überwachte die Menschen. Am 17. Juni 1953 schlugen sowjetische Panzer einen Volksaufstand nieder.",
          "Weil Millionen in den Westen flohen, baute die DDR am 13. August 1961 die Berliner Mauer. An der Grenze galt ein Schießbefehl – über 100 Menschen starben allein an der Berliner Mauer."],
        mehr:[
          "Die Stasi hatte zuletzt über 90.000 hauptamtliche und rund 190.000 inoffizielle Mitarbeiter, die Freunde, Kollegen und sogar Familienmitglieder bespitzelten. Am 17. Juni 1953 protestierten rund eine Million Menschen gegen höhere Arbeitsnormen und für freie Wahlen.",
          "Die Mauer um West-Berlin war 155 Kilometer lang; mindestens 140 Menschen starben an ihr. Wer einen Ausreiseantrag stellte, musste mit Nachteilen in Schule und Beruf rechnen."],
        merke:"Mauerbau 13. August 1961 – die DDR sperrte ihre eigenen Bürger ein.",
        aufgabe:{typ:"perspektive",auftrag:"Zwei Menschen aus der DDR in den 1980er-Jahren.",sichten:[["Erzieherin","Ich hatte immer eine Arbeit, die Miete war billig und mein Kind hatte einen Krippenplatz."],["Pfarrer in einer Oppositionsgruppe","Die Stasi hört unsere Gespräche ab. Wir dürfen nicht frei reisen, nicht frei wählen und nicht frei sagen, was wir denken."]],frage:"Warum war die DDR trotz sicherer Arbeitsplätze eine Diktatur? Begründe dein Urteil."},
        f:{q:"Warum baute die DDR 1961 die Mauer?",a:["Um die Flucht der eigenen Bürger in den Westen zu stoppen","Zum Schutz vor Hochwasser","Weil der Westen es verlangte"],e:"Bis 1961 flohen rund 3 Millionen Menschen.",w:["Hochwasserschutz war nicht der Grund.","Der Westen verlangte das Gegenteil – er protestierte gegen die Mauer."]} },
      { t:"Friedliche Revolution und Einheit",
        z:"1989/90",
        bp:"3.2.9",
        figur:"ddr_jugend",
        rolle:"Demonstrant in Leipzig",
        hallo:"9. Oktober 1989: Wir sind 70.000 Menschen in Leipzig, mit Kerzen in den Händen. Keine Gewalt!",
        einfach:"1989 demonstrierten viele Menschen in der DDR friedlich für Freiheit. Am 9. November 1989 fiel die Mauer. Am 3. Oktober 1990 wurde Deutschland wieder ein Land.",
        txt:[
          "In der Sowjetunion leitete Michail Gorbatschow Reformen ein. In der DDR gingen 1989 Hunderttausende auf die Straße, z. B. bei den Montagsdemonstrationen in Leipzig: „Wir sind das Volk!“",
          "Am 9. November 1989 öffnete sich die Mauer. Nach freien Wahlen in der DDR und dem Zwei-plus-Vier-Vertrag mit den Siegermächten wurde Deutschland am 3. Oktober 1990 wiedervereinigt."],
        mehr:[
          "Im Sommer 1989 flohen Tausende DDR-Bürger über Ungarn, das seinen Grenzzaun geöffnet hatte, oder in die westdeutsche Botschaft in Prag. Die Montagsdemonstrationen begannen mit Friedensgebeten in der Leipziger Nikolaikirche.",
          "Am 9. November 1989 verkündete SED-Politiker Günter Schabowski in einer Pressekonferenz versehentlich, die neue Reiseregelung gelte „ab sofort“. Noch in der Nacht öffneten Grenzer am Übergang Bornholmer Straße die Schranken. Am 18. März 1990 fanden die ersten freien Wahlen zur Volkskammer statt."],
        merke:"9. November 1989: Mauerfall. 3. Oktober 1990: Tag der Deutschen Einheit.",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Ereignisse – das früheste zuerst.",items:["Bau der Berliner Mauer (1961)","Montagsdemonstrationen in Leipzig (Herbst 1989)","Fall der Mauer (9. November 1989)","Erste freie Volkskammerwahl (März 1990)","Tag der Deutschen Einheit (3. Oktober 1990)"]},
        f:{q:"Was riefen die Demonstranten in Leipzig?",a:["„Wir sind das Volk!“","„Brot und Spiele!“","„Der Staat bin ich!“"],e:"Sie forderten Demokratie und Freiheit.",w:["„Brot und Spiele“ stammt aus dem alten Rom.","„Der Staat bin ich“ wird Ludwig XIV. zugeschrieben."]} }
    ] },
  { nr:3, titel:"Dekolonisierung",
    ziel:"Ich kann erklären, wie Kolonien nach 1945 unabhängig wurden und welche Folgen das bis heute hat.",
    stationen:[
      { t:"Dekolonisierung",
        z:"ab 1945",
        bp:"3.3.1",
        figur:"studentin",
        rolle:"Studentin aus Ghana",
        hallo:"Ghana wurde 1957 als eine der ersten Kolonien südlich der Sahara unabhängig. Meine Großeltern haben die ganze Nacht gefeiert!",
        einfach:"Nach dem Zweiten Weltkrieg wurden viele Kolonien in Afrika und Asien unabhängig. Das nennt man Dekolonisierung. Indien wurde 1947 unabhängig. Viele Länder kämpften lange für ihre Freiheit.",
        txt:[
          "Nach dem Krieg wurden die Kolonien unabhängig. Indien erkämpfte 1947 mit gewaltfreiem Widerstand unter Mahatma Gandhi seine Unabhängigkeit. 1960 wurden allein 17 afrikanische Staaten unabhängig („Afrikanisches Jahr“).",
          "Viele Probleme reichen bis heute: Grenzen, die Kolonialmächte willkürlich gezogen hatten, führten zu Konflikten. Wirtschaftliche Abhängigkeit und Armut blieben in vielen Ländern."],
        mehr:[
          "Viele Kolonien wurden durch Verhandlungen unabhängig, andere erst nach langen, blutigen Kriegen – etwa Algerien gegen Frankreich (1954–1962). Indien wurde 1947 geteilt: in Indien und das muslimisch geprägte Pakistan; bei Flucht und Gewalt starben Hunderttausende.",
          "Im Kalten Krieg versuchten die USA und die Sowjetunion, die neuen Staaten auf ihre Seite zu ziehen. Viele schlossen sich deshalb der Bewegung der Blockfreien Staaten an."],
        begriffe:[["Dekolonisierung", "Kolonien werden unabhängig"]],
        aufgabe:{typ:"quelle",auftrag:"Lies einen Gedanken Mahatma Gandhis (sinngemäß).",quelle:"Gewaltlosigkeit ist die größte Kraft, die die Menschheit besitzt. Sie ist stärker als die stärkste Waffe der Zerstörung.",herkunft:"Mahatma Gandhi, indischer Unabhängigkeitskämpfer (sinngemäß übersetzt)",fragen:[{q:"Wie wollte Gandhi die Unabhängigkeit Indiens erreichen?",a:["Ohne Gewalt, durch Boykott und friedlichen Protest","Durch einen großen Krieg","Durch Verhandlungen über Kolonien in Afrika"],e:"Ein Beispiel ist der Salzmarsch 1930."},{q:"Was folgte 1947?",a:["Indien wurde unabhängig","Indien wurde eine britische Kolonie","Indien trat der EU bei"],e:"Gleichzeitig wurde das Land in Indien und Pakistan geteilt."}]},
        f:{q:"Wie erreichte Indien 1947 die Unabhängigkeit?",a:["Vor allem durch gewaltfreien Widerstand unter Gandhi","Durch einen Atomkrieg","Durch den Bau einer Mauer"],e:"Gandhis gewaltfreier Widerstand.",w:["Atomwaffen spielten bei Indiens Unabhängigkeit keine Rolle.","Mit einer Mauer hat das nichts zu tun – Gandhi setzte auf Gewaltlosigkeit."]} }
    ] }
  ]
});
