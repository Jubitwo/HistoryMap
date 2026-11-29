/* Level 0: Zeitwerkstatt
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"start", name:"Zeitwerkstatt", kurz:"Start", zeit:"Hier beginnt deine Reise",
  farbe:"#6b7a90", bild:"start", welt:"labor", bp:"3.1.1",
  bauteil:"Zifferblatt",
  fund:{name:"Zeitungsseite vom 10. November 1989",art:"Schriftquelle",text:"Am Morgen nach dem Mauerfall berichten die Zeitungen in großen Buchstaben. Eine Zeitung ist eine Quelle für den Tag, an dem sie erschien – sie zeigt, was die Menschen damals wussten und dachten."},
  minispiel:{typ:"wahrfalsch",titel:"Quellen-Check",text:"Stimmt das oder nicht? Entscheide schnell!",aussagen:[["Ein Schulbuch ist eine Quelle aus der Steinzeit.",false,"Ein Schulbuch ist eine Darstellung – es wurde viel später geschrieben."],["Ein Faustkeil ist eine Sachquelle.",true,"Gegenstände aus der Zeit selbst sind Sachquellen."],["Das Jahr 1492 gehört zum 14. Jahrhundert.",false,"1492 gehört zum 15. Jahrhundert."],["Ein Interview mit einer Zeitzeugin ist eine mündliche Quelle.",true,"Erzählungen von Menschen, die dabei waren, sind mündliche Quellen."],["Auf 1 v. Chr. folgt direkt das Jahr 1 n. Chr.",true,"Ein Jahr 0 gibt es in unserer Zeitrechnung nicht."],["Quellen muss man nie hinterfragen.",false,"Frag immer: Wer? Wann? Warum?"]]},
  beginn:{ ereignis:"Du startest hier", grund:"Bevor du durch die Zeit reist, lernst du dein Werkzeug kennen: Quellen, Zeitrechnung und Epochen." },
  ende:{ ereignis:"Das erste Zeittor öffnet sich", grund:"Ganz am Anfang aller Geschichte steht der Urknall – dorthin führt das erste Tor." },
  zeitstrahl:[[1, "1 n. Chr.", "Beginn unserer Zeitrechnung"], [-753, "753 v. Chr.", "Sagenhafte Gründung Roms"], [1492, "1492", "Kolumbus erreicht Amerika"], [1989, "1989", "Fall der Berliner Mauer"]],
  stunden:[
  { nr:1, titel:"Werkzeug der Geschichte",
    ziel:"Ich kann erklären, was Quellen und Darstellungen sind, wie wir Jahre zählen und warum man Geschichte in Epochen einteilt.",
    stationen:[
      { t:"Was ist Geschichte?",
        bp:"3.1.1",
        figur:"forscherin",
        rolle:"Historikerin",
        hallo:"Willkommen in der Zeitwerkstatt! Ich bin Historikerin. Mein Beruf: Spuren aus der Vergangenheit sammeln und prüfen – wie eine Detektivin.",
        einfach:"Geschichte erzählt, was früher passiert ist. Wir wissen das durch Quellen. Quellen sind Spuren aus der alten Zeit, zum Beispiel ein Brief oder ein Werkzeug.",
        txt:[
          "Geschichte ist alles, was Menschen früher erlebt und getan haben. Historikerinnen und Historiker versuchen herauszufinden, wie es wirklich war.",
          "Dazu brauchen sie Spuren aus der Vergangenheit. Solche Spuren nennt man Quellen. Was wir über die Vergangenheit erzählen, ist immer eine Darstellung – sie kann sich ändern, wenn neue Quellen gefunden werden."],
        mehr:[
          "Historiker vergleichen mehrere Quellen und prüfen, ob sie zueinander passen. Widersprechen sich Quellen, fragen sie: Wer hatte welche Absicht? Archäologinnen graben Spuren aus dem Boden, andere Fachleute lesen alte Schriften oder werten Fotos und Interviews aus.",
          "Weil wir nie alles wissen, bleibt Geschichte immer auch Deutung. Deshalb streiten Historiker manchmal über die richtige Erklärung – und neue Funde können alte Meinungen umwerfen."],
        merke:"Quellen stammen aus der Zeit selbst. Darstellungen (z. B. ein Schulbuch) wurden später über diese Zeit geschrieben.",
        wusst:"Auch dein Handyfoto von heute ist für Menschen in 200 Jahren eine Quelle!",
        begriffe:[["Quelle", "Spur aus der Vergangenheit"], ["Darstellung", "späterer Bericht über die Vergangenheit"]],
        aufgabe:{typ:"zuordnen",auftrag:"Quelle oder Darstellung? Ordne zu.",links:"Material",rechts:"Art",paare:[["ein Brief aus dem Jahr 1916","Quelle: stammt aus der Zeit selbst"],["ein Schulbuch über das Mittelalter","Darstellung: später geschrieben"],["ein Film über die Römer (2019)","Darstellung: heute gemacht"],["eine römische Münze","Quelle: Überrest aus der Zeit"]]},
        f:{q:"Was ist eine Quelle?",a:["Eine Spur aus der Vergangenheit, z. B. ein Brief oder ein Werkzeug","Ein Buch, das heute über die Römer geschrieben wurde","Ein Film über Ritter aus dem Jahr 2020"],e:"Quellen stammen aus der Zeit, um die es geht.",w:["Ein heutiges Buch über die Römer ist eine Darstellung – jemand hat es später geschrieben.","Ein Film von 2020 ist eine Darstellung, keine Spur aus der Vergangenheit."]} },
      { t:"Quellenarten",
        bp:"3.1.1",
        figur:"archivar",
        rolle:"Archivar",
        hallo:"In meinem Archiv lagern Urkunden, Briefe und Fotos. Manche Pergamente hier sind über 800 Jahre alt – bitte nur mit Handschuhen anfassen!",
        einfach:"Es gibt verschiedene Quellen: Dinge (Sachquellen), Texte (Schriftquellen), Bilder (Bildquellen) und Erzählungen (mündliche Quellen). Frage bei jeder Quelle: Wer hat sie gemacht? Wann? Warum?",
        txt:[
          "Es gibt verschiedene Arten von Quellen: Sachquellen (Gegenstände wie Werkzeuge, Münzen, Gebäude), Schriftquellen (Briefe, Urkunden, Inschriften), Bildquellen (Gemälde, Fotos, Plakate) und mündliche Quellen (Erzählungen von Zeitzeugen).",
          "Jede Quelle muss man prüfen: Wer hat sie gemacht? Wann? Warum? Eine Quelle kann einseitig sein."],
        mehr:[
          "Archive wie das Landesarchiv Baden-Württemberg bewahren vor allem Schriftquellen auf, Museen vor allem Sachquellen. Bei Bildquellen ist Vorsicht wichtig: Ein Herrscherbild zeigt oft, wie der Herrscher gesehen werden wollte – nicht, wie er wirklich aussah. Auch Fotos können gestellt oder bearbeitet sein.",
          "Darum gehört zur Quellenarbeit die Quellenkritik: Wer hat die Quelle gemacht? Für wen? Wann? Mit welchem Ziel? Erst dann kann man entscheiden, wie sehr man ihr trauen kann."],
        merke:"Sach-, Schrift-, Bild- und mündliche Quellen – frage immer: Wer? Wann? Warum?",
        begriffe:[["Zeitzeuge", "Mensch, der etwas selbst erlebt hat"], ["Archäologie", "Wissenschaft, die Funde aus dem Boden untersucht"]],
        aufgabe:{typ:"zuordnen",auftrag:"Ordne jedem Fund die richtige Quellenart zu.",paare:[["Faustkeil aus Stein","Sachquelle"],["Tagebuch eines Soldaten","Schriftquelle"],["Foto vom Mauerfall","Bildquelle"],["Interview mit deiner Oma","mündliche Quelle"]]},
        f:{q:"Ein Faustkeil aus der Steinzeit ist eine …",a:["Sachquelle","Schriftquelle","mündliche Quelle"],e:"Gegenstände sind Sachquellen.",w:["Eine Schriftquelle ist ein Text. Ein Faustkeil ist ein Gegenstand.","Mündliche Quellen sind Erzählungen. Ein Faustkeil kann nicht erzählen."]} },
      { t:"Zeitrechnung",
        bp:"3.1.1",
        figur:"moench",
        rolle:"Mönch",
        hallo:"Ich zähle die Jahre ab Christi Geburt. Ausgedacht hat sich diese Zählung ein Mönch namens Dionysius im Jahr 525.",
        einfach:"Wir zählen die Jahre ab Christi Geburt. Was davor war, heißt „vor Christus“ (v. Chr.). 100 Jahre sind ein Jahrhundert. Das Jahr 1492 gehört zum 15. Jahrhundert.",
        txt:[
          "Bei uns zählen wir die Jahre ab der Geburt von Jesus Christus. Was davor war, heißt „vor Christus“ (v. Chr.), danach „nach Christus“ (n. Chr.). Ein Jahr 0 gibt es nicht: Auf 1 v. Chr. folgt 1 n. Chr.",
          "Vor Christus zählt man rückwärts: 753 v. Chr. liegt also früher als 500 v. Chr. Hundert Jahre sind ein Jahrhundert. Das Jahr 1789 gehört zum 18. Jahrhundert (1701–1800)."],
        mehr:[
          "Die Zählung „nach Christus“ setzte sich in Europa erst im Laufe des Mittelalters durch. Dionysius hat sich wahrscheinlich verrechnet: Jesus wurde vermutlich einige Jahre „vor Christus“, etwa zwischen 7 und 4 v. Chr., geboren.",
          "Für Zeiten ohne Kalender, etwa die Steinzeit, rechnen Forschende in „Jahren vor heute“. Mit der Radiokarbonmethode (C14) lässt sich das Alter von Knochen, Holz oder Kohle bis etwa 50.000 Jahre zurück bestimmen."],
        merke:"Jahrhundert = die ersten zwei Ziffern + 1. Beispiel: 1492 → 15. Jahrhundert.",
        wusst:"Andere Kulturen zählen anders: Der islamische Kalender beginnt 622 n. Chr., der jüdische mit der Erschaffung der Welt nach biblischer Überlieferung.",
        begriffe:[["v. Chr.", "vor Christi Geburt"], ["Jahrhundert", "100 Jahre"]],
        aufgabe:{typ:"zuordnen",auftrag:"Zu welchem Jahrhundert gehört das Jahr?",paare:[["1492","15. Jahrhundert"],["800","9. Jahrhundert"],["1989","20. Jahrhundert"],["44 v. Chr.","1. Jahrhundert v. Chr."]]},
        f:{q:"Was war früher?",a:["753 v. Chr.","500 v. Chr.","10 n. Chr."],e:"Vor Christus zählt man rückwärts – die größere Zahl ist früher.",w:["Vor Christus zählt man rückwärts: 500 v. Chr. liegt näher an Christi Geburt als 753 v. Chr.","10 n. Chr. liegt nach Christi Geburt – also später."]} },
      { t:"Epochen – warum teilt man ein?",
        bp:"3.1.0",
        figur:"lehrerin",
        rolle:"Geschichtslehrerin",
        hallo:"Ohne Ordnung wäre Geschichte ein riesiges Durcheinander. Darum teilen wir sie in Epochen ein – wie Kapitel in einem Buch.",
        einfach:"Geschichte ist sehr lang. Deshalb teilt man sie in Abschnitte. Diese Abschnitte heißen Epochen. Eine Epoche beginnt und endet meistens mit einem wichtigen Ereignis.",
        txt:[
          "Die Geschichte ist sehr lang. Damit man den Überblick behält, teilt man sie in Abschnitte: die Epochen. Eine Epoche hat typische Merkmale, z. B. wie Menschen leben und arbeiten.",
          "Epochen beginnen und enden meist mit einem großen Wendepunkt – einer Erfindung, einem Krieg, einer Revolution. Diese Grenzen haben Menschen später festgelegt. Die Menschen damals wussten nicht, dass sie „im Mittelalter“ leben!"],
        mehr:[
          "Eine bekannte Einteilung lautet: Vorgeschichte, Antike, Mittelalter, Neuzeit und Zeitgeschichte. Den Begriff „Mittelalter“ erfanden Gelehrte der Renaissance: Für sie lag diese Zeit „in der Mitte“ zwischen der bewunderten Antike und ihrer eigenen Zeit – und sie hielten sie für finster. Heute weiß man: Das Mittelalter war viel lebendiger.",
          "Epochengrenzen gelten nicht überall gleichzeitig. Als in Ägypten schon Pyramiden standen, lebten die Menschen bei uns noch in der Jungsteinzeit."],
        merke:"Achte an jedem Zeittor darauf: Was beendet die alte Epoche – und was beginnt die neue?",
        begriffe:[["Epoche", "Zeitabschnitt mit typischen Merkmalen"], ["Wendepunkt", "Ereignis, das vieles verändert"]],
        aufgabe:{typ:"zuordnen",auftrag:"Welcher Wendepunkt beendet welche Epoche?",links:"Epoche",rechts:"Wendepunkt am Ende",paare:[["Antike","Untergang Westroms (476)"],["Mittelalter","Buchdruck und Entdeckung Amerikas (um 1500)"],["Weimarer Republik","Hitler wird Reichskanzler (1933)"]]},
        f:{q:"Wer hat die Grenzen der Epochen festgelegt?",a:["Historiker später im Rückblick","Die Menschen, die damals lebten","Die Könige des Mittelalters"],e:"Epochengrenzen sind eine nachträgliche Einteilung.",w:["Die Menschen im Mittelalter wussten nicht, dass sie „im Mittelalter“ leben – den Namen gab man später.","Könige legten keine Epochen fest. Historiker teilen die Geschichte im Rückblick ein."]} }
    ] }
  ]
});
