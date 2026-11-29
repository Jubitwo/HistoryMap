/* Level 11: Zeitalter der Revolutionen
   Neue Stunde? Unten bei "stunden" einen Block anhängen ODER eine eigene
   Datei in inhalte/stunden/ anlegen (Vorlage: inhalte/stunden/VORLAGE.js). */
HM.epoche({
  id:"revolutionen", name:"Zeitalter der Revolutionen", kurz:"Revolutionen", zeit:"1789 bis 1871",
  farbe:"#2b4c9b", bild:"revolution", welt:"stadt19", bp:"3.2.3 / 3.2.4",
  bauteil:"Laufrad von Karl Drais",
  fund:{name:"Kokarde in Blau-Weiß-Rot",art:"Sachquelle",text:"Mit dieser Anstecknadel am Hut zeigten Menschen 1789, dass sie die Revolution unterstützen. Die Farben Blau-Weiß-Rot sind bis heute die Farben Frankreichs."},
  minispiel:{typ:"zeitrennen",titel:"Revolutions-Rennen",text:"Ordne die Ereignisse – das früheste zuerst!",sekunden:60,items:[["1789","Sturm auf die Bastille"],["1804","Napoleon krönt sich zum Kaiser"],["1806","Württemberg wird Königreich"],["1815","Wiener Kongress"],["1848","Nationalversammlung in der Paulskirche"],["1871","Gründung des Deutschen Kaiserreichs"]]},
  beginn:{ ereignis:"Sturm auf die Bastille (14. Juli 1789)", grund:"Frankreich ist pleite, der Dritte Stand zahlt alle Steuern, hat aber kaum Rechte. Die Bürger erheben sich gegen König und Ständegesellschaft." },
  ende:{ ereignis:"Gründung des Deutschen Kaiserreichs (18. Januar 1871)", grund:"Nach drei Kriegen wird Deutschland unter Preußens Führung zu einem Nationalstaat vereint – „von oben“ durch die Fürsten, nicht durch das Volk." },
  zeitstrahl:[[1789, "1789", "Sturm auf die Bastille"], [1804, "1804", "Napoleon wird Kaiser"], [1815, "1815", "Wiener Kongress"], [1832, "1832", "Hambacher Fest"], [1848, "1848", "Paulskirchen-Parlament"], [1871, "1871", "Gründung des Kaiserreichs"]],
  stunden:[
  { nr:1, titel:"Die Französische Revolution",
    ziel:"Ich kann Ursachen, Verlauf und Ergebnisse der Französischen Revolution erklären.",
    stationen:[
      { t:"Frankreich vor der Revolution",
        z:"bis 1789",
        bp:"3.2.3",
        figur:"bauer_fr",
        rolle:"Bäuerin",
        hallo:"Wir zahlen Steuern an den König, den Zehnten an die Kirche und Abgaben an den Grundherrn. Und das Brot wird immer teurer!",
        einfach:"In Frankreich hatte der König die Macht. Adel und Kirche zahlten kaum Steuern. Der dritte Stand, also die meisten Menschen, musste alles bezahlen. Brot war teuer und viele hungerten.",
        txt:[
          "Im Ancien Régime („alte Herrschaft“) gab es drei Stände: Klerus, Adel und den Dritten Stand (Bürger und Bauern). Der Dritte Stand machte etwa 98 % der Bevölkerung aus und zahlte fast alle Steuern.",
          "Der Staat hatte riesige Schulden, nach Missernten stieg der Brotpreis. Um Geld zu bekommen, rief König Ludwig XVI. 1789 die Generalstände ein."],
        mehr:[
          "Frankreich hatte rund 28 Millionen Einwohner. Der Staat war hoch verschuldet, auch weil er den amerikanischen Unabhängigkeitskrieg unterstützt hatte. Nach einer Missernte 1788 stieg der Brotpreis so stark, dass arme Familien den Großteil ihres Lohns für Brot ausgaben.",
          "1789 schrieben die Menschen ihre Klagen in Beschwerdehefte (Cahiers de doléances) – eine wichtige Quelle für Historiker."],
        aufgabe:{typ:"ursache",auftrag:"Warum kam es 1789 zur Revolution? Ordne zu.",links:"Ursache",rechts:"Folge",paare:[["Der Staat ist hoch verschuldet","Der König beruft die Generalstände ein"],["Missernte, das Brot wird sehr teuer","Hunger und Wut in Paris"],["Ideen der Aufklärung","Forderung nach Freiheit und Gleichheit"],["Adel und Klerus zahlen kaum Steuern","Der dritte Stand fühlt sich ungerecht behandelt"]]},
        f:{q:"Wer zahlte im Ancien Régime fast alle Steuern?",a:["Der Dritte Stand","Der Adel","Der Klerus"],e:"Adel und Klerus waren weitgehend befreit.",w:["Der Adel war fast steuerfrei.","Der Klerus (die Geistlichen) war fast steuerfrei."]} },
      { t:"1789 – die Revolution beginnt",
        z:"1789",
        bp:"3.2.3",
        figur:"revolutionaer",
        rolle:"Pariser Handwerker",
        hallo:"Wir waren in der Bastille, um Pulver für unsere Gewehre zu holen. Jetzt reißen wir das Gefängnis Stein für Stein ab!",
        einfach:"1789 wehrten sich die Menschen in Frankreich. Am 14. Juli stürmten sie das Gefängnis Bastille. Sie schrieben die Menschenrechte auf: Freiheit, Gleichheit, Brüderlichkeit.",
        txt:[
          "Die Vertreter des Dritten Standes erklärten sich zur Nationalversammlung und schworen im Ballhaus, nicht auseinanderzugehen, bis Frankreich eine Verfassung hat.",
          "Am 14. Juli 1789 stürmten Pariser die Bastille, ein Gefängnis und Symbol der Königsmacht. Im August wurden die Vorrechte des Adels abgeschafft und die „Erklärung der Menschen- und Bürgerrechte“ verkündet: Alle Menschen sind frei und gleich an Rechten. Olympe de Gouges forderte 1791 dieselben Rechte auch für Frauen."],
        mehr:[
          "Am 14. Juli 1789 saßen in der Bastille nur sieben Gefangene. Wichtig war ihr Symbol: Sie stand für die Willkür des Königs, der Menschen ohne Urteil einsperren lassen konnte.",
          "Am 5. Oktober 1789 zogen Tausende Frauen nach Versailles, forderten Brot und brachten die Königsfamilie nach Paris. Olympe de Gouges wurde 1793 hingerichtet – auch, weil sie die Revolutionsführer kritisierte."],
        merke:"Freiheit, Gleichheit, Brüderlichkeit – die Menschenrechte von 1789 gelten als Grundlage moderner Verfassungen.",
        aufgabe:{typ:"quelle",auftrag:"Lies den ersten Artikel der Erklärung der Menschen- und Bürgerrechte.",quelle:"Die Menschen werden frei und gleich an Rechten geboren und bleiben es. Soziale Unterschiede dürfen nur auf dem gemeinsamen Nutzen beruhen.",herkunft:"Erklärung der Menschen- und Bürgerrechte, Artikel 1, Paris, 26. August 1789 (übersetzt)",fragen:[{q:"Gegen welche Ordnung richtet sich dieser Artikel?",a:["Gegen die Ständegesellschaft mit Vorrechten für Adel und Klerus","Gegen die Demokratie","Gegen die Menschenrechte"],e:"Bisher bestimmte die Geburt über die Rechte eines Menschen."},{q:"Wer war 1789 mit „den Menschen“ vor allem gemeint?",a:["Männer – Olympe de Gouges forderte 1791 dieselben Rechte für Frauen","Alle Menschen weltweit, auch Sklaven in den Kolonien","Nur Adlige"],e:"Gleiche Rechte für Frauen und das Ende der Sklaverei mussten erst noch erkämpft werden."}]},
        f:{q:"Welches Ereignis gilt als Beginn der Revolution?",a:["Sturm auf die Bastille am 14. Juli 1789","Krönung Napoleons","Die Kaiserkrönung Karls des Großen"],e:"Der 14. Juli ist heute Frankreichs Nationalfeiertag.",w:["Napoleon krönte sich erst 1804.","Karl der Große wurde 800 gekrönt – das war im Mittelalter."]} },
      { t:"Republik und Terror",
        z:"1791–1794",
        bp:"3.2.3",
        figur:"revolutionaer",
        rolle:"Jakobiner",
        hallo:"Die Revolution ist in Gefahr! Feinde im Ausland und Verräter im Inneren – sagt Robespierre.",
        einfach:"Frankreich wurde eine Republik. Der König wurde hingerichtet. Dann regierte Robespierre mit Gewalt. Tausende Menschen wurden getötet. Diese Zeit nennt man Terrorherrschaft.",
        txt:[
          "1791 bekam Frankreich eine Verfassung mit einem König, dessen Macht begrenzt war. 1792 wurde die Republik ausgerufen, 1793 wurde der König hingerichtet.",
          "Unter Robespierre begann eine Schreckensherrschaft: Tausende angebliche Feinde der Revolution wurden mit der Guillotine hingerichtet. 1794 wurde Robespierre selbst gestürzt."],
        mehr:[
          "Ab 1792 führte Frankreich Krieg gegen Österreich und Preußen. Der Wohlfahrtsausschuss ließ Verdächtige ohne faire Verfahren verurteilen; 1793/94 wurden rund 17.000 Menschen offiziell zum Tode verurteilt.",
          "Die Revolution brachte aber auch dauerhafte Neuerungen: das metrische System (Meter, Kilogramm), die Zivilehe und 1794 die Abschaffung der Sklaverei in den Kolonien – die Napoleon 1802 wieder einführte."],
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne die Ereignisse der Revolution.",items:["Sturm auf die Bastille (1789)","Verfassung mit begrenzter Macht des Königs (1791)","Frankreich wird Republik (1792)","Hinrichtung Ludwigs XVI. (1793)","Sturz Robespierres (1794)","Napoleon übernimmt die Macht (1799)"]},
        f:{q:"Was geschah 1793 mit König Ludwig XVI.?",a:["Er wurde hingerichtet","Er wurde Kaiser","Er floh nach Amerika und blieb dort König"],e:"Er wurde mit der Guillotine hingerichtet.",w:["Kaiser wurde 1804 Napoleon, nicht Ludwig XVI.","Ludwig XVI. wurde auf der Flucht gefasst und 1793 hingerichtet."]} }
    ] },
  { nr:2, titel:"Napoleon und Restauration",
    ziel:"Ich kann erklären, wie Napoleon Südwestdeutschland veränderte und was nach 1815 geschah.",
    stationen:[
      { t:"Napoleon – und Baden-Württemberg",
        z:"1799–1815",
        bp:"3.2.4 + Landeskunde",
        figur:"soldat_nap",
        rolle:"Soldat aus Württemberg",
        hallo:"Unser König stellt Napoleon Soldaten – auch für den Feldzug nach Russland. Ob ich zurückkomme?",
        einfach:"Napoleon wurde Kaiser von Frankreich und eroberte viele Länder. Er veränderte auch Deutschland. Durch ihn entstanden das Königreich Württemberg und das Großherzogtum Baden.",
        txt:[
          "Der General Napoleon Bonaparte übernahm 1799 die Macht und krönte sich 1804 zum Kaiser. Sein Gesetzbuch (Code civil) sicherte die Gleichheit vor dem Gesetz. Er eroberte große Teile Europas.",
          "Napoleon ordnete Deutschland neu: 1806 endete das Heilige Römische Reich. Württemberg wurde Königreich, Baden Großherzogtum – beide viel größer als vorher. 1815 wurde Napoleon bei Waterloo endgültig besiegt."],
        mehr:[
          "Napoleon ordnete den Südwesten neu: Kleine Herrschaften, Reichsstädte und Klöster wurden aufgelöst und Baden oder Württemberg zugeschlagen. Baden wurde etwa viermal so groß wie vorher.",
          "Dafür mussten die Länder Soldaten stellen: Von rund 15.000 Württembergern, die 1812 nach Russland zogen, kehrten nur wenige Hundert zurück. Der Code civil galt in Baden als „Badisches Landrecht“ bis 1900."],
        wusst:"Ohne Napoleon gäbe es die Länder Baden und Württemberg in dieser Form nicht.",
        aufgabe:{typ:"ursache",auftrag:"Wie veränderte Napoleon den Südwesten?",links:"Ursache",rechts:"Folge",paare:[["Napoleon belohnt verbündete Fürsten","Württemberg wird Königreich, Baden Großherzogtum"],["Kleine Herrschaften und Klöster werden aufgelöst","Baden und Württemberg werden viel größer"],["Code civil","Gleichheit vor dem Gesetz"],["Rheinbund 1806","Ende des Heiligen Römischen Reiches"]]},
        f:{q:"Was wurde Württemberg 1806 durch Napoleon?",a:["Ein Königreich","Eine römische Provinz","Eine Republik"],e:"Herzog Friedrich wurde König von Württemberg.",w:["Die Römer herrschten fast 2000 Jahre früher.","Württemberg wurde erst 1918 eine Republik."]} },
      { t:"Wiener Kongress und Vormärz",
        z:"1815–1848",
        bp:"3.2.4",
        figur:"student19",
        rolle:"Burschenschaftler",
        hallo:"Wir Studenten tragen Schwarz-Rot-Gold. Wir wollen ein einiges Deutschland mit Verfassung – aber die Fürsten verbieten uns den Mund.",
        einfach:"Nach Napoleon trafen sich die Fürsten 1815 in Wien. Sie wollten die alte Ordnung zurück. Viele Menschen wollten aber Freiheit und ein einiges Deutschland. Das wurde verboten.",
        txt:[
          "Auf dem Wiener Kongress 1815 ordneten die Fürsten Europa neu. Sie wollten die alte Ordnung wiederherstellen (Restauration). Statt eines Nationalstaats gab es den Deutschen Bund mit 39 Einzelstaaten.",
          "Viele Bürger wollten aber Einheit und Freiheit. Es herrschte Zensur. Beim Hambacher Fest 1832 forderten Tausende ein geeintes, freies Deutschland – mit den Farben Schwarz-Rot-Gold."],
        mehr:[
          "Österreichs Staatskanzler Metternich wollte Revolutionen verhindern. Mit den Karlsbader Beschlüssen (1819) wurden Zeitungen zensiert, Universitäten überwacht und Burschenschaften verboten.",
          "Baden (1818) und Württemberg (1819) bekamen aber schon früh Verfassungen mit gewählten Landtagen. Viele Bürger zogen sich ins Private zurück – diese Zeit nennt man auch Biedermeier."],
        begriffe:[["Restauration", "Wiederherstellung der alten Ordnung"], ["Zensur", "staatliche Kontrolle von Zeitungen und Büchern"]],
        aufgabe:{typ:"perspektive",auftrag:"Zwei Stimmen nach 1815 (sinngemäß).",sichten:[["Fürst Metternich, österreichischer Staatskanzler","Ruhe und Ordnung sind das Wichtigste. Die alten Herrscher müssen zurück, Zeitungen müssen kontrolliert werden."],["Ein Student beim Hambacher Fest 1832","Wir wollen ein einiges Deutschland, Pressefreiheit und eine Verfassung, in der das Volk mitbestimmt!"]],frage:"Welche Ziele hatten die beiden? Warum kam es 1848 schließlich zur Revolution?"},
        f:{q:"Was forderten die Menschen beim Hambacher Fest?",a:["Einheit und Freiheit für Deutschland","Die Rückkehr Napoleons","Mehr Macht für die Fürsten"],e:"Schwarz-Rot-Gold als Zeichen für Einheit und Freiheit.",w:["Napoleon war 1815 besiegt – das wollte in Hambach niemand.","Die Fürsten hatten schon viel Macht – das Volk wollte mehr Mitbestimmung."]} }
    ] },
  { nr:3, titel:"1848 und die Reichsgründung",
    ziel:"Ich kann die Revolution von 1848/49 und die Reichsgründung 1871 vergleichen.",
    stationen:[
      { t:"Revolution 1848/49",
        z:"1848/49",
        bp:"3.2.4 + Landeskunde",
        figur:"revolutionaer48",
        rolle:"Freischärler aus Baden",
        hallo:"Hecker hoch! Wir ziehen vom Bodensee los, um die Republik auszurufen!",
        einfach:"1848 forderten die Menschen Freiheit und Einheit. In der Paulskirche in Frankfurt traf sich ein Parlament. Es schrieb Grundrechte auf. Die Fürsten beendeten die Revolution mit Soldaten, auch in Rastatt in Baden.",
        txt:[
          "Im März 1848 kam es in vielen deutschen Staaten zu Aufständen. In der Frankfurter Paulskirche tagte das erste gewählte deutsche Parlament. Es beschloss Grundrechte und eine Verfassung. Der preußische König lehnte die angebotene Kaiserkrone aber ab.",
          "In Baden kämpften Revolutionäre wie Friedrich Hecker und Gustav Struve sogar für eine Republik. 1849 endete die Revolution mit der Kapitulation der Festung Rastatt."],
        mehr:[
          "Schon im Februar 1848 forderten die Badener in Mannheim Pressefreiheit, Schwurgerichte und ein deutsches Parlament. Der Heckerzug im April 1848 scheiterte schnell. 1849 lehnten die Fürsten die Reichsverfassung der Paulskirche ab.",
          "In Baden floh daraufhin der Großherzog, Revolutionäre übernahmen die Regierung. Preußische Truppen schlugen den Aufstand nieder; nach dem Fall von Rastatt im Juli 1849 wurden Revolutionäre hingerichtet. Zehntausende wanderten aus, viele nach Amerika."],
        merke:"1848: Die Revolution scheiterte – aber die Grundrechte der Paulskirche wurden Vorbild für das Grundgesetz.",
        aufgabe:{typ:"reihenfolge",auftrag:"Ordne den Weg zur Revolution – das früheste zuerst.",items:["Wiener Kongress (1815)","Hambacher Fest (1832)","Märzrevolution (1848)","Verfassung der Paulskirche (1849)","Die Revolution endet in Rastatt (Juli 1849)"]},
        f:{q:"Wo tagte 1848 das erste deutsche Parlament?",a:["In der Paulskirche in Frankfurt","Im Schloss Versailles","In Rastatt"],e:"Frankfurter Nationalversammlung in der Paulskirche.",w:["Versailles liegt in Frankreich.","In Rastatt endete die Revolution 1849."]} },
      { t:"Reichsgründung 1871",
        z:"1864–1871",
        bp:"3.2.5",
        figur:"soldat_pr",
        rolle:"Preußischer Offizier",
        hallo:"Im Spiegelsaal von Versailles waren fast nur Fürsten und Offiziere. Abgeordnete aus den Parlamenten? Fehlanzeige.",
        einfach:"Nach drei Kriegen gründete Preußen 1871 das Deutsche Kaiserreich. Wilhelm I. wurde Kaiser. Wichtigster Politiker war Otto von Bismarck. Deutschland war jetzt ein Staat.",
        txt:[
          "Der preußische Ministerpräsident Otto von Bismarck wollte die Einheit „mit Eisen und Blut“. Nach Kriegen gegen Dänemark (1864), Österreich (1866) und Frankreich (1870/71) wurde 1871 im Spiegelsaal von Versailles der preußische König Wilhelm I. zum Deutschen Kaiser ausgerufen.",
          "Die Einheit kam „von oben“ – von Fürsten und Militär, nicht vom Volk. Auch Baden und Württemberg traten bei."],
        mehr:[
          "1866 siegte Preußen über Österreich, das danach aus Deutschland ausschied („kleindeutsche Lösung“). 1870 provozierte Bismarck mit der Emser Depesche Frankreich zur Kriegserklärung.",
          "Baden, Württemberg und Bayern kämpften an Preußens Seite. Frankreich musste Elsass-Lothringen abtreten – das belastete das Verhältnis beider Länder über Jahrzehnte."],
        aufgabe:{typ:"zuordnen",auftrag:"1848 oder 1871? Vergleiche die beiden Wege zur Einheit.",links:"Merkmal",rechts:"Jahr",paare:[["Einheit „von unten“ durch das Volk","1848/49 (Paulskirche)"],["Einheit „von oben“ durch Fürsten und Militär","1871 (Reichsgründung)"],["gescheitert an den Fürsten","1848/49 (Ergebnis)"],["Kaiserproklamation in Versailles","1871 (Ort)"]]},
        f:{q:"Wo wurde das Deutsche Kaiserreich 1871 ausgerufen?",a:["Im Spiegelsaal von Versailles","In der Paulskirche","Auf der Wartburg"],e:"Eine Demütigung für Frankreich.",w:["In der Paulskirche tagte 1848 das Parlament.","Auf der Wartburg trafen sich 1817 Studenten (Wartburgfest)."]} }
    ] }
  ]
});
