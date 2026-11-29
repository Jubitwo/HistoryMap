/* Level 13: Weimarer Republik
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"weimar", name:"Weimarer Republik", kurz:"Weimar", zeit:"1918/19 bis 1933",
  farbe:"#c0392b", bild:"parlament", welt:"weimar", bp:"3.2.7",
  bauteil:"Radioröhre",
  fund:{name:"Geldschein über eine Milliarde Mark",art:"Sachquelle",text:"1923 druckte die Reichsbank Scheine mit immer höheren Zahlen. Im November 1923 kostete ein Brot mehrere hundert Milliarden Mark. Ersparnisse wurden wertlos."},
  minispiel:{typ:"wahrfalsch",titel:"Weimar-Check",text:"Wahr oder falsch?",aussagen:[["1919 durften Frauen in Deutschland zum ersten Mal wählen.",true,"Das Frauenwahlrecht wurde im November 1918 eingeführt, die erste Wahl war im Januar 1919."],["Der Versailler Vertrag erlaubte Deutschland eine riesige Armee.",false,"Das Heer wurde auf 100.000 Mann begrenzt."],["1923 verlor das Geld fast seinen ganzen Wert.",true,"Das nennt man Hyperinflation."],["Die Weltwirtschaftskrise begann 1929.",true,"Mit dem Börsencrash in New York."],["Der Reichspräsident hatte keinerlei Macht.",false,"Er konnte mit Notverordnungen regieren (Artikel 48)."],["Die Weimarer Verfassung wurde in Weimar beschlossen.",true,"In Berlin war es 1919 zu unruhig."]]},
  beginn:{ ereignis:"Novemberrevolution, Ausrufung der Republik (9. November 1918)", grund:"Der Kaiser dankt ab. Philipp Scheidemann ruft die Republik aus. Deutschland wird zum ersten Mal eine Demokratie." },
  ende:{ ereignis:"Hitler wird Reichskanzler (30. Januar 1933)", grund:"Weltwirtschaftskrise, Massenarbeitslosigkeit und Feinde der Demokratie schwächen die Republik. Reichspräsident Hindenburg ernennt Hitler zum Reichskanzler." },
  zeitstrahl:[[1918, "9.11.1918", "Ausrufung der Republik"], [1919, "1919", "Weimarer Verfassung"], [1923, "1923", "Hyperinflation und Hitlerputsch"], [1929, "1929", "Börsenkrach in New York"], [1933, "30.1.1933", "Hitler wird Reichskanzler"]],
  stunden:[
  { nr:1, titel:"Start der Demokratie",
    ziel:"Ich kann die Weimarer Verfassung und ihre Belastungen – Versailler Vertrag und Krisenjahr 1923 – erklären.",
    stationen:[
      { t:"Die erste deutsche Demokratie",
        z:"1919",
        bp:"3.2.7",
        figur:"frau20",
        rolle:"Wählerin",
        hallo:"19. Januar 1919: Zum ersten Mal stehe ich in einer Wahlkabine. Über 80 Prozent von uns Frauen haben gewählt!",
        einfach:"Nach dem Krieg musste der Kaiser gehen. 1919 wurde Deutschland eine Demokratie. Die Verfassung wurde in Weimar beschlossen. Zum ersten Mal durften auch Frauen wählen.",
        txt:[
          "Weil es in Berlin unruhig war, tagte die Nationalversammlung in Weimar. Sie beschloss 1919 eine Verfassung. Zum ersten Mal durften Frauen wählen (19. Januar 1919). Friedrich Ebert wurde erster Reichspräsident.",
          "Der Reichspräsident hatte viel Macht: Mit Artikel 48 konnte er Notverordnungen erlassen – das wurde später gefährlich."],
        mehr:[
          "37 Frauen zogen 1919 in die Nationalversammlung ein. Marie Juchacz hielt als erste Frau eine Rede in einem deutschen Parlament. Die Weimarer Verfassung garantierte Grundrechte wie Meinungs- und Religionsfreiheit.",
          "Schwächen waren: Der direkt gewählte Reichspräsident hatte mit Artikel 48 und dem Recht, den Reichstag aufzulösen, sehr viel Macht. Weil es keine Fünf-Prozent-Hürde gab, saßen viele kleine Parteien im Parlament – Regierungen zerbrachen oft."],
        merke:"1919: Frauenwahlrecht und erste demokratische Verfassung Deutschlands.",
        aufgabe:{typ:"quelle",auftrag:"Lies den Artikel aus der Weimarer Verfassung.",quelle:"Alle Deutschen sind vor dem Gesetze gleich. Männer und Frauen haben grundsätzlich dieselben staatsbürgerlichen Rechte und Pflichten.",herkunft:"Verfassung des Deutschen Reiches, Artikel 109, 11. August 1919",fragen:[{q:"Was war 1919 neu?",a:["Frauen hatten dieselben staatsbürgerlichen Rechte, z. B. das Wahlrecht","Der Kaiser bekam mehr Macht","Nur Adlige durften wählen"],e:"Seit 1918/19 durften Frauen in Deutschland wählen und gewählt werden."},{q:"Worauf weist das Wort „grundsätzlich“ hin?",a:["Es gab noch Ausnahmen – etwa im Familienrecht","Frauen hatten sogar mehr Rechte als Männer","Das Gesetz galt nicht"],e:"Volle Gleichberechtigung kam erst mit dem Grundgesetz 1949 und späteren Gesetzen."}]},
        f:{q:"Was gab es 1919 zum ersten Mal in Deutschland?",a:["Wahlrecht für Frauen","Einen Kaiser","Eine Mauer"],e:"Am 19. Januar 1919 wählten Frauen zum ersten Mal.",w:["Der Kaiser hatte 1918 abgedankt – 1919 begann die Republik.","Eine Mauer gab es erst ab 1961 in Berlin."]} },
      { t:"Der Versailler Vertrag",
        z:"1919",
        bp:"3.2.7",
        figur:"zeitungsjunge",
        rolle:"Zeitungsjunge",
        hallo:"Extrablatt! Deutschland muss den Vertrag von Versailles unterschreiben! Alle reden vom „Schandfrieden“.",
        einfach:"Nach dem Krieg musste Deutschland einen Friedensvertrag unterschreiben. Deutschland verlor Gebiete und musste viel Geld zahlen. Viele Deutsche fanden den Vertrag ungerecht.",
        txt:[
          "Der Friedensvertrag von Versailles legte fest: Deutschland ist schuld am Krieg (Artikel 231), muss Gebiete abgeben, sein Heer verkleinern und hohe Wiedergutmachungen (Reparationen) zahlen.",
          "Viele Deutsche empfanden den Vertrag als Demütigung. Rechte Gruppen verbreiteten die Lüge, das Heer sei „im Felde unbesiegt“ und von Demokraten „von hinten erdolcht“ worden (Dolchstoßlegende)."],
        mehr:[
          "Deutschland verlor etwa 13 Prozent seines Gebiets, darunter Elsass-Lothringen und Westpreußen, sowie alle Kolonien. Das Heer durfte höchstens 100.000 Soldaten haben. 1921 wurden die Reparationen auf 132 Milliarden Goldmark festgelegt. Deutschland durfte nicht mitverhandeln – viele sprachen deshalb von einem „Diktat“.",
          "Rechtsextreme ermordeten Politiker, die für die Republik standen, etwa 1921 Matthias Erzberger, der aus Buttenhausen auf der Schwäbischen Alb stammte."],
        begriffe:[["Reparationen", "Zahlungen als Wiedergutmachung"]],
        aufgabe:{typ:"zuordnen",auftrag:"Was bestimmte der Versailler Vertrag?",links:"Bereich",rechts:"Bestimmung",paare:[["Schuld","Artikel 231: Deutschland und seine Verbündeten sind schuld am Krieg"],["Gebiete","Elsass-Lothringen an Frankreich, Gebiete an Polen, alle Kolonien verloren"],["Heer","höchstens 100.000 Soldaten, keine Luftwaffe"],["Geld","hohe Reparationen an die Siegermächte"]]},
        f:{q:"Was legte der Versailler Vertrag fest?",a:["Deutschland muss Gebiete abgeben, abrüsten und Reparationen zahlen","Deutschland bekommt neue Kolonien in Afrika","Deutschland wird wieder ein Kaiserreich"],e:"Artikel 231 gab Deutschland die Schuld am Krieg.",w:["Im Gegenteil: Deutschland verlor alle Kolonien.","Der Kaiser war schon abgesetzt; der Vertrag änderte die Staatsform nicht."]} },
      { t:"Krisenjahr 1923",
        z:"1923",
        bp:"3.2.7",
        figur:"frau20",
        rolle:"Hausfrau",
        hallo:"Ich hole den Lohn meines Mannes mittags ab und kaufe sofort ein – am Abend ist das Geld schon weniger wert!",
        einfach:"1923 verlor das Geld fast seinen ganzen Wert. Ein Brot kostete Milliarden Mark. Viele Menschen verloren ihr Erspartes. Hitler versuchte in München einen Putsch.",
        txt:[
          "Weil Deutschland Reparationen nicht zahlte, besetzte Frankreich das Ruhrgebiet. Die Regierung druckte immer mehr Geld – es kam zur Hyperinflation. Im November 1923 kostete ein Brot über 200 Milliarden Mark. Ersparnisse waren wertlos.",
          "Im selben Jahr versuchte Adolf Hitler in München mit einem Putsch die Macht zu ergreifen. Er scheiterte und kam kurz ins Gefängnis."],
        mehr:[
          "Im Januar 1923 besetzten französische und belgische Truppen das Ruhrgebiet. Die Regierung rief zum passiven Widerstand auf und bezahlte die streikenden Arbeiter mit immer neu gedrucktem Geld. Im November 1923 war ein US-Dollar 4,2 Billionen Mark wert.",
          "Wer Ersparnisse hatte, verlor alles; wer Schulden hatte oder Häuser und Land besaß, profitierte. Beim Hitlerputsch am 9. November 1923 in München starben 16 Putschisten und 4 Polizisten."],
        aufgabe:{typ:"ursache",auftrag:"Wie kam es zur Krise 1923?",links:"Ursache",rechts:"Folge",paare:[["Deutschland zahlt Reparationen nicht pünktlich","Frankreich besetzt das Ruhrgebiet"],["Die Regierung druckt immer mehr Geld","Hyperinflation: das Geld wird wertlos"],["Ersparnisse sind verloren","Viele verlieren das Vertrauen in die Republik"],["Neue Währung (Rentenmark)","Die Inflation endet im November 1923"]]},
        f:{q:"Was bedeutete die Hyperinflation 1923?",a:["Das Geld verlor fast völlig seinen Wert","Alle wurden reich","Es gab kein Brot mehr zu kaufen"],e:"Ersparnisse wurden wertlos.",w:["Reich wurden nur wenige, z. B. Besitzer von Sachwerten. Die meisten verloren ihr Erspartes.","Brot gab es – aber es kostete über 200 Milliarden Mark."]} }
    ] },
  { nr:2, titel:"Aufschwung und Scheitern",
    ziel:"Ich kann die Goldenen Zwanziger beschreiben und erklären, warum die Weimarer Republik scheiterte.",
    stationen:[
      { t:"Die Goldenen Zwanziger",
        z:"1924–1929",
        bp:"3.2.7",
        figur:"mann20",
        rolle:"Kinobesitzer",
        hallo:"Heute läuft „Metropolis“ – ein Film über eine Stadt der Zukunft. So etwas hat noch niemand gesehen!",
        einfach:"Ab 1924 ging es Deutschland besser. In den Städten gab es Kino, Jazz und neue Mode. Frauen wurden selbstständiger. Diese Zeit heißt die Goldenen Zwanziger.",
        txt:[
          "Mit neuem Geld (Rentenmark) und Krediten aus den USA ging es wieder bergauf. Kino, Radio, Jazz und neue Mode prägten die Städte. Die Bauhaus-Schule entwickelte modernes Design.",
          "Viele Frauen arbeiteten nun als Angestellte und lebten selbstständiger. Vergleich: Auch Frankreich hatte Krisen, doch dort blieb die Demokratie bestehen – sie war älter und gefestigter."],
        mehr:[
          "Unter Außenminister Gustav Stresemann verbesserte sich das Verhältnis zu den Nachbarn: Der Dawes-Plan (1924) regelte die Reparationen neu, 1926 trat Deutschland dem Völkerbund bei. Ab 1923 sendete in Deutschland das Radio.",
          "In Stuttgart entstand 1927 die Weißenhofsiedlung mit moderner Architektur; zwei Häuser von Le Corbusier gehören heute zum Welterbe. Der Aufschwung hing aber an kurzfristigen Krediten aus den USA."],
        aufgabe:{typ:"perspektive",auftrag:"Wie golden waren die Zwanziger? Zwei Stimmen um 1927 (sinngemäß).",sichten:[["Eine Angestellte in Berlin","Ich verdiene mein eigenes Geld, gehe ins Kino und zum Tanzen. So frei waren Frauen noch nie!"],["Ein Kleinbauer aus Oberschwaben","Von Jazz und Kino merke ich nichts. Die Preise für Milch sind niedrig, und wir haben Schulden."]],frage:"Waren die Zwanziger für alle „golden“? Begründe dein Urteil mit beiden Sichtweisen."},
        f:{q:"Was kam in den Zwanzigern neu auf?",a:["Radio und Kino","Das Smartphone","Der Buchdruck"],e:"Radio und Kino wurden zum Massenvergnügen.",w:["Das Smartphone gibt es erst seit 2007.","Der Buchdruck wurde um 1450 erfunden."]} },
      { t:"Weltwirtschaftskrise und Ende",
        z:"1929–1933",
        bp:"3.2.7",
        figur:"arbeiter",
        rolle:"Arbeitsloser",
        hallo:"Seit zwei Jahren habe ich keine Arbeit. Auf der Straße werben Nationalsozialisten und Kommunisten um Leute wie mich.",
        einfach:"1929 begann eine weltweite Wirtschaftskrise. Millionen Menschen wurden arbeitslos. Viele wählten Parteien, die gegen die Demokratie waren. 1933 wurde Hitler Reichskanzler.",
        txt:[
          "1929 brach die Börse in New York zusammen. Die USA forderten ihre Kredite zurück. In Deutschland waren 1932 rund 6 Millionen Menschen arbeitslos.",
          "Viele verloren das Vertrauen in die Demokratie und wählten radikale Parteien, vor allem die NSDAP. Regierungen regierten nur noch mit Notverordnungen. Am 30. Januar 1933 ernannte Reichspräsident Hindenburg Hitler zum Reichskanzler."],
        mehr:[
          "Am 24. Oktober 1929 begannen die Kurse an der New Yorker Börse abzustürzen. Banken brachen zusammen, Firmen gingen pleite. Reichskanzler Brüning regierte ab 1930 mit Notverordnungen und sparte – die Not wurde noch größer.",
          "Die NSDAP stieg von 2,6 Prozent (1928) auf 37,3 Prozent (Juli 1932). Hitler kam nicht durch eine absolute Mehrheit an die Macht, sondern weil konservative Politiker um Hindenburg glaubten, ihn lenken zu können."],
        merke:"Die Republik scheiterte an Krisen, an ihren Feinden – und weil zu wenige sie verteidigten.",
        aufgabe:{typ:"ursache",auftrag:"Warum scheiterte die Republik? Ordne zu.",links:"Ursache",rechts:"Folge",paare:[["Börsencrash in New York 1929","Firmen gehen pleite, Millionen werden arbeitslos"],["Not und Arbeitslosigkeit","Viele wählen Parteien gegen die Demokratie"],["Regieren mit Notverordnungen des Reichspräsidenten","Der Reichstag verliert an Macht"]]},
        f:{q:"Wie viele Arbeitslose gab es 1932 etwa?",a:["Rund 6 Millionen","Rund 6000","Keine"],e:"Massenarbeitslosigkeit trieb Wähler zu radikalen Parteien.",w:["Es waren Millionen – rund ein Drittel der Arbeitnehmer.","Gerade die Arbeitslosigkeit war das Hauptproblem."]} }
    ] }
  ]
});
