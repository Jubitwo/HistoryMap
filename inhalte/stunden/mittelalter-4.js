/* Stunde 4 für „mittelalter“ – Ritter, Handwerk, Stadt bei uns */
HM.stunde("mittelalter", {
  nr: 4,
  titel: "Ritter, Zünfte und unsere Stadt",
  ziel: "Ich kann das Mittelalter gliedern, das Leben von Rittern und Handwerkern beschreiben und Spuren des Mittelalters in Bad Saulgau erkennen.",
  stationen: [
    { t: "Früh-, Hoch- und Spätmittelalter",
      z: "ca. 500 bis 1500",
      bp: "3.2.1",
      figur: "moench",
      rolle: "Chronist im Kloster",
      hallo: "Tausend Jahre Mittelalter – das ist eine lange Zeit! Wir teilen sie in drei Abschnitte.",
      einfach: "Das Mittelalter dauerte etwa 1000 Jahre, von ca. 500 bis 1500. Man teilt es in drei Teile: Frühmittelalter, Hochmittelalter und Spätmittelalter.",
      txt: [
        "Das Mittelalter dauerte rund 1000 Jahre – vom Ende Westroms (476) bis etwa 1500. Historiker teilen es in drei Abschnitte: Frühmittelalter (ca. 500–1050), Hochmittelalter (ca. 1050–1250) und Spätmittelalter (ca. 1250–1500).",
        "Im Frühmittelalter entstand das Frankenreich, Klöster wurden gegründet. Im Hochmittelalter wuchsen die Städte, Burgen und große Kirchen wurden gebaut, es gab die Kreuzzüge. Im Spätmittelalter brachen Pest und Hungersnöte aus – gleichzeitig blühten Handel und Städte."
      ],
      mehr: [
        "Der Name „Mittelalter“ stammt von Gelehrten der Renaissance. Sie sahen die Zeit als „mittlere Zeit“ zwischen der bewunderten Antike und ihrer eigenen Gegenwart. Dass das Mittelalter „finster“ gewesen sei, ist ein Vorurteil: Es gab Universitäten, Erfindungen wie die Brille und großartige Bauwerke."
      ],
      merke: "Mittelalter (ca. 500–1500): Frühmittelalter – Hochmittelalter – Spätmittelalter.",
      begriffe: [["Frühmittelalter", "ca. 500–1050"], ["Hochmittelalter", "ca. 1050–1250"], ["Spätmittelalter", "ca. 1250–1500"]],
      aufgabe: { typ: "zuordnen", auftrag: "Ordne die Ereignisse den Abschnitten des Mittelalters zu.", links: "Ereignis", rechts: "Abschnitt", paare: [["Kaiserkrönung Karls des Großen (800)", "Frühmittelalter"], ["Erster Kreuzzug (1096)", "Hochmittelalter"], ["Die Pest in Europa (ab 1347)", "Spätmittelalter"]] },
      f: {q:"In welche drei Abschnitte teilt man das Mittelalter?",a:["Früh-, Hoch- und Spätmittelalter","Stein-, Bronze- und Eisenzeit","Antike, Barock und Neuzeit"],e:"Die Grenzen sind ungefähre Angaben.",w:["Stein-, Bronze- und Eisenzeit sind ältere Epochen.","Antike und Neuzeit liegen vor und nach dem Mittelalter; Barock ist ein Kunststil."]} },
    { t: "Vom Pagen zum Ritter",
      z: "ca. 1100 bis 1400",
      bp: "3.2.1",
      figur: "ritter",
      rolle: "Ritter von der Burg",
      hallo: "Mit sieben Jahren kam ich als Page auf eine fremde Burg. Erst mit 21 wurde ich zum Ritter geschlagen!",
      einfach: "Ein Junge aus einer Adelsfamilie wurde mit etwa 7 Jahren Page. Mit 14 wurde er Knappe und half einem Ritter. Mit etwa 21 Jahren bekam er den Ritterschlag. Ein Ritter sollte tapfer, treu und höflich sein.",
      txt: [
        "Söhne aus Adelsfamilien kamen mit etwa sieben Jahren als Page an eine fremde Burg. Sie lernten gutes Benehmen, Reiten und den Umgang mit Waffen. Mit etwa 14 Jahren wurden sie Knappe und begleiteten einen Ritter, pflegten seine Rüstung und sein Pferd.",
        "Mit etwa 21 Jahren erhielten sie den Ritterschlag (die Schwertleite). Ein Ritter sollte tapfer, treu gegenüber seinem Herrn, fromm und höflich sein und Schwache schützen. Bei Turnieren zeigten Ritter ihr Können."
      ],
      mehr: [
        "Das Ideal und die Wirklichkeit waren oft verschieden: Manche Ritter überfielen Kaufleute oder plünderten Dörfer („Raubritter“). Ab dem 14. Jahrhundert verloren die Ritter an Bedeutung, weil Fußtruppen mit Langbogen, Spießen und später Feuerwaffen sie besiegen konnten."
      ],
      merke: "Page – Knappe – Ritter: Ritter sollten tapfer, treu und höflich sein (ritterliche Tugenden).",
      begriffe: [["Page", "Junge, der auf einer Burg erzogen wird"], ["Knappe", "Gehilfe eines Ritters"], ["Ritterschlag", "feierliche Aufnahme in den Ritterstand"]],
      aufgabe: { typ: "reihenfolge", auftrag: "Bringe den Weg zum Ritter in die richtige Reihenfolge.", items: ["Geburt in einer Adelsfamilie", "mit 7 Jahren Page auf einer fremden Burg", "mit 14 Jahren Knappe eines Ritters", "mit etwa 21 Jahren Ritterschlag", "Teilnahme an Turnieren und Kriegszügen"] },
      f: {q:"Wie hieß ein junger Gehilfe eines Ritters?",a:["Knappe","Vasall","Zunftmeister"],e:"Vor dem Knappen war man Page.",w:["Ein Vasall ist ein Lehnsmann eines Herrn.","Ein Zunftmeister leitete eine Handwerkerzunft."]} },
    { t: "Handwerk und Zünfte",
      z: "ca. 1200 bis 1800",
      bp: "3.2.1",
      figur: "buerger_ma",
      rolle: "Bäckermeister",
      hallo: "Ohne die Zunft darf ich nicht backen. Sie bestimmt, wie groß mein Brot ist und was es kostet!",
      einfach: "In der mittelalterlichen Stadt schlossen sich Handwerker zu Zünften zusammen. Die Zunft legte Preise, Qualität und Ausbildung fest. Man wurde Lehrling, dann Geselle und dann Meister.",
      txt: [
        "Handwerker eines Berufs – etwa Bäcker, Schmiede oder Weber – schlossen sich in der Stadt zu einer Zunft zusammen. Die Zunft legte Preise, Qualität und Arbeitszeiten fest und bestimmte, wie viele Meister es geben durfte. Wer betrog, wurde bestraft.",
        "Die Ausbildung war genau geregelt: Ein Lehrling lernte einige Jahre bei einem Meister. Als Geselle ging er auf Wanderschaft, um in anderen Städten dazuzulernen. Mit einem Meisterstück konnte er schließlich Meister werden und eine eigene Werkstatt eröffnen."
      ],
      mehr: [
        "Die Zünfte kümmerten sich auch um ihre Mitglieder: Sie halfen Witwen und Kranken. Im Laufe der Zeit wollten sie im Stadtrat mitbestimmen, was zu Zunftkämpfen mit den reichen Kaufmannsfamilien (Patriziern) führte. Lehrling, Geselle, Meister – diese Stufen gibt es im Handwerk bis heute."
      ],
      merke: "Zünfte regelten Preise, Qualität und Ausbildung: Lehrling – Geselle – Meister (gilt bis heute).",
      begriffe: [["Zunft", "Zusammenschluss von Handwerkern eines Berufs"], ["Geselle", "ausgebildeter Handwerker, noch kein Meister"], ["Meisterstück", "Prüfungsarbeit, um Meister zu werden"]],
      aufgabe:{typ:"reihenfolge",auftrag:"Wie wurde man Meister? Ordne.",items:["Lehre bei einem Meister","Gesellenprüfung","Wanderschaft in andere Städte","Meisterstück anfertigen","Aufnahme in die Zunft als Meister"]},
      f: {q:"In welcher Reihenfolge verlief die Ausbildung im Handwerk?",a:["Lehrling – Geselle – Meister","Meister – Geselle – Lehrling","Page – Knappe – Ritter"],e:"Diese Stufen gibt es im Handwerk bis heute.",w:["Meister war man erst am Ende der Ausbildung.","Page – Knappe – Ritter ist der Weg zum Ritter, nicht ins Handwerk."]} },
    { t: "Bad Saulgau im Mittelalter",
      z: "1239 bis 1806",
      bp: "3.2.1",
      figur: "archivar",
      rolle: "Stadtführerin in Saulgau",
      hallo: "Stadtmauer, Tore, Spital – in Saulgau kannst du das Mittelalter heute noch entdecken!",
      einfach: "Saulgau wird 1239 als Stadt erwähnt. 1288 bekam es das Marktrecht. Die Stadt hatte eine Stadtmauer mit Toren. 1376 wurde ein Spital für Alte und Kranke gegründet. Lange gehörte Saulgau zu Österreich (den Habsburgern), erst 1806 kam es zu Württemberg.",
      txt: [
        "Eine Urkunde von 1239 nennt Saulgau zum ersten Mal sicher als Stadt. 1288 verlieh König Rudolf von Habsburg das Marktrecht, und 1299 kam Saulgau an die Habsburger. Als Teil von Vorderösterreich gehörte die Stadt mehr als 500 Jahre zu Österreich – bis sie 1806 durch Napoleon an das Königreich Württemberg fiel.",
        "Saulgau war von einer Stadtmauer mit Graben und Toren umgeben. 1376 stiftete Katharina Steglin ein Spital, in dem alte, kranke und arme Bürger versorgt wurden. Teile der Stadtmauer, das „Katzentürmle“ und alte Gebäude wie das Buchauer Amtshaus erinnern bis heute daran."
      ],
      mehr: [
        "Lange bestimmten die Äbtissinnen des Damenstifts Buchau über Saulgau mit – das Buchauer Amtshaus war ihr Verwaltungssitz in der Stadt. Ein großer Stadtbrand zerstörte 1733 viele Häuser. Im Stadtmuseum kannst du mehr über die Geschichte erfahren."
      ],
      merke: "Saulgau ist seit 1239 als Stadt belegt, erhielt 1288 das Marktrecht, gehörte über 500 Jahre zu Habsburg/Österreich und kam 1806 zu Württemberg.",
      wusst: "Weil Saulgau so lange zu Österreich gehörte, findet man im Stadtmuseum sogar Spuren von Kaiserin Maria Theresia.",
      begriffe: [["Marktrecht", "Recht, einen Markt abzuhalten"], ["Spital", "Einrichtung für Alte, Kranke und Arme"], ["Vorderösterreich", "habsburgische Gebiete im Südwesten Deutschlands"]],
      aufgabe: { typ: "reihenfolge", auftrag: "Ordne die Ereignisse der Saulgauer Stadtgeschichte.", items: ["Saulgau wird als Stadt erwähnt (1239)", "Marktrecht durch König Rudolf (1288)", "Saulgau kommt an Habsburg (1299)", "Gründung des Spitals (1376)", "Großer Stadtbrand (1733)", "Saulgau wird württembergisch (1806)"] },
      f: {q:"Zu welchem Herrscherhaus gehörte Saulgau von 1299 bis 1806?",a:["Zu den Habsburgern (Österreich)","Zu den Königen von Frankreich","Zu den Römern"],e:"Saulgau war Teil von Vorderösterreich.",w:["Saulgau gehörte nie zu Frankreich.","Die Römer waren über 1000 Jahre früher hier."]} },
    { t: "Romanik und Gotik",
      z: "ca. 1000 bis 1500",
      bp: "3.2.1",
      figur: "christin",
      rolle: "Steinmetzin an der Dombaustelle",
      hallo: "Unser Dom soll bis zum Himmel reichen! Spitze Bögen, riesige bunte Fenster – das ist der neue gotische Stil.",
      einfach: "Im Mittelalter baute man große Kirchen. Romanische Kirchen haben dicke Mauern, runde Bögen und kleine Fenster. Gotische Kirchen haben spitze Bögen, hohe Türme und große bunte Fenster.",
      txt: [
        "Kirchen der Romanik (ca. 1000–1250) wirken wie Burgen Gottes: dicke Mauern, Rundbögen und kleine Fenster. Beispiele sind die Dome in Speyer und Worms.",
        "In der Gotik (ab ca. 1150 in Frankreich, später auch bei uns) wurden Kirchen höher und heller: Spitzbögen, Strebepfeiler und riesige bunte Glasfenster. Das Ulmer Münster hat mit 161,5 Metern den höchsten Kirchturm der Welt."
      ],
      mehr: [
        "Am Bau einer großen Kirche arbeiteten oft mehrere Generationen. Die Bauleute schlossen sich in Bauhütten zusammen. Die bunten Fenster zeigten Geschichten aus der Bibel – für Menschen, die nicht lesen konnten, waren sie wie ein Bilderbuch."
      ],
      merke: "Romanik: Rundbögen, dicke Mauern, kleine Fenster. Gotik: Spitzbögen, hohe Türme, große bunte Fenster.",
      begriffe: [["Romanik", "Baustil mit Rundbögen (ca. 1000–1250)"], ["Gotik", "Baustil mit Spitzbögen (ca. 1150–1500)"]],
      aufgabe: { typ: "zuordnen", auftrag: "Romanik oder Gotik? Ordne die Merkmale zu.", links: "Merkmal", rechts: "Baustil", paare: [["Rundbögen und dicke Mauern", "Romanik"], ["Spitzbögen und große bunte Fenster", "Gotik"]] },
      f: {q:"Woran erkennt man eine gotische Kirche?",a:["Spitzbögen und große bunte Fenster","Rundbögen und winzige Fenster","Ein flaches Dach aus Glas"],e:"Das Ulmer Münster ist ein Beispiel für die Gotik.",w:["Rundbögen und kleine Fenster sind typisch für die Romanik.","Ein flaches Glasdach gab es im Mittelalter nicht."]} }
  ]
});
