/* Level 8: Römisches Reich
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"rom", name:"Römisches Reich", kurz:"Rom", zeit:"753 v. Chr. bis 476 n. Chr.",
  farbe:"#b03a2e", bild:"kolosseum", welt:"rom", bp:"3.1.3 / 3.1.4",
  bauteil:"Aquädukt-Kühlrohr",
  fund:{name:"Silberner Denar",art:"Sachquelle",text:"Auf römischen Münzen ist meist der Kaiser abgebildet. So wussten Menschen im ganzen Reich, wer regierte. Denare findet man auch am Limes in Baden-Württemberg."},
  minispiel:{typ:"geheimschrift",titel:"Caesars Geheimschrift",text:"Caesar verschob jeden Buchstaben um drei Stellen im Alphabet: A wurde zu D, B zu E … Entschlüssele die Botschaften!",art:"caesar",verschiebung:3,woerter:[["VENI VIDI VICI","Caesar: Ich kam, sah und siegte"],["LIMES","Grenze in Germanien"],["SENAT","Rat der erfahrenen Männer"],["ROMA","die Hauptstadt"]]},
  beginn:{ ereignis:"Gründung Roms (der Sage nach 753 v. Chr.)", grund:"Laut Sage gründeten die Zwillinge Romulus und Remus die Stadt. Archäologen fanden dort Dörfer aus dieser Zeit, die zu einer Stadt zusammenwuchsen." },
  ende:{ ereignis:"Ende des Weströmischen Reiches (476 n. Chr.)", grund:"Krisen, Angriffe in der Völkerwanderung und die Teilung des Reiches (395) schwächten Rom. 476 setzte der Germane Odoaker den letzten weströmischen Kaiser ab. Oströmisches Reich bestand bis 1453 weiter." },
  zeitstrahl:[[-753, "753 v. Chr.", "Sagenhafte Gründung Roms"], [-509, "509 v. Chr.", "Beginn der Republik"], [-27, "27 v. Chr.", "Augustus wird erster Kaiser"], [9, "9 n. Chr.", "Varusschlacht"], [380, "380 n. Chr.", "Christentum wird Staatsreligion"], [476, "476 n. Chr.", "Ende Westroms"]],
  stunden:[
  { nr:1, titel:"Vom Dorf zum Weltreich",
    ziel:"Ich kann den Weg Roms von der Königszeit über die Republik zur Kaiserzeit erklären.",
    stationen:[
      { t:"Vom Dorf zum Weltreich",
        z:"753 v. Chr.–117 n. Chr.",
        bp:"3.1.3",
        figur:"roemer",
        rolle:"Römischer Bürger",
        hallo:"Alle Wege führen nach Rom – unsere gepflasterten Straßen sind zusammen über 80.000 Kilometer lang!",
        einfach:"Rom war zuerst ein kleines Dorf. Erst regierten Könige, dann gab es eine Republik, später Kaiser. Rom eroberte ein riesiges Reich rund um das Mittelmeer.",
        txt:[
          "Zuerst regierten Könige. 509 v. Chr. vertrieben die Römer den König und gründeten eine Republik. Durch Kriege eroberte Rom Italien und das ganze Mittelmeer.",
          "Um 117 n. Chr. reichte das Reich von Britannien bis Ägypten und vom Atlantik bis Mesopotamien – rund 60 Millionen Menschen lebten darin."],
        mehr:[
          "Rom lag günstig am Tiber, an einer Furt und an Handelswegen. Nach dem Sieg über Karthago in den Punischen Kriegen (264–146 v. Chr.) beherrschte Rom das Mittelmeer – die Römer nannten es „mare nostrum“, „unser Meer“.",
          "Eroberte Gebiete wurden Provinzen mit einem Statthalter. 212 n. Chr. erhielten fast alle freien Einwohner des Reiches das römische Bürgerrecht."],
        merke:"Königszeit → Republik (ab 509 v. Chr.) → Kaiserzeit (ab 27 v. Chr.)",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Ereignisse der römischen Geschichte – das früheste zuerst.",items:["Gründung Roms (der Sage nach 753 v. Chr.)","Beginn der Republik (509 v. Chr.)","Caesar wird ermordet (44 v. Chr.)","Augustus wird erster Kaiser (27 v. Chr.)","Ende Westroms (476 n. Chr.)"]},
        f:{q:"In welcher Reihenfolge wurde Rom regiert?",a:["Könige – Republik – Kaiser","Kaiser – Könige – Republik","Republik – Kaiser – Könige"],e:"509 v. Chr. Republik, 27 v. Chr. erster Kaiser.",w:["Die Kaiserzeit kam zuletzt (ab 27 v. Chr.).","Am Anfang standen der Sage nach Könige."]} },
      { t:"Die Republik",
        z:"509–27 v. Chr.",
        bp:"3.1.3",
        figur:"senator",
        rolle:"Senator",
        hallo:"Mein Gewand hat einen breiten Purpurstreifen – daran erkennt man uns Senatoren.",
        einfach:"In der Republik gab es keinen König. Zwei Konsuln führten den Staat, immer nur für ein Jahr. Der Senat beriet sie. Die reichen Familien hatten aber die meiste Macht.",
        txt:[
          "In der Republik („öffentliche Sache“) regierten jedes Jahr zwei neu gewählte Konsuln. Der Senat, eine Versammlung erfahrener Adliger, beriet sie.",
          "Die reichen Patrizier hatten zuerst alle Macht. Die Plebejer (das einfache Volk) erkämpften sich mehr Rechte, z. B. Volkstribune, die gegen Beschlüsse Einspruch erheben konnten."],
        mehr:[
          "Die Konsuln wurden jedes Jahr neu gewählt, damit niemand zu viel Macht bekam. In Notzeiten konnte für höchstens sechs Monate ein Diktator ernannt werden. Die Ständekämpfe zwischen Patriziern und Plebejern dauerten rund 200 Jahre.",
          "Um 450 v. Chr. wurde das Recht im Zwölftafelgesetz aufgeschrieben – nun konnte jeder nachlesen, was galt. Die Abkürzung SPQR („Senat und Volk von Rom“) steht bis heute auf Kanaldeckeln in Rom."],
        begriffe:[["Senat", "Rat der Adligen"], ["Patrizier", "reiche Adelsfamilien"], ["Plebejer", "einfaches Volk"]],
        aufgabe:{typ:"zuordnen",auftrag:"Wer hatte in der Republik welche Aufgabe?",links:"Amt / Gruppe",rechts:"Aufgabe",paare:[["Konsuln","führen jedes Jahr zu zweit den Staat"],["Senat","berät die Konsuln, erfahrene Adlige"],["Volkstribune","legen Einspruch für die Plebejer ein"],["Patrizier","reiche Adelsfamilien mit viel Macht"]]},
        f:{q:"Wie viele Konsuln regierten gleichzeitig?",a:["Zwei","Einer","Zehn"],e:"Zwei Konsuln sollten sich gegenseitig kontrollieren.",w:["Ein Einzelner sollte nicht zu viel Macht bekommen – darum waren es zwei.","Zehn Konsuln gab es nicht; es waren immer zwei."]} },
      { t:"Augustus und die Kaiserzeit",
        z:"ab 27 v. Chr.",
        bp:"3.1.3",
        figur:"roemer",
        rolle:"Beamter des Kaisers",
        hallo:"Augustus sagt, er habe die Republik wiederhergestellt. Aber wer befiehlt dem Heer? Augustus.",
        einfach:"Nach vielen Bürgerkriegen wurde Augustus der erste Kaiser. Er hatte die ganze Macht. Danach herrschte lange Zeit Frieden im Reich. Das nennt man Pax Romana.",
        txt:[
          "Nach Bürgerkriegen (Caesar wurde 44 v. Chr. ermordet) wurde Octavian der erste Kaiser. Er nannte sich Augustus („der Erhabene“).",
          "Offiziell blieb die Republik bestehen, doch tatsächlich hatte Augustus die ganze Macht. Es folgte eine lange Friedenszeit, die Pax Romana."],
        mehr:[
          "Octavian war der Großneffe und Adoptivsohn Caesars. Nach dem Sieg über Marcus Antonius und Kleopatra bei Actium (31 v. Chr.) herrschte er allein. Er nannte sich „Princeps“ – erster Bürger.",
          "Der Monat August ist nach ihm benannt, der Juli nach Caesar. Die Pax Romana dauerte rund 200 Jahre; in dieser Zeit blühten Handel und Städte im ganzen Reich."],
        aufgabe:{typ:"perspektive",auftrag:"Zwei Römer über Augustus (sinngemäß).",sichten:[["Ein Händler in Rom","Endlich Frieden nach den Bürgerkriegen! Die Straßen sind sicher, der Handel blüht."],["Ein Senator","Augustus sagt, die Republik bestehe weiter. Aber in Wahrheit entscheidet er alles allein."]],frage:"War Augustus ein Retter Roms oder hat er die Republik zerstört? Wäge beide Sichtweisen ab und begründe dein Urteil."},
        f:{q:"Wer war der erste römische Kaiser?",a:["Augustus","Caesar","Romulus"],e:"Caesar wurde nie Kaiser – er wurde 44 v. Chr. ermordet.",w:["Caesar war Diktator, wurde aber 44 v. Chr. ermordet – Kaiser wurde Augustus.","Romulus war der Sage nach der erste König, nicht Kaiser."]} }
    ] },
  { nr:2, titel:"Leben im Imperium",
    ziel:"Ich kann den Alltag in Rom beschreiben und erklären, wie die Römer in Südwestdeutschland lebten.",
    stationen:[
      { t:"Alltag in Rom",
        z:"um 100 n. Chr.",
        bp:"3.1.3",
        figur:"roemerin",
        rolle:"Römische Mutter",
        hallo:"Wir wohnen im dritten Stock einer Insula. Wasser holen wir am Brunnen – und mit offenem Feuer muss man sehr vorsichtig sein.",
        einfach:"In Rom lebten über eine Million Menschen. Reiche wohnten in schönen Häusern, Arme in engen Mietshäusern. Es gab Thermen zum Baden und Spiele im Kolosseum.",
        txt:[
          "Rom hatte etwa eine Million Einwohner. Arme Menschen wohnten in engen, mehrstöckigen Mietshäusern (Insulae), Reiche in Villen. Es gab Thermen, Wasserleitungen (Aquädukte) und Toiletten mit Wasserspülung.",
          "Die Familie führte der Vater (pater familias) mit großer Macht. Viele Arbeiten machten Sklaven. Kaiser hielten das Volk mit „Brot und Spielen“ zufrieden, z. B. Gladiatorenkämpfen im Kolosseum."],
        mehr:[
          "Viele Insulae waren schlecht gebaut, stürzten ein oder brannten. 64 n. Chr. zerstörte ein Großbrand weite Teile Roms. Reiche Familien hatten Fußbodenheizung (Hypokaustum) und eigene Bäder.",
          "Kinder reicher Familien lernten Lesen, Schreiben und Rechnen, oft bei einem gebildeten griechischen Sklaven. Das Kolosseum (eröffnet 80 n. Chr.) fasste etwa 50.000 Zuschauer. Sklaven waren rechtlos – manche wurden aber freigelassen und konnten sogar reich werden."],
        begriffe:[["Insula", "Mietshaus"], ["Aquädukt", "Wasserleitung"]],
        aufgabe:{typ:"zuordnen",auftrag:"Arm oder reich? Wie lebte man in Rom?",links:"Merkmal",rechts:"Lebensweise",paare:[["Wohnung in einer engen Insula","arme Römer"],["Villa mit Garten und Bad","reiche Römer"],["kostenloses Getreide und Spiele im Kolosseum","„Brot und Spiele“ für das Volk"],["Arbeit ohne Lohn und Rechte","Sklaven"]]},
        f:{q:"Was bedeutet „Brot und Spiele“?",a:["Kaiser hielten das Volk mit Essen und Unterhaltung zufrieden","Ein römisches Kochbuch","Ein Brettspiel"],e:"So sicherten sich Kaiser die Gunst des Volkes.",w:["Ein Kochbuch gab es zwar (Apicius), aber gemeint ist Politik.","Gemeint ist die Politik der Kaiser, kein Spiel."]} },
      { t:"Die Römer bei uns: Limes",
        z:"ca. 15 v. Chr.–260 n. Chr.",
        bp:"3.1.3 + Landeskunde",
        figur:"legionaer",
        rolle:"Soldat am Limes",
        hallo:"Ich stehe Wache auf einem Turm am Limes. Von hier sehe ich den nächsten Turm – im Notfall geben wir Signale.",
        einfach:"Die Römer kamen auch nach Baden-Württemberg. Sie bauten eine lange Grenze mit Wachtürmen. Sie heißt Limes. Die Menschen hier übernahmen viel von den Römern.",
        txt:[
          "9 n. Chr. besiegten Germanen unter Arminius drei römische Legionen (Varusschlacht). Danach sicherten die Römer ihre Grenze: den Limes, eine rund 550 km lange Grenzanlage mit Wachtürmen und Kastellen – auch quer durch Baden-Württemberg. Seit 2005 ist er UNESCO-Welterbe.",
          "Die Römer brachten Straßen, Steinhäuser, Wein und Latein mit (Romanisierung). Rottweil (Arae Flaviae) gilt als älteste Stadt Baden-Württembergs."],
        mehr:[
          "Der Obergermanisch-Raetische Limes verlief von Rheinbrohl am Rhein bis Eining an der Donau. In Aalen stand das größte römische Reiterkastell nördlich der Alpen – heute ist dort das Limesmuseum.",
          "Der Limes war keine undurchdringliche Mauer, sondern eine kontrollierte Grenze: An Übergängen wurde gehandelt und Zoll kassiert. Um 260 n. Chr. gaben die Römer das Gebiet auf; die Alamannen ließen sich nieder."],
        merke:"Romanisierung: Menschen in den Provinzen übernehmen römische Sprache und Lebensweise.",
        wusst:"„Mauer“ kommt von murus, „Fenster“ von fenestra, „Keller“ von cellarium – alles Latein!",
        aufgabe:{typ:"ursache",auftrag:"Viele deutsche Wörter stammen aus dem Lateinischen. Ordne zu.",links:"Latein",rechts:"Deutsch",paare:[["murus","Mauer"],["fenestra","Fenster"],["vinum","Wein"],["tegula","Ziegel"],["caseus","Käse"]]},
        f:{q:"Was war der Limes?",a:["Die befestigte Grenze des Römischen Reiches","Ein römischer Kaiser","Ein Fluss in Italien"],e:"Der Limes trennte das Reich von Germanien.",w:["Der Limes war eine Grenzanlage, keine Person.","Der Limes verlief in Germanien, nicht in Italien."]} },
      { t:"Zur selben Zeit: China",
        z:"206 v. Chr.–220 n. Chr.",
        bp:"3.1.3",
        figur:"haendler_cn",
        rolle:"Händler auf der Seidenstraße",
        hallo:"Ich bringe Seide nach Westen. Wie man sie herstellt, verraten wir niemandem!",
        einfach:"Zur gleichen Zeit gab es in China ein großes Kaiserreich. Die Chinesen bauten die Große Mauer. Über die Seidenstraße handelten China und Rom mit Waren wie Seide.",
        txt:[
          "Am anderen Ende der Welt herrschte die Han-Dynastie über ein ähnlich großes Reich. Gegen Angreifer aus dem Norden wurde die Große Mauer ausgebaut.",
          "Über die Seidenstraße kamen chinesische Seide und Gewürze bis nach Rom. In China wurde um 105 n. Chr. das Papier verbessert und verbreitet."],
        mehr:[
          "Die Seidenstraße war kein einzelner Weg, sondern ein Netz von Karawanenrouten durch Wüsten und Gebirge Zentralasiens. Kaum ein Händler reiste die ganze Strecke; Waren wechselten viele Male den Besitzer. Mit ihnen wanderten auch Ideen, Religionen wie der Buddhismus – und Krankheiten.",
          "Die Große Mauer, die Touristen heute besuchen, stammt größtenteils aus der viel späteren Ming-Zeit (ab 1368). Zur Han-Zeit bestand sie vor allem aus gestampfter Erde."],
        aufgabe:{typ:"zuordnen",auftrag:"Rom oder China? Vergleiche die beiden Weltreiche.",links:"Rom",rechts:"China (Han-Dynastie)",paare:[["Limes","Große Mauer"],["Kaiser Augustus","Kaiser der Han-Dynastie"],["Latein als gemeinsame Sprache","chinesische Schriftzeichen"],["Römerstraßen","Seidenstraße (Handelsweg)"]]},
        f:{q:"Wie hieß der Handelsweg zwischen China und dem Mittelmeer?",a:["Seidenstraße","Limes","Via Appia"],e:"Über die Seidenstraße kam Seide nach Rom.",w:["Der Limes war die Grenze Roms, kein Handelsweg.","Die Via Appia war eine Straße in Italien."]} }
    ] },
  { nr:3, titel:"Christentum und Ende Westroms",
    ziel:"Ich kann erklären, wie das Christentum zur Staatsreligion wurde und warum das Weströmische Reich unterging.",
    stationen:[
      { t:"Christentum wird Staatsreligion",
        z:"313 / 380 n. Chr.",
        bp:"3.1.4",
        figur:"christin",
        rolle:"Christin in Rom",
        hallo:"Früher trafen wir uns heimlich in Privathäusern. Seit Kaiser Konstantin dürfen wir unseren Glauben offen leben.",
        einfach:"Zuerst wurden Christen im Römischen Reich verfolgt. Kaiser Konstantin erlaubte das Christentum. Später wurde es die einzige erlaubte Religion im Reich.",
        txt:[
          "Die Christen glaubten nur an einen Gott und verweigerten das Opfer für den Kaiser. Deshalb wurden sie lange verfolgt.",
          "Kaiser Konstantin erlaubte 313 das Christentum. 380 machte Kaiser Theodosius es zur Staatsreligion – nun wurden andere Religionen verboten."],
        mehr:[
          "Jesus von Nazareth wurde um 30 n. Chr. in Jerusalem unter dem römischen Statthalter Pontius Pilatus gekreuzigt. Seine Anhänger, besonders der Apostel Paulus, verbreiteten den Glauben im Reich.",
          "Unter Kaiser Nero (64 n. Chr.) und Diokletian (ab 303) wurden Christen grausam verfolgt. Konstantin förderte den Bau von Kirchen und ließ sich kurz vor seinem Tod taufen. 391/392 verbot Kaiser Theodosius die alten Kulte."],
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Geschichte des Christentums im Römischen Reich.",items:["Jesus lebt in Palästina (um 30 n. Chr.)","Christen werden verfolgt","Konstantin erlaubt das Christentum (313)","Theodosius macht es zur Staatsreligion (380)"]},
        f:{q:"Warum wurden Christen verfolgt?",a:["Sie verweigerten die Verehrung des Kaisers als Gott","Sie zahlten keine Steuern","Sie lebten in Ägypten"],e:"Der Kaiserkult war Pflicht.",w:["Steuern zahlten die Christen; verfolgt wurden sie wegen des Kaiseropfers.","Die Christen lebten im ganzen Römischen Reich."]} },
      { t:"Das Ende Westroms",
        z:"375–476 n. Chr.",
        bp:"3.1.4",
        figur:"germane",
        rolle:"Germanischer Krieger",
        hallo:"Wir dienen schon lange im römischen Heer. Jetzt nehmen sich unsere Anführer selbst die Macht.",
        einfach:"Das Römische Reich wurde geteilt. Germanische Völker kamen in das Reich. 476 setzte ein Germane den letzten Kaiser in Westrom ab. Damit beginnt das Mittelalter.",
        txt:[
          "Um 375 drangen die Hunnen aus Asien nach Europa vor. Viele germanische Völker flohen und zogen ins Römische Reich – die Völkerwanderung.",
          "395 wurde das Reich geteilt. Das Westreich war geschwächt: Geldnot, Machtkämpfe, Angriffe. 476 setzte der germanische Heerführer Odoaker den letzten Kaiser Romulus Augustulus ab. Das Oströmische Reich (Byzanz) bestand bis 1453."],
        mehr:[
          "Viele Germanen lebten schon als Bauern oder Soldaten im Reich, bevor es unterging. 410 plünderten die Westgoten die Stadt Rom, 455 die Vandalen. Der Untergang war ein langer Prozess: Steuern brachen weg, Kaiser wechselten oft, Provinzen gingen verloren.",
          "Odoaker schickte die Herrscherzeichen nach Konstantinopel. Vieles blieb erhalten: die lateinische Sprache, das römische Recht und die Kirche."],
        merke:"476 n. Chr. – Ende Westroms = Beginn des Mittelalters.",
        aufgabe:{typ:"ursache",auftrag:"Ordne Ursachen und Folgen zu.",links:"Ursache",rechts:"Folge",paare:[["Die Hunnen drängen nach Westen","Germanische Völker ziehen ins Römische Reich"],["Hohe Kosten für Heer und Grenzschutz","Steuern steigen, die Wirtschaft leidet"],["Odoaker setzt 476 den letzten Kaiser ab","Ende des Weströmischen Reiches"]]},
        f:{q:"Was löste die Völkerwanderung aus?",a:["Der Vorstoß der Hunnen um 375","Die Erfindung des Buchdrucks","Eine Hungersnot in Ägypten"],e:"Die Hunnen trieben germanische Völker vor sich her.",w:["Der Buchdruck wurde erst um 1450 erfunden.","Eine Hungersnot in Ägypten löste die Völkerwanderung nicht aus."]} }
    ] }
  ]
});
