/* Stunde 4 für „neuzeit“ – Neues Weltbild, Eroberung, Sklavenhandel, Hexenverfolgung */
HM.stunde("neuzeit", {
  nr: 4,
  titel: "Neue Welten – neue Gewalt",
  ziel: "Ich kann das neue Weltbild erklären, die Eroberung Amerikas aus verschiedenen Sichtweisen beurteilen und die Folgen von Sklavenhandel und Hexenverfolgung beschreiben.",
  stationen: [
    { t: "Ein neues Weltbild",
      z: "1543",
      bp: "3.2.2",
      figur: "astronomin",
      rolle: "Gehilfin eines Sternforschers",
      hallo: "Die Erde steht im Mittelpunkt? Falsch! Kopernikus hat berechnet: Die Erde dreht sich um die Sonne.",
      einfach: "Im Mittelalter glaubten die meisten Menschen: Die Erde ist der Mittelpunkt der Welt. Nikolaus Kopernikus zeigte 1543: Die Erde und die anderen Planeten kreisen um die Sonne. Das nennt man das heliozentrische Weltbild.",
      txt: [
        "Lange galt das geozentrische Weltbild: Die Erde steht im Mittelpunkt, Sonne und Planeten kreisen um sie. So stand es auch in den Lehren der Kirche.",
        "1543 veröffentlichte Nikolaus Kopernikus seine Berechnungen: Die Sonne steht im Mittelpunkt, die Erde dreht sich um sich selbst und um die Sonne (heliozentrisches Weltbild). Galileo Galilei bestätigte das später mit dem Fernrohr – und musste 1633 vor der Kirche widerrufen."
      ],
      mehr: [
        "Die „Kopernikanische Wende“ steht für eine neue Haltung: Man prüfte die Welt durch Beobachtung und Berechnung, statt nur alten Autoritäten zu glauben. Dieses Denken wurde zur Grundlage der modernen Naturwissenschaften."
      ],
      merke: "Kopernikus (1543): Nicht die Erde, sondern die Sonne steht im Mittelpunkt – das heliozentrische Weltbild.",
      begriffe: [["geozentrisch", "Erde im Mittelpunkt"], ["heliozentrisch", "Sonne im Mittelpunkt"]],
      aufgabe:{typ:"zuordnen",auftrag:"Geozentrisch oder heliozentrisch?",links:"Aussage",rechts:"Weltbild",paare:[["Die Erde steht still im Mittelpunkt.","geozentrisch"],["Die Erde kreist um die Sonne.","heliozentrisch"],["So lehrte es die Kirche im Mittelalter.","geozentrisch (alte Lehre)"],["Kopernikus und Galilei","heliozentrisch (neue Forschung)"]]},
      f: {q:"Was besagt das heliozentrische Weltbild?",a:["Die Erde kreist um die Sonne","Die Sonne kreist um die Erde","Die Erde ist eine Scheibe"],e:"Kopernikus veröffentlichte es 1543.",w:["Das ist das alte, geozentrische Weltbild.","Dass die Erde eine Kugel ist, wusste man schon seit der Antike."]} },
    { t: "Azteken und Spanier",
      z: "1519 bis 1521",
      bp: "3.2.2",
      figur: "seefahrer",
      rolle: "Übersetzerin am Hof von Tenochtitlan",
      hallo: "Unsere Hauptstadt Tenochtitlan war größer als fast jede Stadt in Europa. Dann kamen Hernán Cortés und seine Männer …",
      einfach: "In Mexiko lebten die Azteken. Ihre Hauptstadt Tenochtitlan lag auf einer Insel in einem See und war riesig. 1519 kam der Spanier Hernán Cortés mit Soldaten. Mit Verbündeten, Pferden und Gewehren eroberte er das Reich. Viele Azteken starben an Krankheiten wie Pocken.",
      txt: [
        "Die Azteken herrschten über ein großes Reich in Mexiko. Ihre Hauptstadt Tenochtitlan lag auf Inseln in einem See, hatte Tempelpyramiden, Märkte und Kanäle und vielleicht 200.000 Einwohner.",
        "1519 landete der Spanier Hernán Cortés mit wenigen hundert Soldaten. Er verbündete sich mit Völkern, die von den Azteken unterdrückt wurden, und eroberte 1521 die Hauptstadt. Pferde, Stahlwaffen und Gewehre halfen ihm – noch mehr aber Krankheiten wie die Pocken, gegen die die Menschen in Amerika keine Abwehrkräfte hatten."
      ],
      mehr: [
        "In den folgenden Jahrzehnten starb ein großer Teil der Bevölkerung Amerikas durch Krieg, Zwangsarbeit und eingeschleppte Krankheiten. Die Spanier brachten Gold und Silber nach Europa. Auf Tenochtitlan wurde Mexiko-Stadt gebaut; der Adler auf der Kaktee in der Flagge Mexikos erinnert an die Gründungssage der Azteken."
      ],
      merke: "1519–1521 eroberte Cortés das Aztekenreich – mit Verbündeten, Waffen und vor allem durch eingeschleppte Krankheiten.",
      begriffe: [["Azteken", "Volk mit großem Reich in Mexiko"], ["Konquistador", "spanischer Eroberer in Amerika"]],
      aufgabe: { typ: "ursache", auftrag: "Warum konnten wenige Spanier das Aztekenreich erobern?", links: "Ursache", rechts: "Folge", paare: [["Pocken und andere Krankheiten aus Europa", "Sehr viele Azteken sterben"], ["Unterdrückte Völker hassen die Azteken", "Sie verbünden sich mit Cortés"], ["Pferde, Stahl und Gewehre", "Die Spanier sind im Kampf überlegen"]] },
      f: {q:"Was trug am meisten zum Tod vieler Menschen in Amerika bei?",a:["Eingeschleppte Krankheiten wie die Pocken","Erdbeben","Kälte"],e:"Gegen europäische Krankheiten hatten die Menschen in Amerika keine Abwehrkräfte.",w:["Ein Erdbeben war nicht die Ursache.","Mexiko ist warm – Kälte spielte keine Rolle."]} },
    { t: "Dreieckshandel und Sklaverei",
      z: "ca. 1500 bis 1850",
      bp: "3.2.2",
      figur: "zeitzeugin",
      rolle: "Historikerin aus Ghana",
      hallo: "Millionen Menschen wurden aus Afrika verschleppt. Ihre Geschichte gehört genauso zur Geschichte der Neuzeit wie die der Entdecker.",
      einfach: "Europäer brachten Waren nach Afrika. Dort tauschten sie die Waren gegen Menschen. Diese Menschen wurden als Sklaven nach Amerika verschleppt. Dort mussten sie auf Plantagen arbeiten. Zucker, Baumwolle und Tabak kamen dann nach Europa. Das nennt man Dreieckshandel.",
      txt: [
        "Auf den Plantagen in Amerika wurden viele Arbeitskräfte gebraucht. Europäische Händler brachten Waffen, Stoffe und Alkohol nach Westafrika und tauschten sie gegen gefangene Menschen. Diese wurden unter grausamen Bedingungen über den Atlantik verschleppt.",
        "In Amerika mussten sie als Sklaven auf Zucker-, Baumwoll- und Tabakplantagen arbeiten. Diese Waren wurden nach Europa verkauft. Etwa 12 Millionen Menschen wurden so verschleppt; viele starben schon auf der Überfahrt."
      ],
      mehr: [
        "Der Sklavenhandel wurde mit Rassismus begründet: Afrikaner seien weniger wert. Viele Versklavte leisteten Widerstand. Großbritannien verbot den Sklavenhandel 1807, in den USA endete die Sklaverei erst 1865 nach dem Bürgerkrieg."
      ],
      merke: "Dreieckshandel: Waren nach Afrika – versklavte Menschen nach Amerika – Plantagenwaren nach Europa. Rund 12 Millionen Menschen wurden verschleppt.",
      begriffe: [["Plantage", "großer landwirtschaftlicher Betrieb mit einer Pflanzenart"], ["Sklaverei", "Menschen werden wie Eigentum behandelt"], ["Rassismus", "Abwertung von Menschen wegen ihrer Herkunft oder Hautfarbe"]],
      aufgabe: { typ: "zuordnen", auftrag: "Was wurde auf welcher Strecke des Dreieckshandels transportiert?", links: "Strecke", rechts: "Ladung", paare: [["Europa → Afrika", "Waffen, Stoffe, Alkohol"], ["Afrika → Amerika", "verschleppte Menschen"], ["Amerika → Europa", "Zucker, Baumwolle, Tabak"]] },
      f: {q:"Was wurde auf der Strecke von Afrika nach Amerika verschleppt?",a:["Versklavte Menschen","Zucker und Tabak","Gold aus Europa"],e:"Rund 12 Millionen Menschen wurden verschleppt.",w:["Zucker und Tabak gingen von Amerika nach Europa.","Gold kam eher aus Amerika nach Europa."]} },
    { t: "Hexenverfolgung",
      z: "ca. 1450 bis 1750",
      bp: "3.2.2",
      figur: "bauer_fr",
      rolle: "Bäuerin, deren Nachbarin angeklagt wurde",
      hallo: "Erst gab es Hagel, dann starb die Kuh – und plötzlich hieß es, die alte Grete sei eine Hexe. Unter der Folter hat sie alles gestanden.",
      einfach: "Vom 15. bis 18. Jahrhundert wurden in Europa Menschen als Hexen angeklagt. Man gab ihnen die Schuld an Unwetter, Krankheit oder Missernten. Unter Folter gestanden viele Dinge, die nicht stimmten. Zehntausende wurden getötet, die meisten waren Frauen.",
      txt: [
        "Die Hexenverfolgung war nicht vor allem eine Sache des Mittelalters, sondern der frühen Neuzeit: Ihr Höhepunkt lag um 1560–1630. Wenn Unwetter, Seuchen oder Missernten kamen, suchten Menschen Schuldige. Nachbarn beschuldigten sich gegenseitig der Hexerei.",
        "In den Prozessen wurde gefoltert. Unter Schmerzen gestanden die Angeklagten erfundene Taten und nannten weitere Namen. In Europa wurden etwa 40.000 bis 60.000 Menschen hingerichtet, die meisten Frauen. Der Südwesten Deutschlands gehörte zu den Gebieten mit besonders vielen Verfolgungen."
      ],
      mehr: [
        "Das Buch „Hexenhammer“ (1486) lieferte eine Anleitung zur Verfolgung. Schon damals gab es Kritiker: Der Jesuit Friedrich Spee schrieb 1631, dass die Folter Unschuldige zu falschen Geständnissen zwinge. Mit der Aufklärung endeten die Prozesse."
      ],
      merke: "Die Hexenverfolgung (Höhepunkt um 1560–1630) war vor allem eine Gewalt der frühen Neuzeit – Folter erzwang falsche Geständnisse.",
      begriffe: [["Sündenbock", "jemand, dem man die Schuld für ein Unglück gibt"], ["Folter", "Quälen, um ein Geständnis zu erzwingen"]],
      aufgabe:{typ:"quelle",auftrag:"Lies die Kritik des Jesuiten Friedrich Spee (sinngemäß, gekürzt).",quelle:"Die Folter ist so grausam, dass die Angeklagten lieber alles gestehen, was man ihnen vorsagt, als weiter gequält zu werden. Würde man mich selbst foltern, so würde auch ich gestehen, eine Hexe zu sein.",herkunft:"Friedrich Spee: Cautio Criminalis, 1631 (sinngemäß in heutigem Deutsch)",fragen:[{q:"Was kritisiert Spee?",a:["Dass Geständnisse unter Folter nichts beweisen","Dass zu wenige Hexen verbrannt werden","Dass es keine Gerichte gibt"],e:"Unter Folter gesteht jeder alles."},{q:"Warum ist Spees Aussage mutig?",a:["Er stellt sich als Geistlicher gegen die verbreitete Verfolgung","Er war selbst ein Richter, der Hexen verurteilte","Er wollte König werden"],e:"Er veröffentlichte die Schrift zunächst ohne Namen."}]},
      f: {q:"Warum gestanden viele Angeklagte in Hexenprozessen?",a:["Weil sie gefoltert wurden","Weil sie wirklich zaubern konnten","Weil sie Geld bekamen"],e:"Schon Friedrich Spee kritisierte 1631 die Folter.",w:["Hexerei gibt es nicht – die Geständnisse waren erzwungen.","Geld bekamen eher die Ankläger und Henker, nicht die Angeklagten."]} }
  ]
});
