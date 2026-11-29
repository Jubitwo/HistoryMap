/* Level 10: Frühe Neuzeit
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"neuzeit", name:"Frühe Neuzeit", kurz:"Frühe Neuzeit", zeit:"ca. 1450/1500 bis 1789",
  farbe:"#1f7a6d", bild:"schiff", welt:"barock", bp:"3.2.2 / 3.2.3",
  bauteil:"Seefahrer-Kompass",
  fund:{name:"Ablassbrief",art:"Schriftquelle",text:"Gegen Geld versprach die Kirche den Nachlass von Sündenstrafen. Gedruckte Ablassbriefe wurden massenhaft verkauft. Martin Luther kritisierte das 1517 in seinen 95 Thesen."},
  minispiel:{typ:"memory",titel:"Köpfe der Neuzeit",text:"Wer hat was getan?",paare:[["Gutenberg","Buchdruck mit beweglichen Lettern"],["Luther","95 Thesen gegen den Ablass"],["Kolumbus","1492 Ankunft in Amerika"],["Kopernikus","Die Sonne steht im Mittelpunkt"],["Leonardo da Vinci","Mona Lisa und Erfindungen"],["Montesquieu","Gewaltenteilung"]]},
  beginn:{ ereignis:"Buchdruck (um 1450), Amerika (1492), Reformation (1517)", grund:"Wissen verbreitet sich durch den Buchdruck schnell, Europäer erreichen neue Kontinente, der Mensch rückt in den Mittelpunkt. Das mittelalterliche Weltbild bricht auf." },
  ende:{ ereignis:"Französische Revolution (1789)", grund:"Ideen der Aufklärung stellen die Macht der Könige und die Ständegesellschaft in Frage. In Frankreich erheben sich die Bürger – das Zeitalter der Revolutionen beginnt." },
  zeitstrahl:[[1450, "um 1450", "Gutenbergs Buchdruck"], [1453, "1453", "Osmanen erobern Konstantinopel"], [1492, "1492", "Kolumbus erreicht Amerika"], [1517, "1517", "Luthers 95 Thesen"], [1525, "1525", "Bauernkrieg"], [1648, "1648", "Westfälischer Frieden"], [1776, "1776", "Unabhängigkeitserklärung der USA"]],
  stunden:[
  { nr:1, titel:"Neue Horizonte",
    ziel:"Ich kann erklären, wie Renaissance, Buchdruck und Entdeckungen das Weltbild veränderten – auch aus Sicht der Eroberten.",
    stationen:[
      { t:"Renaissance und Humanismus",
        z:"ca. 1400–1600",
        bp:"3.2.2",
        figur:"gelehrter",
        rolle:"Maler in Florenz",
        hallo:"Wir studieren alte römische Statuen und zeichnen Menschen genau nach der Natur – sogar ihre Muskeln und Knochen.",
        einfach:"Renaissance heißt Wiedergeburt. Man interessierte sich wieder für die Kunst und das Wissen der Griechen und Römer. Der Mensch stand mehr im Mittelpunkt. Berühmt ist Leonardo da Vinci.",
        txt:[
          "Gelehrte und Künstler entdeckten die Antike wieder („Renaissance“ = Wiedergeburt). Der Mensch und seine Fähigkeiten rückten in den Mittelpunkt (Humanismus). Leonardo da Vinci war Maler, Erfinder und Forscher zugleich.",
          "Nikolaus Kopernikus erklärte 1543: Nicht die Erde, sondern die Sonne steht im Mittelpunkt. Diese „Kopernikanische Wende“ widersprach der Lehre der Kirche. Galileo Galilei bestätigte sie mit dem Fernrohr."],
        mehr:[
          "Die Renaissance begann in reichen Handelsstädten Italiens wie Florenz, wo Familien wie die Medici Künstler förderten. Künstler entwickelten die Zentralperspektive, mit der Bilder räumlich wirken. Leonardo malte die Mona Lisa, Michelangelo die Decke der Sixtinischen Kapelle.",
          "Galileo Galilei musste 1633 vor einem Kirchengericht seine Lehre widerrufen. Erst 1992 erklärte die katholische Kirche, dass das Urteil ein Fehler war."],
        begriffe:[["Renaissance", "Wiedergeburt der Antike"], ["Humanismus", "der Mensch im Mittelpunkt"]],
        f:{ q:"Was behauptete Kopernikus?", a:["Die Sonne steht im Mittelpunkt, nicht die Erde", "Die Erde ist eine Scheibe", "Der Mond ist aus Käse"], e:"Das heliozentrische Weltbild." } },
      { t:"Der Buchdruck",
        z:"um 1450",
        bp:"3.2.2",
        figur:"drucker",
        rolle:"Geselle in Gutenbergs Werkstatt",
        hallo:"Ich setze Buchstabe für Buchstabe in den Winkelhaken – spiegelverkehrt, sonst steht nachher alles falsch herum!",
        einfach:"Um 1450 erfand Johannes Gutenberg den Buchdruck mit beweglichen Buchstaben. Jetzt konnte man Bücher schnell und billig herstellen. Viel mehr Menschen konnten lesen und Neues erfahren.",
        txt:[
          "Johannes Gutenberg aus Mainz erfand den Buchdruck mit beweglichen Metall-Lettern. Buchstaben konnten immer neu zusammengesetzt werden. Um 1454 druckte er die berühmte Gutenberg-Bibel.",
          "Bücher wurden viel billiger und schneller hergestellt. Flugblätter verbreiteten Nachrichten und neue Ideen. Man nennt das eine Medienrevolution."],
        mehr:[
          "Gutenberg goss die Lettern aus einer Mischung von Blei, Zinn und Antimon. Dazu entwickelte er eine ölhaltige Druckfarbe und eine Presse, ähnlich einer Weinpresse. Von der Gutenberg-Bibel wurden etwa 180 Exemplare gedruckt, rund 49 existieren noch.",
          "Um 1500 gab es schon in über 250 Städten Europas Druckereien. Ohne den Buchdruck hätte sich die Reformation nicht so schnell verbreitet."],
        merke:"Buchdruck = Medienrevolution: Wissen ist nicht mehr nur für Mönche und Reiche.",
        aufgabe:{typ:"ursache",auftrag:"Was folgt woraus?",links:"Ursache",rechts:"Folge",paare:[["Buchdruck mit beweglichen Lettern","Bücher werden schneller und billiger hergestellt"],["Billigere Bücher und Flugschriften","Mehr Menschen lernen lesen"],["Luthers Schriften werden gedruckt","Seine Ideen verbreiten sich in wenigen Wochen"]]},
        f:{ q:"Was war das Neue an Gutenbergs Erfindung?", a:["Bewegliche, wiederverwendbare Lettern", "Papier", "Tinte"], e:"Papier kannte man schon aus China." } },
      { t:"Das Osmanische Reich",
        z:"ab 1453",
        bp:"3.2.2",
        figur:"osmane",
        rolle:"Osmanischer Kaufmann",
        hallo:"Die Stadt am Bosporus ist jetzt die Hauptstadt unseres Reiches. Hier treffen sich Händler aus drei Kontinenten.",
        einfach:"Die Osmanen eroberten 1453 die Stadt Konstantinopel, heute Istanbul. Das Osmanische Reich wurde sehr groß und mächtig. 1529 standen osmanische Truppen vor Wien.",
        txt:[
          "1453 eroberten die Osmanen Konstantinopel (heute Istanbul) – das Oströmische Reich endete. Das Osmanische Reich wurde eine Großmacht von Nordafrika bis zum Balkan. 1529 belagerten die Osmanen Wien.",
          "Weil die Osmanen die Handelswege nach Asien kontrollierten, suchten Europäer einen Seeweg nach Indien."],
        mehr:[
          "Sultan Mehmed II. eroberte Konstantinopel 1453 nach einer Belagerung mit riesigen Kanonen. Die Hagia Sophia wurde zur Moschee. Unter Süleyman dem Prächtigen (1520–1566) erreichte das Reich seine größte Macht.",
          "Im Osmanischen Reich lebten Muslime, Christen und Juden. Nicht-Muslime durften ihre Religion ausüben, hatten aber weniger Rechte. 1683 scheiterte eine zweite Belagerung Wiens."],
        f:{ q:"Welche Stadt eroberten die Osmanen 1453?", a:["Konstantinopel", "Rom", "Paris"], e:"Konstantinopel, heute Istanbul." } },
      { t:"Entdeckungen und Eroberungen",
        z:"ab 1492",
        bp:"3.2.2",
        figur:"seefahrer",
        rolle:"Matrose auf der Santa María",
        hallo:"Seit wir die Kanarischen Inseln verlassen haben, sind über fünf Wochen vergangen. Viele glauben schon nicht mehr an Land …",
        einfach:"1492 kam Kolumbus nach Amerika. Für Europa war das eine Entdeckung. Für die Menschen in Amerika war es eine Eroberung. Viele starben durch Gewalt und Krankheiten.",
        txt:[
          "Christoph Kolumbus wollte nach Westen um die Welt nach Indien segeln. 1492 erreichte er stattdessen Amerika. 1498 fand Vasco da Gama den Seeweg um Afrika nach Indien.",
          "Für die Menschen in Amerika war das eine Katastrophe: Spanier wie Hernán Cortés zerstörten das Reich der Azteken (1521). Eingeschleppte Krankheiten, Gewalt und Zwangsarbeit töteten Millionen. Später wurden Millionen Afrikanerinnen und Afrikaner als Sklaven nach Amerika verschleppt."],
        mehr:[
          "Neue Techniken machten die Fahrten möglich: wendige Schiffe (Karavellen), Kompass und Astrolabium zur Ortsbestimmung. Kolumbus landete am 12. Oktober 1492 auf einer Insel der Bahamas und starb im Glauben, Asien erreicht zu haben.",
          "Benannt wurde der Kontinent nach Amerigo Vespucci – erstmals 1507 auf einer Weltkarte von Martin Waldseemüller, der aus der Nähe von Freiburg stammte. Die Zahl der Ureinwohner Amerikas sank im 16. Jahrhundert dramatisch, vor allem durch eingeschleppte Krankheiten wie Pocken."],
        merke:"„Entdeckung“ aus europäischer Sicht – Eroberung und Gewalt aus Sicht der Menschen in Amerika.",
        wusst:"Kartoffeln, Tomaten, Mais und Kakao kamen aus Amerika nach Europa.",
        aufgabe:{typ:"perspektive",auftrag:"Zwei Stimmen aus der Zeit um 1500 (sinngemäß wiedergegeben).",sichten:[["Christoph Kolumbus, Bordbuch 1492","Die Menschen hier sind freundlich und haben keine Waffen. Sie würden gute Diener abgeben und leicht Christen werden."],["Bartolomé de Las Casas, spanischer Mönch, 1552","Die Spanier haben die Menschen in diesen Ländern gequält, versklavt und getötet, nur um an Gold zu kommen."]],frage:"Entdeckung oder Eroberung? Beurteile, wie man die Ankunft der Europäer in Amerika bezeichnen sollte. Begründe."},
        f:{ q:"Was wollte Kolumbus eigentlich erreichen?", a:["Indien auf dem Seeweg nach Westen", "Den Nordpol", "Afrika umrunden"], e:"Er hielt die Bewohner deshalb für „Indianer“." } }
    ] },
  { nr:2, titel:"Glaubensspaltung und Krieg",
    ziel:"Ich kann die Reformation, den Bauernkrieg und den Dreißigjährigen Krieg erklären.",
    stationen:[
      { t:"Die Reformation",
        z:"ab 1517",
        bp:"3.2.2",
        figur:"student16",
        rolle:"Student in Wittenberg",
        hallo:"Doktor Luther schreibt auf Deutsch – so versteht jeder, worum es geht. Seine Flugschriften sind sofort ausverkauft!",
        einfach:"Martin Luther kritisierte 1517 die Kirche, zum Beispiel den Ablasshandel. Daraus entstand eine neue Kirche: die evangelische Kirche. Die Christen waren nun gespalten.",
        txt:[
          "Die Kirche verkaufte Ablassbriefe: Wer zahlte, dem sollten die Strafen für Sünden erlassen werden. Der Mönch Martin Luther kritisierte das 1517 in 95 Thesen.",
          "Durch den Buchdruck verbreiteten sich seine Ideen rasend schnell. Luther übersetzte die Bibel ins Deutsche. Die Kirche spaltete sich in Katholiken und Protestanten. Im Augsburger Religionsfrieden (1555) durfte jeder Landesherr die Religion seiner Untertanen bestimmen."],
        mehr:[
          "Luther lehrte: Der Mensch wird nicht durch gute Werke oder Geld gerettet, sondern allein durch Gottes Gnade und den Glauben; Grundlage ist allein die Bibel. 1521 sollte er auf dem Reichstag zu Worms vor Kaiser Karl V. widerrufen, weigerte sich aber.",
          "Über ihn wurde die Reichsacht verhängt. Kurfürst Friedrich der Weise ließ ihn zu seinem Schutz auf die Wartburg bringen, wo er das Neue Testament übersetzte. In Württemberg führte Herzog Ulrich 1534 die Reformation ein."],
        begriffe:[["Ablass", "Erlass von Sündenstrafen gegen Geld"], ["Reformation", "Erneuerung der Kirche"]],
        f:{ q:"Was kritisierte Luther besonders?", a:["Den Verkauf von Ablassbriefen", "Den Buchdruck", "Die Entdeckung Amerikas"], e:"95 Thesen gegen den Ablasshandel." } },
      { t:"Bauernkrieg 1525",
        z:"1524/25",
        bp:"3.2.2 + Landeskunde",
        figur:"bauer_ma",
        rolle:"Bauer aus Baltringen",
        hallo:"Wir wollen nur, was gerecht ist – und die Bibel gibt uns recht! Darum haben wir unsere Forderungen aufgeschrieben.",
        einfach:"Die Bauern wollten mehr Rechte und weniger Abgaben. Sie schrieben ihre Forderungen auf: die Zwölf Artikel, auch in Memmingen. Die Fürsten schlugen den Aufstand blutig nieder.",
        txt:[
          "Viele Bauern litten unter hohen Abgaben und Frondiensten. Angeregt durch die Reformation forderten sie in den „Zwölf Artikeln“ (Memmingen 1525) mehr Rechte: freie Pfarrerwahl, Ende der Leibeigenschaft, gerechte Abgaben.",
          "Besonders in Oberschwaben, z. B. mit dem Baltringer Haufen, erhoben sich Tausende Bauern. Die Heere der Fürsten schlugen den Aufstand blutig nieder."],
        mehr:[
          "Die Zwölf Artikel wurden im März 1525 in Memmingen verfasst und tausendfach gedruckt. Sie gelten als eine der ersten schriftlichen Forderungen nach Freiheitsrechten in Europa.",
          "Luther stellte sich gegen die Aufständischen. Das Heer des Schwäbischen Bundes unter Georg Truchsess von Waldburg schlug die Bauernhaufen, etwa bei Böblingen im Mai 1525."],
        aufgabe:{typ:"quelle",auftrag:"Lies den Auszug aus den Forderungen der Bauern.",quelle:"Bisher war es Brauch, dass man uns als Leibeigene gehalten hat. Das ist zum Erbarmen, weil Christus uns alle mit seinem Blut erlöst hat. Darum ergibt sich aus der Heiligen Schrift, dass wir frei sind und frei sein wollen.",herkunft:"Zwölf Artikel, dritter Artikel, Memmingen 1525 (sinngemäß in heutigem Deutsch)",fragen:[{q:"Was fordern die Bauern in diesem Artikel?",a:["Das Ende der Leibeigenschaft","Die Abschaffung der Kirche","Einen neuen Kaiser"],e:"Leibeigene waren an ihren Herrn gebunden und unfrei."},{q:"Womit begründen die Bauern ihre Forderung?",a:["Mit der Bibel","Mit einem Gesetz des Kaisers","Mit ihrem Reichtum"],e:"Die Bauern beriefen sich – wie Luther – auf die Heilige Schrift."}]},
        f:{ q:"Wie endete der Bauernkrieg?", a:["Die Fürsten schlugen die Bauern blutig nieder", "Die Bauern bekamen alle Rechte", "Die Bauern wurden Könige"], e:"Rund 70.000 Bauern kamen ums Leben." } },
      { t:"Dreißigjähriger Krieg",
        z:"1618–1648",
        bp:"3.2.2",
        figur:"soldat30",
        rolle:"Söldner",
        hallo:"Ich kämpfe für den, der mich bezahlt. Und wenn kein Sold kommt, holen wir uns, was wir brauchen – von den Bauern.",
        einfach:"Von 1618 bis 1648 gab es einen langen Krieg in Deutschland. Es ging um Religion und Macht. Viele Dörfer wurden zerstört. Viele Menschen starben. 1648 schloss man Frieden.",
        txt:[
          "Ein Streit zwischen katholischen und protestantischen Fürsten wurde zu einem europäischen Krieg. Armeen zogen plündernd durchs Land, dazu kamen Hunger und Seuchen. In manchen Gegenden starb mehr als die Hälfte der Menschen.",
          "Der Westfälische Frieden (1648) beendete den Krieg."],
        mehr:[
          "Der Krieg begann 1618 mit dem Prager Fenstersturz: Protestantische Adlige warfen kaiserliche Beamte aus einem Fenster der Prager Burg. Bald griffen Dänemark, Schweden und Frankreich ein – es ging immer mehr um Macht statt um Glauben.",
          "Württemberg verlor nach der Schlacht bei Nördlingen 1634 weit über die Hälfte seiner Bevölkerung durch Gewalt, Hunger und Seuchen. Im Westfälischen Frieden wurden Katholiken, Lutheraner und Reformierte gleichgestellt."],
        f:{ q:"Wie lange dauerte der Dreißigjährige Krieg?", a:["30 Jahre (1618–1648)", "3 Jahre", "100 Jahre"], e:"Der Name verrät es." } }
    ] },
  { nr:3, titel:"Absolutismus und Aufklärung",
    ziel:"Ich kann absolutistische Herrschaft beschreiben und die Gegenideen der Aufklärung erklären.",
    stationen:[
      { t:"Absolutismus",
        z:"ca. 1650–1789",
        bp:"3.2.3",
        figur:"adlige",
        rolle:"Hofdame in Versailles",
        hallo:"Am Hof ist alles genau geregelt – sogar, wer dem König morgens beim Ankleiden das Hemd reichen darf.",
        einfach:"Im Absolutismus hatte der König die ganze Macht. Er musste niemanden fragen. Das berühmteste Beispiel ist Ludwig XIV. in Frankreich. Er baute das Schloss Versailles.",
        txt:[
          "König Ludwig XIV. von Frankreich (der „Sonnenkönig“) herrschte uneingeschränkt (absolut). Ihm wird der Satz „Der Staat bin ich“ zugeschrieben. Er stützte sich auf Beamte, ein stehendes Heer und Steuern.",
          "Sein prunkvolles Schloss Versailles ahmten viele Fürsten nach – z. B. das Residenzschloss Ludwigsburg."],
        mehr:[
          "Ludwig XIV. regierte 72 Jahre (1643–1715). Er holte den Adel an seinen Hof, damit dieser um seine Gunst wetteiferte statt ihn zu bekämpfen. Sein Minister Colbert förderte Manufakturen und den Export, um Geld in die Staatskasse zu bringen.",
          "Prunk, Schlossbauten und Kriege kosteten riesige Summen – die Schulden belasteten Frankreich noch lange. Herzog Eberhard Ludwig ließ ab 1704 das Schloss Ludwigsburg bauen, eines der größten Barockschlösser Deutschlands."],
        begriffe:[["absolut", "losgelöst, unbeschränkt"], ["Merkantilismus", "Wirtschaftspolitik: viel exportieren, wenig importieren"]],
        f:{ q:"Welches Schloss in Baden-Württemberg ahmte Versailles nach?", a:["Ludwigsburg", "Burg Hohenzollern", "Heuneburg"], e:"Das Residenzschloss Ludwigsburg." } },
      { t:"Aufklärung und Amerika",
        z:"18. Jahrhundert",
        bp:"3.2.3",
        figur:"gelehrter",
        rolle:"Leser im Kaffeehaus",
        hallo:"Hier im Kaffeehaus lesen wir Zeitungen und streiten über Freiheit und Vernunft.",
        einfach:"In der Aufklärung sagten Menschen: Denk selbst nach! Alle Menschen haben Rechte. Die Macht im Staat soll geteilt werden. 1776 erklärten die USA ihre Unabhängigkeit.",
        txt:[
          "Philosophen forderten, selbst zu denken statt blind zu gehorchen. Immanuel Kant schrieb 1784: „Habe Mut, dich deines eigenen Verstandes zu bedienen!“ Montesquieu forderte die Gewaltenteilung, Rousseau die Herrschaft des Volkes.",
          "In Amerika setzten Kolonisten diese Ideen um: 1776 erklärten sie ihre Unabhängigkeit von Großbritannien. Die Unabhängigkeitserklärung nennt Menschenrechte wie Leben und Freiheit."],
        mehr:[
          "Die Aufklärer meinten: Alle Menschen haben von Natur aus Rechte, die ihnen kein Herrscher nehmen darf. John Locke nannte Leben, Freiheit und Eigentum. Die 13 Kolonien in Amerika wehrten sich gegen Steuern, die das britische Parlament ohne ihre Mitsprache beschloss.",
          "Nach dem Unabhängigkeitskrieg gaben sich die USA 1787 eine Verfassung mit Gewaltenteilung, die bis heute gilt. Doch die Freiheit galt nicht für alle: Die Sklaverei blieb in vielen Staaten erlaubt."],
        merke:"Gewaltenteilung: Gesetze machen (Legislative), ausführen (Exekutive), richten (Judikative) – getrennt!",
        aufgabe:{typ:"quelle",auftrag:"Lies den berühmten Satz des Philosophen Immanuel Kant.",quelle:"Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. Habe Mut, dich deines eigenen Verstandes zu bedienen!",herkunft:"Immanuel Kant: Beantwortung der Frage: Was ist Aufklärung? 1784 (leicht gekürzt)",fragen:[{q:"Was bedeutet „Unmündigkeit“ bei Kant?",a:["Sich nicht trauen, ohne Anleitung anderer selbst zu denken","Noch nicht volljährig sein","Nicht sprechen können"],e:"Gemeint ist: Man übernimmt einfach, was Autoritäten sagen."},{q:"Wozu fordert Kant die Menschen auf?",a:["Selbst zu denken und zu urteilen","Dem König zu gehorchen","Nur der Kirche zu glauben"],e:"„Sapere aude!“ – Wage, selbst zu denken."}]},
        f:{ q:"Was forderte Montesquieu?", a:["Gewaltenteilung", "Absolutismus", "Ablasshandel"], e:"Getrennte Gewalten kontrollieren sich gegenseitig." } }
    ] }
  ]
});
