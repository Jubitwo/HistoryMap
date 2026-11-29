/* Level 9: Mittelalter
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"mittelalter", name:"Mittelalter", kurz:"Mittelalter", zeit:"ca. 500 bis 1500",
  farbe:"#6a4c93", bild:"burg", welt:"mittelalter", bp:"3.1.4 / 3.2.1",
  bauteil:"Kloster-Sanduhr",
  fund:{name:"Pilgerzeichen",art:"Sachquelle",text:"Pilger kauften an heiligen Orten kleine Abzeichen aus Zinn und nähten sie an Hut oder Mantel. Sie zeigten: Ich war in Santiago, Rom oder Aachen."},
  minispiel:{typ:"sortieren",titel:"Stände-Sortierer",text:"Wer im Mittelalter tat das?",kategorien:["Geistliche","Adel","Bauern"],items:[["betet im Kloster",0],["kämpft als Ritter",1],["pflügt das Feld",2],["schreibt Bücher ab",0],["wohnt auf der Burg",1],["leistet Frondienst",2],["predigt in der Kirche",0],["vergibt Land als Lehen",1],["gibt den Zehnten ab",2]]},
  beginn:{ ereignis:"Untergang Westroms (476)", grund:"Auf dem Gebiet des Weströmischen Reiches entstehen neue germanische Reiche, vor allem das Frankenreich. Das Christentum prägt das Leben." },
  ende:{ ereignis:"Buchdruck (um 1450), Entdeckung Amerikas (1492), Reformation (1517)", grund:"Neues Wissen verbreitet sich schnell, das Weltbild verändert sich und die Einheit der Kirche zerbricht. Eine neue Zeit beginnt: die Neuzeit." },
  zeitstrahl:[[476, "476", "Ende Westroms"], [622, "622", "Mohammed zieht nach Medina"], [800, "800", "Kaiserkrönung Karls des Großen"], [1077, "1077", "Gang nach Canossa"], [1096, "1096", "Erster Kreuzzug"], [1348, "1348", "Die Pest in Europa"]],
  stunden:[
  { nr:1, titel:"Neue Reiche, neue Religion",
    ziel:"Ich kann die Entstehung des Islam und die Bedeutung Karls des Großen erklären.",
    stationen:[
      { t:"Eine neue Religion: der Islam",
        z:"ab 622",
        bp:"3.1.4",
        figur:"gelehrter_isl",
        rolle:"Gelehrter aus Bagdad",
        hallo:"Im „Haus der Weisheit“ übersetzen wir griechische Bücher ins Arabische – Mathematik, Medizin, Sternkunde.",
        einfach:"Im Jahr 622 entstand auf der Arabischen Halbinsel eine neue Religion: der Islam. Der Prophet heißt Mohammed. Der Islam verbreitete sich schnell bis nach Spanien.",
        txt:[
          "Um 610 begann Mohammed in Mekka, den Glauben an den einen Gott (Allah) zu predigen. 622 zog er nach Medina – mit diesem Jahr beginnt die islamische Zeitrechnung.",
          "In kurzer Zeit breitete sich der Islam von Arabien bis Spanien aus. In Städten wie Bagdad und Córdoba blühten Wissenschaft, Medizin und Mathematik. Unsere „arabischen Ziffern“ und die Null kamen über diesen Weg nach Europa."],
        mehr:[
          "Die fünf Säulen des Islam sind: Glaubensbekenntnis, tägliches Gebet, Almosen, Fasten im Monat Ramadan und die Pilgerfahrt nach Mekka. Die heilige Schrift heißt Koran. Juden und Christen durften im islamischen Reich ihren Glauben ausüben, mussten aber eine Sondersteuer zahlen.",
          "Der Gelehrte al-Chwarizmi schrieb im 9. Jahrhundert über das Rechnen. Von seinem Namen kommt das Wort „Algorithmus“, von einem seiner Bücher das Wort „Algebra“."],
        f:{ q:"Mit welchem Jahr beginnt die islamische Zeitrechnung?", a:["622", "476", "800"], e:"622: Auswanderung Mohammeds nach Medina (Hidschra)." } },
      { t:"Frankenreich und Karl der Große",
        z:"768–814",
        bp:"3.1.4",
        figur:"franke",
        rolle:"Königsbote",
        hallo:"Ich reise im Auftrag König Karls durch das Reich und prüfe, ob Grafen und Bischöfe gerecht regieren.",
        einfach:"Die Franken bauten ein großes Reich in Europa. Ihr berühmtester König war Karl der Große. Im Jahr 800 krönte ihn der Papst in Rom zum Kaiser.",
        txt:[
          "Der Frankenkönig Chlodwig ließ sich um 500 taufen – die Franken wurden Christen. Karl der Große vergrößerte das Reich stark. Am Weihnachtstag 800 krönte ihn der Papst in Rom zum Kaiser.",
          "Karl hatte keine Hauptstadt. Er reiste von Pfalz zu Pfalz, um überall nach dem Rechten zu sehen (Reisekönigtum). Er förderte Schulen und Klöster."],
        mehr:[
          "Karls Reich reichte von Nordspanien bis an die Elbe und nach Italien. Über 30 Jahre führte er Krieg gegen die Sachsen und zwang sie gewaltsam zur Taufe. Seine Lieblingspfalz war Aachen, wo er auch begraben liegt.",
          "Karl ließ Schulen einrichten und eine gut lesbare Schrift entwickeln, die karolingische Minuskel – aus ihr stammen unsere Kleinbuchstaben. 843 teilten seine Enkel das Reich im Vertrag von Verdun; aus dem Ostteil entstand später Deutschland, aus dem Westteil Frankreich."],
        merke:"800: Kaiserkrönung Karls des Großen – Kaiser und Papst arbeiten zusammen.",
        begriffe:[["Pfalz", "Burg/Palast, in dem der König Halt machte"]],
        f:{ q:"Wer krönte Karl den Großen zum Kaiser?", a:["Der Papst", "Der Pharao", "Die Volksversammlung"], e:"Papst Leo III. krönte ihn im Jahr 800." } }
    ] },
  { nr:2, titel:"Leben auf dem Land",
    ziel:"Ich kann die Ständegesellschaft, das Lehnswesen und das Leben von Bauern, Rittern und Mönchen beschreiben.",
    stationen:[
      { t:"Ständegesellschaft und Lehnswesen",
        bp:"3.2.1",
        figur:"ritter",
        rolle:"Vasall",
        hallo:"Ich lege meine Hände in die Hände meines Herrn und schwöre ihm Treue. Dafür erhalte ich mein Lehen.",
        einfach:"Im Mittelalter gab es drei Stände: Geistliche beten, Adlige kämpfen, Bauern arbeiten. Der König gab Adligen Land. Dafür mussten sie ihm treu dienen. Das nennt man Lehnswesen.",
        txt:[
          "Die Menschen glaubten, Gott habe ihnen ihren Platz zugewiesen: Der Klerus (Geistliche) betet, der Adel kämpft und schützt, die Bauern arbeiten. Man wurde in seinen Stand hineingeboren.",
          "Der König vergab Land (Lehen) an Adlige. Dafür schuldeten sie ihm Treue und Kriegsdienst. Diese gaben Teile weiter an Ritter. So entstand eine Pyramide aus Treueverhältnissen."],
        mehr:[
          "Die Belehnung war ein feierliches Ritual: Der Vasall kniete, legte seine gefalteten Hände in die des Lehnsherrn und leistete einen Treueid. Zuerst wurde ein Lehen nur auf Lebenszeit vergeben, später wurde es erblich.",
          "Mächtige Vasallen wie Herzöge wurden so selbst zu Herren über große Gebiete. Wer den Treueid brach, konnte sein Lehen verlieren."],
        merke:"Lehen gegen Treue: Der Lehnsherr gibt Land und Schutz, der Vasall leistet Dienst.",
        begriffe:[["Stand", "gesellschaftliche Gruppe, in die man hineingeboren wird"], ["Vasall", "Lehnsmann"]],
        aufgabe:{typ:"zuordnen",auftrag:"Wer hat welche Aufgabe in der mittelalterlichen Ordnung?",paare:[["König","vergibt Land als Lehen an Fürsten"],["Vasall","schwört Treue und leistet Kriegsdienst"],["Geistliche","beten für das Seelenheil aller"],["Bauern","arbeiten und geben Abgaben"]]},
        f:{ q:"Was bekam ein Vasall von seinem Lehnsherrn?", a:["Land (ein Lehen)", "Einen Lohn in Euro", "Einen Sitz im Parlament"], e:"Lehen = verliehenes Land." } },
      { t:"Bauern und Grundherrschaft",
        bp:"3.2.1",
        figur:"bauer_ma",
        rolle:"Hörige Bäuerin",
        hallo:"An mehreren Tagen in der Woche arbeite ich auf dem Feld des Herrn. Die übrige Zeit bleibt für unseren eigenen Acker.",
        einfach:"Die meisten Menschen waren Bauern. Das Land gehörte einem Grundherrn. Die Bauern mussten ihm Abgaben geben und für ihn arbeiten. Viele waren unfrei.",
        txt:[
          "Über 90 % der Menschen lebten auf dem Land. Die meisten Bauern waren abhängig von einem Grundherrn. Sie mussten Abgaben zahlen (z. B. den Zehnten) und Frondienste leisten – also auf den Feldern des Herrn arbeiten.",
          "Dafür bot der Grundherr Schutz. Mit der Dreifelderwirtschaft (Wintergetreide, Sommergetreide, Brache) wurden die Ernten größer."],
        mehr:[
          "Hörige Bauern durften ihren Hof nicht ohne Erlaubnis verlassen und brauchten oft die Zustimmung des Herrn, um zu heiraten. Neben dem Zehnten an die Kirche gaben sie dem Grundherrn Teile der Ernte, Hühner, Eier oder Käse.",
          "Bei der Dreifelderwirtschaft wechselten Wintergetreide, Sommergetreide und Brache auf einem Feld jedes Jahr. Der schwere Räderpflug und das Kummet, mit dem Pferde Pflüge ziehen konnten, steigerten im Hochmittelalter die Ernten."],
        begriffe:[["Frondienst", "Arbeit für den Grundherrn"], ["Zehnt", "Abgabe von einem Zehntel der Ernte"]],
        f:{ q:"Was ist Frondienst?", a:["Arbeit, die Bauern für den Grundherrn leisten mussten", "Ein Gottesdienst", "Kriegsdienst eines Königs"], e:"Fron = Herrendienst." } },
      { t:"Leben auf der Burg",
        bp:"3.2.1",
        figur:"ritter",
        rolle:"Knappe",
        hallo:"Ich putze die Rüstung meines Ritters, versorge sein Pferd und übe täglich mit Schwert und Lanze.",
        einfach:"Adlige wohnten auf Burgen. Burgen standen oft auf Bergen und hatten dicke Mauern. Ritter kämpften zu Pferd. Das Leben auf der Burg war oft kalt und eng.",
        txt:[
          "Burgen waren Wohnsitz, Verwaltungsort und Schutz für Adlige. Sie lagen oft auf Bergen – auf der Schwäbischen Alb gibt es viele, z. B. die Burg Hohenzollern.",
          "Ein Junge aus dem Adel wurde Page, dann Knappe und mit etwa 21 Jahren zum Ritter geschlagen. Ritter sollten tapfer, treu und fromm sein. Das Leben auf der Burg war oft kalt, eng und gar nicht so romantisch."],
        mehr:[
          "Die meisten Burgen entstanden zwischen dem 10. und 13. Jahrhundert. Dazu gehörten der Bergfried (Hauptturm und letzte Zuflucht), der Palas (Wohngebäude), Ringmauer, Graben und Kapelle.",
          "Ritter sollten tapfer, treu und höflich sein – in der Wirklichkeit waren viele Ritter arm. Übrigens: Die heutige Burg Hohenzollern wurde im 19. Jahrhundert neu gebaut, an der Stelle einer mittelalterlichen Burg."],
        f:{ q:"Welche Reihenfolge führte zum Ritter?", a:["Page – Knappe – Ritter", "Knappe – Ritter – Page", "Bauer – Mönch – Ritter"], e:"Page ab ca. 7, Knappe ab ca. 14, Ritter ab ca. 21 Jahren." } },
      { t:"Im Kloster",
        bp:"3.2.1",
        figur:"moench",
        rolle:"Mönch im Skriptorium",
        hallo:"An diesem Buch schreibe ich seit Monaten. Für das Pergament brauchte man die Häute vieler Kälber.",
        einfach:"In Klöstern lebten Mönche und Nonnen. Sie beteten und arbeiteten. Viele konnten lesen und schreiben. Sie schrieben Bücher mit der Hand ab.",
        txt:[
          "Mönche und Nonnen lebten nach der Regel des heiligen Benedikt: „Ora et labora“ – bete und arbeite. Klöster waren Zentren der Bildung: Mönche schrieben Bücher von Hand ab, betrieben Schulen, Krankenpflege und Landwirtschaft.",
          "In Baden-Württemberg sind das Kloster Maulbronn und die Klosterinsel Reichenau UNESCO-Welterbe."],
        mehr:[
          "Der Tag im Kloster war streng geregelt: Mehrmals am Tag und sogar nachts versammelten sich die Mönche zum Gebet. Klöster hatten Felder, Werkstätten, Kräutergärten und oft eine Schule. Im Kloster Reichenau entstanden im 10. und 11. Jahrhundert prachtvoll bemalte Bücher.",
          "Auch Frauen lebten im Kloster: Hildegard von Bingen (1098–1179) war Äbtissin, schrieb über Heilkunde und Natur und komponierte Musik."],
        merke:"Ora et labora – bete und arbeite.",
        f:{ q:"Wie wurden im Mittelalter Bücher vervielfältigt (vor dem Buchdruck)?", a:["Mönche schrieben sie von Hand ab", "Mit einem Kopierer", "Mit beweglichen Lettern"], e:"Abschreiben dauerte oft Monate." } }
    ] },
  { nr:3, titel:"Stadt, Kirche und Konflikte",
    ziel:"Ich kann das Leben in der mittelalterlichen Stadt beschreiben und Konflikte wie Investiturstreit, Kreuzzüge und Judenverfolgungen erklären.",
    stationen:[
      { t:"Die Stadt",
        z:"ab ca. 1100",
        bp:"3.2.1",
        figur:"buerger_ma",
        rolle:"Schuhmachermeister",
        hallo:"Ich bin Meister und Mitglied der Zunft. Ohne die Zunft darf in unserer Stadt niemand Schuhe verkaufen.",
        einfach:"Ab etwa 1100 entstanden viele Städte. Dort lebten Händler und Handwerker. Sie waren oft freier als die Bauern. Man sagte: Stadtluft macht frei.",
        txt:[
          "Ab dem 12. Jahrhundert entstanden viele neue Städte – oft an Handelswegen, Flüssen oder bei Burgen. Sie hatten Mauern, einen Markt und ein Rathaus.",
          "Die Bürger regierten sich mit einem Rat selbst. Handwerker schlossen sich in Zünften zusammen, die Preise, Qualität und Ausbildung regelten. „Stadtluft macht frei“: Wer als Unfreier ein Jahr und einen Tag in der Stadt lebte, wurde frei."],
        mehr:[
          "Viele Städte im Südwesten wurden im 12. und 13. Jahrhundert gegründet, z. B. Freiburg (1120). Manche wurden Reichsstädte und unterstanden direkt dem König – etwa Ulm, Reutlingen oder Esslingen.",
          "Ein Handwerker lernte als Lehrling, zog als Geselle auf Wanderschaft und konnte mit einem Meisterstück Meister werden. Nicht alle Einwohner waren Bürger: Mägde, Knechte und Arme hatten kaum Rechte."],
        begriffe:[["Zunft", "Zusammenschluss der Handwerker eines Berufs"], ["Bürger", "freier Einwohner einer Stadt mit Rechten"]],
        aufgabe:{typ:"luecke",auftrag:"Fülle die Lücken.",text:"Wer als unfreier Bauer ein Jahr und einen [Tag] in der Stadt lebte, wurde frei. Man sagte deshalb: Stadtluft macht [frei]. Handwerker schlossen sich in [Zünften] zusammen, Kaufleute in [Gilden].",extra:["Monat","reich","Klöstern"]},
        f:{ q:"Was bedeutet „Stadtluft macht frei“?", a:["Unfreie wurden nach einem Jahr und einem Tag in der Stadt frei", "In der Stadt war die Luft sauber", "Bürger mussten keine Steuern zahlen"], e:"Die Stadt bot Freiheit vom Grundherrn." } },
      { t:"Kaiser gegen Papst",
        z:"1077",
        bp:"3.1.4 / 3.2.1",
        figur:"moench",
        rolle:"Klosterchronist",
        hallo:"Ich habe aufgeschrieben, wie der König drei Tage im Büßergewand im Schnee vor der Burg Canossa stand.",
        einfach:"Kaiser und Papst stritten, wer Bischöfe einsetzen darf. Das nennt man Investiturstreit. Kaiser Heinrich IV. musste 1077 nach Canossa gehen und um Verzeihung bitten.",
        txt:[
          "Wer darf Bischöfe einsetzen – der Kaiser oder der Papst? Um diese Frage stritten König Heinrich IV. und Papst Gregor VII. (Investiturstreit).",
          "Der Papst bannte Heinrich. Um den Bann zu lösen, ging Heinrich 1077 im Winter nach Canossa und bat um Vergebung. Heute sagt man noch: „einen Gang nach Canossa machen“."],
        mehr:[
          "Heinrich IV. hatte den Papst für abgesetzt erklärt; Gregor VII. antwortete mit dem Kirchenbann. Weil die Fürsten drohten, einen neuen König zu wählen, musste Heinrich nachgeben.",
          "Im Wormser Konkordat (1122) einigten sich Kaiser und Papst: Der Papst verlieh das geistliche Amt (Ring und Stab), der Kaiser die weltlichen Rechte. Der Streit zeigt, wie weltliche und geistliche Macht um die Führung rangen."],
        f:{ q:"Worum ging es im Investiturstreit?", a:["Wer Bischöfe einsetzen darf", "Wem die Burg gehört", "Um den Preis von Brot"], e:"Investitur = Einsetzung in ein Amt." } },
      { t:"Kreuzzüge und Juden im Mittelalter",
        z:"1096–1291",
        bp:"3.2.1",
        figur:"jude_ma",
        rolle:"Jüdischer Kaufmann aus Speyer",
        hallo:"Unsere Gemeinden in Speyer, Worms und Mainz gehören zu den ältesten in Europa. 1096 kamen die Kreuzfahrer auch zu uns …",
        einfach:"Christliche Ritter zogen in Kriegen nach Jerusalem. Diese Kriege heißen Kreuzzüge. Dabei wurden auch Jüdinnen und Juden in deutschen Städten angegriffen und ermordet.",
        txt:[
          "1095 rief der Papst zum Kreuzzug auf, um Jerusalem von den Muslimen zu erobern. Es folgten mehrere Kreuzzüge mit vielen Toten auf allen Seiten. Gleichzeitig lernten Europäer über den Handel neue Waren und Wissen aus dem Orient kennen.",
          "Schon auf dem Weg ermordeten Kreuzfahrer 1096 viele Jüdinnen und Juden in Städten am Rhein. Jüdische Gemeinden lebten oft am Rand der Gesellschaft, durften viele Berufe nicht ausüben und wurden immer wieder verfolgt."],
        mehr:[
          "Die jüdischen Gemeinden von Speyer, Worms und Mainz – „SchUM“ genannt – sind seit 2021 UNESCO-Welterbe. Weil Christen Zinsgeschäfte verboten waren und Juden von den Zünften ausgeschlossen wurden, arbeiteten viele Juden im Handel oder im Geldverleih. Ab 1215 mussten sie besondere Kennzeichen an der Kleidung tragen.",
          "Für Muslime und orientalische Christen waren die Kreuzzüge eine Zeit brutaler Eroberung: 1099 richteten die Kreuzfahrer in Jerusalem ein Blutbad an. 1291 fiel mit Akkon die letzte Kreuzfahrerstadt."],
        f:{ q:"Was war das Ziel der Kreuzzüge?", a:["Die Eroberung Jerusalems", "Die Entdeckung Amerikas", "Der Bau von Klöstern"], e:"Jerusalem war für Christen, Juden und Muslime heilig." } },
      { t:"Die Pest",
        z:"1347–1351",
        bp:"3.2.1",
        figur:"arzt_ma",
        rolle:"Stadtarzt",
        hallo:"Wir wissen nicht, woher die Seuche kommt. Manche sagen, es ist die schlechte Luft, andere sprechen von Gottes Strafe.",
        einfach:"Ab 1347 kam eine schlimme Krankheit nach Europa: die Pest. Fast jeder dritte Mensch starb. Viele gaben fälschlich den Juden die Schuld. Es kam zu Morden an Juden.",
        txt:[
          "Über Handelsschiffe kam die Pest nach Europa. Ein Drittel der Bevölkerung starb. Niemand kannte die Ursache – Bakterien, übertragen durch Flöhe von Ratten.",
          "Viele suchten Schuldige: Juden wurden beschuldigt, Brunnen vergiftet zu haben. In vielen Städten wurden jüdische Gemeinden ermordet."],
        mehr:[
          "Die Pest kam 1347 mit Schiffen aus dem Schwarzmeerraum nach Italien. Ihre Ursache ist ein Bakterium (Yersinia pestis), das erst 1894 entdeckt wurde. Kranke bekamen hohes Fieber und dunkle Beulen. Später führten Hafenstädte eine Quarantäne ein – 40 Tage Isolation für Schiffe (italienisch quaranta = vierzig).",
          "Nach der Pest fehlten Arbeitskräfte – Überlebende konnten teils höhere Löhne verlangen. Die bekannten Schnabelmasken der Pestärzte kamen übrigens erst im 17. Jahrhundert auf."],
        merke:"Bei Katastrophen suchten Menschen oft Sündenböcke – mit schrecklichen Folgen für Minderheiten.",
        aufgabe:{typ:"nachdenken",auftrag:"Während der Pest wurden Jüdinnen und Juden zu Unrecht beschuldigt, die Brunnen vergiftet zu haben. Viele wurden ermordet.",frage:"Warum suchen Menschen in Krisen nach Sündenböcken? Wie kann man heute verhindern, dass Gruppen zu Unrecht beschuldigt werden?"},
        f:{ q:"Wie viele Menschen in Europa starben etwa an der Pest?", a:["Etwa ein Drittel", "Fast niemand", "Alle"], e:"Rund 25 Millionen Menschen starben." } }
    ] }
  ]
});
