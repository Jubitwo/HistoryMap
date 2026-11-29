/* Level 5: Metallzeit & Kelten
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"metallzeit", name:"Metallzeit & Kelten", kurz:"Metallzeit", zeit:"ca. 2200 bis 15 v. Chr. (Mitteleuropa)",
  farbe:"#b5762a", bild:"kelten", welt:"wald", bp:"3.1.2 (Vorgeschichte) + Landeskunde",
  bauteil:"Bronze-Zahnrad",
  fund:{name:"Goldene Gewandnadel aus Hochdorf",art:"Sachquelle",text:"Im Grab eines keltischen Fürsten bei Hochdorf (Kreis Ludwigsburg, um 530 v. Chr.) fand man Gold, ein Bronzesofa und einen riesigen Kessel aus Griechenland. Die Beigaben zeigen Reichtum und weiten Handel."},
  minispiel:{typ:"wahrfalsch",titel:"Metall-Check",text:"Wahr oder falsch?",aussagen:[["Bronze besteht aus Kupfer und Zinn.",true,"Meist etwa 9 Teile Kupfer und 1 Teil Zinn."],["Eisen ist weicher als Bronze.",false,"Eisen ist härter."],["Eisenerz gibt es fast überall.",true,"Darum konnten sich viele Menschen Eisenwerkzeuge leisten."],["Die Kelten lebten auch in Baden-Württemberg.",true,"Zum Beispiel an der Heuneburg an der Donau."],["Mit der Metallzeit verschwanden alle Unterschiede zwischen Arm und Reich.",false,"Im Gegenteil: Die Unterschiede wuchsen."],["Die Heuneburg ist eine Keltensiedlung an der Donau.",true,"Sie war eine der größten Siedlungen nördlich der Alpen."]]},
  beginn:{ ereignis:"Bronze wird hergestellt (ca. 2200 v. Chr.)", grund:"Aus Kupfer und Zinn entsteht Bronze – härter als Kupfer. Werkzeuge, Waffen und Schmuck aus Metall verändern Handel und Gesellschaft." },
  ende:{ ereignis:"Die Römer erobern das Alpenvorland (15 v. Chr.)", grund:"Mit den Römern kommen Schrift und Verwaltung nach Süddeutschland. Gleichzeitig gab es am Nil schon lange Hochkulturen – dorthin geht die Reise jetzt." },
  zeitstrahl:[[-2200, "um 2200 v. Chr.", "Beginn der Bronzezeit bei uns"], [-800, "um 800 v. Chr.", "Beginn der Eisenzeit"], [-600, "um 600 v. Chr.", "Blütezeit der Heuneburg"], [-15, "15 v. Chr.", "Römer erobern das Alpenvorland"]],
  stunden:[
  { nr:1, titel:"Bronze, Eisen und Kelten",
    ziel:"Ich kann erklären, wie Metalle Handel und Gesellschaft veränderten, und kenne keltische Fundorte in Baden-Württemberg.",
    stationen:[
      { t:"Bronze – das neue Material",
        z:"ab ca. 2200 v. Chr.",
        bp:"3.1.2",
        figur:"schmied",
        rolle:"Bronzegießer",
        hallo:"Zinn kommt von weit her – aus Gebirgen, viele Tagesreisen entfernt. Deshalb ist meine Bronze so wertvoll.",
        einfach:"Bronze ist eine Mischung aus Kupfer und Zinn. Daraus machte man Werkzeuge, Waffen und Schmuck. Für Bronze brauchte man Handel. Manche Menschen wurden dadurch reich.",
        txt:[
          "Bronze besteht aus etwa 9 Teilen Kupfer und 1 Teil Zinn. Das Metall wird geschmolzen und in Formen gegossen.",
          "Kupfer und Zinn kamen selten an einem Ort vor – deshalb entstand Handel über weite Strecken. Wer Metall besaß, wurde reich und mächtig: Es bildeten sich Fürsten."],
        mehr:[
          "Zinn war in Mitteleuropa selten; es kam unter anderem aus dem Erzgebirge oder aus Cornwall in England. Bernstein von der Ostsee, Salz aus den Alpen und Metalle wurden über weite Handelswege getauscht.",
          "Die Himmelsscheibe von Nebra (um 1600 v. Chr.) zeigt Sonne, Mond und Sterne aus Gold auf Bronze – vermutlich half sie, die Zeit im Jahr zu bestimmen. Reiche Gräber unter Grabhügeln zeigen: Die Gesellschaft teilte sich stärker in Arm und Reich."],
        merke:"Bronze = Kupfer + Zinn. Metall brachte Handel und Unterschiede zwischen Arm und Reich.",
        begriffe:[["Legierung", "Mischung aus Metallen"]],
        aufgabe:{typ:"luecke",auftrag:"Fülle die Lücken.",text:"Bronze ist eine Mischung aus [Kupfer] und [Zinn]. Weil man diese Rohstoffe nicht überall fand, entstand weiträumiger [Handel]. Manche Menschen wurden reich – die Unterschiede zwischen Arm und [Reich] wuchsen.",extra:["Eisen","Gold","Krieg"]},
        f:{q:"Woraus besteht Bronze?",a:["Kupfer und Zinn","Eisen und Gold","Stein und Ton"],e:"Bronze ist eine Legierung aus Kupfer und Zinn.",w:["Eisen und Gold ergeben keine Bronze – Bronze ist Kupfer mit Zinn.","Stein und Ton sind keine Metalle."]} },
      { t:"Eisen",
        z:"ab ca. 800 v. Chr.",
        bp:"3.1.2",
        figur:"schmied",
        rolle:"Eisenschmied",
        hallo:"Im Rennofen wird das Erz glühend heiß – flüssig wird das Eisen aber nicht. Ich muss es lange schmieden.",
        einfach:"Eisen ist härter als Bronze. Eisenerz gibt es fast überall. Deshalb konnten viele Menschen Eisenwerkzeuge bekommen. Das war ein großer Fortschritt für die Landwirtschaft.",
        txt:[
          "Eisenerz gibt es fast überall. Eisen ist härter und billiger als Bronze. Dafür braucht man aber sehr heiße Öfen.",
          "Pflugscharen, Äxte und Schwerter aus Eisen machten Arbeit und Krieg effektiver."],
        mehr:[
          "Im Rennofen entstand aus Erz und Holzkohle eine schwammartige Eisenmasse (Luppe). Der Schmied erhitzte sie immer wieder und schlug mit dem Hammer die Schlacke heraus. Bei Neuenbürg im Nordschwarzwald fand man Reste keltischer Eisenverhüttung.",
          "Die ältere Eisenzeit (ca. 800–450 v. Chr.) heißt nach einem Fundort in Österreich Hallstattzeit, die jüngere (ca. 450–15 v. Chr.) nach einem Fundort in der Schweiz Latènezeit."],
        aufgabe:{typ:"zuordnen",auftrag:"Bronze oder Eisen?",links:"Merkmal",rechts:"Metall",paare:[["Kupfer und Zinn müssen über weite Wege gehandelt werden","Bronze"],["Erz gibt es fast überall","Eisen"],["härter, braucht aber sehr heiße Öfen","Eisen (Herstellung)"],["früher genutzt (ab ca. 2200 v. Chr.)","Bronze (Zeit)"]]},
        f:{q:"Warum setzte sich Eisen durch?",a:["Eisenerz gibt es fast überall und Eisen ist hart","Eisen ist leichter als Holz","Eisen rostet nie"],e:"Häufiges Vorkommen und Härte.",w:["Eisen ist schwerer als Holz.","Eisen rostet – das ist einer seiner Nachteile."]} },
      { t:"Die Kelten in Baden-Württemberg",
        z:"ca. 800–15 v. Chr.",
        bp:"Landeskunde",
        figur:"kelte",
        rolle:"Keltischer Händler",
        hallo:"Auf der Heuneburg treffen sich Händler von weit her. Ich habe Wein aus dem Süden in schönen griechischen Gefäßen dabei!",
        einfach:"Die Kelten lebten vor über 2.500 Jahren auch bei uns. Sie waren gute Handwerker und Händler. Ein berühmter Ort ist die Heuneburg an der Donau. Dort gab es eine große Siedlung.",
        txt:[
          "Die Kelten lebten in weiten Teilen Europas. An der Donau bei Herbertingen lag die Heuneburg – um 600 v. Chr. eine der ältesten Städte nördlich der Alpen, mit einer Lehmziegelmauer nach Mittelmeer-Vorbild.",
          "In Hochdorf bei Eberdingen fand man das Grab eines Keltenfürsten (um 530 v. Chr.) mit goldverzierten Schuhen, einem Wagen und einem riesigen Bronzekessel."],
        mehr:[
          "Auf der Heuneburg lebten um 600 v. Chr. vermutlich mehrere Tausend Menschen. Ihre Lehmziegelmauer ist nördlich der Alpen einmalig und zeigt Kontakte zum Mittelmeer. Das Fürstengrab von Hochdorf wurde 1978 unberaubt ausgegraben; man kann es im Keltenmuseum Hochdorf besichtigen.",
          "Die Kelten selbst schrieben kaum. Vieles wissen wir aus Funden – und aus Berichten griechischer und römischer Autoren, die die Kelten aus ihrer eigenen Sicht beschrieben."],
        wusst:"Viele Fluss- und Ortsnamen sind keltisch, z. B. Neckar, Rhein und Donau.",
        aufgabe:{typ:"quelle",auftrag:"Untersuche die Grabbeigaben als Sachquelle.",quelle:"Im Grab des Keltenfürsten von Hochdorf (um 530 v. Chr.): ein bronzenes Sofa, ein vierrädriger Wagen, Trinkhörner, ein riesiger Bronzekessel aus Griechenland, Schuhe und ein Dolch mit Goldblech.",herkunft:"Fundbeschreibung, Fürstengrab von Eberdingen-Hochdorf (Kreis Ludwigsburg)",fragen:[{q:"Was verraten die Beigaben über den Toten?",a:["Er war reich und mächtig","Er war ein armer Bauer","Er war ein römischer Soldat"],e:"Gold und kostbare Beigaben zeigen hohen Rang."},{q:"Was zeigt der Kessel aus Griechenland?",a:["Die Kelten trieben Fernhandel","Die Kelten wohnten in Griechenland","Der Kessel wurde gestohlen"],e:"Waren aus dem Mittelmeerraum kamen über Handelswege an die Donau."}]},
        f:{q:"Was war die Heuneburg?",a:["Eine frühe keltische Stadt an der Donau","Eine römische Kaserne","Eine Burg aus dem Mittelalter"],e:"Die Heuneburg war ein keltischer Fürstensitz.",w:["Die Römer kamen erst Jahrhunderte später an die Donau.","Die Heuneburg ist viel älter – um 600 v. Chr."]} }
    ] }
  ]
});
