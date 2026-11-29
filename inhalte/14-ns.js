/* Level 14: NS-Diktatur & Zweiter Weltkrieg
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"ns", name:"NS-Diktatur & Zweiter Weltkrieg", kurz:"NS-Zeit", zeit:"1933 bis 1945",
  farbe:"#3d3d3d", bild:"gedenken", welt:"gedenken", bp:"3.2.8",
  gedenken:true,
  fund:{name:"Lebensmittelkarte",art:"Sachquelle",text:"Ab 1939 bekam man Lebensmittel nur noch mit Karten zugeteilt. Jüdinnen und Juden erhielten deutlich weniger und durften nur zu bestimmten Zeiten einkaufen. Auch der Alltag wurde zum Mittel der Ausgrenzung."},
  beginn:{ ereignis:"Hitler wird Reichskanzler (30. Januar 1933)", grund:"Die Nationalsozialisten zerstören in wenigen Monaten die Demokratie und errichten eine Diktatur." },
  ende:{ ereignis:"Bedingungslose Kapitulation (8. Mai 1945)", grund:"Die Alliierten besiegen das nationalsozialistische Deutschland. Der 8. Mai ist der Tag der Befreiung vom Nationalsozialismus." },
  zeitstrahl:[[1933, "1933", "Ermächtigungsgesetz"], [1935, "1935", "Nürnberger Gesetze"], [1938, "1938", "Novemberpogrom"], [1939, "1939", "Überfall auf Polen"], [1944, "1944", "Attentat vom 20. Juli"], [1945, "8.5.1945", "Kriegsende in Europa"]],
  stunden:[
  { nr:1, titel:"Der Weg in die Diktatur",
    ziel:"Ich kann erklären, wie die Nationalsozialisten die Demokratie zerstörten und den Alltag kontrollierten.",
    stationen:[
      { t:"Die Ideologie der Nationalsozialisten",
        z:"ab 1920",
        bp:"3.2.8",
        figur:"zeitzeugin",
        rolle:"Zeitzeugin (heute)",
        hallo:"Ich war damals ein Kind. In der Schule lernten wir, manche Menschen seien weniger wert. Das war eine Lüge – mit tödlichen Folgen.",
        einfach:"Die Nationalsozialisten glaubten, manche Menschen seien mehr wert als andere. Sie hassten Jüdinnen und Juden. Ein Führer sollte alles bestimmen. Sie wollten Krieg führen.",
        txt:[
          "Die Nationalsozialisten teilten Menschen in angeblich „höher-“ und „minderwertige Rassen“ ein. Im Zentrum stand ein radikaler Antisemitismus. Alle Deutschen sollten eine „Volksgemeinschaft“ bilden – wer nicht dazugehören sollte, wurde ausgegrenzt.",
          "Es galt das Führerprinzip: Hitler bestimmte alles. Ein Ziel war „Lebensraum im Osten“ – also Krieg."],
        mehr:[
          "Die Nationalsozialisten behaupteten, Menschen ließen sich in „Rassen“ mit unterschiedlichem Wert einteilen – das ist wissenschaftlich falsch. Juden wurden als Feinde dargestellt und für alle Probleme verantwortlich gemacht. Hitlers Buch „Mein Kampf“ (1925) enthielt diese Gedanken bereits.",
          "Die „Volksgemeinschaft“ versprach Zusammenhalt, schloss aber alle aus, die nicht dazugehören sollten. Wer widersprach, riskierte Verfolgung."],
        merke:"Rassismus, Antisemitismus, Führerprinzip und Krieg waren Kern der NS-Ideologie.",
        aufgabe:{typ:"zuordnen",auftrag:"Was bedeuteten die Begriffe der NS-Ideologie – und warum waren sie gefährlich?",links:"Begriff",rechts:"Bedeutung",paare:[["Rassismus","Einteilung von Menschen in angeblich höher- und minderwertige „Rassen“"],["Antisemitismus","Hass auf Jüdinnen und Juden"],["„Volksgemeinschaft“","wer nicht dazugehören sollte, wurde ausgegrenzt"],["Führerprinzip","einer befiehlt, alle gehorchen"]]},
        f:{q:"Was bedeutete das „Führerprinzip“?",a:["Einer bestimmt, alle anderen gehorchen","Alle stimmen gemeinsam ab","Das Parlament wählt den Führer jedes Jahr neu"],e:"Keine Demokratie, keine Mitbestimmung.",w:["Gemeinsam abstimmen ist Demokratie – das lehnten die Nationalsozialisten ab.","Wahlen eines Führers gab es nicht – Hitler blieb bis zum Tod."]} },
      { t:"Der Weg in die Diktatur",
        z:"1933/34",
        bp:"3.2.8",
        figur:"abgeordneter",
        rolle:"SPD-Abgeordneter",
        hallo:"„Freiheit und Leben kann man uns nehmen, die Ehre nicht“ – das sagte unser Vorsitzender Otto Wels im Reichstag.",
        einfach:"1933 wurde Hitler Reichskanzler. In wenigen Monaten zerstörten die Nationalsozialisten die Demokratie. Andere Parteien wurden verboten. Gegner kamen ins Gefängnis oder ins KZ.",
        txt:[
          "Nach dem Reichstagsbrand (Februar 1933) wurden Grundrechte außer Kraft gesetzt. Mit dem Ermächtigungsgesetz (März 1933) konnte die Regierung ohne Parlament Gesetze erlassen.",
          "Parteien und Gewerkschaften wurden verboten, Länder, Presse und Vereine „gleichgeschaltet“. Gegner kamen in Konzentrationslager. Nach Hindenburgs Tod 1934 war Hitler „Führer und Reichskanzler“."],
        mehr:[
          "Nach dem Reichstagsbrand am 27. Februar 1933 setzte eine Notverordnung Grundrechte wie Meinungs- und Versammlungsfreiheit außer Kraft. Kommunisten und Sozialdemokraten wurden verhaftet. Beim Ermächtigungsgesetz am 23. März 1933 stimmte nur die SPD dagegen; die KPD-Abgeordneten waren bereits verhaftet oder geflohen.",
          "Eines der ersten Konzentrationslager in Württemberg entstand im März 1933 auf dem Heuberg bei Stetten am kalten Markt – ganz in der Nähe der Zollernalb."],
        begriffe:[["Gleichschaltung", "alles wird unter NS-Kontrolle gebracht"], ["KZ", "Konzentrationslager"]],
        aufgabe:{typ:"quelle",auftrag:"Lies den ersten Artikel des „Ermächtigungsgesetzes“.",quelle:"Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren auch durch die Reichsregierung beschlossen werden.",herkunft:"Gesetz zur Behebung der Not von Volk und Reich, Artikel 1, 24. März 1933",fragen:[{q:"Was bedeutet dieser Artikel?",a:["Die Regierung kann Gesetze ohne den Reichstag beschließen","Der Reichstag bekommt mehr Rechte","Nur das Volk darf Gesetze beschließen"],e:"Hitlers Regierung konnte nun allein Gesetze erlassen."},{q:"Warum bedeutete das Gesetz das Ende der Gewaltenteilung?",a:["Gesetze machen und ausführen lag nun in einer Hand","Weil die Gerichte abgeschafft wurden","Weil es keine Regierung mehr gab"],e:"Legislative und Exekutive waren nicht mehr getrennt – die Demokratie war beseitigt."}]},
        f:{q:"Was ermöglichte das Ermächtigungsgesetz?",a:["Gesetze ohne das Parlament zu erlassen","Freie Wahlen","Die Gründung von Parteien"],e:"Damit schaltete sich der Reichstag selbst aus.",w:["Freie Wahlen wurden abgeschafft.","Andere Parteien wurden verboten."]} },
      { t:"Jugend und Propaganda",
        z:"1933–1945",
        bp:"3.2.8",
        figur:"zeitzeuge",
        rolle:"Zeitzeuge, damals 12 Jahre alt",
        hallo:"Am Anfang fand ich die Hitlerjugend toll: Zeltlager, Lieder, Abenteuer. Später ging es nur noch ums Marschieren und Gehorchen.",
        einfach:"Kinder und Jugendliche sollten in die Hitlerjugend oder den Bund Deutscher Mädel. Zeitungen, Radio und Filme verbreiteten nur die Meinung der Nationalsozialisten. Das nennt man Propaganda.",
        txt:[
          "Jungen mussten in die Hitlerjugend (HJ), Mädchen in den Bund Deutscher Mädel (BDM). Dort gab es Zeltlager und Sport – aber auch Drill und Ideologie. Jungen sollten Soldaten werden, Mädchen Mütter.",
          "Joseph Goebbels steuerte die Propaganda: Radio (der billige „Volksempfänger“), Zeitungen, Filme und Aufmärsche verbreiteten nur die Meinung der Partei."],
        mehr:[
          "Ab 1936 war die Hitlerjugend Staatsjugend, ab 1939 war der Dienst Pflicht. Jüdische Kinder durften ab November 1938 keine öffentlichen Schulen mehr besuchen. Am 10. Mai 1933 wurden in vielen Städten Bücher unerwünschter Autoren öffentlich verbrannt.",
          "Propaganda war überall: im Radio, in den Wochenschauen im Kino, auf Plakaten und in Schulbüchern. Wer ab 1939 ausländische Sender hörte, konnte ins Zuchthaus kommen."],
        aufgabe:{typ:"quelle",auftrag:"Untersuche die Propaganda (Beschreibung eines typischen Plakats).",quelle:"Ein Plakat der Hitlerjugend um 1936: Ein blonder Junge in Uniform blickt entschlossen in die Ferne, hinter ihm eine Fahne. Darunter steht: „Jugend dient dem Führer – Alle Zehnjährigen in die HJ“.",herkunft:"Beschreibung eines Werbeplakats der Hitlerjugend, um 1936",fragen:[{q:"Was will das Plakat erreichen?",a:["Alle Kinder sollen in die HJ und Hitler gehorchen","Kinder sollen über Politik frei diskutieren","Es wirbt für Urlaub"],e:"Propaganda will beeinflussen, nicht informieren."},{q:"Welches Ideal zeigt das Bild?",a:["Ein Junge als künftiger Soldat, der gehorcht","Ein Junge, der Bücher aller Meinungen liest","Ein Junge, der mit Kindern aus aller Welt spielt"],e:"Jungen sollten zu Soldaten erzogen werden."}]},
        f:{q:"Wozu diente die Propaganda?",a:["Die Menschen sollten nur die Meinung der Partei hören und glauben","Sie informierte neutral","Sie kritisierte Hitler"],e:"Propaganda = gezielte Beeinflussung.",w:["Neutral war die Propaganda nie – sie verbreitete nur die Meinung der Partei.","Kritik an Hitler war verboten und wurde bestraft."]} }
    ] },
  { nr:2, titel:"Verfolgung, Krieg und Widerstand",
    ziel:"Ich kann Verfolgung, Krieg und Holocaust beschreiben und Formen des Widerstands nennen.",
    stationen:[
      { t:"Ausgrenzung und Verfolgung",
        z:"1933–1945",
        bp:"3.2.8 + Landeskunde",
        figur:"zeitzeugin",
        rolle:"Überlebende",
        hallo:"Erst durften wir nicht mehr ins Schwimmbad, dann nicht mehr zur Schule. Am Ende wollten sie uns ermorden.",
        einfach:"Jüdinnen und Juden wurden Schritt für Schritt ausgegrenzt. Sie verloren ihre Arbeit und ihre Rechte. Im November 1938 wurden Synagogen angezündet. Auch Sinti und Roma und andere Gruppen wurden verfolgt.",
        txt:[
          "Schritt für Schritt wurden Jüdinnen und Juden entrechtet: Boykott jüdischer Geschäfte (1933), Nürnberger Gesetze (1935), Novemberpogrom (9./10. November 1938), bei dem Synagogen brannten.",
          "Verfolgt wurden auch Sinti und Roma, politische Gegner, Homosexuelle und Menschen mit Behinderungen. In Grafeneck auf der Schwäbischen Alb wurden 1940 über 10.000 Menschen mit Behinderungen ermordet. Heute ist dort eine Gedenkstätte."],
        mehr:[
          "Die Nürnberger Gesetze von 1935 nahmen Juden das Reichsbürgerrecht und verboten Ehen zwischen Juden und Nichtjuden. Beim Novemberpogrom 1938 wurden über 1.400 Synagogen und Betstuben zerstört, auch in Baden und Württemberg; Tausende jüdische Männer wurden in Konzentrationslager verschleppt.",
          "In Grafeneck wurden 1940 im Rahmen der „Aktion T4“ 10.654 Menschen mit Behinderungen und psychischen Erkrankungen ermordet. Heute erinnern in vielen Orten „Stolpersteine“ im Gehweg an Verfolgte, die dort wohnten."],
        merke:"Die Verfolgung begann mit Ausgrenzung im Alltag – und endete im Massenmord.",
        aufgabe:{typ:"reihenfolge",auftrag:"Die Entrechtung der Jüdinnen und Juden geschah Schritt für Schritt. Ordne.",items:["Boykott jüdischer Geschäfte (1. April 1933)","Nürnberger Gesetze (1935)","Novemberpogrom (9./10. November 1938)","Pflicht, den „Judenstern“ zu tragen (1941)","Deportationen in die Vernichtungslager (ab 1941/42)"]},
        f:{q:"Was geschah in der Nacht vom 9. auf den 10. November 1938?",a:["Synagogen brannten, Juden wurden angegriffen (Novemberpogrom)","Die Mauer fiel","Die Republik wurde ausgerufen"],e:"Der 9. November ist ein Schicksalstag der deutschen Geschichte.",w:["Die Mauer fiel am 9. November 1989.","Die Republik wurde am 9. November 1918 ausgerufen."]} },
      { t:"Der Zweite Weltkrieg",
        z:"1939–1945",
        bp:"3.2.8",
        figur:"zeitzeugin",
        rolle:"Zeitzeugin, damals 14 Jahre alt",
        hallo:"Wenn die Sirenen heulten, rannten wir in den Luftschutzkeller. Am Morgen danach standen ganze Straßen in Flammen.",
        einfach:"1939 überfiel Deutschland Polen. So begann der Zweite Weltkrieg. Über 60 Millionen Menschen starben. Am 8. Mai 1945 endete der Krieg in Europa.",
        txt:[
          "Mit dem Überfall auf Polen am 1. September 1939 begann Deutschland den Zweiten Weltkrieg. 1941 griff es die Sowjetunion an – einen Vernichtungskrieg gegen die Bevölkerung.",
          "Nach der Niederlage bei Stalingrad (1942/43) wendete sich der Krieg. Die Alliierten landeten 1944 in der Normandie. Bombenangriffe zerstörten deutsche Städte. Über 60 Millionen Menschen starben weltweit."],
        mehr:[
          "Der Krieg gegen die Sowjetunion war als Vernichtungskrieg geplant: Millionen Zivilisten und Kriegsgefangene starben durch Hunger, Massenerschießungen und Gewalt. Die Sowjetunion verlor insgesamt rund 27 Millionen Menschen.",
          "Millionen Zwangsarbeiterinnen und Zwangsarbeiter wurden nach Deutschland verschleppt und mussten in Fabriken und auf Bauernhöfen arbeiten. Luftangriffe zerstörten auch Städte im Südwesten, etwa Stuttgart, Heilbronn und Pforzheim."],
        aufgabe:{typ:"zuordnen",auftrag:"Erster oder Zweiter Weltkrieg?",links:"Merkmal",rechts:"Krieg",paare:[["Beginn mit dem Überfall auf Polen 1939","Zweiter Weltkrieg"],["Anlass: Attentat von Sarajevo 1914","Erster Weltkrieg"],["Vernichtungskrieg gegen die Bevölkerung im Osten","Zweiter Weltkrieg (Kriegsführung)"],["Stellungskrieg in Schützengräben","Erster Weltkrieg (Kriegsführung)"]]},
        f:{q:"Womit begann der Zweite Weltkrieg?",a:["Mit dem deutschen Überfall auf Polen 1939","Mit dem Attentat von Sarajevo","Mit dem Mauerbau"],e:"1. September 1939.",w:["Das Attentat von Sarajevo löste den Ersten Weltkrieg aus.","Die Mauer wurde 1961 gebaut."]} },
      { t:"Holocaust – die Shoah",
        z:"1941–1945",
        bp:"3.2.8",
        figur:"guide",
        rolle:"Guide in einer Gedenkstätte",
        hallo:"Hinter jeder Zahl steht ein Mensch mit Namen, Familie und Träumen. Darum erzählen wir hier ihre Geschichten.",
        einfach:"Die Nationalsozialisten ermordeten etwa sechs Millionen Jüdinnen und Juden aus ganz Europa. Das nennt man Holocaust oder Shoah. Viele wurden in Vernichtungslagern wie Auschwitz ermordet.",
        txt:[
          "Die Nationalsozialisten ermordeten rund 6 Millionen Jüdinnen und Juden aus ganz Europa. Auf der Wannseekonferenz 1942 organisierten sie den Völkermord. Menschen wurden in Vernichtungslager wie Auschwitz-Birkenau deportiert und dort getötet.",
          "Am 27. Januar 1945 befreite die Rote Armee Auschwitz. Dieser Tag ist heute Gedenktag für die Opfer des Nationalsozialismus."],
        mehr:[
          "Ab 1941 mussten Juden in Deutschland einen gelben Stern tragen. Ab Herbst 1941 wurden sie in den Osten deportiert – aus Württemberg ab Ende 1941 über das Sammellager auf dem Killesberg in Stuttgart. In Vernichtungslagern wie Auschwitz-Birkenau, Treblinka oder Sobibor wurden Menschen in Gaskammern ermordet.",
          "Auch Hunderttausende Sinti und Roma wurden ermordet. Das Tagebuch der Anne Frank erzählt, wie sich ein jüdisches Mädchen in Amsterdam verstecken musste; sie starb 1945 im Lager Bergen-Belsen."],
        merke:"Erinnern ist Verantwortung: „Nie wieder!“",
        aufgabe:{typ:"nachdenken",auftrag:"Am 27. Januar erinnern wir an die Opfer des Nationalsozialismus. In vielen Orten liegen Stolpersteine mit den Namen von Verfolgten.",frage:"Warum ist es wichtig, an einzelne Menschen mit ihrem Namen zu erinnern und nicht nur an Zahlen?"},
        f:{q:"Wofür steht der 27. Januar?",a:["Gedenktag für die Opfer des Nationalsozialismus (Befreiung von Auschwitz)","Tag der Deutschen Einheit","Beginn des Zweiten Weltkriegs"],e:"Befreiung von Auschwitz 1945.",w:["Der Tag der Deutschen Einheit ist der 3. Oktober.","Der Zweite Weltkrieg begann am 1. September 1939."]} },
      { t:"Widerstand – auch aus unserer Region",
        z:"1939–1944",
        bp:"3.2.8 + Landeskunde",
        figur:"guide",
        rolle:"Mitarbeiterin einer Gedenkstätte",
        hallo:"Widerstand hatte viele Formen: Flugblätter, das Verstecken von Verfolgten – oder ein Attentat.",
        einfach:"Einige Menschen wehrten sich gegen die Nationalsozialisten. Sophie Scholl und die Weiße Rose verteilten Flugblätter. Georg Elser aus Württemberg plante ein Attentat. Stauffenberg versuchte 1944, Hitler zu töten.",
        txt:[
          "Georg Elser aus Königsbronn versuchte am 8. November 1939 allein, Hitler mit einer Bombe zu töten. Die Geschwister Hans und Sophie Scholl (aufgewachsen u. a. in Forchtenberg und Ulm) verteilten mit der „Weißen Rose“ Flugblätter – sie wurden 1943 hingerichtet.",
          "Claus Schenk Graf von Stauffenberg verübte am 20. Juli 1944 ein Attentat auf Hitler, das scheiterte. Er verbrachte Teile seiner Jugend im Schloss Lautlingen (heute Albstadt) – dort erinnert eine Gedenkstätte an ihn."],
        mehr:[
          "Georg Elser arbeitete monatelang an seiner Bombe im Münchner Bürgerbräukeller. Hitler verließ den Saal 13 Minuten vor der Explosion. Elser wurde 1945 im KZ Dachau ermordet. Hans und Sophie Scholl wurden am 18. Februar 1943 beim Verteilen von Flugblättern in der Münchner Universität entdeckt und vier Tage später hingerichtet.",
          "Stauffenberg wurde nach dem gescheiterten Attentat noch in derselben Nacht in Berlin erschossen. Auch einfache Menschen leisteten Widerstand, indem sie Juden versteckten oder mit Lebensmitteln versorgten – man nennt sie „Stille Helden“."],
        aufgabe:{typ:"nachdenken",auftrag:"Sophie Scholl war 21 Jahre alt, als sie 1943 für Flugblätter gegen das NS-Regime hingerichtet wurde.",frage:"Was bedeutet Zivilcourage für dich heute – in der Schule, im Internet oder auf der Straße? Nenne ein Beispiel."},
        f:{q:"Wer verübte am 20. Juli 1944 ein Attentat auf Hitler?",a:["Claus von Stauffenberg","Georg Elser","Otto von Bismarck"],e:"Elsers Attentat war 1939.",w:["Georg Elser verübte schon am 8. November 1939 ein Attentat in München.","Bismarck lebte im 19. Jahrhundert."]} }
    ] }
  ]
});
