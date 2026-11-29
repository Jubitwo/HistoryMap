/* Level 1: Urknall & Erdgeschichte
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"urknall", name:"Urknall & Erdgeschichte", kurz:"Urknall", zeit:"vor 13,8 Mrd. bis ca. 7 Mio. Jahren",
  farbe:"#3a3f8f", bild:"galaxie", welt:"all", bp:"Ergänzung (Vorgeschichte, BNT)",
  bauteil:"Energiekristall aus Sternenstaub",
  fund:{name:"Steinmeteorit",art:"Sachquelle der Natur",text:"Manche Meteoriten sind etwa 4,6 Milliarden Jahre alt – so alt wie unser Sonnensystem. Sie verraten, aus welchem Material die Planeten entstanden sind."},
  minispiel:{typ:"zeitrennen",titel:"Kosmos-Rennen",text:"Ordne so schnell wie möglich – das früheste zuerst!",sekunden:60,items:[["vor 13,8 Mrd. Jahren","Urknall"],["vor 4,6 Mrd. Jahren","Sonne und Erde entstehen"],["vor ca. 3,8 Mrd. Jahren","Erstes Leben im Meer"],["vor ca. 230 Mio. Jahren","Erste Dinosaurier"],["vor 66 Mio. Jahren","Ein Asteroid trifft die Erde"],["vor ca. 300.000 Jahren","Homo sapiens tritt auf"]]},
  beginn:{ ereignis:"Der Urknall vor etwa 13,8 Milliarden Jahren", grund:"Mit dem Urknall entstehen Raum, Zeit und Materie – davor gibt es nach heutigem Wissen kein „Davor“." },
  ende:{ ereignis:"Erste Vormenschen in Afrika (vor ca. 7 Mio. Jahren)", grund:"Eine neue Linie trennt sich von den Vorfahren der Schimpansen. Die Geschichte der Menschheit beginnt." },
  zeitstrahl:[[-13800000000, "vor 13,8 Mrd. J.", "Urknall"], [-4600000000, "vor 4,6 Mrd. J.", "Die Erde entsteht"], [-3800000000, "vor 3,8 Mrd. J.", "Erste Einzeller"], [-66000000, "vor 66 Mio. J.", "Ende der Dinosaurier"]],
  stunden:[
  { nr:1, titel:"Vom Urknall zum Leben",
    ziel:"Ich kann die Entstehung von Weltall, Erde und Leben in die richtige Reihenfolge bringen und einordnen, wie kurz die Menschheitsgeschichte ist.",
    stationen:[
      { t:"Der Urknall",
        z:"vor ca. 13,8 Mrd. Jahren",
        bp:"Ergänzung",
        figur:"astronomin",
        rolle:"Astronomin",
        hallo:"Mit großen Teleskopen schauen wir weit ins All – und damit in die Vergangenheit. Denn Licht braucht Zeit, bis es bei uns ankommt.",
        einfach:"Vor etwa 13,8 Milliarden Jahren ist das Weltall entstanden. Das nennt man Urknall. Am Anfang war alles winzig klein und sehr heiß. Dann dehnte sich das Weltall aus.",
        txt:[
          "Am Anfang war alles in einem winzigen, unvorstellbar heißen Punkt zusammengedrängt. Dann dehnte sich das Universum blitzschnell aus – das nennt man Urknall.",
          "Nach und nach kühlte es ab. Es bildeten sich die ersten Atome, später Sterne und Galaxien. Das Universum dehnt sich bis heute aus."],
        mehr:[
          "Dass sich das Weltall ausdehnt, zeigte Edwin Hubble 1929: Fast alle Galaxien entfernen sich von uns. Rechnet man zurück, kommt man zu einem Anfang. 1964/65 fanden Forscher ein schwaches „Nachglühen“ des Urknalls: die kosmische Hintergrundstrahlung.",
          "In den ersten Minuten entstanden vor allem Wasserstoff und Helium. Schwerere Stoffe wie Kohlenstoff, Sauerstoff oder Eisen wurden erst später im Inneren von Sternen gebildet. Du bestehst also zum Teil aus Sternenstaub!"],
        merke:"Der Urknall war keine Explosion im Raum – der Raum selbst ist entstanden.",
        aufgabe:{typ:"luecke",auftrag:"Fülle die Lücken.",text:"Das Universum entstand vor etwa 13,8 [Milliarden] Jahren beim [Urknall]. Zuerst war alles winzig und sehr [heiß]. Seitdem [dehnt] sich das Universum aus.",extra:["Millionen","kalt","schrumpft"]},
        f:{q:"Wie alt ist das Universum ungefähr?",a:["13,8 Milliarden Jahre","4,6 Milliarden Jahre","6000 Jahre"],e:"Das Universum ist etwa 13,8 Mrd. Jahre alt, die Erde etwa 4,6 Mrd.",w:["4,6 Milliarden Jahre ist das Alter der Erde, nicht des ganzen Universums.","Die Wissenschaft hat gemessen: Das Universum ist viel älter als 6000 Jahre."]} },
      { t:"Die Erde entsteht",
        z:"vor ca. 4,6 Mrd. Jahren",
        bp:"Ergänzung",
        figur:"geologe",
        rolle:"Geologe",
        hallo:"Ich lese Steine wie ein Buch. Die ältesten Mineralkörnchen der Erde sind über 4 Milliarden Jahre alt.",
        einfach:"Vor etwa 4,6 Milliarden Jahren entstand unsere Sonne. Aus Staub und Gestein bildete sich die Erde. Am Anfang war die Erde glühend heiß. Später entstanden die Meere.",
        txt:[
          "Aus einer Wolke aus Staub und Gas entstand unsere Sonne. Aus den Resten ballten sich Planeten zusammen – auch die Erde.",
          "Am Anfang war die Erde glühend heiß. Erst als sie abkühlte, bildeten sich eine feste Kruste, Wolken und schließlich Ozeane."],
        mehr:[
          "Kurz nach ihrer Entstehung prallte vermutlich ein Himmelskörper, etwa so groß wie der Mars, auf die Erde. Aus den herausgeschleuderten Trümmern bildete sich der Mond.",
          "Vulkane stießen Gase aus, Wasserdampf wurde zu Regen und füllte die Ozeane. Sauerstoff gab es in der Luft zunächst nicht – den haben erst winzige Lebewesen über Milliarden Jahre hergestellt."],
        aufgabe:{typ:"reihenfolge",auftrag:"Wie entstand die Erde? Ordne.",items:["Eine Wolke aus Staub und Gas","Die Sonne entsteht","Die glühende Erde ballt sich zusammen","Die Erde kühlt ab, eine Kruste bildet sich","Es regnet – Ozeane entstehen"]},
        f:{q:"Woraus entstanden Sonne und Erde?",a:["Aus einer Wolke aus Staub und Gas","Aus einem Stück des Mondes","Aus Eis"],e:"Sonnensystem = verdichtete Gas- und Staubwolke.",w:["Der Mond ist kleiner als die Erde und entstand später – die Erde kann nicht aus ihm stammen.","Am Anfang war die Erde glühend heiß – Eis gab es erst viel später."]} },
      { t:"Das Leben beginnt",
        z:"vor ca. 3,8 Mrd. Jahren",
        bp:"Ergänzung",
        figur:"biologin",
        rolle:"Biologin",
        hallo:"Ohne Einzeller kein Sauerstoff – und ohne Sauerstoff keine Tiere. Wir verdanken den Winzlingen alles!",
        einfach:"Das erste Leben entstand im Meer. Es waren winzige Lebewesen aus nur einer Zelle. Erst viel später gab es Pflanzen, Fische, Dinosaurier und Säugetiere.",
        txt:[
          "Im Meer entstanden die ersten winzigen Lebewesen: Einzeller. Sehr lange gab es nur sie.",
          "Vor etwa 540 Millionen Jahren tauchten plötzlich viele neue Tierarten auf. Später eroberten Pflanzen und Tiere das Land. Von ca. 235 bis 66 Millionen Jahren lebten die Dinosaurier. Ein riesiger Asteroid beendete ihre Zeit – danach breiteten sich die Säugetiere aus."],
        mehr:[
          "Cyanobakterien („Blaualgen“) betrieben als Erste Fotosynthese und reicherten Meer und Luft mit Sauerstoff an. In der „Kambrischen Explosion“ vor etwa 540 Millionen Jahren entstanden in kurzer Zeit viele Tiergruppen mit Schalen und Skeletten. Vor rund 370 Millionen Jahren gingen die ersten Wirbeltiere an Land.",
          "Die Dinosaurier beherrschten die Erde rund 170 Millionen Jahre lang. Ihre heutigen Nachfahren sind die Vögel. In Holzmaden am Rand der Schwäbischen Alb fand man berühmte Fischsaurier aus der Jurazeit."],
        wusst:"Auf der Schwäbischen Alb findet man versteinerte Ammoniten – Meerestiere! Hier war früher ein Meer.",
        aufgabe:{typ:"reihenfolge",auftrag:"Bringe die Entwicklung des Lebens in die richtige Reihenfolge.",items:["Einzeller im Meer","Viele neue Tierarten im Meer","Pflanzen und Tiere erobern das Land","Dinosaurier","Säugetiere breiten sich aus"]},
        f:{q:"Was beendete die Zeit der Dinosaurier vor 66 Mio. Jahren?",a:["Ein Asteroideneinschlag","Die ersten Menschen jagten sie","Eine Eiszeit vor 10.000 Jahren"],e:"Menschen und Dinosaurier lebten nie gleichzeitig.",w:["Menschen gab es erst über 60 Millionen Jahre nach den Dinosauriern.","Die letzte Eiszeit ist viel jünger. Die Dinosaurier starben vor 66 Millionen Jahren aus."]} },
      { t:"Die Erdgeschichte als ein Tag",
        bp:"Ergänzung",
        figur:"uhrmacherin",
        rolle:"Uhrmacherin",
        hallo:"Ich habe die ganze Erdgeschichte auf eine Uhr gepackt. Rate mal, wann die Menschen auftauchen!",
        einfach:"Stell dir die ganze Erdgeschichte als einen Tag mit 24 Stunden vor. Dann gibt es Menschen erst in den letzten Sekunden vor Mitternacht. Die Menschheit ist also noch sehr jung.",
        txt:[
          "Stell dir die 4,6 Milliarden Jahre der Erde als einen einzigen Tag mit 24 Stunden vor.",
          "Dann entsteht das Leben schon früh am Morgen. Die Dinosaurier leben erst ab etwa 22:45 Uhr. Und der moderne Mensch (Homo sapiens) taucht erst ungefähr 6 Sekunden vor Mitternacht auf!"],
        mehr:[
          "Die ersten Einzeller erscheinen gegen 4 Uhr morgens. Erst gegen 21 Uhr füllt sich das Meer mit vielen Tierarten. Die Dinosaurier leben von etwa 22:47 bis 23:39 Uhr.",
          "Der Homo sapiens taucht knapp 6 Sekunden vor Mitternacht auf. Und die gesamte geschriebene Geschichte – von den ersten Schriftzeichen vor gut 5000 Jahren bis heute – dauert auf dieser Uhr nur eine Zehntelsekunde."],
        merke:"Die ganze Menschheitsgeschichte ist im Vergleich zur Erdgeschichte nur ein Augenblick.",
        aufgabe:{typ:"reihenfolge",auftrag:"Bringe die Ereignisse in die richtige Reihenfolge – das früheste zuerst.",items:["Urknall","Die Erde entsteht","Erstes Leben im Meer","Dinosaurier leben auf der Erde","Die ersten Menschen"]},
        f:{q:"Wann erscheint der Mensch auf der 24-Stunden-Uhr?",a:["Wenige Sekunden vor Mitternacht","Um 12 Uhr mittags","Früh am Morgen"],e:"Den Homo sapiens gibt es erst seit ca. 300.000 Jahren.",w:["Um 12 Uhr mittags gab es nur Einzeller im Meer.","Früh am Morgen war die Erde noch glühend heiß – ohne Leben."]} }
    ] }
  ]
});
