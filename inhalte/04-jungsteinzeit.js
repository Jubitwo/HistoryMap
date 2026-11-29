/* Level 4: Jungsteinzeit
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"jungsteinzeit", name:"Jungsteinzeit", kurz:"Jungsteinzeit", zeit:"ca. 10.000 bis 2200 v. Chr. (bei uns ab ca. 5500 v. Chr.)",
  farbe:"#5b8a3a", bild:"langhaus", welt:"dorf", bp:"3.1.2 (Vergleich Steinzeit)",
  bauteil:"Mahlstein-Schwungrad",
  fund:{name:"Scherbe der Bandkeramik",art:"Sachquelle",text:"Die ersten Bauern in Baden-Württemberg verzierten ihre Tontöpfe um 5500 v. Chr. mit Linien und Bändern. Nach diesen Mustern heißt ihre Kultur „Bandkeramik“."},
  minispiel:{typ:"memory",titel:"Erfinder-Memory",text:"Welche Erfindung half wobei?",paare:[["Tontopf","Vorräte aufbewahren"],["Webstuhl","Stoffe herstellen"],["Pflug","Boden lockern"],["Sichel","Getreide ernten"],["Mahlstein","Mehl mahlen"],["Rad","Lasten transportieren"]]},
  beginn:{ ereignis:"Neolithische Revolution (ab ca. 10.000 v. Chr.)", grund:"Nach der Eiszeit wird es wärmer. Im „Fruchtbaren Halbmond“ (Vorderasien) beginnen Menschen Getreide anzubauen und Tiere zu züchten. Sie werden sesshaft. Bei uns kommt diese Lebensweise um 5500 v. Chr. an." },
  ende:{ ereignis:"Metall wird verarbeitet (bei uns ab ca. 2200 v. Chr.)", grund:"Menschen lernen, Kupfer und dann Bronze herzustellen. Metall ersetzt nach und nach den Stein – die Metallzeit beginnt." },
  zeitstrahl:[[-9500, "um 9500 v. Chr.", "Erster Ackerbau im Fruchtbaren Halbmond"], [-5500, "um 5500 v. Chr.", "Erste Bauern in Süddeutschland"], [-3500, "um 3500 v. Chr.", "Erfindung des Rades"], [-3300, "um 3300 v. Chr.", "Ötzi stirbt in den Alpen"]],
  stunden:[
  { nr:1, titel:"Die Neolithische Revolution",
    ziel:"Ich kann erklären, warum Menschen sesshaft wurden und welche Erfindungen dazu gehörten.",
    stationen:[
      { t:"Die Neolithische Revolution",
        z:"ab ca. 10.000 v. Chr.",
        bp:"3.1.2",
        figur:"bauer_neo",
        rolle:"Frühe Bäuerin",
        hallo:"Wir heben die größten Körner auf und säen sie wieder aus. So wird unser Getreide Jahr für Jahr besser.",
        einfach:"Vor etwa 12.000 Jahren begannen Menschen, Pflanzen anzubauen und Tiere zu halten. Jetzt blieben sie an einem Ort. Sie wurden sesshaft. Diese große Veränderung heißt Neolithische Revolution.",
        txt:[
          "Im „Fruchtbaren Halbmond“ (heute Irak, Syrien, Türkei, Israel) säten Menschen erstmals Getreide wie Weizen und Gerste. Sie zähmten Schafe, Ziegen, Rinder und Schweine.",
          "Diese Veränderung war so groß, dass man sie „Revolution“ nennt – auch wenn sie Tausende Jahre dauerte."],
        mehr:[
          "Wildgetreide hat kleine Körner, die bei Reife sofort abfallen. Weil die Menschen immer Ähren mit festsitzenden, großen Körnern ernteten und wieder aussäten, entstanden über viele Generationen Einkorn, Emmer und Gerste.",
          "Im Fruchtbaren Halbmond liegt auch Göbekli Tepe (Türkei): eine über 11.000 Jahre alte Anlage mit riesigen, verzierten Steinpfeilern – gebaut noch von Jägern und Sammlern. Vielleicht waren solche Treffpunkte ein Anstoß, sesshaft zu werden."],
        merke:"Ackerbau + Viehzucht → Menschen werden sesshaft.",
        begriffe:[["Neolithikum", "Jungsteinzeit"], ["sesshaft", "an einem festen Ort wohnend"]],
        aufgabe:{typ:"perspektive",auftrag:"Zwei Menschen vor etwa 7.000 Jahren streiten sich.",sichten:[["Jäger","Ich ziehe mit meiner Gruppe, wohin ich will. Wir essen Fleisch, Beeren, Wurzeln und Fisch – je nach Jahreszeit."],["Bäuerin","Wir haben ein festes Haus und Vorräte für den Winter. Aber die Feldarbeit ist hart, und bei einer Missernte hungern wir."]],frage:"Wärst du lieber Jäger oder Bäuerin geblieben? Begründe mit Vor- und Nachteilen."},
        f:{q:"Was bedeutet „Neolithische Revolution“?",a:["Übergang zu Ackerbau, Viehzucht und Sesshaftigkeit","Erfindung der Schrift","Ein Krieg in der Steinzeit"],e:"Die Lebensweise änderte sich grundlegend.",w:["Die Schrift entstand erst um 3300 v. Chr. in Mesopotamien.","Revolution meint hier eine große Veränderung, keinen Krieg."]} },
      { t:"Leben im Dorf",
        z:"bei uns ab ca. 5500 v. Chr.",
        bp:"3.1.2",
        figur:"bauer_neo",
        rolle:"Bauer der Bandkeramik",
        hallo:"Unser Langhaus steht auf fünf Reihen von Holzpfosten. Innen ist Platz für die Familie, Vorräte und Werkzeug.",
        einfach:"Die Menschen bauten feste Häuser aus Holz und Lehm. Mehrere Häuser bildeten ein Dorf. Auf den Feldern wuchs Getreide. Im Stall lebten Kühe, Schafe und Schweine.",
        txt:[
          "Die ersten Bauern bei uns bauten große Langhäuser aus Holz, Lehm und Stroh – bis zu 40 m lang. Darin lebten Familien, oft mit Vorräten und manchmal mit Tieren unter einem Dach.",
          "Nach ihren verzierten Tontöpfen nennt man diese Menschen „Bandkeramiker“."],
        mehr:[
          "Die Bandkeramiker kamen um 5500 v. Chr. aus dem Donauraum nach Mitteleuropa und brachten Ackerbau und Viehzucht mit. Sie siedelten bevorzugt auf fruchtbaren Lössböden, zum Beispiel am Neckar.",
          "Die Häuser waren 6 bis 7 Meter breit. Für Felder rodeten die Menschen Wald mit Steinbeilen. Ihren Namen hat die Kultur von den bandförmigen Mustern auf ihren Tongefäßen."],
        aufgabe:{typ:"zuordnen",auftrag:"Altsteinzeit oder Jungsteinzeit?",links:"Merkmal",rechts:"Zeit",paare:[["Zelt aus Fell, häufig umziehen","Altsteinzeit"],["Langhaus aus Holz, Lehm und Stroh","Jungsteinzeit"],["Jagen und Sammeln","Altsteinzeit: Nahrung"],["Ackerbau und Viehzucht","Jungsteinzeit: Nahrung"]]},
        f:{q:"Woraus bestanden die Langhäuser?",a:["Holz, Lehm und Stroh","Stein und Beton","Eis und Fell"],e:"Holzpfosten, Wände aus Flechtwerk und Lehm, Dach aus Stroh oder Schilf.",w:["Beton gab es erst bei den Römern – und Steinhäuser bauten die ersten Bauern nicht.","Eis und Fell passen zu Zelten der Eiszeit, nicht zu Langhäusern."]} },
      { t:"Neue Erfindungen",
        z:"ab ca. 5500 v. Chr.",
        bp:"3.1.2",
        figur:"bauer_neo",
        rolle:"Töpferin",
        hallo:"Ich lege Tonwülste aufeinander und forme daraus ein Gefäß. Dann brenne ich es im Feuer. Eine Töpferscheibe gibt es noch nicht.",
        einfach:"In der Jungsteinzeit gab es neue Erfindungen. Die Menschen machten Töpfe aus Ton und Stoffe am Webstuhl. Steinbeile wurden geschliffen. Später kam das Rad dazu.",
        txt:[
          "Wer sesshaft ist, braucht neue Dinge: Töpfe aus gebranntem Ton zum Kochen und für Vorräte, geschliffene Steinbeile zum Bäumefällen, Spinnen und Weben für Kleidung aus Flachs und Wolle.",
          "Um 3500 v. Chr. wurden Rad und Wagen erfunden – auch in Süddeutschland fand man sehr alte Holzräder."],
        mehr:[
          "Die Töpferscheibe kam bei uns erst mit den Kelten auf. Steinbeile wurden geschliffen, durchbohrt und mit einem Holzstiel versehen. Aus Flachs gewann man Fasern für Leinen.",
          "Zu den ältesten Holzrädern Mitteleuropas gehören Funde aus dem Federseemoor in Oberschwaben (um 2900 v. Chr.) und aus Slowenien (um 3150 v. Chr.). Im Moor ist Holz unter Luftabschluss erhalten geblieben."],
        aufgabe:{typ:"zuordnen",auftrag:"Welche Erfindung half wobei?",links:"Erfindung",rechts:"Nutzen",paare:[["Tontopf","Vorräte und Kochen"],["geschliffenes Steinbeil","Bäume fällen"],["Spinnen und Weben","Kleidung aus Flachs und Wolle"],["Rad und Wagen","Lasten transportieren"]]},
        f:{q:"Warum wurden Tontöpfe so wichtig?",a:["Für Vorräte und zum Kochen","Als Musikinstrumente","Als Schmuck für Könige"],e:"Sesshafte Menschen lagern Vorräte.",w:["Musik gab es schon, aber Töpfe brauchte man vor allem für Vorräte.","Könige gab es in der Jungsteinzeit noch nicht."]} }
    ] },
  { nr:2, titel:"Folgen der Sesshaftigkeit",
    ziel:"Ich kann Vor- und Nachteile der Sesshaftigkeit nennen und Funde wie Pfahlbauten und Ötzi einordnen.",
    stationen:[
      { t:"Folgen der Sesshaftigkeit",
        z:"ab ca. 9000 v. Chr.",
        bp:"3.1.2",
        figur:"bauer_neo",
        rolle:"Dorfältester",
        hallo:"Seit wir Vorräte haben, müssen wir sie auch bewachen. Früher hatten wir nicht so viel zu verlieren.",
        einfach:"Als die Menschen sesshaft waren, hatten sie Vorräte und Besitz. Nicht alle hatten gleich viel. Es gab mehr Arbeitsteilung. Es gab aber auch Streit um Land und Vorräte.",
        txt:[
          "Vorräte bedeuteten mehr Sicherheit – die Bevölkerung wuchs. Aber es gab auch neue Probleme: Besitz musste verteidigt werden, es kam zu Streit und Kämpfen.",
          "Nicht mehr alle machten alles: Manche wurden Töpfer, andere Bauern oder Werkzeugmacher. Diese Arbeitsteilung ist ein Schritt hin zu späteren Hochkulturen."],
        mehr:[
          "Mit dem Ackerbau konnten auf derselben Fläche viel mehr Menschen leben – die Bevölkerung wuchs. Gleichzeitig wurde die Ernährung einseitiger, und durch das enge Zusammenleben mit Tieren verbreiteten sich Krankheiten leichter.",
          "Funde wie das Massengrab von Talheim bei Heilbronn (um 5000 v. Chr.) zeigen, dass es auch Gewalt zwischen Gruppen gab. Manche Dörfer wurden mit Gräben und Palisaden geschützt."],
        merke:"Sesshaftigkeit brachte Vorräte, Besitz, Arbeitsteilung – und Streit.",
        begriffe:[["Arbeitsteilung", "jeder übernimmt bestimmte Aufgaben"]],
        aufgabe:{typ:"ursache",auftrag:"Ordne jeder Ursache die passende Folge zu.",links:"Ursache",rechts:"Folge",paare:[["Ackerbau und Viehzucht","Die Menschen bleiben an einem Ort"],["Vorräte werden angelegt","Besitz entsteht – und Streit darum"],["Nicht alle müssen auf dem Feld arbeiten","Arbeitsteilung: Töpfer, Weber, Händler"]]},
        f:{q:"Was war eine Folge der Sesshaftigkeit?",a:["Arbeitsteilung und Besitz","Alle Menschen wurden Nomaden","Es gab keine Vorräte mehr"],e:"Besitz und Spezialisierung entstanden.",w:["Im Gegenteil: Nomaden wurden zu sesshaften Bauern.","Im Gegenteil: Erst jetzt konnte man große Vorräte anlegen."]} },
      { t:"Pfahlbauten und Ötzi",
        z:"ca. 4000–3300 v. Chr.",
        bp:"3.1.2 + Landeskunde",
        figur:"forscher",
        rolle:"Unterwasser-Archäologe",
        hallo:"Im Schlamm des Bodensees haben sich Holzpfähle, Stoffreste und sogar verkohlte Brotreste aus der Steinzeit erhalten!",
        einfach:"Am Bodensee bauten Menschen Häuser auf Pfählen am Wasser. Ötzi ist ein Mann, der vor über 5.000 Jahren in den Alpen gestorben ist. Man fand ihn im Eis mit seiner Kleidung und seinen Werkzeugen.",
        txt:[
          "Am Bodensee und am Federsee bauten Menschen Häuser auf Pfählen am Ufer. Sie gehören seit 2011 zum UNESCO-Welterbe. In Unteruhldingen kann man nachgebaute Pfahlbauten besuchen.",
          "Um 3300 v. Chr. starb in den Ötztaler Alpen ein Mann, der 1991 als Gletschermumie gefunden wurde: Ötzi. Er trug ein Kupferbeil bei sich – Metall kam also schon langsam auf."],
        mehr:[
          "Pfahlbauten standen am Ufer von Seen und Mooren, die mal trocken, mal überflutet waren. Weil Holz im sauerstoffarmen Schlamm nicht verrottet, kann man mit der Jahrringmethode (Dendrochronologie) sogar das Jahr bestimmen, in dem ein Baum gefällt wurde.",
          "Ötzi wurde 1991 von Wanderern am Tisenjoch gefunden. Seine Ausrüstung – Bogen, Köcher mit Pfeilen, Kupferbeil, Feuerschlagzeug mit Zunderschwamm – zeigt, wie gut die Menschen ausgerüstet waren. Er liegt heute im Museum in Bozen (Südtirol)."],
        wusst:"Ötzi hatte über 60 Tätowierungen und Pfeilspitzen-Verletzungen – er wurde vermutlich getötet.",
        aufgabe:{typ:"quelle",auftrag:"Untersuche Ötzis Ausrüstung als Sachquelle.",quelle:"Gefunden bei der Gletschermumie (um 3300 v. Chr.): Beil mit Kupferklinge, Feuersteindolch, Bogen und Köcher mit Pfeilen, Kleidung aus Fell und Leder, Schuhe mit Heu gefüttert, Birkenpilz, Glut in einem Rindenbehälter.",herkunft:"Fundliste der Gletschermumie „Ötzi“, Ötztaler Alpen, gefunden 1991",fragen:[{q:"Was zeigt das Kupferbeil?",a:["Metall kam am Ende der Jungsteinzeit langsam auf","Ötzi lebte in der Eisenzeit","Er war Schmied in einer Fabrik"],e:"Kupfer war das erste Metall, das Menschen nutzten."},{q:"Wozu diente wohl die Glut im Rindenbehälter?",a:["Um unterwegs Feuer machen zu können","Als Schmuck","Als Opfergabe für Götter"],e:"Feuer war überlebenswichtig."}]},
        f:{q:"Welches Werkzeug hatte Ötzi dabei?",a:["Ein Beil aus Kupfer","Ein Schwert aus Eisen","Ein Gewehr"],e:"Das Kupferbeil zeigt den Übergang zur Metallzeit.",w:["Eisen wurde erst ab ca. 800 v. Chr. genutzt – Ötzi lebte um 3300 v. Chr.","Gewehre gibt es erst seit wenigen hundert Jahren."]} }
    ] }
  ]
});
