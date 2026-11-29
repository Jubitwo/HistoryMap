/* Stunde 4 für „rom“ – Mythos, Heer und Römer bei uns */
HM.stunde("rom", {
  nr: 4,
  titel: "Mythos, Heer und Römer im Südwesten",
  ziel: "Ich kann den Gründungsmythos Roms von Tatsachen unterscheiden, das römische Heer beschreiben und römische Spuren in Baden-Württemberg nennen.",
  stationen: [
    { t: "Romulus und Remus",
      z: "der Sage nach 753 v. Chr.",
      bp: "3.1.3",
      figur: "roemerin",
      rolle: "Erzählerin auf dem Forum",
      hallo: "Kennst du die Geschichte von der Wölfin und den Zwillingen? Jedes römische Kind kennt sie!",
      einfach: "Eine Sage erzählt: Die Zwillinge Romulus und Remus wurden ausgesetzt. Eine Wölfin säugte sie. Später gründete Romulus die Stadt Rom. Das ist eine Sage, kein Bericht. Archäologen haben gezeigt: Rom entstand aus kleinen Dörfern.",
      txt: [
        "Die Sage erzählt: Die Zwillinge Romulus und Remus wurden als Babys im Fluss Tiber ausgesetzt. Eine Wölfin fand und säugte sie, ein Hirte zog sie groß. Später gründeten sie eine Stadt. Im Streit tötete Romulus seinen Bruder und wurde der erste König – die Stadt hieß nach ihm Rom.",
        "Das ist ein Mythos, keine Tatsache. Archäologische Funde zeigen: Auf den Hügeln am Tiber lagen ab etwa 1000 v. Chr. kleine Dörfer, die langsam zu einer Stadt zusammenwuchsen."
      ],
      mehr: [
        "Der Mythos sollte zeigen, dass Rom von den Göttern auserwählt war – Romulus galt als Sohn des Kriegsgottes Mars. Das Jahr 753 v. Chr. haben römische Gelehrte erst Jahrhunderte später berechnet."
      ],
      merke: "Romulus und Remus sind ein Gründungsmythos. Tatsächlich wuchs Rom aus kleinen Dörfern am Tiber zusammen.",
      begriffe: [["Mythos / Sage", "überlieferte Erzählung, die nicht wörtlich stimmt"], ["Tiber", "Fluss, an dem Rom liegt"]],
      aufgabe: { typ: "luecke", auftrag: "Fülle die Lücken.", text: "Die Geschichte von Romulus und Remus ist ein [Mythos]. Archäologen fanden auf den Hügeln am [Tiber] Reste kleiner [Dörfer]. Sie wuchsen langsam zu einer [Stadt] zusammen.", extra: ["Bericht", "Nil", "Burgen"] },
      f: {q:"Was ist die Geschichte von Romulus und Remus?",a:["Ein Gründungsmythos","Ein genauer Augenzeugenbericht","Ein Gesetz"],e:"Mythen erklären Ursprünge – sie sind aber keine Tatsachenberichte.",w:["Niemand war dabei – die Geschichte wurde erst viel später erzählt.","Ein Gesetz ist eine Regel. Romulus und Remus sind eine Sage."]} },
    { t: "Das römische Heer",
      z: "ca. 100 v. Chr. bis 400 n. Chr.",
      bp: "3.1.3",
      figur: "legionaer",
      rolle: "Legionär am Limes",
      hallo: "25 Jahre diene ich in der Legion. Mein Gepäck wiegt so viel wie ein Kind – und trotzdem marschieren wir 30 Kilometer am Tag!",
      einfach: "Die Römer hatten ein sehr gut ausgebildetes Heer. Ein Soldat hieß Legionär. Er diente etwa 25 Jahre. Legionäre bauten auch Straßen, Brücken und Lager. Am Ende bekamen sie Land oder Geld.",
      txt: [
        "Das Heer war der Schlüssel zum Erfolg Roms. Ein Legionär war ein Berufssoldat, der etwa 20 bis 25 Jahre diente. Er trug Helm, Schild, Kettenhemd oder Schienenpanzer, Kurzschwert und Wurfspeer – und auf Märschen schweres Gepäck.",
        "Legionäre waren auch Bauarbeiter: Sie errichteten Lager, Straßen, Brücken und Wachtürme wie am Limes. Nach ihrer Dienstzeit erhielten sie Land oder Geld; Hilfstruppen aus den Provinzen bekamen das römische Bürgerrecht."
      ],
      mehr: [
        "Eine Legion hatte etwa 5.000 Soldaten und war in Kohorten und Zenturien (je ca. 80 Mann) gegliedert. Bekannt ist die „Schildkröte“ (testudo): Die Soldaten bildeten mit ihren Schilden ein Dach gegen Pfeile."
      ],
      merke: "Das gut organisierte Heer aus Berufssoldaten eroberte das Reich – und baute Straßen, Lager und den Limes.",
      begriffe: [["Legion", "römischer Truppenverband mit ca. 5.000 Soldaten"], ["Legionär", "Soldat einer Legion"]],
      aufgabe:{typ:"zuordnen",auftrag:"Was gehörte zur Ausrüstung eines Legionärs – und wofür?",links:"Ausrüstung",rechts:"Zweck",paare:[["Scutum (großer Schild)","Schutz, z. B. in der „Schildkröte“"],["Pilum (Wurfspeer)","auf den Feind werfen"],["Gladius (Kurzschwert)","Nahkampf"],["Schaufel und Hacke","Lager und Straßen bauen"]]},
      f: {q:"Was mussten Legionäre außer Kämpfen noch tun?",a:["Lager, Straßen und Brücken bauen","Gladiatorenkämpfe im Kolosseum austragen","Die Felder der Senatoren bestellen"],e:"Viele Römerstraßen wurden von Soldaten gebaut.",w:["Gladiatoren waren meist Sklaven oder Berufskämpfer, keine Legionäre.","Die Felder bestellten Bauern und Sklaven."]} },
    { t: "Villa rustica und Rottweil",
      z: "ca. 73 bis 260 n. Chr.",
      bp: "3.1.3",
      figur: "roemer",
      rolle: "Gutsbesitzer einer villa rustica",
      hallo: "Willkommen auf meinem Landgut! Hier gibt es Fußbodenheizung, ein Bad – und Wein aus dem Süden.",
      einfach: "Die Römer lebten fast 200 Jahre auch im heutigen Baden-Württemberg. Auf dem Land bauten sie Gutshöfe. Ein solcher Hof heißt villa rustica. Rottweil ist die älteste Stadt in Baden-Württemberg – sie wurde von den Römern gegründet.",
      txt: [
        "Ab etwa 73 n. Chr. gehörte der Südwesten zum Römischen Reich. Auf dem Land entstanden viele Gutshöfe (villae rusticae). Sie hatten Wohnhaus, Ställe, Scheunen und oft ein Bad mit Fußbodenheizung (Hypokaustum). Die Höfe versorgten Soldaten und Städte mit Getreide und Fleisch.",
        "Rottweil hieß bei den Römern Arae Flaviae und gilt als älteste Stadt Baden-Württembergs. Um 260 n. Chr. gaben die Römer das Gebiet bis zum Rhein und zur Donau auf; die Alamannen siedelten sich an."
      ],
      mehr: [
        "Viele Wörter kamen mit den Römern zu uns: Mauer (murus), Fenster (fenestra), Keller (cellarium), Wein (vinum), Straße (strata). Reste und Nachbauten von Gutshöfen kann man zum Beispiel im Freilichtmuseum Hechingen-Stein besichtigen."
      ],
      merke: "Römische Gutshöfe (villa rustica) und Städte wie Rottweil sind Spuren des Imperium Romanum in Baden-Württemberg.",
      begriffe: [["villa rustica", "römischer Gutshof auf dem Land"], ["Hypokaustum", "römische Fußbodenheizung"], ["Alamannen", "germanischer Stamm, der nach den Römern hier siedelte"]],
      aufgabe:{typ:"zuordnen",auftrag:"Welches deutsche Wort stammt von welchem lateinischen?",links:"Latein",rechts:"Deutsch",paare:[["cellarium","Keller"],["strata","Straße"],["tegula","Ziegel"],["vinum","Wein"]]},
      f: {q:"Welche Stadt gilt als älteste Stadt Baden-Württembergs?",a:["Rottweil","Stuttgart","Bad Saulgau"],e:"Die Römer nannten sie Arae Flaviae.",w:["Stuttgart entstand erst im Mittelalter.","Saulgau wird erst im Mittelalter erwähnt."]} }
  ]
});
