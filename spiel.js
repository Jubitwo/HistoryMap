/* =====================================================================
   HISTORYMAP – Spiel
   Level = Epoche. In jedem Level: Chronistin fragen → alle Menschen
   besuchen und Wissenskarten sammeln → Prüfung → Zeittor öffnet sich.
   Inhalte: epochen.js · Grafik: grafik.js
   ===================================================================== */
/* ---------- Inhalte laden (inhalte/liste.js + Dateien) ---------- */
window.HM = { epochen: [], extra: [], dateien: [],
  epoche(d) { this.epochen.push(d); },
  stunde(epochenId, d) { this.extra.push({ id: epochenId, d }); } };
function ladeSkript(src) { return new Promise((ok, nein) => { const s = document.createElement("script"); s.src = src + (window.HM_V ? "?v=" + window.HM_V : ""); s.onload = ok; s.onerror = () => nein(src); document.head.appendChild(s); }); }
(async () => {
  const fehler = [];
  try { await ladeSkript("inhalte/einstellungen.js"); } catch (e) {}
  try { await ladeSkript("inhalte/liste.js"); } catch (e) { fehler.push(e); }
  for (const f of HM.dateien) { try { await ladeSkript("inhalte/" + f); } catch (e) { fehler.push("inhalte/" + f); } }
  let entw = []; try { entw = JSON.parse(localStorage.getItem("hm-entwuerfe") || "[]"); } catch (e) {}
  entw.forEach(x => HM.extra.push({ id: x.epoche, d: Object.assign({}, x.stunde, { entwurf: true }) }));
  HM.extra.forEach(({ id, d }) => { const e = HM.epochen.find(x => x.id === id); if (!e) { fehler.push("Epoche „" + id + "“ unbekannt"); return; }
    e.stunden = e.stunden || []; const i = e.stunden.findIndex(s => s.nr === d.nr); if (i >= 0) e.stunden[i] = d; else e.stunden.push(d); });
  HM.epochen.forEach(e => {
    if (e.stationen && e.stationen.length && !(e.stunden && e.stunden.length)) e.stunden = [{ nr:1, titel:"Grundlagen", ziel:"", stationen:e.stationen }];
    e.stunden = (e.stunden || []).sort((a, b) => a.nr - b.nr); e.stationen = [];
    e.stunden.forEach(st => { if (!st.leitfrage && HM.leitfragen) st.leitfrage = HM.leitfragen[e.id + "-" + st.nr]; (st.stationen || []).forEach(s => { s.stunde = st; if (!s.bild && HM.bilder && HM.bilder[s.t]) s.bild = HM.bilder[s.t]; e.stationen.push(s); }); });
  });
  SPIEL(HM.epochen, fehler);
})();

function SPIEL(E, LADEFEHLER) {
const G = window.GFX, T = G.T, R = G.R;
const ALT = {"start":["Was ist Geschichte?","Quellenarten","Zeitrechnung","Epochen – warum teilt man ein?"],"urknall":["Der Urknall","Die Erde entsteht","Das Leben beginnt","Die Erdgeschichte als ein Tag"],"vormenschen":["Afrika – Wiege der Menschheit","Lucy","Warum aufrecht gehen?","Wie wissen wir das?"],"altsteinzeit":["Werkzeuge und Feuer","Jäger und Sammler","Leben in der Eiszeit","Neandertaler und Homo sapiens","Eiszeitkunst auf der Schwäbischen Alb"],"jungsteinzeit":["Die Neolithische Revolution","Leben im Dorf","Neue Erfindungen","Folgen der Sesshaftigkeit","Pfahlbauten und Ötzi"],"metallzeit":["Bronze – das neue Material","Eisen","Die Kelten in Baden-Württemberg"],"aegypten":["Ägypten – Geschenk des Nils","Merkmale einer Hochkultur","Pharao und Gesellschaft","Pyramiden","Hieroglyphen und Schreiber","Totenkult und Götter","Zur selben Zeit: Mesopotamien"],"griechenland":["Land der Poleis","Götter und Olympische Spiele","Demokratie in Athen","Sparta – ein Kriegerstaat","Perserkriege und Alexander","Das Erbe der Griechen"],"rom":["Vom Dorf zum Weltreich","Die Republik","Augustus und die Kaiserzeit","Alltag in Rom","Die Römer bei uns: Limes","Zur selben Zeit: China","Christentum wird Staatsreligion","Das Ende Westroms"],"mittelalter":["Eine neue Religion: der Islam","Frankenreich und Karl der Große","Ständegesellschaft und Lehnswesen","Bauern und Grundherrschaft","Leben auf der Burg","Im Kloster","Die Stadt","Kaiser gegen Papst","Kreuzzüge und Juden im Mittelalter","Die Pest"],"neuzeit":["Renaissance und Humanismus","Der Buchdruck","Das Osmanische Reich","Entdeckungen und Eroberungen","Die Reformation","Bauernkrieg 1525","Dreißigjähriger Krieg","Absolutismus","Aufklärung und Amerika"],"revolutionen":["Frankreich vor der Revolution","1789 – die Revolution beginnt","Republik und Terror","Napoleon – und Baden-Württemberg","Wiener Kongress und Vormärz","Revolution 1848/49","Reichsgründung 1871"],"industrie":["Die Industrielle Revolution","Die soziale Frage","Antworten auf die soziale Frage","Erfinderland Baden-Württemberg","Das Kaiserreich","Imperialismus","Der Erste Weltkrieg"],"weimar":["Die erste deutsche Demokratie","Der Versailler Vertrag","Krisenjahr 1923","Die Goldenen Zwanziger","Weltwirtschaftskrise und Ende"],"ns":["Die Ideologie der Nationalsozialisten","Der Weg in die Diktatur","Jugend und Propaganda","Ausgrenzung und Verfolgung","Der Zweite Weltkrieg","Holocaust – die Shoah","Widerstand – auch aus unserer Region"],"teilung":["Deutschland nach dem Krieg","Der Kalte Krieg","Zwei deutsche Staaten – und Baden-Württemberg","Bundesrepublik: Wirtschaftswunder","DDR: Leben in der Diktatur","Dekolonisierung","Friedliche Revolution und Einheit"],"gegenwart":["Europa wächst zusammen","Die digitale Revolution","Globalisierung und Klimawandel","Krisen unserer Zeit","Du schreibst Geschichte"]};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const mische = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };
const zufall = seed => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

/* ---------- Speicher ---------- */
const KEY = "zeitreise-v1";
let S = { name:"", hut:0, haar:0, haut:0, farbe:0, xp:0, done:{}, stamps:{}, tore:{}, gesehen:{}, chronik:{}, pos2:null, ton:!!(HM.einstellungen && HM.einstellungen.ton), frei:false, ergebnis:{}, notizen:{}, urteile:{}, aufg:{}, funde:{}, spiele:{}, niveau:"M", gedenkInfo:{}, lfStart:{}, zs:[], abschluss:{}, finale:false, intro:false, offen:{}, fokus:null, stundeOk:{} };
try { const g = JSON.parse(localStorage.getItem(KEY) || "null"); if (g) S = Object.assign(S, g); } catch (e) {}
const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
// Ist das Spiel in mehreren Tabs offen, übernimmt jeder Tab den neuesten Spielstand –
// so überschreibt ein alter Tab nicht den neuen Namen oder neue Fortschritte.
addEventListener("storage", ev => {
  if (ev.key !== KEY || !ev.newValue) return;
  let neu; try { neu = JSON.parse(ev.newValue); } catch (e) { return; }
  const alterName = S.name; Object.assign(S, neu);
  try { aktualisiere(); questAnzeigen(); } catch (e) {}
  if (neu.name && neu.name !== alterName) try { toast(`Spielstand aus einem anderen Tab übernommen: Du spielst jetzt als ${neu.name}.`, 3500); } catch (e) {}
});

/* ---------- Ton ---------- */
let AC = null;
function ton(f = 440, d = .06, typ = "square", v = .035) {
  if (!S.ton) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(); o.type = typ; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(AC.destination); o.start();
    g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.stop(AC.currentTime + d + .02); } catch (e) {}
}
/* ---------- Chiptune-Musik (optional, pro Epoche eine eigene kleine Melodie) ---------- */
const MUSIK = { // Tonleiter (Halbtöne), Grundton (Hz), Tempo (Schritte/s), Klang
  all:[[0,3,5,7,10],110,3,"sine"], labor:[[0,2,4,7,9],131,4,"triangle"], savanne:[[0,3,5,7,10],98,3,"triangle"], eiszeit:[[0,2,3,7,8],110,2.5,"sine"],
  dorf:[[0,2,4,7,9],131,3.5,"triangle"], wald:[[0,3,5,7,10],117,3,"triangle"], wueste:[[0,1,4,5,7,8,10],147,4,"square"], aegaeis:[[0,2,3,5,7,9,10],131,4,"triangle"],
  rom:[[0,2,4,5,7,9,11],131,5,"square"], mittelalter:[[0,2,3,5,7,9,10],147,4,"square"], barock:[[0,2,4,5,7,9,11],165,6,"triangle"], stadt19:[[0,2,4,5,7,9,11],147,5,"square"],
  industrie:[[0,2,3,5,7,8,10],110,5,"square"], weimar:[[0,3,5,6,7,10],131,6,"square"], gedenken:null, teilung:[[0,2,3,5,7,8,10],117,4,"triangle"], modern:[[0,2,4,7,9],165,6,"square"]
};
let musikTimer = null, musikWelt = null, musikSchritt = 0, musikNoten = [];
function musikNote(f, d, typ, v) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = typ; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + .05); } catch (e) {} }
function musikStart() {
  const z = Z && Z[Math.max(0, zoneJetzt)], welt = z ? z.welt : "labor", m = MUSIK[welt];
  if (!S.musik || document.hidden || !m || gedenkt(z ? z.i : 0, null)) return musikStopp();
  if (musikWelt === welt && musikTimer) return;
  musikStopp(); musikWelt = welt; musikSchritt = 0;
  const r = zufall((z ? z.i : 0) * 131 + 7), [leiter, grund, tempo, klang] = m, hz = st => grund * Math.pow(2, st / 12);
  musikNoten = Array.from({ length:32 }, (_, i) => (i % 4 === 3 && r() < .5) ? -1 : leiter[Math.floor(r() * leiter.length)] + (r() < .3 ? 12 : 0));
  musikTimer = setInterval(() => { const i = musikSchritt++ % 32, n = musikNoten[i];
    if (n >= 0) musikNote(hz(n) * 2, .9 / tempo, klang, .018);
    if (i % 8 === 0) musikNote(hz(leiter[(i / 8) % 2 ? 3 % leiter.length : 0]) / 2, 2.4 / tempo, "triangle", .03); }, 1000 / tempo);
}
function musikStopp() { if (musikTimer) clearInterval(musikTimer); musikTimer = null; musikWelt = null; }
document.addEventListener("visibilitychange", () => setTimeout(musikStart, 50));
const melodie = fs => fs.forEach((f, i) => setTimeout(() => ton(f, .1), i * 100));

/* ---------- Welt-Raster ---------- */
const ZW = 40, ZH = 30, COLS = 4, ROWS = Math.ceil(E.length / COLS);
const WT = COLS * ZW, HT = ROWS * ZH;
const walk = new Uint8Array(WT * HT), occ = new Uint8Array(WT * HT), nass = new Uint8Array(WT * HT), grenze = new Uint8Array(WT * HT), zu = new Uint8Array(WT * HT);
const besitzer = new Int16Array(WT * HT).fill(-1);
const id = (x, y) => y * WT + x;
const begehbar = (tx, ty) => tx >= 0 && ty >= 0 && tx < WT && ty < HT && walk[id(tx, ty)] > 0 && !zu[id(tx, ty)];

const Z = E.map((ep, i) => {
  const r = Math.floor(i / COLS), c = r % 2 ? COLS - 1 - (i % COLS) : i % COLS;
  return { ep, i, r, c, tx: c * ZW, ty: r * ZH, w: G.WELT[ep.welt] || G.WELT.mittelalter, welt: G.WELT[ep.welt] ? ep.welt : "mittelalter" };
});
const seite = (a, b) => b.r > a.r ? "D" : b.r < a.r ? "U" : b.c > a.c ? "R" : "L";
// Bauplätze für Stationen: [NPC-x, NPC-y, Gebäude-x, Gebäude-y] – reihum auf alle Seiten verteilt (bis 34 pro Level)
const SEITEN = [
  [16,22,28,13,25,19,31].map(x => [x, 3, x - 1, 0]),
  [22,16,28,13,25,19,31].map(x => [x, 26, x - 1, 27]),
  [10,21,7,18,13,24].map(y => [35, y, 36, y - 1]),
  [21,10,18,7,24,13].map(y => [4, y, 1, y - 1]),
  [8,19,11,22].map(y => [6, y, 7, y - 1]),
  [19,8,22,11].map(y => [33, y, 30, y - 1])];
const SLOTS = []; for (let r = 0; r < 7; r++) SEITEN.forEach(l => l[r] && SLOTS.push(l[r]));
const NPC = [], ANIM = [], PASS = [], TORE = [], LICHTER = [], PART = [];
const LICHT_PROPS = { laterne:{ r:34, f:"255,214,130" }, feuer:{ r:46, f:"255,150,60" }, kerze:{ r:22, f:"255,200,120" }, vulkan:{ r:44, f:"255,90,30" }, schlot:{ r:20, f:"255,120,60" }, fackel:{ r:30, f:"255,160,70" } };

function baueZone(z) {
  const X = z.tx, Y = z.ty;
  const W = (lx, ly, v = 1) => { walk[id(X + lx, Y + ly)] = v; };
  const O = (lx, ly, own = -1) => { occ[id(X + lx, Y + ly)] = 1; if (own >= 0) besitzer[id(X + lx, Y + ly)] = own; };
  if (z.welt === "wueste") for (let ly = 0; ly < ZH; ly++) for (let lx = 26; lx <= 28; lx++) nass[id(X + lx, Y + ly)] = 1;
  for (let lx = 5; lx <= 34; lx++) { W(lx, 4); W(lx, 25); }
  for (let ly = 4; ly <= 25; ly++) { W(5, ly); W(34, ly); }
  for (let lx = 5; lx <= 16; lx++) W(lx, 15);
  for (let lx = 23; lx <= 34; lx++) W(lx, 15);
  for (let lx = 16; lx <= 23; lx++) for (let ly = 13; ly <= 17; ly++) W(lx, ly, 2);
  const seiten = [];
  if (z.i > 0) seiten.push(seite(z, Z[z.i - 1]));
  if (z.i < Z.length - 1) seiten.push(seite(z, Z[z.i + 1]));
  seiten.forEach(s => {
    if (s === "L") { for (let lx = 0; lx <= 5; lx++) W(lx, 15); O(0, 14); O(0, 16); }
    if (s === "R") { for (let lx = 34; lx < ZW; lx++) W(lx, 15); O(ZW - 1, 14); O(ZW - 1, 16); }
    if (s === "U") { for (let ly = 0; ly <= 4; ly++) W(10, ly); O(9, 0); O(11, 0); }
    if (s === "D") { for (let ly = 25; ly < ZH; ly++) W(10, ly); O(9, ZH - 1); O(11, ZH - 1); }
  });
  if (z.welt === "teilung") for (let ly = 0; ly < ZH; ly++) { const k = id(X + 27, Y + ly); grenze[k] = walk[k] ? 2 : 1; if (!walk[k]) occ[k] = 1; }
  const ch = { typ:"chronist", ei:z.i, x:(X + 20) * T + 8, y:(Y + 13) * T + 12, fig:z.i === 0 ? "lehrerin" : (z.w.chronist || "lehrerin") };
  NPC.push(ch); const cn = NPC.length - 1;
  if (z.ep.minispiel) NPC.push({ typ:"spiel", ei:z.i, x:(X + 23) * T + 8, y:(Y + 17) * T + 12, fig:"spielmeister" });
  for (let lx = 15; lx <= 24; lx++) for (let ly = 6; ly <= 12; ly++) O(lx, ly, cn);
  z.slots = [];
  const platzFrei = sl => { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const k = id(X + sl[2] + a, Y + sl[3] + b); if (walk[k] || occ[k] || nass[k] || grenze[k]) return false; } const k = id(X + sl[0], Y + sl[1]); return !occ[k] && !nass[k] && !grenze[k]; };
  const freiePlaetze = SLOTS.filter(platzFrei);
  z.ep.stationen.forEach((s, k) => {
    const sl = freiePlaetze[k]; if (!sl) return;
    W(sl[0], sl[1]);
    NPC.push({ typ:"station", ei:z.i, si:k, x:(X + sl[0]) * T + 8, y:(Y + sl[1]) * T + 12, fig:s.figur || "default" }); const nn = NPC.length - 1;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) O(sl[2] + a, sl[3] + b, nn);
    z.slots.push({ sl, k });
  });
  z.ring = [];
  for (let lx = 5; lx <= 34; lx++) z.ring.push([lx, 4]);
  for (let ly = 5; ly <= 25; ly++) z.ring.push([34, ly]);
  for (let lx = 33; lx >= 5; lx--) z.ring.push([lx, 25]);
  for (let ly = 24; ly >= 5; ly--) z.ring.push([5, ly]);
  (z.w.passanten || []).forEach((f, k, a) => PASS.push({ z, fig:f, pos:k * z.ring.length / a.length + 7, v:1.2 + (k % 3) * .35, x:0, y:0, dir:"r" }));
  z.props = [];
  const rnd = zufall(z.i * 131 + 7);
  for (let ly = 0; ly < ZH; ly++) for (let lx = 0; lx < ZW; lx++) {
    const k = id(X + lx, Y + ly); if (walk[k] || occ[k] || nass[k]) continue;
    const ufer = z.w.ufer && (lx === 25 || lx === 29);
    const liste = ufer ? z.w.ufer : (z.w.unten && ly >= 15) ? z.w.unten.props : (z.w.ost && lx > 27) ? z.w.ost.props : z.w.props;
    const n = G.rauschen((X + lx) * 16 + z.i * 999, (Y + ly) * 16, 110);
    if (rnd() > (ufer ? .55 : Math.min(.8, z.w.dichte * 1.15 * (0.15 + n * n * 2.8)))) continue;
    let name;
    if (!ufer && n > .62 && rnd() < .75) name = liste[0][0];
    else { const summe = liste.reduce((a, p) => a + p[1], 0); let wahl = rnd() * summe; name = liste[0][0]; for (const p of liste) { wahl -= p[1]; if (wahl <= 0) { name = p[0]; break; } } }
    const def = G.P[name]; if (!def) continue;
    const [pw, ph] = def;
    let frei = lx + pw <= ZW && ly + ph <= ZH;
    for (let a = 0; frei && a < pw; a++) for (let b = 0; b < ph; b++) { const kk = id(X + lx + a, Y + ly + b); if (walk[kk] || occ[kk] || nass[kk]) { frei = false; break; } }
    if (!frei) continue;
    for (let a = 0; a < pw; a++) for (let b = 0; b < ph; b++) occ[id(X + lx + a, Y + ly + b)] = 1;
    z.props.push({ name, lx, ly });
    if (LICHT_PROPS[name]) LICHTER.push(Object.assign({ x:(X + lx) * T + 8, y:(Y + ly) * T + 2 }, LICHT_PROPS[name]));
    if (def[3]) ANIM.push({ typ:def[3], x:(X + lx) * T, y:(Y + ly) * T, s:rnd() * 6 });
  }
  if (z.ep.bild === "hoehle") ANIM.push({ typ:"feuer", x:(X + 20) * T - 8, y:(Y + 11) * T, s:0 });
  if (z.ep.bild === "gedenken") ANIM.push({ typ:"kerze", x:(X + 20) * T - 8, y:(Y + 12) * T - 6, s:0 });
  if (z.ep.bild === "fabrik") { ANIM.push({ typ:"rauch", x:(X + 15) * T + 124, y:(Y + 6) * T + 4, s:1 }); ANIM.push({ typ:"rauch", x:(X + 15) * T + 142, y:(Y + 6) * T + 30, s:3 }); }
}
function baueTore() {
  for (let i = 0; i < Z.length - 1; i++) {
    const a = Z[i], b = Z[i + 1], s = seite(a, b); let k, gx, gy, quer = false;
    if (s === "R") { k = id(b.tx, b.ty + 15); gx = (a.tx + ZW) * T; gy = (a.ty + 15) * T; }
    else if (s === "L") { k = id(b.tx + ZW - 1, b.ty + 15); gx = a.tx * T; gy = (a.ty + 15) * T; }
    else { k = id(b.tx + 10, b.ty); gx = (a.tx + 10) * T; gy = (a.ty + ZH) * T; quer = true; }
    TORE.push({ i, k, gx, gy, quer, ziel: quer ? [gx + 8, gy + 20] : [s === "R" ? gx + 20 : gx - 20, gy + 12] });
  }
}
/* ---------- Level-Freigabe durch die Lehrkraft ----------
   Klassen-Link:  index.html?level=9,10,11&modus=reihe   (modus=offen: alle sofort spielbar)
   Wird auf dem Gerät gemerkt, bis ein neuer Link kommt oder die Lehrkraft sie aufhebt.
   Voreinstellung für alle: inhalte/einstellungen.js → freigabe */
const FR_KEY = "hm-freigabe";
function leseFreigabe() {
  const norm = f => { if (!f || !Array.isArray(f.level)) return null; const l = [...new Set(f.level.map(Number).filter(n => n >= 0 && n < E.length))].sort((a, b) => a - b); return l.length ? { liste:l, modus:f.modus === "offen" ? "offen" : "reihe" } : null; };
  try {
    const q = new URLSearchParams(location.search), lv = q.get("level");
    if (lv !== null) {
      if (lv === "alle" || lv === "") { localStorage.removeItem(FR_KEY); }
      else { const f = norm({ level:lv.split(/[,; ]+/), modus:q.get("modus") }); if (f) localStorage.setItem(FR_KEY, JSON.stringify({ level:f.liste, modus:f.modus })); }
      history.replaceState(null, "", location.pathname + location.hash);
    }
    const g = localStorage.getItem(FR_KEY); if (g) return norm(JSON.parse(g));
  } catch (e) {}
  const ei = HM.einstellungen && HM.einstellungen.freigabe; return ei ? norm(ei) : null;
}
let FREI = leseFreigabe();
const freigegeben = i => !FREI || FREI.liste.includes(i);
const finaleKey = () => FREI ? "f" + FREI.liste.join("-") : "";
const finaleGeschafft = () => FREI ? !!(S.abschluss && S.abschluss[finaleKey()]) : !!S.finale;
const ersterLevel = () => FREI ? FREI.liste[0] : 0;
const letzterLevel = () => FREI ? FREI.liste[FREI.liste.length - 1] : E.length - 1;
const naechsterLevel = i => { if (!FREI) return i < E.length - 1 ? i + 1 : -1; const k = FREI.liste.indexOf(i); return k >= 0 && k < FREI.liste.length - 1 ? FREI.liste[k + 1] : -1; };
const freigabeText = () => { if (!FREI) return ""; const l = FREI.liste; const zus = l.every((v, k) => !k || v === l[k - 1] + 1); return zus && l.length > 1 ? `Level ${l[0]} bis ${l[l.length - 1]}` : "Level " + l.join(", "); };
const levelOffen = i => {
  if (FREI) { const k = FREI.liste.indexOf(i); if (k < 0) return false; if (k === 0 || S.frei || FREI.modus === "offen") return true; return !!S.stamps[E[FREI.liste[k - 1]].id] || !!(S.offen && S.offen[E[i].id]); }
  return i <= 0 || S.frei || !!S.stamps[E[i - 1].id] || !!(S.offen && S.offen[E[i].id]);
};
function sperren() { TORE.forEach(t => { zu[t.k] = levelOffen(t.i + 1) ? 0 : 1; }); }

const SCHAUPLATZ = [
  [/Höhlenmalerei|Eiszeitkunst|Neandertaler/, "felshoehle"], [/Jäger und Sammler|Werkzeuge und Feuer|Leben in der Eiszeit/, "windschirm"],
  [/Pfahlbau|Federsee/, "pfahlbau"], [/Sesshaftigkeit|Neue Erfindungen/, "speicher"], [/Kelten/, "keltenhaus"],
  [/Bauern und Grundherrschaft|Ständegesellschaft|Bauernkrieg/, "bauernhaus"], [/Pest|Stadt$/, "fachwerk"], [/Alltag in Rom/, "insula"], [/Pharao|Totengericht|Totenkult/, "pylon"],
  [/Pyramide/, "pyramide"], [/Götter|Olymp|Erbe der Griechen|Demokratie in Athen|Romulus/, "tempel"],
  [/Islam|Osman/, "moschee"], [/Seidenstra|Mongol/, "zelt_rot"],
  [/Kloster|Kirche|Christentum|Papst|Reformation|Romanik|Gotik/, "kirche"],
  [/Burg|Ritter|Pagen|Lehnswesen|Ständegesellschaft/, "burg"],
  [/Buchdruck|Handwerk|Zünfte|Erz zum Werkzeug|Erfinder|Bronze|Eisen$/, "werkstatt"],
  [/Wikinger|Entdeckung|Dreieckshandel|Auswanderung|Dampfschiff|Azteken/, "hafen"],
  [/Absolutismus|Frankreich vor|Wiener Kongress|Kaiserreich|Kaiser dankt/, "schloss"],
  [/Demokratie|Reichsgründung|1848|Republik|Europa wächst|Élysée|Stresemann|Versailler/, "parlament"],
  [/Industrielle Revolution|soziale Frage|Weltwirtschaftskrise|Wirtschaftswunder/, "fabrik"],
  [/Grabenkrieg|Verdun|Erste Weltkrieg|Ursachen und Anlass/, "graben"],
  [/DDR|Friedliche Revolution|17\. Juni/, "mauer_ost"]
];
function schauplatz(ep, s, stil, mix, nr) {
  if (ep.gedenken || !s) return stil; for (const [re, st] of SCHAUPLATZ) if (re.test(s.t) && G.HAUS[st]) return st;
  if (mix && mix.length) { // gemischte, zur Epoche passende Häuser (fest je Station)
    const sum = mix.reduce((a, m) => a + m[1], 0); let w = ((nr * 2654435761 + ep.id.length * 97) >>> 0) % 1000 / 1000 * sum;
    for (const [st, gew] of mix) { w -= gew; if (w < 0 && G.HAUS[st]) return st; } }
  return stil; }
const RANDART = { dorf:"palisade", wald:"palisade", rom:"palisade", mittelalter:"mauer", eiszeit:"gletscher", industrie:"gleis", barock:"hecke", stadt19:"hecke", weimar:"schienen_tram" };
/* ---------- Tiere: laufen umher statt fest im Bild zu stehen ---------- */
const TIERART = { dino:{ v:7, weit:26, laut:["ROOOAR!", "Mampf.", "Ich bin ein Pflanzenfresser. Meistens."] }, mammut:{ v:5, weit:20, laut:["Töröö!", "Mir ist nicht kalt. Ich hab Fell."] },
  rentier:{ v:9, weit:28, laut:["Schnauf.", "Wo ist hier Moos?"] }, antilope:{ v:14, weit:34, laut:["Hüpf!", "Bloß weg hier!"] }, schaf:{ v:5, weit:18, laut:["Mäh!", "Määäh.", "Wolle kostet extra."] },
  rind:{ v:4, weit:16, laut:["Muuh.", "Ich bin hier nur zum Grasen."] }, ziege:{ v:7, weit:22, laut:["Meck!", "Ich esse alles. Auch Hausaufgaben."] }, esel:{ v:4, weit:16, laut:["I-aah!", "Nein. Heute nicht."] },
  huhn:{ v:12, weit:22, laut:["Gack!", "Gackgack!", "Ich lege heute keine Eier. Streik!"] }, schwein:{ v:6, weit:16, laut:["Oink!", "Schlamm ist super."] } };
const TIERE = [];
function tierAnlegen(z, p, rnd) {
  const def = G.P[p.name], w = def[0] * T + 10, h = def[1] * T + 10, b = document.createElement("canvas"); b.width = w; b.height = h;
  def[2](b.getContext("2d"), 5, 5, rnd, z.welt);
  const r = G.hochaufloesen(b), l = document.createElement("canvas"); l.width = r.width; l.height = r.height; const lc = l.getContext("2d"); lc.translate(r.width, 0); lc.scale(-1, 1); lc.drawImage(r, 0, 0);
  const bx = (z.tx + p.lx) * T + w / 2 - 5, by = (z.ty + p.ly) * T + h - 5;
  TIERE.push({ art:p.name, ...TIERART[p.name], bilder:[r, l], w, h, bx, by, x:bx, y:by, zx:bx, zy:by, pause:rnd() * 4, rechts:rnd() < .5, schritt:0, z });
}
function tiereSchritt(dt) {
  TIERE.forEach(a => {
    if (Math.abs(a.x - px) > 420 || Math.abs(a.y - py) > 320) return; // nur in der Nähe rechnen
    if (a.pause > 0) { a.pause -= dt; if (a.pause <= 0) { const w = Math.random() * Math.PI * 2, r = Math.random() * a.weit; a.zx = a.bx + Math.cos(w) * r; a.zy = a.by + Math.sin(w) * r * .5; } return; }
    const dx = a.zx - a.x, dy = a.zy - a.y, l = Math.hypot(dx, dy);
    if (l < 1) { a.pause = 1.5 + Math.random() * 4; return; }
    const st = Math.min(l, a.v * dt); a.x += dx / l * st; a.y += dy / l * st; a.schritt += st; if (Math.abs(dx) > .5) a.rechts = dx > 0;
  });
}
function maleZone(z) {
  const cv = document.createElement("canvas"); cv.width = ZW * T; cv.height = ZH * T;
  const c = cv.getContext("2d"), X = z.tx, Y = z.ty, rnd = zufall(z.i * 977 + 3);
  const wk = (x, y) => x >= 0 && y >= 0 && x < WT && y < HT && walk[id(x, y)] > 0;
  for (let ly = 0; ly < ZH; ly++) for (let lx = 0; lx < ZW; lx++) {
    const k = id(X + lx, Y + ly), px = lx * T, py = ly * T;
    const b = (z.w.unten && ly >= 15) ? z.w.unten.boden : (z.w.ost && lx > 27) ? z.w.ost.boden : z.w.boden;
    if (nass[k] && !walk[k]) G.wasser(c, px, py, rnd);
    else if (walk[k]) {
      if (nass[k]) G.bruecke(c, px, py);
      else G.weg(c, px, py, z.w.weg, [wk(X + lx, Y + ly - 1), wk(X + lx + 1, Y + ly), wk(X + lx, Y + ly + 1), wk(X + lx - 1, Y + ly)], rnd, b);
    } else G.boden(c, px, py, b, (z.w.unten && ly >= 15) ? "kiesel" : z.w.deko, rnd, (X + lx) * T, (Y + ly) * T);
    if (grenze[k] === 2) { R(c, px, py + 1, 2, 14, "#5a5a5a"); R(c, px + 14, py + 1, 2, 14, "#5a5a5a"); R(c, px + 2, py + 2, 12, 2, "#c4322b"); R(c, px + 5, py + 2, 3, 2, "#ffffff"); }
  }
  const ob = document.createElement("canvas"); ob.width = cv.width; ob.height = cv.height; const o = ob.getContext("2d");
  for (let ly = 0; ly < ZH; ly++) { const k = id(X + 27, Y + ly); if (grenze[k] === 1) { const px = 27 * T, py = ly * T; R(o, px + 3, py, 10, T, "#c8c8c0"); R(o, px + 3, py, 10, 2, "#e8e8e0"); R(o, px + 11, py, 2, T, "#a8a8a0"); R(o, px + 5, py + 5, 2, 5, ["#c4322b", "#2b4c9b", "#e0b400", "#16804c"][(ly + z.i) % 4]); } }
  G.aufnahme(true);
  const ra = G.RAND[RANDART[z.welt]]; if (ra) for (const ly of [0, ZH - 1]) for (let lx = 0; lx < ZW; lx++) { const k = id(X + lx, Y + ly); if (!walk[k] && !occ[k] && !nass[k] && !grenze[k]) ra(o, lx * T, ly * T, lx % 8 === 0 ? "t" : "w", rnd()); }
  z.slots.forEach(({ sl, k }) => { let stil = z.w.haus; if (z.welt === "teilung" && sl[2] > 27) stil = "plattenbau"; if (stil !== "plattenbau") stil = schauplatz(z.ep, z.ep.stationen[k], stil, z.w.hausmix, k); (G.HAUS[stil] || G.HAUS.fachwerk)(o, sl[2] * T, sl[3] * T, z.ep.farbe); });
  z.props.sort((a, b) => a.ly - b.ly).forEach(p => { if (TIERART[p.name]) return tierAnlegen(z, p, rnd); G.P[p.name][2](o, p.lx * T, p.ly * T, rnd, z.welt); });
  if (!(G.LM2 && G.LM2[z.ep.bild])) (G.LM[z.ep.bild] || G.LM.start)(o, 15 * T, 6 * T, z.ep.farbe);
  z.slots.forEach(({ sl, k }) => {
    const sx = sl[0] * T + (sl[0] < sl[2] ? -3 : sl[0] > sl[2] + 2 ? 9 : 10), sy = sl[1] * T + (sl[1] > sl[3] + 2 ? -2 : sl[1] < sl[3] ? 0 : -4), w2 = k + 1 > 9 ? 13 : 9;
    R(o, sx + 2, sy + 4, 1, 6, "#4a2f14"); R(o, sx - 1, sy - 2, w2 - 2, 7, "#fffdf3"); G.zahl(o, sx, sy - 1, k + 1, "#17212e");
  });
  // 16-Bit-Stufe: Boden und Objekte in doppelter Auflösung verfeinern
  const recs = G.aufnahme(false);
  const info = (lx, ly) => { const k = id(X + lx, Y + ly), b = (z.w.unten && ly >= 15) ? z.w.unten.boden : (z.w.ost && lx > 27) ? z.w.ost.boden : z.w.boden;
    if (nass[k] && !walk[k]) return { typ:"wasser" }; if (walk[k] && nass[k]) return { typ:"bruecke" };
    if (walk[k]) return { typ:"weg", art:z.w.weg, b };
    return { typ:"boden", b, deko:(z.w.unten && ly >= 15) ? "kiesel" : z.w.deko, nb:[wk(X + lx, Y + ly - 1), wk(X + lx + 1, Y + ly), wk(X + lx, Y + ly + 1), wk(X + lx - 1, Y + ly)] }; };
  const fein = G.bodenFein(G.scale2x(cv), ZW, ZH, info, z.i * 31 + 5, X * 32, Y * 32), fc = fein.getContext("2d");
  const obFein = G.hochaufloesen(ob, { material:recs });
  if (G.LM2 && G.LM2[z.ep.bild]) obFein.getContext("2d").drawImage(G.LM2[z.ep.bild](z.ep.farbe), 15 * T * 2 - 10, 6 * T * 2 - 30); G.kontaktSchatten(fein, obFein); fc.drawImage(obFein, 0, 0);
  z.cv = fein; z.K = 2;
}

/* ---------- Spieler ---------- */
const HUETE = [["tropen", "#c9b27a", "Forscherhut"], ["muetze", "#e06d06", "Mütze"], ["kappe", "#1d5bd8", "Kappe"], ["", "", "ohne Hut"]];
const HAARE = [["#5a3a1a", "", "kurz, braun"], ["#1a1a1a", "l", "lang, schwarz"], ["#d9b05a", "", "kurz, blond"], ["#a0482a", "l", "lang, rot"]];
const HAUTE = ["#f2c9a0", "#d9a066", "#a86b3c", "#6b4226"];
const FARBEN = [["#1d5bd8", "#17212e", "Blau"], ["#16804c", "#3a3a2a", "Grün"], ["#c4322b", "#2a2a3a", "Rot"], ["#6a4c93", "#2a2a3a", "Lila"]];
const spielerLook = () => { const h = HUETE[S.hut % 4], a = HAARE[S.haar % 4], f = FARBEN[S.farbe % 4]; return { haut:HAUTE[S.haut % 4], haar:a[0], oben:f[0], unten:f[1], hut:h[0], hf:h[1], m:a[1] }; };
let px = 0, py = 0, dir = "d", lauf = 0, bewegt = false;
const frei = (x, y) => begehbar(Math.floor(x / T), Math.floor(y / T));
const kannStehen = (x, y) => frei(x - 4, y - 3) && frei(x + 3, y - 3) && frei(x - 4, y) && frei(x + 3, y);
let gestossen = 0;
function schiebe(dx, dy, st) {
  const nx = px + dx * st, ny = py + dy * st;
  if (dx) { if (kannStehen(nx, py)) { px = nx; return; } for (let o = 1; o <= 8; o++) for (const sg of [-1, 1]) if (kannStehen(nx, py + sg * o)) { py += sg * Math.min(o, st); return; } pruefeTor(nx + dx * 4, py); }
  if (dy) { if (kannStehen(px, ny)) { py = ny; return; } for (let o = 1; o <= 8; o++) for (const sg of [-1, 1]) if (kannStehen(px + sg * o, ny)) { px += sg * Math.min(o, st); return; } pruefeTor(px, ny + dy * 4); }
}
/* ---------- Rahmengeschichte: Fundstücke und Zeitmaschine ---------- */
const FUNDE = [];
function legeFunde() {
  Z.forEach((z, i) => {
    const f = E[i].fund; if (!f || !z.ring) return;
    for (let v = 0; v < z.ring.length; v++) {
      const [lx, ly] = z.ring[(Math.floor(z.ring.length * (.3 + (i % 5) * .09)) + v * 7) % z.ring.length], tx = z.tx + lx, ty = z.ty + ly;
      if (!walk[id(tx, ty)] || NPC.some(n => Math.hypot(n.x - (tx * T + 8), n.y - (ty * T + 8)) < 40)) continue;
      FUNDE.push({ i, x:tx * T + 8, y:ty * T + 12, still:!!E[i].gedenken }); return;
    }
  });
}
function pruefeFunde() {
  for (const f of FUNDE) { const e = E[f.i]; if (S.funde[e.id] || Math.hypot(f.x - px, f.y - py) > 10) continue;
    S.funde[e.id] = 1; if (!f.still) { S.xp += 5; melodie([880, 1175, 1568]); feier("fund"); } aktualisiere(); pfad = null; ziel = null; fundZeigen(f.i, true); return; }
}
function zeichneFunde(t) {
  FUNDE.forEach(f => { if (S.funde[E[f.i].id]) return; const x = Math.round(f.x - camX), y = Math.round(f.y - camY); if (x < -20 || y < -20 || x > VW + 20 || y > VH + 20) return;
    if (f.still) { R(ctx, x - 3, y - 2, 7, 5, "#1a1424"); R(ctx, x - 2, y - 1, 5, 3, "#8d8a85"); return; }
    const h = (Math.sin(t * 4 + f.i) + 1) / 2, c = `rgba(255,226,122,${.4 + h * .6})`;
    R(ctx, x - 3, y - 1, 7, 4, "#1a1424"); R(ctx, x - 2, y, 5, 2, "#b07a2a");
    R(ctx, x, y - 6 - (h * 2 | 0), 1, 5, c); R(ctx, x - 2, y - 4 - (h * 2 | 0), 5, 1, c); R(ctx, x, y - 4 - (h * 2 | 0), 1, 1, "#fff"); });
}
function fundZeigen(i, neu) {
  const e = E[i], f = e.fund, still = !!e.gedenken;
  zeigePanel(neu ? (still ? "Ein Fundstück" : "Fundstück entdeckt!") : f.name, `Level ${i} · ${e.kurz}`, e.farbe, `
    ${neu && !still ? `<div class="kasten ergebnis neu-karte"><b>+5 XP</b> – das Fundstück kommt in Chronas Museum.</div>` : ""}
    <div class="kasten"><h3>${esc(f.name)}</h3><span class="tag">${esc(f.art || "Quelle")}</span><p>${esc(f.text)}</p></div>
    <div class="kasten merke"><h3>Frag die Quelle</h3>Was ist das? Aus welcher Zeit stammt es? Was erzählt es uns über die Menschen damals?</div>
    <div class="reihe"><button class="knopf voll" id="zu2">Weiter</button><button class="knopf" id="zm">Zeitmaschine &amp; Museum</button></div>`);
  $("#zu2").onclick = schliesse; $("#zm").onclick = zeitmaschine;
}
const BAUTEILE = () => E.filter(e => e.bauteil);
function zeitmaschine() {
  const teile = BAUTEILE(), da = teile.filter(e => S.stamps[e.id]).length, fu = E.filter(e => e.fund), fd = fu.filter(e => S.funde[e.id]).length;
  zeigePanel("Chronas Zeitmaschine", `${da} von ${teile.length} Bauteilen · ${fd} von ${fu.length} Fundstücken`, "#e06d06", `
    <div class="sprecher"><canvas data-fig="lehrerin" width="20" height="26"></canvas><div><b>Professorin Chrona</b>${da === teile.length ? "Sie läuft wieder! Danke – ohne dich hätte ich es nie geschafft." : "Bei meiner letzten Reise ist die Zeitmaschine zerbrochen. Die Teile liegen in allen Epochen verstreut. Für jedes bestandene Level bekommst du ein Bauteil zurück."}</div></div>
    <div class="balken" style="margin:10px 0"><i style="width:${da / teile.length * 100}%"></i></div>
    <div class="zm-teile">${teile.map(e => { const i = E.indexOf(e), ok = !!S.stamps[e.id]; return `<div class="zm-teil ${ok ? "da" : ""}"><b>${ok ? "⚙️" : "?"}</b><span>${ok ? esc(e.bauteil) : "Level " + i}</span><small>${esc(e.kurz)}</small></div>`; }).join("")}</div>
    ${da === teile.length ? `<div class="kasten merke"><h3>Die Zeitmaschine ist repariert!</h3>${S.finale ? "Du hast auch das große Finale bestanden." : "Jetzt fehlt nur noch das große Finale bei Professorin Chrona in Level 0."}</div>` : ""}
    <h3 style="margin-top:20px">Museum der Fundstücke</h3><p style="font-size:14px;margin-top:0">In jedem Level liegt ein Fundstück auf dem Rundweg. Lauf darüber, um es aufzuheben.</p>
    <div class="wkarten">${fu.map(e => { const i = E.indexOf(e); return S.funde[e.id] ? `<div class="wkarte" style="--epo:${e.farbe}"><b>${esc(e.fund.name)}</b><small>Level ${i} · ${esc(e.fund.art || "")}</small><br><button class="knopf" data-fund="${i}" style="min-height:34px;padding:0 10px;margin-top:8px;font-size:13px">ansehen</button></div>` : `<div class="wkarte leer"><b>Level ${i}: ???</b>Noch nicht gefunden.</div>`; }).join("")}</div>
    <div class="reihe"><button class="knopf voll" id="zu2">Zurück ins Spiel</button></div>`);
  inhalt.querySelectorAll("[data-fund]").forEach(b => b.onclick = () => fundZeigen(+b.dataset.fund, false));
  $("#zu2").onclick = schliesse;
}

/* ---------- Atmosphäre: Farbstimmung, Licht, Partikel ---------- */
const lichtCv = document.createElement("canvas"), lichtC = lichtCv.getContext("2d");
let vignette = null;
// farbe: Farbton (soft-light), nacht: Dunkelheit 0–1, grau: Entsättigung 0–1, dunst: Nebel/Smog
const STIMMUNG = {
  labor:{ farbe:[255, 236, 190, .12] }, all:{ farbe:[90, 80, 200, .10], nacht:.05 }, savanne:{ farbe:[255, 180, 80, .22] },
  eiszeit:{ farbe:[150, 190, 255, .24], dunst:[235, 245, 255, .08] }, dorf:{ farbe:[255, 215, 140, .16] }, wald:{ farbe:[110, 200, 120, .14], nacht:.08 },
  wueste:{ farbe:[255, 170, 60, .26] }, aegaeis:{ farbe:[110, 200, 255, .14] }, rom:{ farbe:[255, 205, 140, .18] }, mittelalter:{ farbe:[255, 195, 110, .18], nacht:.06 },
  barock:{ farbe:[255, 215, 170, .14] }, stadt19:{ farbe:[220, 170, 130, .18], nacht:.16 }, industrie:{ farbe:[150, 110, 70, .34], nacht:.28, dunst:[120, 100, 80, .10] },
  weimar:{ farbe:[255, 180, 120, .18], nacht:.24 }, gedenken:{ farbe:[120, 130, 150, .2], nacht:.3, grau:.7 }, teilung:{ farbe:[170, 180, 195, .22], nacht:.1, grau:.25 },
  modern:{ farbe:[190, 230, 255, .12] } };
const stJetzt = { farbe:[255, 236, 190, .12], nacht:0, grau:0, dunst:[0, 0, 0, 0] };
const lerp = (a, b, f) => a + (b - a) * f;
function stimmungNachfuehren(dt) {
  const z = Z[Math.max(0, zoneJetzt)], ziel = STIMMUNG[z && z.welt] || {}, f = Math.min(1, dt * 1.6);
  const zf = ziel.farbe || [255, 255, 255, 0], zd = ziel.dunst || [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) { stJetzt.farbe[i] = lerp(stJetzt.farbe[i], zf[i], f); stJetzt.dunst[i] = lerp(stJetzt.dunst[i], zd[i], f); }
  stJetzt.nacht = lerp(stJetzt.nacht, ziel.nacht || 0, f); stJetzt.grau = lerp(stJetzt.grau, ziel.grau || 0, f);
}
function namensschild(x, y, txt, farbe) {
  // Schild in voller Auflösung (scharfe Schrift statt Pixelschrift)
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const s = SC / DPR, X = x * SC - offX, Y = y * SC - offY, fs = Math.round(Math.max(10, 5.2 * s) * DPR);
  ctx.font = `700 ${fs}px Lexend, system-ui, sans-serif`; const w = ctx.measureText(txt).width + fs * .9, h = fs * 1.45, r = h / 2;
  ctx.fillStyle = "rgba(10,12,30,.35)"; ctx.beginPath(); (ctx.roundRect ? ctx.roundRect.bind(ctx) : ctx.rect.bind(ctx))(X - w / 2, Y - h + DPR * 2, w, h, r); ctx.fill();
  ctx.fillStyle = farbe; ctx.beginPath(); (ctx.roundRect ? ctx.roundRect.bind(ctx) : ctx.rect.bind(ctx))(X - w / 2, Y - h, w, h, r); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = DPR * 1.2; ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, X, Y - h / 2 + DPR * .5); ctx.restore();
}
function zeichneStimmung(t) {
  const AUS = window.__aus || {}; if (AUS.stimmung) return;
  const c = stJetzt.farbe;
  if (c[3] > .01 && !AUS.soft) { ctx.globalCompositeOperation = "soft-light"; ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${c[3] * 2.2})`; ctx.fillRect(0, 0, VW, VH); }
  if (stJetzt.grau > .02 && !AUS.grau) { ctx.globalCompositeOperation = "saturation"; ctx.fillStyle = `rgba(128,128,128,${stJetzt.grau})`; ctx.fillRect(0, 0, VW, VH); }
  ctx.globalCompositeOperation = "source-over";
  const d = stJetzt.dunst; if (d[3] > .01) for (let i = 0; i < 5; i++) { const cx = ((((i * 260 + t * (6 + i * 2) - camX * .5) % (VW + 300)) + VW + 300) % (VW + 300)) - 150, cy = ((((i * 173 - camY * .5) % (VH + 60)) + VH + 60) % (VH + 60)) - 30 + Math.sin(t * .2 + i) * 20; G.ell(ctx, Math.round(cx), Math.round(cy), 120, 40, `rgba(${d[0]},${d[1]},${d[2]},${d[3]})`); }
  // Licht: Dunkelheit mit Löchern um Lichtquellen, danach warmer Schein
  const sichtbar = LICHTER.filter(l => l.x - camX > -60 && l.x - camX < VW + 60 && l.y - camY > -60 && l.y - camY < VH + 60);
  if (stJetzt.nacht > .02) {
    lichtC.globalCompositeOperation = "source-over"; lichtC.clearRect(0, 0, VW, VH); lichtC.fillStyle = `rgba(14,18,46,${stJetzt.nacht})`; lichtC.fillRect(0, 0, VW, VH);
    lichtC.globalCompositeOperation = "destination-out";
    const loch = (x, y, r) => { const g = lichtC.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)"); lichtC.fillStyle = g; lichtC.fillRect(x - r, y - r, r * 2, r * 2); };
    sichtbar.forEach(l => loch(l.x - camX, l.y - camY, l.r * (1 + Math.sin(t * 7 + l.x) * .04)));
    loch(px - camX, py - camY - 8, 44);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(lichtCv, 0, 0); ctx.imageSmoothingEnabled = false;
  }
  ctx.globalCompositeOperation = "lighter";
  sichtbar.forEach(l => { const x = l.x - camX, y = l.y - camY, r = l.r * .8 * (1 + Math.sin(t * 9 + l.y) * .06), g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${l.f},${.22 + stJetzt.nacht * .5})`); g.addColorStop(1, `rgba(${l.f},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); });
  ctx.globalCompositeOperation = "source-over";
  if (!stJetzt.nacht || stJetzt.nacht < .3) { const sg = ctx.createLinearGradient(0, 0, sichtW, sichtH); sg.addColorStop(0, "rgba(255,236,190,.10)"); sg.addColorStop(.55, "rgba(255,236,190,0)"); sg.addColorStop(1, "rgba(40,50,110,.10)"); ctx.fillStyle = sg; ctx.fillRect(0, 0, VW, VH); }
  if (vignette && !AUS.vig) { ctx.imageSmoothingEnabled = true; ctx.drawImage(vignette, 0, 0); ctx.imageSmoothingEnabled = false; }
}
const wenigBewegung = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function karteFliegt(titel, farbe) {
  if (wenigBewegung() || !document.body.animate) return;
  let ziel = $("#b-buch"); if (!ziel || !ziel.offsetParent) ziel = $("#b-menue"); if (!ziel) return;
  const k = document.createElement("div"); k.className = "flugkarte"; k.style.setProperty("--epo", farbe); k.innerHTML = `<small>Neue Wissenskarte</small><b>${esc(titel)}</b>`; document.body.appendChild(k);
  const st = (panelOffen() ? panel : cv).getBoundingClientRect(), z = ziel.getBoundingClientRect();
  const sx = st.left + st.width / 2 - 80, sy = st.top + st.height / 2 - 50, zx = z.left + z.width / 2 - 80, zy = z.top + z.height / 2 - 50;
  k.animate([{ transform:`translate(${sx}px,${sy + 30}px) scale(.3) rotate(-25deg)`, opacity:0 }, { transform:`translate(${sx}px,${sy - 30}px) scale(1.15) rotate(4deg)`, opacity:1, offset:.3 }, { transform:`translate(${sx}px,${sy - 30}px) scale(1) rotate(0)`, opacity:1, offset:.6 }, { transform:`translate(${zx}px,${zy}px) scale(.12) rotate(12deg)`, opacity:.5 }], { duration:1700, easing:"cubic-bezier(.55,0,.45,1)" })
    .onfinish = () => { k.remove(); ziel.animate([{ transform:"scale(1)" }, { transform:"scale(1.3)" }, { transform:"scale(1)" }], { duration:380 }); };
}
function konfetti() {
  if (wenigBewegung() || !document.body.animate) return;
  const farben = ["#e06d06", "#1d5bd8", "#16804c", "#e0b400", "#c4322b", "#6a4c93"], box = document.createElement("div"); box.className = "konfetti"; document.body.appendChild(box);
  for (let i = 0; i < 90; i++) { const d = document.createElement("i"), x = Math.random() * innerWidth, dx = (Math.random() - .5) * 200, dauer = 1800 + Math.random() * 1600;
    d.style.background = farben[i % farben.length]; d.style.left = x + "px"; if (i % 3 === 0) d.style.width = "6px"; box.appendChild(d);
    d.animate([{ transform:`translate(0,-20px) rotate(0)` }, { transform:`translate(${dx}px,${innerHeight + 40}px) rotate(${720 * (Math.random() - .5)}deg)` }], { duration:dauer, delay:Math.random() * 500, easing:"cubic-bezier(.2,.6,.4,1)", fill:"forwards" }); }
  setTimeout(() => box.remove(), 4000);
}
function teilchen(x, y, n, farben, opt = {}) {
  for (let i = 0; i < n; i++) { const w = Math.random() * Math.PI * 2, v = (opt.v || 40) * (.4 + Math.random() * .8);
    PART.push({ x, y, vx:Math.cos(w) * v, vy:Math.sin(w) * v - (opt.hoch || 0), g:opt.g ?? 60, l:(opt.l || .9) * (.6 + Math.random() * .6), l0:0, f:farben[i % farben.length], s:opt.s || (Math.random() < .3 ? 2 : 1) }); }
  PART.l0 = 1;
}
function feier(art) {
  const x = px, y = py - 12;
  if (art === "karte") teilchen(x, y, 26, ["#ffe27a", "#ffffff", "#f2a33a"], { v:70, hoch:40, g:90, l:1 });
  else if (art === "fund") teilchen(x, y, 30, ["#ffe27a", "#fff3b0", "#ffffff"], { v:60, hoch:50, g:40, l:1.2 });
  else if (art === "level") { teilchen(x, y - 10, 90, ["#e06d06", "#1d5bd8", "#16804c", "#e0b400", "#c4322b", "#ffffff"], { v:120, hoch:90, g:140, l:2, s:2 }); }
  else if (art === "rang") teilchen(x, y, 50, ["#e0b400", "#ffffff", "#1d5bd8"], { v:90, hoch:70, g:80, l:1.5 });
}
let staubT = 0;
function partikelSchritt(dt) {
  if (bewegt) { staubT -= dt; if (staubT <= 0) { staubT = .12; const z = Z[Math.max(0, zoneJetzt)], weiss = z && z.welt === "eiszeit";
    PART.push({ x:px + (Math.random() * 6 - 3), y:py + 1, vx:(Math.random() - .5) * 10, vy:-6 - Math.random() * 6, g:0, l:.45, l0:0, f:weiss ? "#ffffff" : "rgba(220,205,170,.9)", s:1, staub:1 }); } }
  ANIM.forEach(a => { if (a.typ === "feuer" && Math.random() < dt * 3) PART.push({ x:a.x + 8 + (Math.random() * 4 - 2), y:a.y + 4, vx:(Math.random() - .5) * 8, vy:-18 - Math.random() * 12, g:-4, l:1.2, l0:0, f:Math.random() < .5 ? "#ffe27a" : "#f2a33a", s:1 }); });
  for (let i = PART.length - 1; i >= 0; i--) { const p = PART[i]; p.l0 += dt; if (p.l0 >= p.l) { PART.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  if (PART.length > 600) PART.splice(0, PART.length - 600);
}
function zeichnePartikel() {
  PART.forEach(p => { const x = Math.round(p.x - camX), y = Math.round(p.y - camY); if (x < -4 || y < -4 || x > VW + 4 || y > VH + 4) return;
    ctx.globalAlpha = Math.max(0, 1 - p.l0 / p.l); R(ctx, x, y, p.s, p.s, p.f); });
  ctx.globalAlpha = 1;
}
// Markierungen über Figuren: ! = neue Station, ? = Chronistin hat etwas, ★ = Spielmeister
function blase(x, y, zeichen, farbe, t, gross, phase = 0) {
  const b = Math.round(Math.sin(t * 2.6 + phase) * 1.2); y += b; // Phase an die Welt gebunden – kein Springen beim Laufen
  R(ctx, x - 4, y - 1, 9, 11, "#1a1424"); R(ctx, x - 3, y, 7, 9, farbe); R(ctx, x - 1, y + 10, 3, 2, "#1a1424"); R(ctx, x, y + 9, 1, 2, farbe);
  const w = "#ffffff";
  if (zeichen === "!") { R(ctx, x, y + 1, 1, 5, w); R(ctx, x, y + 7, 1, 1, w); if (gross) { R(ctx, x - 1, y + 1, 1, 4, w); R(ctx, x + 1, y + 1, 1, 4, w); } }
  else if (zeichen === "?") { R(ctx, x - 1, y + 1, 3, 1, w); R(ctx, x + 1, y + 2, 1, 2, w); R(ctx, x, y + 4, 1, 2, w); R(ctx, x, y + 7, 1, 1, w); }
  else { R(ctx, x, y + 1, 1, 2, w); R(ctx, x - 3, y + 3, 7, 1, w); R(ctx, x - 2, y + 4, 5, 1, w); R(ctx, x - 1, y + 5, 3, 1, w); R(ctx, x - 2, y + 6, 2, 1, w); R(ctx, x + 1, y + 6, 2, 1, w); R(ctx, x - 2, y + 7, 1, 1, w); R(ctx, x + 2, y + 7, 1, 1, w); }
}
function zeichneMarken(t) {
  if (dialogOffen()) return;
  const i = Math.max(0, zoneJetzt), a = aktuelleAufgabe(i);
  NPC.forEach(n => {
    const x = Math.round(n.x - camX), y = Math.round(n.y - camY - 40); if (x < -10 || y < -14 || x > VW + 10 || y > VH + 10 || n === naechster) return;
    if (!levelOffen(n.ei)) return;
    const ziel = a && a.npc === n;
    if (n.typ === "station" && !S.done[stKey(n.ei, n.si)]) blase(x, y, "!", ziel ? "#e06d06" : "#1d5bd8", t, ziel, n.x * .13);
    else if (n.typ === "chronist") { const e = E[n.ei]; if (!S.chronik[e.id] || (!S.stamps[e.id] && karten(n.ei) === e.stationen.length)) blase(x, y, "?", ziel ? "#e06d06" : "#6a4c93", t, ziel, n.x * .13); }
    else if (n.typ === "spiel" && !S.spiele[E[n.ei].id]) blase(x, y, "*", "#e0b400", t, false, n.x * .13);
    if (ziel) { const r = 6 + (t * 10 % 8); ctx.strokeStyle = `rgba(224,109,6,${1 - (r - 6) / 8})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(n.x - camX, n.y - camY + 1, r * 1.4, r * .6, 0, 0, 7); ctx.stroke(); }
  });
}

function pruefeTor(x, y) {
  const tx = Math.floor(x / T), ty = Math.floor(y / T); if (tx < 0 || ty < 0 || tx >= WT || ty >= HT) return;
  const k = id(tx, ty);
  if (zu[k] && performance.now() - gestossen > 2500) { gestossen = performance.now(); ton(140, .2, "sawtooth"); const t = TORE.find(q => q.k === k);
    toast(`Das Zeittor zu Level ${t.i + 1} ist noch verschlossen.<br><b>Erledige zuerst alle Aufgaben in diesem Level!</b>`); }
}

/* ---------- Wegfindung ---------- */
function wegsuche(sx, sy, gx, gy) {
  if (!begehbar(gx, gy)) return null;
  const vor = new Int32Array(WT * HT).fill(-1), q = [id(sx, sy)]; vor[q[0]] = q[0];
  for (let h = 0; h < q.length; h++) {
    const k = q[h]; if (k === id(gx, gy)) break;
    const x = k % WT, y = k / WT | 0;
    for (const [ax, ay] of [[1,0],[-1,0],[0,1],[0,-1]]) { const nx = x + ax, ny = y + ay; if (!begehbar(nx, ny)) continue; const nk = id(nx, ny); if (vor[nk] >= 0) continue; vor[nk] = k; q.push(nk); }
  }
  if (vor[id(gx, gy)] < 0) return null;
  const p = []; for (let k = id(gx, gy); k !== id(sx, sy); k = vor[k]) p.push([(k % WT) * T + 8, (k / WT | 0) * T + 12]);
  return p.reverse();
}
let pfad = null, ziel = null;
function laufeZu(wx, wy, npc) {
  let gx = Math.floor(wx / T), gy = Math.floor(wy / T);
  if (!begehbar(gx, gy)) { let best = null, bd = 1e9; for (let r = 1; r < 7 && !best; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (begehbar(gx + a, gy + b)) { const d = a * a + b * b; if (d < bd) { bd = d; best = [gx + a, gy + b]; } } if (!best) return false; [gx, gy] = best; }
  const p = wegsuche(Math.floor(px / T), Math.floor(py / T), gx, gy);
  if (!p) return false;
  pfad = p; ziel = npc || null; if (!p.length && npc) sprich(npc);
  return true;
}

/* ---------- Eingaben ---------- */
const tasten = new Set();
const ueberlagert = () => panelOffen() || dialogOffen() || $("#karte").classList.contains("offen") || $("#menue").classList.contains("offen") || $("#start").style.display !== "none" || $("#titel").classList.contains("zeig");
addEventListener("keydown", ev => {
  if ($("#titel").classList.contains("zeig")) return;
  if (ev.target.tagName === "INPUT" && $("#start").style.display !== "none") return;
  const k = ev.key.toLowerCase();
  if (k === "escape") { if ($("#menue").classList.contains("offen")) menue(false); else if ($("#karte").classList.contains("offen")) karte(false); else if (panelOffen()) schliesse(); else if (dialogOffen()) dialogZu(); return; }
  if (dialogOffen()) { if (k === " " || k === "e" || k === "enter") { ev.preventDefault(); dialogWeiter(); } return; }
  if (panelOffen() || $("#start").style.display !== "none") return;
  if (k === "m") { karte(!$("#karte").classList.contains("offen")); return; }
  if ($("#karte").classList.contains("offen")) return;
  if (k === "b") return wissensbuch();
  if (k === "h") return hilfe();
  if (k === "q") return wegZeigen();
  if (["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","shift"].includes(k)) { tasten.add(k); pfad = null; if (k.startsWith("arrow")) ev.preventDefault(); }
  if ((k === "e" || k === " " || k === "enter") && naechster) { ev.preventDefault(); sprich(naechster); }
});
addEventListener("keyup", ev => tasten.delete(ev.key.toLowerCase()));
addEventListener("blur", () => tasten.clear());
document.querySelectorAll("#pad button").forEach(b => {
  const an = ev => { ev.preventDefault(); tasten.add(b.dataset.k); b.classList.add("an"); pfad = null; };
  const aus = () => { tasten.delete(b.dataset.k); b.classList.remove("an"); };
  b.addEventListener("pointerdown", an); b.addEventListener("pointerup", aus); b.addEventListener("pointerleave", aus); b.addEventListener("pointercancel", aus);
  b.addEventListener("contextmenu", ev => ev.preventDefault());
});
$("#a-knopf").addEventListener("click", () => { if (dialogOffen()) dialogWeiter(); else if (naechster) sprich(naechster); else toast("Geh näher an eine Person heran – dann kannst du mit <b>A</b> sprechen."); });
const istTouch = matchMedia("(pointer: coarse)").matches || (navigator.maxTouchPoints > 0 && innerWidth < 1100);
if (istTouch) document.body.classList.add("touch");

const cv = $("#spiel"), ctx = cv.getContext("2d");
let RQ = 1, SC = 2, DPR = 1, VW = 0, VH = 0, camX = 0, camY = 0, camFX = null, camFY = 0, offX = 0, offY = 0, sichtW = 0, sichtH = 0;
// Bildschirm-Canvas in voller Auflösung: Spielpixel = SC Gerätepixel, Kamera bewegt sich stufenlos (Subpixel)
function groesse() {
  // Ein Spielpixel = ganzzahlig viele Bildschirmpunkte → scharf und fein
  DPR = (window.devicePixelRatio || 1) * RQ;
  const kurz = Math.min(innerWidth, innerHeight);
  const zielCss = istTouch ? (kurz < 500 ? 1.7 : 2) : (kurz >= 1000 ? 2.5 : kurz >= 700 ? 2.25 : 2);
  SC = Math.max(RQ < 1 ? 1 : 2, Math.round(DPR * zielCss));
  cv.width = Math.round(innerWidth * DPR); cv.height = Math.round(innerHeight * DPR); cv.classList.toggle("grob", RQ < 1); cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
  sichtW = cv.width / SC; sichtH = cv.height / SC; VW = Math.ceil(sichtW) + 2; VH = Math.ceil(sichtH) + 2; ctx.imageSmoothingEnabled = false;
  lichtCv.width = VW; lichtCv.height = VH;
  vignette = document.createElement("canvas"); vignette.width = VW; vignette.height = VH;
  const vc = vignette.getContext("2d"), g = vc.createRadialGradient(sichtW / 2, sichtH / 2, Math.min(sichtW, sichtH) * .35, sichtW / 2, sichtH / 2, Math.max(sichtW, sichtH) * .75);
  g.addColorStop(0, "rgba(10,12,30,0)"); g.addColorStop(1, "rgba(10,12,30,.42)"); vc.fillStyle = g; vc.fillRect(0, 0, VW, VH);
}
addEventListener("resize", groesse);
cv.addEventListener("pointerdown", ev => {
  if (dialogOffen()) { dialogWeiter(); return; }
  if (panelOffen()) { schliesse(); return; }
  const wx = (ev.clientX * DPR + offX) / SC + camX, wy = (ev.clientY * DPR + offY) / SC + camY; // DPR enthält RQ
  const tx = Math.floor(wx / T), ty = Math.floor(wy / T);
  const tier = TIERE.find(a => Math.abs(a.x - wx) < a.w / 2 && wy > a.y - a.h + 4 && wy < a.y + 2);
  if (tier) { sagt(tier, tier.laut[Math.random() * tier.laut.length | 0], 2.6); tier.pause = 0; tier.zx = tier.x + (tier.x < px ? -16 : 16); tier.zy = tier.y; if (S.ton) ton(tier.art === "dino" ? 110 : 330, .2, "sawtooth"); return; }
  let npc = NPC.find(n => Math.abs(n.x - wx) < 10 && wy > n.y - 20 && wy < n.y + 4);
  if (!npc && tx >= 0 && ty >= 0 && tx < WT && ty < HT && besitzer[id(tx, ty)] >= 0) npc = NPC[besitzer[id(tx, ty)]];
  if (npc) { if (Math.hypot(npc.x - px, npc.y - py) < 34) sprich(npc); else laufeZu(npc.x, npc.y, npc); }
  else if (!laufeZu(wx, wy, null)) { const t = TORE.find(q => zu[q.k] && Math.abs(q.gx - wx) < 30 && Math.abs(q.gy - wy) < 30); if (t) pruefeTor(t.gx + 8, t.gy + 8); }
});

/* ---------- Aufgaben (Level → Stunden → Stationen) ---------- */
const stKey = (ei, si) => E[ei].id + ":" + E[ei].stationen[si].t;
const totalSt = E.reduce((a, e) => a + e.stationen.length, 0);
const karten = i => E[i].stationen.filter((s, k) => S.done[stKey(i, k)]).length;
const stundeFertig = (i, st) => st.stationen.every(s => S.done[stKey(i, E[i].stationen.indexOf(s))]);
const alleStempel = () => E.filter((e, i) => freigegeben(i)).every(e => S.stamps[e.id]);
const chronistVon = i => NPC.find(n => n.typ === "chronist" && n.ei === i);
const npcVon = (i, k) => NPC.find(n => n.typ === "station" && n.ei === i && n.si === k);
const fokusIn = i => S.fokus && E[i] && S.fokus.id === E[i].id ? E[i].stunden.find(st => st.nr === S.fokus.nr) : null;
function aufgaben(i) {
  const e = E[i], L = [];
  L.push({ txt:i === 0 ? "Sprich mit Professorin Chrona: Wie funktioniert die Zeitreise?" : `Sprich mit der Chronistin: Warum beginnt und endet „${e.kurz}“?`, ok:!!S.chronik[e.id], npc:chronistVon(i) });
  e.stunden.forEach(st => {
    L.push({ kopf:true, txt:`Stunde ${st.nr}: ${st.titel}`, ziel:st.ziel, stunde:st, ok:stundeFertig(i, st) });
    st.stationen.forEach(s => { const k = e.stationen.indexOf(s); L.push({ txt:`Station ${k + 1}: ${s.rolle || "Person"} – „${s.t}“`, ok:!!S.done[stKey(i, k)], npc:npcVon(i, k), station:k, stunde:st }); });
  });
  const bereit = karten(i) === e.stationen.length && S.chronik[e.id];
  L.push({ txt:e.gedenken ? `Beantworte bei der Chronistin die Frage zum Nachdenken und die Abschlussfragen${bereit ? "" : " (erst nach allen Stationen)"}` : `Lege bei ${i === 0 ? "Professorin Chrona" : "der Chronistin"} die Level-Prüfung ab${bereit ? "" : " (erst mit allen Wissenskarten)"}`, ok:!!S.stamps[e.id], npc:chronistVon(i), gesperrt:!bereit });
  if (e.minispiel) L.push({ txt:`Bonus: Spiel „${e.minispiel.titel}“ beim Spielmeister`, ok:!!S.spiele[e.id], npc:NPC.find(n => n.typ === "spiel" && n.ei === i), bonus:true });
  const nx = naechsterLevel(i);
  if (nx === i + 1) { const key = e.id + ">" + E[i + 1].id; L.push({ txt:`Geh durch das Zeittor zu Level ${i + 1}: ${E[i + 1].kurz}`, ok:!!S.gesehen[key], tor:TORE[i], gesperrt:!levelOffen(i + 1) }); }
  else if (nx > 0) L.push({ txt:`Reise über die Levelleiste unten zu Level ${nx}: ${E[nx].kurz}`, ok:zoneJetzt === nx || !!S.chronik[E[nx].id], gesperrt:!levelOffen(nx) });
  else L.push({ txt:FREI ? "Abschluss: Hast du alle freigegebenen Level geschafft, wartet bei der Chronistin die Abschlussprüfung!" : "Großes Finale: Hast du alle Level geschafft, wartet bei der Chronistin die Abschlussprüfung!", ok:finaleGeschafft(), npc:chronistVon(i), gesperrt:!alleStempel() });
  return L;
}
function aktuelleAufgabe(i) {
  const L = aufgaben(i).filter(a => !a.kopf && !a.bonus), f = fokusIn(i);
  if (f) {
    const a = L.find(x => !x.ok && (x.npc === chronistVon(i) && !x.gesperrt && !S.chronik[E[i].id] || x.stunde === f));
    if (a) return a;
    return { txt:`Stunde ${f.nr} geschafft! Schau dir deine neuen Wissenskarten im Wissensbuch an.`, ok:false, fertig:true, stundeFertig:true };
  }
  const a = L.find(x => !x.ok && !x.gesperrt) || L.find(x => !x.ok);
  if (a) return a;
  if (i < E.length - 1) return { txt:`Level geschafft! Weiter zu Level ${i + 1}: ${E[i + 1].kurz}`, ok:false, tor:TORE[i], fertig:true };
  return { txt:"Du hast die ganze Zeitreise geschafft! Deine Urkunde findest du im Zeitpass.", ok:true, fertig:true };
}
const zielPunkt = a => a ? (a.npc ? [a.npc.x, a.npc.y] : a.tor ? a.tor.ziel : null) : null;
function wegZeigen() {
  const a = aktuelleAufgabe(Math.max(0, zoneJetzt)); const p = zielPunkt(a);
  if (!p) { if (a.stundeFertig) return wissensbuch(Math.max(0, zoneJetzt)); toast("Für diese Aufgabe musst du nirgends hinlaufen."); return; }
  if (Math.hypot(p[0] - px, p[1] - py) < 34 && a.npc) { sprich(a.npc); return; }
  if (!laufeZu(p[0], p[1], a.npc || null)) toast("Hierhin führt gerade kein offener Weg.");
}
$("#b-weg").onclick = wegZeigen;
function questAnzeigen() {
  const i = Math.max(0, zoneJetzt), e = E[i], a = aktuelleAufgabe(i), n = karten(i), m = e.stationen.length, f = fokusIn(i);
  const st = a.stunde || f || e.stunden.find(x => !stundeFertig(i, x)) || e.stunden[e.stunden.length - 1];
  $("#quest").style.setProperty("--epo", e.farbe);
  $("#q-level").textContent = f ? "Heute" : "Level " + i; $("#q-titel").textContent = f ? `Stunde ${f.nr}: ${f.titel}` : e.name;
  $("#q-text").textContent = a.txt;
  if (f) { const fs = f.stationen.filter(s => S.done[stKey(i, e.stationen.indexOf(s))]).length; $("#q-bar").style.width = Math.round(fs / f.stationen.length * 100) + "%"; $("#q-fort").textContent = `Level ${i} · ${e.kurz} · Karten dieser Stunde ${fs}/${f.stationen.length}`; }
  else { $("#q-bar").style.width = Math.round((n + (S.chronik[e.id] ? 1 : 0) + (S.stamps[e.id] ? 1 : 0)) / (m + 2) * 100) + "%";
    $("#q-fort").textContent = (st && e.stunden.length > 1 ? `Stunde ${st.nr}/${e.stunden.length} · ` : "") + `Wissenskarten ${n}/${m}` + (S.stamps[e.id] ? " · Stempel ✓" : ""); }
}

/* ---------- Witz: kleine Sprechblasen in der Spielwelt ---------- */
const SPRUECHE = {
  labor:["Wer hat meine Zeitmaschine gesehen?", "Achtung, frisch gewischte Jahrhunderte!", "Ich hatte heute schon dreimal Mittwoch.", "Hast du an deine Notizen gedacht?"],
  all:["Peng! … Ach so, der Urknall war ja schon.", "Hier ist es ziemlich leer.", "Noch 13,8 Milliarden Jahre bis zur Pause.", "Wer hat das Licht angemacht?"],
  savanne:["Aufrecht gehen ist anstrengend!", "Werkzeug? Nennen wir es Stein 1.0.", "Lucy war hier. Ehrlich!", "Heute gibt es Beeren. Wie gestern."],
  eiszeit:["Brrr! Wer hat die Heizung ausgemacht?", "Feuer gemacht! Punkt für mich.", "Mammut zum Abendessen? Erst fangen!", "Meine Höhle, mein Kunstwerk."],
  dorf:["Sesshaft sein ist toll. Man findet seine Sachen wieder.", "Das Rad? Erfindet bestimmt bald jemand.", "Heute ernten wir. Morgen auch.", "Mein Haus ist aus Lehm. Hochmodern!"],
  wald:["Bronze oder Eisen? Ich nehm beides.", "Unser Fürst trägt einen Goldring. Angeber.", "Der Schmied hat wieder alles verbogen."],
  wueste:["Der Nil tritt über – zum Glück!", "Hieroglyphen sind wie Emojis. Nur schwerer.", "Noch ein Stein, dann ist die Pyramide fertig. Vielleicht.", "Der Pharao will mehr Sand."],
  aegaeis:["Abstimmung! Aber nur Männer … ungerecht, oder?", "Ich trainiere für Olympia.", "Ein Philosoph fragt immer: Warum?", "Wer hat meine Amphore gesehen?"],
  rom:["Alle Wege führen nach Rom. Ich hab mich trotzdem verlaufen.", "Brot und Spiele! Heute bitte mehr Brot.", "Mein Helm drückt.", "Veni, vidi … äh, vergessen."],
  mittelalter:["Du kannst lesen? Wow!", "Die Burg ist ganz schön zugig.", "Der Zehnt ist fällig? Schon wieder?", "Ritter sein ist schwer. Die Rüstung auch."],
  barock:["Gedruckt! Nicht abgeschrieben!", "Die Erde dreht sich um die Sonne. Psst!", "Meine Perücke juckt.", "Der König tanzt schon wieder Ballett."],
  stadt19:["Freiheit! Gleichheit! Brüderlichkeit!", "Ich hab Flugblätter gedruckt.", "Napoleon war gar nicht so klein.", "Erst mal die Zollgrenzen weg!"],
  industrie:["Die Dampfmaschine pfeift wieder.", "14 Stunden Arbeit? Das muss sich ändern!", "Mein Laufrad hat keine Pedale. Noch nicht.", "Erfindung des Tages: das Auto!"],
  weimar:["Wählen gehen! Frauen auch – endlich!", "Ein Brot kostet heute Milliarden Mark.", "Charleston? Ich übe noch.", "Radio! Musik aus einem Kasten!"],
  teilung:["Wiederaufbau: Stein auf Stein.", "Ein Trabi! Nur zwölf Jahre Wartezeit.", "Rock 'n' Roll! Meine Eltern finden das furchtbar.", "Die Mauer muss weg!"],
  modern:["Hast du den Akku geladen?", "Gelber Sack oder Biotonne?", "Grenzen in Europa? Welche Grenzen?", "Ein Selfie mit dir? Gern!"]
};
const SPIELER_SPRUECHE = ["Zeitreisen ist anstrengend.", "Wo war nochmal die Chronistin?", "Ich warte … und warte …", "Hmm, ob es hier WLAN gibt?", "Gleich geht's weiter!"];
const BLASEN = [];
let blasenT = 4, stillT = 0;
function sagt(wer, text, dauer = 3.6) { if (BLASEN.some(b => b.wer === wer)) return; BLASEN.push({ wer, text, t0:performance.now() / 1000, dauer }); if (BLASEN.length > 3) BLASEN.shift(); }
function blasenSchritt(dt) {
  const z = Z[Math.max(0, zoneJetzt)]; if (!z) return;
  stillT = bewegt ? 0 : stillT + dt; if (stillT > 14 && !ueberlagert()) { stillT = -20; sagt(SPIELER, SPIELER_SPRUECHE[Math.random() * SPIELER_SPRUECHE.length | 0]); }
  blasenT -= dt; if (blasenT > 0 || ueberlagert() || E[z.i].gedenken) return;
  blasenT = 5 + Math.random() * 5;
  const nah = o => Math.abs(o.x - px) < sichtW * .45 && Math.abs(o.y - py) < sichtH * .42 && Math.hypot(o.x - px, o.y - py) > 30;
  const kand = [...PASS.filter(nah).map(p => ["mensch", p]), ...TIERE.filter(nah).map(a => ["tier", a]), ...NPC.filter(n => n.typ === "station" && nah(n) && !(E[n.ei].stationen[n.si] || {}).ernst).map(n => ["mensch", n])];
  if (!kand.length) return; const [art, o] = kand[Math.random() * kand.length | 0];
  const liste = art === "tier" ? o.laut : (SPRUECHE[z.welt] || SPRUECHE.labor);
  sagt(o, liste[Math.random() * liste.length | 0]);
}
const SPIELER = { get x() { return px; }, get y() { return py; } };
function zeichneBlasen() {
  const jetzt = performance.now() / 1000;
  for (let i = BLASEN.length - 1; i >= 0; i--) if (jetzt - BLASEN[i].t0 > BLASEN[i].dauer) BLASEN.splice(i, 1);
  if (!BLASEN.length) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const s = SC / DPR, fs = Math.round(Math.max(11, 5 * s) * DPR), pad = fs * .55, maxW = fs * 13;
  ctx.font = `600 ${fs}px Lexend, system-ui, sans-serif`; ctx.textBaseline = "top"; ctx.textAlign = "left";
  BLASEN.forEach(b => {
    const alter = jetzt - b.t0, auf = Math.min(1, alter / .18), ab = Math.min(1, (b.dauer - alter) / .25), sk = .6 + .4 * auf;
    const kopf = b.wer.art ? b.wer.h - 6 : 21, X = (b.wer.x - camX) * SC - offX, Y = (b.wer.y - kopf - camY) * SC - offY - 6 * DPR;
    const woerter = b.text.split(" "), zeilen = []; let z = "";
    woerter.forEach(w => { const t = z ? z + " " + w : w; if (ctx.measureText(t).width > maxW && z) { zeilen.push(z); z = w; } else z = t; }); zeilen.push(z);
    const w = Math.max(...zeilen.map(l => ctx.measureText(l).width)) + pad * 2, h = zeilen.length * fs * 1.25 + pad * 1.4;
    ctx.globalAlpha = Math.max(0, ab); ctx.save(); ctx.translate(X, Y); ctx.scale(sk, sk);
    const bx = Math.max(-X / sk + 8, Math.min(-w / 2, (cv.width - X) / sk - w - 8)), by = -h - 8 * DPR;
    ctx.fillStyle = "rgba(10,12,30,.28)"; ctx.beginPath(); (ctx.roundRect ? ctx.roundRect.bind(ctx) : ctx.rect.bind(ctx))(bx + 3 * DPR, by + 3 * DPR, w, h, 9 * DPR); ctx.fill();
    ctx.fillStyle = "#fffdf3"; ctx.strokeStyle = "#17212e"; ctx.lineWidth = 2 * DPR; ctx.beginPath(); (ctx.roundRect ? ctx.roundRect.bind(ctx) : ctx.rect.bind(ctx))(bx, by, w, h, 9 * DPR); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6 * DPR, by + h - 1); ctx.lineTo(0, 0); ctx.lineTo(6 * DPR, by + h - 1); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-6 * DPR, by + h); ctx.lineTo(0, 0); ctx.lineTo(6 * DPR, by + h); ctx.stroke();
    ctx.fillStyle = "#17212e"; zeilen.forEach((l, k) => ctx.fillText(l, bx + pad, by + pad * .7 + k * fs * 1.25));
    ctx.restore();
  });
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ---------- Spielschleife ---------- */
// Leistung: Ist das Gerät zu langsam, rechnet das Spiel automatisch mit halber Auflösung bzw. ohne Farbfilter
let lN = 0, lSum = 0, lStufe = 0, lManuell = false;
try { lManuell = localStorage.getItem("hm-grafik-m") === "1"; } catch (e) {}
const LSTUFE_KEY = "hm-grafik";
try { lStufe = +(localStorage.getItem(LSTUFE_KEY) || 0); } catch (e) {}
function grafikStufe(s) { lStufe = s; try { localStorage.setItem(LSTUFE_KEY, s); } catch (e) {} RQ = s >= 1 ? .5 : 1; window.__aus = s >= 2 ? { soft:1, grau:1 } : {}; groesse(); }
function leistung(d) {
  if (lManuell || document.hidden || d > .25 || lStufe >= 2 || ueberlagert()) { lN = 0; lSum = 0; return; }
  lN++; lSum += d; if (lN < 120) return;
  const mittel = lSum / lN; lN = 0; lSum = 0;
  if (mittel > .026) grafikStufe(lStufe + 1);
}
let zoneJetzt = -1, naechster = null, tAlt = performance.now(), tSp = 0, tQ = 0;
const zoneAn = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return Z.findIndex(z => tx >= z.tx && tx < z.tx + ZW && ty >= z.ty && ty < z.ty + ZH); };
function schritt(t) {
  const dtRoh = (t - tAlt) / 1000, dt = Math.min(.05, dtRoh); tAlt = t;
  leistung(dtRoh);
  const pause = ueberlagert();
  let dx = 0, dy = 0;
  if (!pause) {
    if (tasten.has("arrowleft") || tasten.has("a")) dx--;
    if (tasten.has("arrowright") || tasten.has("d")) dx++;
    if (tasten.has("arrowup") || tasten.has("w")) dy--;
    if (tasten.has("arrowdown") || tasten.has("s")) dy++;
  }
  const v = (tasten.has("shift") ? 120 : 76) * dt;
  bewegt = false;
  const altX = px, altY = py;
  if (dx || dy) { if (dx && dy) dy = 0; schiebe(dx, dy, v); bewegt = true; dir = dx < 0 ? "l" : dx > 0 ? "r" : dy < 0 ? "u" : "d"; }
  else if (pfad && !pause) {
    const [wx, wy] = pfad[0], ex = wx - px, ey = wy - py, l = Math.hypot(ex, ey), st = Math.min(l, 100 * dt);
    if (l > .5) { px += ex / l * st; py += ey / l * st; bewegt = true; dir = Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? "l" : "r") : (ey < 0 ? "u" : "d"); }
    if (l < 1.5) pfad.shift();
    if (ziel && Math.hypot(ziel.x - px, ziel.y - py) < 24) { const n = ziel; pfad = null; ziel = null; sprich(n); }
    else if (pfad && !pfad.length) { pfad = null; if (ziel) { const n = ziel; ziel = null; sprich(n); } }
  }
  if (bewegt) { const zz = zoneAn(px, py); if (zz >= 0 && !levelOffen(zz)) { px = altX; py = altY; pfad = null; ziel = null; if (performance.now() - gestossen > 2500) { gestossen = performance.now(); toast(freigegeben(zz) ? `Level ${zz} ist für dich noch verschlossen.` : `Level ${zz} ist nicht freigegeben.`); } } }
  if (bewegt) lauf += dt * 8;
  stimmungNachfuehren(dt); partikelSchritt(dt); tiereSchritt(dt); blasenSchritt(dt);
  PASS.forEach(p => {
    p.pos = (p.pos + p.v * dt) % p.z.ring.length;
    const a = p.z.ring[p.pos | 0], b = p.z.ring[((p.pos | 0) + 1) % p.z.ring.length], f = p.pos % 1;
    p.x = (p.z.tx + a[0] + (b[0] - a[0]) * f) * T + 8; p.y = (p.z.ty + a[1] + (b[1] - a[1]) * f) * T + 12;
    p.dir = b[0] > a[0] ? "r" : b[0] < a[0] ? "l" : b[1] > a[1] ? "d" : "u";
  });
  const zn = zoneAn(px, py);
  if (zn >= 0 && zn !== zoneJetzt) {
    const alt = zoneJetzt; zoneJetzt = zn; zeigeBanner(zn); leisteMarkieren(); questAnzeigen(); musikStart();
    if (alt >= 0 && zn === alt + 1) { const key = E[alt].id + ">" + E[zn].id; if (!S.gesehen[key]) { S.gesehen[key] = 1; if (!E[zn].gedenken) S.xp += 5; aktualisiere(); setTimeout(() => E[zn].gedenken && !S.gedenkInfo[E[zn].id] ? gedenkEinfuehrung(zn, () => tor(alt)) : tor(alt), 300); } else if (E[zn].gedenken && !S.gedenkInfo[E[zn].id]) setTimeout(() => gedenkEinfuehrung(zn), 300); }
    else if (E[zn].gedenken && !S.gedenkInfo[E[zn].id]) setTimeout(() => gedenkEinfuehrung(zn), 300);
  }
  if (bewegt && !panelOffen() && !dialogOffen()) pruefeFunde();
  let best = null, bd = 34;
  NPC.forEach(n => { const d = Math.hypot(n.x - px, n.y - py); if (d < bd) { bd = d; best = n; } });
  naechster = best;
  if (t - tQ > 400) { tQ = t; hinweis(); }
  zeichne(t / 1000);
  if (t - tSp > 2000) { tSp = t; S.pos2 = [Math.round(px), Math.round(py)]; speichern(); }
  requestAnimationFrame(schritt);
}
function hinweis() {
  const h = $("#hinweis");
  if (!naechster || ueberlagert()) { h.style.display = "none"; return; }
  const n = naechster;
  const was = n.typ === "spiel" ? `Spielmeister („${E[n.ei].minispiel.titel}“)` : n.typ === "chronist" ? (n.ei === 0 ? "Professorin Chrona" : `Chronistin von „${E[n.ei].kurz}“`) : `${E[n.ei].stationen[n.si].rolle || "Person"} (Station ${n.si + 1})`;
  h.innerHTML = istTouch ? `Tippe auf die Person oder <kbd>A</kbd>: sprechen mit ${esc(was)}` : `<kbd>E</kbd> sprechen mit ${esc(was)}`; h.style.display = "block";
}
$("#hinweis").onclick = () => naechster && sprich(naechster);

/* ---------- Zeichnen ---------- */
const DRAUSSEN = ["savanne", "dorf", "wald", "aegaeis", "rom", "mittelalter", "barock", "stadt19", "modern", "weimar", "wueste", "teilung"];
const VOEGEL = ["savanne", "dorf", "wald", "aegaeis", "rom", "mittelalter", "barock", "modern", "wueste"];
const FALTER = ["dorf", "mittelalter", "barock", "modern", "rom"];
function zeichne(t) {
  // weiche Kamera: folgt der Figur gleitend, Subpixel-Verschiebung in Gerätepixeln
  let zx = Math.max(0, Math.min(WT * T - sichtW, px - sichtW / 2)), zy = Math.max(0, Math.min(HT * T - sichtH, py - sichtH / 2 - 8));
  if (WT * T < sichtW) zx = (WT * T - sichtW) / 2; if (HT * T < sichtH) zy = (HT * T - sichtH) / 2;
  const kdt = Math.min(.1, t - (zeichne.tA || t)); zeichne.tA = t;
  if (camFX === null || Math.hypot(zx - camFX, zy - camFY) > 200) { camFX = zx; camFY = zy; }
  else { const f = 1 - Math.exp(-kdt * 9); camFX += (zx - camFX) * f; camFY += (zy - camFY) * f; }
  camX = Math.floor(camFX); camY = Math.floor(camFY); offX = Math.round((camFX - camX) * SC); offY = Math.round((camFY - camY) * SC);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#17212e"; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(SC, 0, 0, SC, -offX, -offY); ctx.imageSmoothingEnabled = false;
  Z.forEach(z => { const x = z.tx * T - camX, y = z.ty * T - camY; if (x < VW && y < VH && x + ZW * T > 0 && y + ZH * T > 0) { if (!z.cv) maleZone(z); ctx.drawImage(z.cv, x, y, ZW * T, ZH * T); } });
  const fx = Math.floor(camX / T), fy = Math.floor(camY / T);
  for (let ty = fy; ty < fy + VH / T + 2 && ty < HT; ty++) for (let tx = fx; tx < fx + VW / T + 2 && tx < WT; tx++) {
    if (!nass[id(tx, ty)] || walk[id(tx, ty)]) continue;
    const o = ((t * 6 + tx * 3 + ty * 5) | 0) % 16; R(ctx, tx * T - camX + o, ty * T - camY + (tx * 7 + ty) % 14, 3, 1, "#9fd0ff");
  }
  ANIM.forEach(a => {
    const x = a.x - camX, y = a.y - camY; if (x < -40 || y < -60 || x > VW + 40 || y > VH + 60) return;
    const f = (t * 8 + a.s) | 0;
    if (a.typ === "feuer") { R(ctx, x + 5, y + 6 + f % 2, 6, 7, "#e06d06"); R(ctx, x + 6 + f % 3 - 1, y + 3 + f % 2, 4, 6, "#f2a33a"); R(ctx, x + 7, y + 8, 2, 4, "#ffe27a"); if (f % 4 === 0) R(ctx, x + 6 + f % 5, y - 2 - f % 4, 1, 1, "#ffe27a"); }
    if (a.typ === "kerze") { R(ctx, x + 7, y + 5 + f % 2, 2, 4, "#e06d06"); R(ctx, x + 7, y + 7, 2, 2, "#ffe27a"); }
    if (a.typ === "stern") { const h = (Math.sin(t * 3 + a.s) + 1) / 2; R(ctx, x + 7, y + 4, 2, 8, `rgba(255,240,180,${.3 + h * .7})`); R(ctx, x + 4, y + 7, 8, 2, `rgba(255,240,180,${.3 + h * .7})`); R(ctx, x + 7, y + 7, 2, 2, "#fff"); }
    if (a.typ === "lava") { R(ctx, x + 14, y + 4 - f % 3, 4, 3, "#ffe27a"); R(ctx, x + 12 + f % 4, y + 1 - f % 2, 2, 2, "#e06d06"); }
    if (a.typ === "rauch") for (let i = 0; i < 4; i++) { const ph = (t * .8 + i / 4 + a.s) % 1; ctx.fillStyle = `rgba(180,180,180,${.7 - ph * .7})`; ctx.fillRect(Math.round(x + 6 + ph * 10 + Math.sin(ph * 6 + i) * 3), Math.round(y - ph * 30), 5 + ph * 6 | 0, 4 + ph * 4 | 0); }
    if (a.typ === "rotor") { const w = t * 3 + a.s, cx = x + 8, cy = y + 10; for (let k = 0; k < 3; k++) { const an = w + k * 2.094; for (let r = 2; r < 14; r++) R(ctx, cx + Math.cos(an) * r, cy + Math.sin(an) * r, 2, 2, "#ffffff"); } R(ctx, cx - 1, cy - 1, 3, 3, "#c8c8c8"); }
  });
  zeichneFunde(t);
  const liste = [], sicht = (x, y) => x - camX > -24 && x - camX < VW + 24 && y - camY > -10 && y - camY < VH + 30;
  NPC.forEach(n => { if (sicht(n.x, n.y)) liste.push({ y:n.y, s:G.sprite(n.fig, n.typ === "chronist" ? "d" : richtung(n), 0), x:n.x, h:((t * 1.5 + n.x) | 0) % 2 }); });
  TIERE.forEach(a => { if (sicht(a.x, a.y)) liste.push({ y:a.y, s:a.bilder[a.rechts ? 0 : 1], x:a.x, w:a.w, hh:a.h, h:a.pause > 0 ? 0 : ((a.schritt / 3) | 0) % 2 * .5 }); });
  PASS.forEach(p => { if (sicht(p.x, p.y)) liste.push({ y:p.y, s:G.sprite(p.fig, p.dir, (p.pos * 4 | 0) % 4), x:p.x, h:0 }); });
  liste.push({ y:py, s:G.sprite(spielerLook(), dir, bewegt ? (lauf * 1.3 | 0) % 4 : 0), x:px, h:0 });
  const snap = v => Math.round(v * SC) / SC;
  liste.forEach(o => { const sx = o.x - camX, sy = o.y - camY + 1, gr = ctx.createRadialGradient(sx, sy, 0, sx, sy, 8); gr.addColorStop(0, "rgba(10,12,30,.42)"); gr.addColorStop(.6, "rgba(10,12,30,.22)"); gr.addColorStop(1, "rgba(10,12,30,0)");
    ctx.save(); ctx.translate(sx, sy); ctx.scale(1, .38); ctx.translate(-sx, -sy); ctx.fillStyle = gr; ctx.fillRect(sx - 8, sy - 8, 16, 16); ctx.restore(); });
  liste.sort((a, b) => a.y - b.y).forEach(o => o.w ? ctx.drawImage(o.s, snap(o.x - o.w / 2 - camX), snap(o.y - o.hh - camY - o.h), o.w, o.hh) : ctx.drawImage(o.s, snap(o.x - 10 - camX), snap(o.y - 24 - camY - o.h), 20, 26));
  zeichnePartikel();
  if (S.name) namensschild(snap(px - camX), snap(py - camY - 19), S.name, FARBEN[S.farbe % 4][0]);
  TORE.forEach(tr => {
    const x = tr.gx - camX, y = tr.gy - camY; if (x < -60 || y < -60 || x > VW + 60 || y > VH + 60) return;
    const fb = Z[tr.i + 1].ep.farbe, offen = !zu[tr.k], gl = (Math.sin(t * 4) + 1) / 2;
    const saeule = (sx, sy) => { R(ctx, sx - 1, sy - 1, 12, 24, "#1a1424"); R(ctx, sx, sy, 10, 22, "#8d88a0"); R(ctx, sx, sy, 10, 3, "#b8b4c8"); R(ctx, sx + 2, sy + 5, 6, 6, offen ? fb : "#5a5a6a"); };
    if (!tr.quer) {
      saeule(x - 5, y - 22); saeule(x - 5, y + 16);
      if (offen) { R(ctx, x - 2, y + 2, 4, 12, `rgba(255,255,255,${.25 + gl * .4})`); R(ctx, x - 1, y, 2, 16, fb); }
      else { for (let i = 0; i < 4; i++) R(ctx, x - 3, y + 1 + i * 4, 6, 2, i % 2 ? "#c4322b" : "#f2efe0"); schloss(x, y + 4); }
    } else {
      saeule(x - 14, y - 20); saeule(x + 20, y - 20);
      if (offen) { R(ctx, x + 2, y - 2, 12, 4, `rgba(255,255,255,${.25 + gl * .4})`); R(ctx, x, y - 1, 16, 2, fb); }
      else { for (let i = 0; i < 4; i++) R(ctx, x + i * 4, y - 3, 2, 6, i % 2 ? "#c4322b" : "#f2efe0"); schloss(x + 8, y - 2); }
    }
  });
  const z = Z[Math.max(0, zoneJetzt)];
  const wrap = (v, s) => ((v % s) + s) % s; // an der Welt verankert: wandert beim Laufen mit, statt am Bildschirm zu kleben
  if (z && DRAUSSEN.includes(z.welt)) for (let i = 0; i < 3; i++) { const cx = wrap(i * 700 + t * 9 - camX, VW + 500) - 250, cy = wrap(i * 311 + Math.sin(t * .05 + i) * 40 - camY, VH + 100) - 20; G.ell(ctx, Math.round(cx), Math.round(cy), 90, 34, "rgba(23,33,46,.07)"); }
  if (z && z.welt === "eiszeit") for (let i = 0; i < 60; i++) { const sx = wrap(i * 53 + Math.sin(t + i) * 8 + t * 6 - camX, VW), sy = wrap(i * 97 + t * (18 + i % 5 * 4) - camY, VH); R(ctx, sx, sy, i % 3 ? 1 : 2, i % 3 ? 1 : 2, "#ffffff"); }
  if (z && z.welt === "wueste") for (let i = 0; i < 20; i++) { const sx = wrap(i * 71 + t * (30 + i % 4 * 10) - camX, VW), sy = wrap(i * 53 + Math.sin(t * 2 + i) * 4 - camY, VH); R(ctx, sx, sy, 2, 1, "rgba(240,217,160,.8)"); }
  if (z && z.welt === "all") for (let i = 0; i < 4; i++) { const ph = (t * .3 + i * .27) % 1, sx = wrap((i * 137) + ph * 120 - camX * .6, VW), sy = wrap((i * 89) + ph * 40 - camY * .6, VH); R(ctx, sx, sy, 2, 1, `rgba(255,255,255,${1 - ph})`); }
  if (z && VOEGEL.includes(z.welt)) for (let i = 0; i < 3; i++) { const bx = wrap(t * (22 + i * 6) + i * 260 - camX, VW + 80) - 40, by = wrap(40 + i * 47 - camY, VH) + Math.sin(t * 1.3 + i) * 10, fl = ((t * 6 + i) | 0) % 2; R(ctx, bx, by, 2, 1, "#1a1424"); R(ctx, bx - 2, by - fl, 2, 1, "#1a1424"); R(ctx, bx + 2, by - fl, 2, 1, "#1a1424"); }
  if (z && FALTER.includes(z.welt)) for (let i = 0; i < 5; i++) { const bx = wrap(i * 173 + Math.sin(t * .7 + i) * 60 + 400 - camX, VW), by = wrap(i * 131 + Math.cos(t * .9 + i * 2) * 30 + 300 - camY, VH), fl = ((t * 10 + i) | 0) % 2, f = ["#f2e14a", "#ffffff", "#e86a8a", "#8ab0ff", "#e06d06"][i]; R(ctx, bx - 2, by, 2, fl ? 2 : 1, f); R(ctx, bx + 1, by, 2, fl ? 2 : 1, f); R(ctx, bx, by, 1, 2, "#1a1424"); }
  zeichneStimmung(t);
  zeichneMarken(t);
  zeichneBlasen();
  if (!ueberlagert()) zielPfeil(t);
  if (naechster && !dialogOffen()) {
    const x = Math.round(naechster.x - camX), y = Math.round(naechster.y - camY - 34 - ((t * 3 | 0) % 2));
    R(ctx, x - 5, y - 1, 11, 12, "#1a1424"); R(ctx, x - 4, y, 9, 10, "#fffdf3"); R(ctx, x - 2, y + 2, 5, 1, "#17212e"); R(ctx, x - 2, y + 4, 5, 1, "#17212e"); R(ctx, x - 2, y + 6, 3, 1, "#17212e");
  }
  NPC.forEach(n => { if (n.typ === "station" && S.done[stKey(n.ei, n.si)] && n !== naechster) { const x = Math.round(n.x - camX), y = Math.round(n.y - camY - 30); if (x > -10 && y > -10 && x < VW + 10 && y < VH + 10) { R(ctx, x - 4, y - 1, 9, 8, "#1a1424"); R(ctx, x - 3, y, 7, 6, "#16804c"); R(ctx, x - 2, y + 2, 1, 1, "#fff"); R(ctx, x - 1, y + 3, 1, 1, "#fff"); R(ctx, x, y + 2, 1, 1, "#fff"); R(ctx, x + 1, y + 1, 1, 1, "#fff"); } } });
}
function schloss(x, y) { R(ctx, x - 4, y - 1, 9, 8, "#1a1424"); R(ctx, x - 3, y, 7, 6, "#e0b400"); R(ctx, x - 2, y - 4, 5, 4, "#1a1424"); R(ctx, x - 1, y - 3, 3, 3, "#e0b400"); R(ctx, x, y - 2, 1, 2, "#1a1424"); R(ctx, x, y + 2, 1, 2, "#1a1424"); }
function zielPfeil(t) {
  const a = aktuelleAufgabe(Math.max(0, zoneJetzt)), p = zielPunkt(a); if (!p) return;
  const x = p[0] - camX, y = p[1] - camY - 42, b = Math.round(Math.sin(t * 3.2) * 2);
  if (x > 8 && x < sichtW - 8 && y > 8 && y < sichtH - 8) {
    if (naechster && a.npc === naechster) return;
    R(ctx, x - 6, y - 3 + b, 13, 7, "#1a1424"); R(ctx, x - 5, y - 2 + b, 11, 5, "#ffe27a");
    for (let i = 0; i < 6; i++) { R(ctx, x - 6 + i, y + 4 + i + b, 13 - i * 2, 1, "#1a1424"); R(ctx, x - 5 + i, y + 3 + i + b, 11 - i * 2, 1, "#ffe27a"); }
  } else {
    const cx = sichtW / 2, cy = sichtH / 2, ang = Math.atan2(y + 42 - cy, x - cx);
    const fx = Math.abs((sichtW / 2 - 22) / (Math.cos(ang) || 1e-6)), fy = Math.abs((sichtH / 2 - 22) / (Math.sin(ang) || 1e-6)), r = Math.min(fx, fy) - 4 + b;
    ctx.save(); ctx.translate(Math.round(cx + Math.cos(ang) * r), Math.round(cy + Math.sin(ang) * r)); ctx.rotate(ang);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = "#1a1424"; ctx.fillRect(-7 + i, -10 + i, 1, 20 - i * 2); ctx.fillStyle = "#ffe27a"; ctx.fillRect(-6 + i, -8 + i, 1, Math.max(0, 16 - i * 2)); }
    ctx.restore();
  }
}
function richtung(n) { const ex = px - n.x, ey = py - n.y; if (Math.hypot(ex, ey) > 60) return "dddldddr"[((performance.now() / 1000 * .45 + n.x * .037 + n.y * .011) | 0) % 8]; return Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? "l" : "r") : (ey < 0 ? "u" : "d"); }

/* ---------- Banner, Toast, Minikarte, Leiste ---------- */
let bannerT, toastT;
function zeigeBanner(i) {
  const b = $("#banner"); b.style.setProperty("--epo", E[i].farbe);
  b.querySelector("small").textContent = i === 0 ? "TUTORIAL" : "LEVEL " + i; b.querySelector("b").textContent = E[i].name; b.querySelector("span").textContent = E[i].zeit;
  b.classList.add("zeig"); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove("zeig"), 2800); if (!E[i].gedenken) melodie([523, 659]);
}
function toast(html, ms = 2600) { const t = $("#toast"); t.innerHTML = html; t.classList.add("zeig"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("zeig"), ms); }
const mini = $("#mini");
let miniBild = null;
function zeichneMini(t = 0) {
  const MS = 16; mini.width = WT * T / MS; mini.height = HT * T / MS; const c = mini.getContext("2d"); c.imageSmoothingEnabled = false;
  if (!miniBild) { miniBild = document.createElement("canvas"); miniBild.width = mini.width; miniBild.height = mini.height; const m = miniBild.getContext("2d"); m.imageSmoothingEnabled = true; Z.forEach(z => z.cv && m.drawImage(z.cv, z.tx * T / MS, z.ty * T / MS, ZW * T / MS, ZH * T / MS)); }
  c.drawImage(miniBild, 0, 0);
  Z.forEach(z => { if (!levelOffen(z.i)) { c.fillStyle = "rgba(23,33,46,.7)"; c.fillRect(z.tx * T / MS, z.ty * T / MS, ZW * T / MS, ZH * T / MS); } });
  const zi = Math.max(0, zoneJetzt); c.strokeStyle = "#ffe27a"; c.lineWidth = 1; c.strokeRect(Z[zi].tx * T / MS + .5, Z[zi].ty * T / MS + .5, ZW * T / MS - 1, ZH * T / MS - 1);
  if ((t / 400 | 0) % 2) { c.fillStyle = "#1d5bd8"; c.fillRect(px / MS - 2, py / MS - 2, 5, 5); c.fillStyle = "#fff"; c.fillRect(px / MS - 1, py / MS - 1, 3, 3); }
}
setInterval(() => zeichneMini(performance.now()), 400);
mini.addEventListener("click", () => karte(true));
function zeichneLeiste() {
  $("#leiste-unten").innerHTML = E.map((e, i) => !freigegeben(i) ? "" : `<button data-z="${i}" ${levelOffen(i) ? "" : "disabled"}><i class="${S.stamps[e.id] ? "stempel" : ""}" style="color:${e.farbe}"></i>${i} ${esc(e.kurz)}${levelOffen(i) ? "" : " 🔒"}</button>`).join("");
  leisteMarkieren();
}
function leisteMarkieren() {
  document.querySelectorAll("#leiste-unten button").forEach(b => { const h = +b.dataset.z === zoneJetzt; b.classList.toggle("hier", h); if (h) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
  const h = document.querySelector("#leiste-unten .hier"); if (h) h.scrollIntoView({ block:"nearest", inline:"nearest" });
}
$("#leiste-unten").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b && !b.disabled) reise(+b.dataset.z); });
function reise(i) {
  if (!levelOffen(i)) { toast(freigegeben(i) ? `Level ${i} ist noch verschlossen.` : `Level ${i} ist von deiner Lehrkraft nicht freigegeben.`); return; }
  px = (Z[i].tx + 20) * T + 8; py = (Z[i].ty + 15) * T + 12; pfad = null; ziel = null; zoneJetzt = i; zeigeBanner(i); leisteMarkieren(); questAnzeigen(); karte(false);
  if (E[i].gedenken && !S.gedenkInfo[E[i].id]) setTimeout(() => gedenkEinfuehrung(i), 300);
}

/* ---------- Weltkarte ---------- */
function karte(an) {
  $("#karte").classList.toggle("offen", an);
  if (!an) return;
  const c = $("#karte-c"), s = Math.min(1, (innerWidth - 32) / (WT * T), (innerHeight - 150) / (HT * T)) || .2;
  c.width = Math.round(WT * T * s); c.height = Math.round(HT * T * s);
  const k = c.getContext("2d"); k.imageSmoothingEnabled = false; k.fillStyle = "#17212e"; k.fillRect(0, 0, c.width, c.height);
  const fs = Math.max(10, Math.min(15, Math.round(ZW * T * s / 11)));
  Z.forEach(z => {
    const zx = Math.round(z.tx * T * s), zy = Math.round(z.ty * T * s), zw = Math.round(ZW * T * s), zh = Math.round(ZH * T * s);
    if (!z.cv) maleZone(z); k.drawImage(z.cv, zx, zy, zw, zh);
    if (!levelOffen(z.i)) { k.fillStyle = "rgba(23,33,46,.72)"; k.fillRect(zx, zy, zw, zh); k.fillStyle = "#e0b400"; k.fillRect(zx + zw / 2 - 6, zy + zh / 2 - 2, 12, 10); k.strokeStyle = "#e0b400"; k.lineWidth = 2; k.strokeRect(zx + zw / 2 - 4, zy + zh / 2 - 8, 8, 7); }
    k.font = `700 ${fs}px Lexend, system-ui`; k.textBaseline = "alphabetic"; const txt = z.i + " " + z.ep.kurz + (S.stamps[z.ep.id] ? " ✓" : "");
    k.fillStyle = "rgba(23,33,46,.85)"; k.fillRect(zx + 3, zy + 3, k.measureText(txt).width + 8, fs + 6); k.fillStyle = S.stamps[z.ep.id] ? "#ffe27a" : "#fff"; k.fillText(txt, zx + 7, zy + fs + 4);
  });
  k.fillStyle = "#1d5bd8"; k.fillRect(px * s - 5, py * s - 5, 10, 10); k.strokeStyle = "#fff"; k.lineWidth = 2; k.strokeRect(px * s - 5, py * s - 5, 10, 10);
  c.onclick = ev => { const r = c.getBoundingClientRect(); const i = zoneAn((ev.clientX - r.left) / r.width * WT * T, (ev.clientY - r.top) / r.height * HT * T); if (i >= 0) reise(i); };
}
$("#b-karte").onclick = () => karte(!$("#karte").classList.contains("offen"));
$("#karte-zu").onclick = () => karte(false);
$("#karte").addEventListener("click", ev => { if (ev.target.id === "karte") karte(false); });

/* ---------- Menü (Handy) ---------- */
function menue(an) { $("#menue").classList.toggle("offen", an); }
$("#b-menue").onclick = () => menue(true);
$("#m-zu").onclick = () => menue(false);
$("#menue").addEventListener("click", ev => { const b = ev.target.closest("[data-m]"); if (b) { menue(false); document.getElementById(b.dataset.m).click(); } else if (ev.target.id === "menue") menue(false); });

/* ---------- Vorlesen, Lesestufen, Notizen ---------- */
const kannSprechen = "speechSynthesis" in window;
let stimme = null;
function sucheStimme() { if (!kannSprechen) return; const v = speechSynthesis.getVoices().filter(x => /^de/i.test(x.lang)); stimme = v.find(x => /google|anna|helena|katja|petra/i.test(x.name)) || v[0] || null; }
if (kannSprechen) { sucheStimme(); speechSynthesis.onvoiceschanged = sucheStimme; }
let leseKnopf = null, leseNr = 0;
const LESEPUFFER = [];
function vorlesenAus() { leseNr++; if (kannSprechen) speechSynthesis.cancel(); LESEPUFFER.length = 0; if (leseKnopf) { leseKnopf.setAttribute("aria-pressed", "false"); leseKnopf.textContent = "🔊 Vorlesen"; } leseKnopf = null; }
function vorlesen(text, knopf) {
  if (!kannSprechen || typeof SpeechSynthesisUtterance === "undefined") { toast("Dein Browser kann leider nicht vorlesen."); return; }
  const warAn = knopf && leseKnopf === knopf;
  vorlesenAus(); if (warAn) return;
  if (!stimme) sucheStimme();
  const sauber = String(text).replace(/[„“"»«]/g, "").replace(/\bv\. Chr\./g, "vor Christus").replace(/\bn\. Chr\./g, "nach Christus").replace(/\bca\./g, "circa").replace(/\bz\. B\./g, "zum Beispiel").replace(/\bd\. h\./g, "das heißt").replace(/\s+/g, " ").trim();
  // in kurze Stücke teilen: Chrome bricht lange Texte sonst nach ca. 15 Sekunden ab
  const teile = (sauber.match(/[^.!?;:]+[.!?;:]*/g) || [sauber]).map(x => x.trim()).filter(x => x.length > 1);
  const nr = ++leseNr;
  if (knopf) { leseKnopf = knopf; knopf.setAttribute("aria-pressed", "true"); knopf.textContent = "⏹ Stopp"; }
  let i = 0;
  const weiter = () => {
    if (nr !== leseNr) return;
    if (i >= teile.length) { vorlesenAus(); return; }
    const u = new SpeechSynthesisUtterance(teile[i++]);
    u.lang = "de-DE"; u.rate = .95; if (stimme) u.voice = stimme;
    u.onend = () => setTimeout(weiter, 40);
    u.onerror = ev => { if (nr !== leseNr) return; if (ev.error === "interrupted" || ev.error === "canceled") return; if (ev.error === "not-allowed") toast("Vorlesen wurde blockiert. Tippe noch einmal auf „Vorlesen“."); else if (ev.error === "synthesis-failed" || ev.error === "language-unavailable" || ev.error === "voice-unavailable") toast("Auf diesem Gerät ist keine deutsche Stimme installiert."); vorlesenAus(); };
    LESEPUFFER.push(u); // Verweis halten, sonst gehen Ereignisse in manchen Browsern verloren
    speechSynthesis.resume(); speechSynthesis.speak(u);
  };
  // nach cancel() kurz warten – sonst verschluckt Chrome das erste Stück
  setTimeout(weiter, 80);
  setTimeout(() => { if (nr === leseNr && kannSprechen && !speechSynthesis.speaking && !speechSynthesis.pending) toast("Es ist nichts zu hören? Prüfe, ob dein Gerät stumm geschaltet ist."); }, 1800);
}
const stillLesen = () => { if (leseKnopf || (kannSprechen && speechSynthesis.speaking)) vorlesenAus(); };
const NIVEAUS = [["G", "Einfach", "kurze, einfache Texte"], ["M", "Normal", "ganzer Text, Vertiefung zum Aufklappen"], ["E", "Experte", "alles offen, mit Vertiefung"]];
const niveauKnoepfe = id => `<div class="niveau" role="group" aria-label="Lesestufe" id="${id}">${NIVEAUS.map(n => `<button data-nv="${n[0]}" aria-pressed="${(S.niveau || "M") === n[0]}" title="${n[2]}">${n[1]}</button>`).join("")}</div>`;
function niveauBinden(id, danach) { const w = document.getElementById(id); if (w) w.querySelectorAll("[data-nv]").forEach(b => b.onclick = () => { S.niveau = b.dataset.nv; speichern(); danach(); }); }
const notizFeld = (key, label) => `<details class="kasten notiz"${S.notizen[key] ? " open" : ""}><summary><b>${esc(label)}</b></summary><textarea data-notiz="${esc(key)}" rows="3" placeholder="Was ist dir wichtig? Was willst du dir merken? Was fragst du dich?" style="width:100%;font:inherit;font-size:16px;padding:8px;margin-top:8px;border:0;box-shadow:0 0 0 2px var(--lo-blau)">${esc(S.notizen[key] || "")}</textarea><small>Wird automatisch gespeichert und erscheint im Lernnachweis.</small></details>`;
function notizenBinden(root) { root.querySelectorAll("[data-notiz]").forEach(t => t.oninput = () => { const v = t.value.trim(); if (v) S.notizen[t.dataset.notiz] = v.slice(0, 1500); else delete S.notizen[t.dataset.notiz]; speichern(); }); }

/* ---------- Dialog ---------- */
const dlg = $("#dialog");
const dialogOffen = () => dlg.classList.contains("offen");
let tippen = null, seiten = [], seiteNr = 0, knoepfe = [];
function portrait(cvs, fig) { if (cvs.width === 20) { const cw = getComputedStyle(cvs).width; if (!cvs.style.width && (cw === "auto" || cw === "20px")) { cvs.style.width = "20px"; cvs.style.height = "26px"; } cvs.width = 40; cvs.height = 52; } const c = cvs.getContext("2d"); c.imageSmoothingEnabled = false; c.clearRect(0, 0, cvs.width, cvs.height); c.drawImage(G.sprite(fig, "d", 0), 0, 0, cvs.width, cvs.height); }
function dialog(name, fig, text, kn) {
  dlg.classList.add("offen"); document.body.classList.add("dlg-offen"); $("#d-name").textContent = name; portrait($("#portrait"), fig);
  seiten = Array.isArray(text) ? text : [text]; seiteNr = 0; knoepfe = kn || [["Weiter", null]]; tippeSeite();
}
function tippeSeite() {
  const p = $("#d-text"), voll = seiten[seiteNr]; p.textContent = ""; $("#d-knoepfe").innerHTML = ""; $("#d-weiter").textContent = "";
  let i = 0; clearInterval(tippen);
  tippen = setInterval(() => { i += 3; p.textContent = voll.slice(0, i); if (i % 9 === 0) ton(660 + (i % 5) * 40, .02, "square", .015); if (i >= voll.length) fertigTippen(); }, 16);
}
function fertigTippen() {
  clearInterval(tippen); tippen = null; $("#d-text").textContent = seiten[seiteNr];
  if (seiteNr < seiten.length - 1) {
    $("#d-weiter").textContent = `${seiteNr + 1}/${seiten.length}`;
    $("#d-knoepfe").innerHTML = `<button>Weiter ▶</button>`; $("#d-knoepfe button").onclick = ev => { ev.stopPropagation(); stillLesen(); dialogWeiter(); }; vorlKnopfDialog(); return;
  }
  $("#d-knoepfe").innerHTML = knoepfe.map((k, i) => `<button data-i="${i}" ${k[2] ? "disabled" : ""}>${esc(k[0])}</button>`).join("");
  $("#d-knoepfe").querySelectorAll("button[data-i]").forEach(b => b.onclick = ev => { ev.stopPropagation(); const k = knoepfe[+b.dataset.i]; dialogZu(); k[1] && k[1](); });
  vorlKnopfDialog();
}
function vorlKnopfDialog() {
  if (!kannSprechen) return;
  $("#d-knoepfe").insertAdjacentHTML("beforeend", `<button class="vorl" aria-pressed="false">🔊 Vorlesen</button>`);
  const b = $("#d-knoepfe .vorl"); b.onclick = ev => { ev.stopPropagation(); vorlesen(seiten[seiteNr], b); };
}
function dialogWeiter() {
  if (tippen) { fertigTippen(); return; }
  if (seiteNr < seiten.length - 1) { seiteNr++; tippeSeite(); return; }
  const k = knoepfe.find(x => !x[2]); dialogZu(); k && k[1] && k[1]();
}
function dialogZu() { stillLesen(); dlg.classList.remove("offen"); document.body.classList.remove("dlg-offen"); clearInterval(tippen); tippen = null; questAnzeigen(); }
dlg.addEventListener("click", ev => { if (!ev.target.closest("button")) dialogWeiter(); });

function sprich(n) {
  pfad = null; ziel = null; ton(880, .05);
  if (n.typ === "chronist") return sprichChronistin(n);
  if (n.typ === "spiel") { const m = E[n.ei].minispiel, rek = S.spiele[E[n.ei].id];
    return dialog("Spielmeister · Level " + n.ei, n.fig, [`Willkommen beim Spielmeister! Hier kannst du dein Wissen in einem Spiel testen: „${m.titel}“.`, rek ? `Dein bester Wert bisher: ${rek} Punkte. Schaffst du mehr?` : "Beim ersten Mal gibt es 15 Bonus-XP, wenn du mindestens die Hälfte schaffst."], [["Spielen!", () => minispiel(n.ei)], ["Später", null]]); }
  const s = E[n.ei].stationen[n.si], fertig = S.done[stKey(n.ei, n.si)];
  dialog((s.rolle || "Zeitzeuge") + " · Station " + (n.si + 1), n.fig, [s.hallo || s.txt[0], fertig ? "Schön, dich wiederzusehen! Willst du noch einmal nachlesen?" : "Hör mir gut zu und beantworte danach meine Frage – dann bekommst du eine Wissenskarte."],
    [[fertig ? "Nochmal lesen" : "Zuhören & Wissenskarte holen", () => station(n.ei, n.si)], ["Tschüss", null]]);
}
function sprichChronistin(n) {
  const i = n.ei, e = E[i], name = i === 0 ? "Professorin Chrona" : "Chronistin · Level " + i;
  const fehlt = e.stationen.length - karten(i), letzt = i === letzterLevel(), nx = naechsterLevel(i);
  const frueher = Object.keys(S.done).filter(k => { const x = zsInfo(k); return x && x.ei < i; }).length;
  if (!S.chronik[e.id]) return dialog(name, n.fig, [`Willkommen in Level ${i}: „${e.name}“ (${e.zeit})!`, ...(frueher >= 3 && !e.gedenken ? ["Bevor es losgeht: Weißt du noch, was du in den früheren Leveln gelernt hast? Drei kurze Fragen zum Aufwärmen!"] : []), "Dann erkläre ich dir, warum diese Epoche beginnt und warum sie endet. Das ist der Rahmen für alles, was du hier lernst."], frueher >= 3 && !e.gedenken ? [["Aufwärmen (3 Fragen)", () => gedaechtnis(i, () => zentrale(i))], ["Gleich zum Steckbrief", () => zentrale(i)], ["Später", null]] : [["Steckbrief lesen", () => zentrale(i)], ["Später", null]]);
  const f = fokusIn(i);
  if (f && !stundeFertig(i, f)) return stundenStart(i, f);
  if (fehlt > 0) return dialog(name, n.fig, `Sprich mit allen Menschen in diesem Level und löse ihre Fragen. Dir fehlen noch ${fehlt} Wissenskarte${fehlt === 1 ? "" : "n"}. Der gelbe Pfeil zeigt dir den Weg!`, [["Weg zur nächsten Person", wegZeigen], ["Steckbrief", () => zentrale(i)], ["Tschüss", null]]);
  if (!S.stamps[e.id]) return dialog(name, n.fig, "Du hast alle Wissenskarten gesammelt – stark! Bist du bereit für die Prüfung? Erst ordnest du Ereignisse auf dem Zeitstrahl, dann beantwortest du Fragen. Mit 80 % öffnet sich das Zeittor.", [["Prüfung starten", () => pruefung(i)], ["Erst nochmal lernen", () => wissensbuch(i)], ["Später", null]]);
  if (letzt && alleStempel() && !finaleGeschafft()) return dialog(name, n.fig, FREI ? ["Stark – du hast alle freigegebenen Level geschafft!", "Jetzt wartet die Abschlussprüfung: Fragen aus allen Leveln, die du gespielt hast. Danach bekommst du deine Urkunde."] : ["Unglaublich – du hast alle Level geschafft!", "Jetzt wartet das große Finale: Bring alle Epochen in die richtige Reihenfolge und beantworte Fragen aus der ganzen Zeitreise. Danach bekommst du deine Urkunde."], [[FREI ? "Abschlussprüfung starten" : "Großes Finale starten", finale], ["Später", null]]);
  if (letzt && finaleGeschafft()) return dialog(name, n.fig, "Du bist ein echter Profi der Zeitreise! Deine Urkunde findest du im Zeitpass.", [["Urkunde zeigen", urkunde], ["Tschüss", null]]);
  return dialog(name, n.fig, letzt ? `Level geschafft! Für ${FREI ? "den Abschluss" : "das große Finale"} brauchst du die Stempel aller ${FREI ? "freigegebenen " : ""}Level – schau in deinen Zeitpass, welche noch fehlen.` : nx === i + 1 ? `Level geschafft! Das Zeittor zu Level ${i + 1} („${E[i + 1].kurz}“) ist offen. Gute Reise!` : `Level geschafft! Weiter geht es in Level ${nx} („${E[nx].kurz}“) – reise über die Levelleiste dorthin.`, [[letzt ? "Zeitpass" : nx === i + 1 ? "Zum Zeittor laufen" : `Zu Level ${nx} reisen`, letzt ? zeitpass : nx === i + 1 ? wegZeigen : () => reise(nx)], ["Prüfung wiederholen", () => pruefung(i)], ["Tschüss", null]]);
}

/* ---------- Fortschritt ---------- */
const RAENGE = [[0, "Zeitlehrling"], [100, "Spurensucher"], [300, "Quellenforscher"], [600, "Epochenkenner"], [1000, "Zeitreise-Profi"], [1600, "Chronik-Meister"], [2400, "Legende der Zeit"]];
const rangVon = xp => { let i = 0; RAENGE.forEach((r, k) => { if (xp >= r[0]) i = k; }); return i; };
let rangAlt = null;
function aktualisiere() {
  const st = Object.keys(S.done).length + "/" + totalSt, sp = Object.keys(S.stamps).length + "/" + E.length;
  const ri = rangVon(S.xp), r = RAENGE[ri], nx = RAENGE[ri + 1];
  $("#hud-name").textContent = S.name || "Zeitreise"; $("#hud-rang").textContent = r[1]; $("#rang2").textContent = r[1];
  $("#hud-xpbar").style.width = (nx ? Math.round((S.xp - r[0]) / (nx[0] - r[0]) * 100) : 100) + "%";
  $("#spielerkarte").title = `Rang: ${r[1]}${nx ? ` – noch ${nx[0] - S.xp} XP bis „${nx[1]}“` : ""}`;
  try { portrait($("#hud-fig"), spielerLook()); } catch (e) {}
  if (rangAlt !== null && ri > rangAlt) { setTimeout(() => { toast(`<b>Neuer Rang!</b><br>Du bist jetzt „${r[1]}“`, 3200); feier("rang"); melodie([523, 784, 1047, 1568]); }, 900); }
  rangAlt = ri;
  $("#xp").textContent = $("#xp2").textContent = S.xp; $("#st").textContent = $("#st2").textContent = st; $("#sp").textContent = $("#sp2").textContent = sp;
  sperren(); zeichneMini(); zeichneLeiste(); questAnzeigen(); speichern();
}

/* ---------- Infoseiten ---------- */
const panel = $("#panel"), inhalt = $("#inhalt");
const panelOffen = () => panel.classList.contains("offen");
function zeigePanel(titel, unter, farbe, html) {
  $("#p-titel").textContent = titel; $("#p-unter").textContent = unter || "";
  panel.style.setProperty("--epo", farbe || "#6b7a90"); inhalt.style.setProperty("--epo", farbe || "#6b7a90"); inhalt.innerHTML = html; inhalt.scrollTop = 0;
  panel.classList.add("offen"); $("#schliessen").focus({ preventScroll:true });
  inhalt.querySelectorAll("canvas[data-fig]").forEach(c => portrait(c, c.dataset.fig === "spieler" ? spielerLook() : c.dataset.fig));
}
function schliesse() { stillLesen(); panel.classList.remove("offen"); questAnzeigen(); }
$("#schliessen").addEventListener("click", schliesse);
const wissen = s => s.merke || s.txt[0];
/* Gedenk-Modus: NS-Zeit und Völkermorde – keine Punkte, keine Jubeltöne, ruhige Sprache */
const gedenkt = (ei, s) => !!(E[ei] && (E[ei].gedenken || (s && s.ernst)));
const GEDENKORTE = [
  ["Gedenkstätte Grafeneck (Gomadingen, Landkreis Reutlingen)", "1940 wurden hier über 10.600 Menschen mit Behinderungen und psychischen Erkrankungen ermordet („Euthanasie“-Verbrechen)."],
  ["Stauffenberg-Gedenkstätte Lautlingen (Albstadt)", "Erinnert an die Brüder Stauffenberg und den Widerstand vom 20. Juli 1944."],
  ["Gedenkstätte „Zeichen der Erinnerung“ (Stuttgart, Nordbahnhof)", "Von hier wurden zwischen 1941 und 1945 über 2.600 Jüdinnen und Juden aus Württemberg und Hohenzollern deportiert."],
  ["Gedenkstätte Synagoge Haigerloch / Hechingen", "Erinnern an das jüdische Leben in Hohenzollern und seine Zerstörung."]];
function gedenkEinfuehrung(i, danach) {
  const e = E[i];
  zeigePanel(e.name, "Bevor du weitergehst", e.farbe, `<div class="kasten gedenk"><h3>Ein Ort des Erinnerns</h3>
    <p>In diesem Level geht es um Verbrechen, bei denen Millionen Menschen verfolgt, gequält und ermordet wurden. Hinter jeder Zahl steht ein Mensch mit Namen, Familie und Träumen.</p>
    <p>Deshalb ist hier vieles anders: <b>Es gibt keine Punkte und keine Jubelmusik.</b> Statt einer Prüfung gibt es <b>Abschlussfragen</b> und eine <b>Frage zum Nachdenken</b>, die du in eigenen Worten beantwortest.</p>
    <p>Lies in Ruhe. Wenn dich etwas belastet, sprich mit deiner Lehrkraft oder mit jemandem, dem du vertraust.</p></div>
    <div class="reihe"><button class="knopf voll" id="zu2">Ich habe verstanden</button></div>`);
  $("#zu2").onclick = () => { S.gedenkInfo[e.id] = 1; speichern(); schliesse(); danach && danach(); };
}
function reflexion(ei, danach) {
  const e = E[ei], key = "reflexion-" + e.id, alt = S.notizen[key] || "";
  zeigePanel("Zum Nachdenken", e.name, e.farbe, `<div class="kasten gedenk"><h3>Bevor die Abschlussfragen beginnen</h3>
    <p><b>Warum ist es wichtig, sich heute an die Opfer des Nationalsozialismus zu erinnern – und was kann jede und jeder Einzelne heute gegen Ausgrenzung tun?</b></p>
    <p style="font-size:14px">Schreibe mindestens zwei Sätze in eigenen Worten. Deine Antwort erscheint in deinem Lernnachweis. Es gibt dafür keine Punkte und kein „richtig“ oder „falsch“.</p></div>
    <label for="refl" class="sr">Deine Antwort</label><textarea id="refl" rows="6" style="width:100%;font:inherit;font-size:17px;padding:10px;border:0;box-shadow:0 0 0 3px var(--lo-blau)">${esc(alt)}</textarea>
    <p id="reflr" class="rueck" aria-live="polite"></p><div class="reihe"><button class="knopf voll" id="reflok">Speichern und weiter</button><button class="knopf" id="zu2">Später</button></div>`);
  $("#zu2").onclick = schliesse;
  $("#reflok").onclick = () => { const v = $("#refl").value.trim(); if (v.length < 60 || v.split(/[.!?]/).filter(x => x.trim().length > 5).length < 2) { $("#reflr").className = "rueck falsch"; $("#reflr").textContent = "Bitte schreibe mindestens zwei ganze Sätze."; return; } S.notizen[key] = v; speichern(); danach(); };
}

function frageHTML(f, idd) {
  let ant = f.a.map((t, k) => ({ t, k })); if (S.niveau === "G" && ant.length > 2) ant = ant.slice(0, 2); ant = mische(ant);
  return `<div class="frage" id="${idd}"><h3>Quizfrage: ${esc(f.q)}</h3>${ant.map(a => `<button class="antw" data-k="${a.k}">${esc(a.t)}</button>`).join("")}<div class="rueck" aria-live="polite"></div></div>`;
}
function frageBinden(idd, f, beiRichtig, still) {
  const box = document.getElementById(idd);
  box.addEventListener("click", ev => {
    const b = ev.target.closest(".antw"); if (!b || b.disabled) return;
    const r = box.querySelector(".rueck");
    if (b.dataset.k === "0") { b.classList.add("ok"); box.querySelectorAll(".antw").forEach(x => x.disabled = true); r.className = "rueck ok"; r.textContent = (still ? "Richtig. " : "Richtig! ") + (f.e || ""); if (!still) melodie([660, 880, 1320]); beiRichtig && beiRichtig(); }
    else { b.classList.add("falsch"); b.disabled = true; r.className = "rueck falsch"; if (!still) ton(160, .15, "sawtooth");
      const warum = f.w && f.w[+b.dataset.k - 1], vorn = warum ? `Nicht ganz: ${warum} ` : "Noch nicht richtig. ";
      const frei = [...box.querySelectorAll(".antw:not(.falsch)")]; frei.forEach(x => x.disabled = true); box.classList.add("gesperrt");
      let n = 4; const tick = () => { if (n <= 0) { frei.forEach(x => x.disabled = false); box.classList.remove("gesperrt"); r.textContent = vorn + "Versuch es noch einmal."; return; } r.textContent = vorn + `(${n})`; n--; setTimeout(tick, 1000); }; tick(); }
  });
}

/* ---------- Mini-Spiele ---------- */
const SPIEL_ART = { wahrfalsch:"Wahr oder falsch?", sortieren:"Sortieren", memory:"Memory", geheimschrift:"Geheimschrift", zeitrennen:"Zeitrennen" };
function minispiel(ei) {
  const e = E[ei], m = e.minispiel; let timer = null;
  const ende = (punkte, max, txt) => {
    clearInterval(timer); const proz = Math.round(punkte / max * 100), alt = S.spiele[e.id] || 0, erst = !alt && proz >= 50;
    if (proz > alt) S.spiele[e.id] = proz; if (erst) S.xp += 15; aktualisiere(); if (proz >= 50) melodie([523, 659, 784]);
    zeigePanel(m.titel, "Ergebnis · " + SPIEL_ART[m.typ], e.farbe, `<div class="kasten ergebnis"><h3>${proz} Punkte${proz > alt && alt ? " – neuer Rekord!" : ""}</h3>${txt}${erst ? "<br><b>+15 Bonus-XP!</b>" : proz < 50 ? "<br>Mit mindestens 50 Punkten gibt es Bonus-XP." : ""}</div><div class="reihe"><button class="knopf voll" id="nochmal">Noch einmal</button><button class="knopf" id="zu2">Zurück ins Spiel</button></div>`);
    $("#nochmal").onclick = () => minispiel(ei); $("#zu2").onclick = schliesse;
  };
  const kopf = (zus = "") => `<p>${esc(m.text || "")}</p>${zus}`;
  if (m.typ === "wahrfalsch") {
    const l = mische(m.aussagen.slice()); let n = 0, ok = 0;
    const zeige = () => {
      if (n >= l.length) return ende(ok, l.length, `${ok} von ${l.length} Aussagen richtig eingeschätzt.`);
      const a = l[n];
      zeigePanel(m.titel, `Aussage ${n + 1} von ${l.length}`, e.farbe, kopf() + `<div class="kasten" style="font-size:19px"><b>${esc(a[0])}</b></div><div class="wf"><button class="knopf" data-w="1">✔ wahr</button><button class="knopf" data-w="0">✘ falsch</button></div><p class="rueck" id="wfr"></p><div class="reihe"><button class="knopf voll" id="weiter" hidden>Weiter</button></div>`);
      inhalt.querySelectorAll("[data-w]").forEach(b => b.onclick = () => {
        const richtig = (b.dataset.w === "1") === a[1]; if (richtig) { ok++; ton(880, .06); } else ton(160, .15, "sawtooth");
        inhalt.querySelectorAll("[data-w]").forEach(x => x.disabled = true); b.classList.add(richtig ? "ok" : "falsch");
        const r = $("#wfr"); r.className = "rueck " + (richtig ? "ok" : "falsch"); r.textContent = (richtig ? "Richtig! " : `Leider nicht – die Aussage ist ${a[1] ? "wahr" : "falsch"}. `) + (a[2] || "");
        $("#weiter").hidden = false; $("#weiter").focus(); $("#weiter").onclick = () => { n++; zeige(); };
      });
    };
    zeige();
  } else if (m.typ === "sortieren") {
    const l = mische(m.items.slice()); let n = 0, ok = 0;
    const zeige = () => {
      if (n >= l.length) return ende(ok, l.length, `${ok} von ${l.length} richtig einsortiert.`);
      const a = l[n];
      zeigePanel(m.titel, `${n + 1} von ${l.length}`, e.farbe, kopf() + `<div class="kasten sortkarte"><b>${esc(a[0])}</b></div><div class="wf">${m.kategorien.map((k, i) => `<button class="knopf" data-k="${i}">${esc(k)}</button>`).join("")}</div><p class="rueck" id="sr"></p>`);
      inhalt.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        const richtig = +b.dataset.k === a[1]; if (richtig) { ok++; ton(880, .06); } else ton(160, .15, "sawtooth");
        inhalt.querySelectorAll("[data-k]").forEach(x => x.disabled = true); b.classList.add(richtig ? "ok" : "falsch");
        const r = $("#sr"); r.className = "rueck " + (richtig ? "ok" : "falsch"); r.textContent = richtig ? "Richtig!" : `Das gehört zu: ${m.kategorien[a[1]]}`;
        setTimeout(() => { n++; zeige(); }, richtig ? 700 : 1600);
      });
    };
    zeige();
  } else if (m.typ === "memory") {
    const karten = mische(m.paare.flatMap((p, i) => [{ t:p[0], i, art:"a" }, { t:p[1], i, art:"b" }]));
    let offen = [], gefunden = 0, zuege = 0, sperre = false;
    zeigePanel(m.titel, "Memory", e.farbe, kopf() + `<p id="mz" class="hilfe-klein">Züge: 0</p><div class="memory">${karten.map((k, j) => `<button class="mkarte ${k.art}" data-j="${j}" aria-label="verdeckte Karte"><span>${esc(k.t)}</span></button>`).join("")}</div>`);
    inhalt.querySelectorAll(".mkarte").forEach(b => b.onclick = () => {
      if (sperre || b.classList.contains("auf")) return;
      b.classList.add("auf"); b.setAttribute("aria-label", b.textContent); offen.push(b); ton(600, .03);
      if (offen.length < 2) return;
      zuege++; $("#mz").textContent = "Züge: " + zuege;
      const [x, y] = offen, kx = karten[+x.dataset.j], ky = karten[+y.dataset.j];
      if (kx.i === ky.i && kx.art !== ky.art) { x.classList.add("paar"); y.classList.add("paar"); offen = []; ton(880, .06); if (++gefunden === m.paare.length) setTimeout(() => ende(Math.max(0, m.paare.length - Math.floor((zuege - m.paare.length) / 2)), m.paare.length, `Alle Paare in ${zuege} Zügen gefunden (bestmöglich: ${m.paare.length}).`), 700); }
      else { sperre = true; setTimeout(() => { x.classList.remove("auf"); y.classList.remove("auf"); x.setAttribute("aria-label", "verdeckte Karte"); y.setAttribute("aria-label", "verdeckte Karte"); offen = []; sperre = false; }, 1100); }
    });
  } else if (m.typ === "geheimschrift") {
    const AL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", tab = m.art === "tabelle" ? Object.fromEntries(m.tabelle.map(x => [x[1], x[0]])) : null;
    const kod = w => [...w].map(c => c === " " ? " " : tab ? (tab[c] || "?") : AL[(AL.indexOf(c) + m.verschiebung) % 26]).join(tab ? " " : "");
    const l = m.woerter.slice(); let n = 0, ok = 0;
    const hilfe = tab ? `<div class="schluessel">${m.tabelle.map(x => `<span><b>${x[0]}</b>${x[1]}</span>`).join("")}</div>` : `<div class="schluessel caesar">${[...AL].map(c => `<span><b>${AL[(AL.indexOf(c) + m.verschiebung) % 26]}</b>${c}</span>`).join("")}</div><p class="hilfe-klein">Oben: Geheimschrift · unten: Klartext</p>`;
    const zeige = () => {
      if (n >= l.length) return ende(ok, l.length, `${ok} von ${l.length} Botschaften entschlüsselt.`);
      const [w, tipp] = l[n]; let versuche = 0;
      zeigePanel(m.titel, `Botschaft ${n + 1} von ${l.length}`, e.farbe, kopf(hilfe) + `<div class="geheim">${esc(kod(w))}</div><p class="hilfe-klein">Hinweis: ${esc(tipp)}</p><input id="gs" autocomplete="off" autocapitalize="characters" spellcheck="false" style="width:100%;font:inherit;font-size:20px;letter-spacing:2px;min-height:48px;padding:6px 10px;border:0;box-shadow:0 0 0 3px var(--lo-blau);text-transform:uppercase"><p class="rueck" id="gsr"></p><div class="reihe"><button class="knopf voll" id="gsok">Prüfen</button><button class="knopf" id="gsweg">Aufgeben</button></div>`);
      const pr = () => { const v = $("#gs").value.toUpperCase().replace(/\s+/g, " ").trim(); versuche++;
        if (v === w) { ok++; ton(880, .06); $("#gsr").className = "rueck ok"; $("#gsr").textContent = "Richtig entschlüsselt!"; setTimeout(() => { n++; zeige(); }, 900); }
        else { ton(160, .15, "sawtooth"); $("#gsr").className = "rueck falsch"; $("#gsr").textContent = versuche >= 3 ? `Die Lösung war: ${w}` : "Noch nicht – prüf jeden Buchstaben mit der Tabelle."; if (versuche >= 3) setTimeout(() => { n++; zeige(); }, 1800); } };
      $("#gsok").onclick = pr; $("#gs").onkeydown = ev => { if (ev.key === "Enter") pr(); }; $("#gsweg").onclick = () => { $("#gsr").className = "rueck falsch"; $("#gsr").textContent = `Die Lösung war: ${w}`; setTimeout(() => { n++; zeige(); }, 1600); };
      if (!istTouch) setTimeout(() => $("#gs").focus(), 50);
    };
    zeige();
  } else if (m.typ === "zeitrennen") {
    const sortiert = m.items.slice(), pool = mische(m.items.slice()); let gesetzt = 0, fehler = 0, rest = m.sekunden || 60;
    const male = () => {
      zeigePanel(m.titel, "Zeitrennen", e.farbe, kopf() + `<div class="uhr" id="uhr">⏱ ${rest} s</div><div class="zs-ziel">${sortiert.slice(0, gesetzt).map(z => `<div><b>${esc(z[0])}</b>${esc(z[1])}</div>`).join("") || "<div>noch leer</div>"}</div><div>${pool.filter(z => sortiert.indexOf(z) >= gesetzt).map(z => `<button class="antw" data-i="${pool.indexOf(z)}">${esc(z[1])}</button>`).join("")}</div>`);
      inhalt.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const z = pool[+b.dataset.i];
        if (z === sortiert[gesetzt]) { gesetzt++; ton(700 + gesetzt * 40, .06); if (gesetzt === sortiert.length) return ende(Math.max(0, rest - fehler * 5), m.sekunden || 60, `Geschafft mit ${rest} Sekunden Rest und ${fehler} Fehler${fehler === 1 ? "" : "n"} (je 5 Sekunden Abzug).`); male(); }
        else { fehler++; ton(160, .15, "sawtooth"); b.classList.add("falsch", "wackel"); setTimeout(() => b.classList.remove("falsch", "wackel"), 500); } });
    };
    male();
    timer = setInterval(() => { if (!panelOffen()) { clearInterval(timer); return; } rest--; const u = $("#uhr"); if (u) u.textContent = `⏱ ${rest} s`; if (rest <= 0) ende(0, m.sekunden || 60, `Die Zeit ist abgelaufen – ${gesetzt} von ${sortiert.length} Ereignissen geordnet.`); }, 1000);
  }
}

/* ---------- Aufgabenformate ---------- */
const AUFG_NAME = { zuordnen:"Zuordnen", ursache:"Ursache und Folge", reihenfolge:"Reihenfolge", luecke:"Lückentext", quelle:"Quellenarbeit", perspektive:"Perspektiven und Urteil", nachdenken:"Nachdenken" };
function fuerNiveau(a) {
  const nv = S.niveau || "M", b = JSON.parse(JSON.stringify(a)); b.nv = nv;
  if (nv === "G") {
    if (b.paare && b.paare.length > 3) b.paare = b.paare.slice(0, 3);
    if (b.items && b.items.length > 4) b.items = b.items.slice(0, 4);
    if (b.typ === "luecke") b.extra = [];
    if (b.fragen && b.fragen.length > 1) b.fragen = b.fragen.slice(0, 1);
  }
  b.minSaetze = nv === "G" ? 1 : nv === "E" ? 3 : 2;
  return b;
}
function aufgabeHTML(a, key) {
  let h = `<div class="aufgabe" id="aufg"><h3>Aufgabe: ${esc(AUFG_NAME[a.typ] || "Aufgabe")}${a.nv === "G" ? ` <span class="tag">einfach</span>` : a.nv === "E" ? ` <span class="tag">Experte</span>` : ""}</h3>${a.auftrag ? `<p>${esc(a.auftrag)}</p>` : ""}`;
  if (a.typ === "zuordnen" || a.typ === "ursache") {
    const r = mische(a.paare.map((p, i) => ({ t:p[1], i })));
    h += `<p class="hilfe-klein">Tippe links auf ein Kärtchen und dann rechts auf das passende.</p><div class="zuord"><div><b>${esc(a.links || "")}</b>${a.paare.map((p, i) => `<button class="antw zl" data-i="${i}">${esc(p[0])}</button>`).join("")}</div><div><b>${esc(a.rechts || "")}</b>${r.map(x => `<button class="antw zr" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div></div>`;
  } else if (a.typ === "reihenfolge") {
    const m = mische(a.items.map((t, i) => ({ t, i })));
    h += `<div class="zs-ziel" id="rf-ziel"><div>noch leer</div></div><div id="rf-pool">${m.map(x => `<button class="antw" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div>`;
  } else if (a.typ === "luecke") {
    const woerter = []; let n = 0;
    const satz = esc(a.text).replace(/\[([^\]]+)\]/g, (_, w) => { woerter.push(w); return `<button class="luecke" data-n="${n++}" aria-label="Lücke ${n}">&nbsp;</button>`; });
    h += `<p class="lueckentext">${satz}</p><div class="wortbank">${mische(woerter.concat(a.extra || [])).map(w => `<button class="wort">${esc(w)}</button>`).join("")}</div><div class="reihe"><button class="knopf voll" id="lk-pruef">Prüfen</button></div>`;
  } else if (a.typ === "quelle") {
    h += `<blockquote class="quelle">„${esc(a.quelle)}“<footer>${esc(a.herkunft || "")}</footer></blockquote><div id="qf"></div>`;
  } else if (a.typ === "perspektive" || a.typ === "nachdenken") {
    if (a.sichten) h += `<div class="sichten">${a.sichten.map(x => `<div class="sicht"><b>${esc(x[0])}</b>„${esc(x[1])}“</div>`).join("")}</div>`;
    h += `<p><b>${esc(a.frage)}</b></p><textarea id="urteil" rows="5" style="width:100%;font:inherit;font-size:17px;padding:10px;border:0;box-shadow:0 0 0 3px var(--lo-blau)">${esc(S.urteile[key] || "")}</textarea><p class="hilfe-klein">${a.nv === "G" ? "Schreibe mindestens einen ganzen Satz. Satzanfang-Hilfe: „Ich finde …, weil …“" : a.nv === "E" ? "Schreibe mindestens drei Sätze. Wäge ab: Was spricht dafür, was dagegen? Ziehe ein Fazit." : "Schreibe in ganzen Sätzen und begründe (mindestens zwei Sätze)."} Deine Antwort steht später im Lernnachweis.</p><div class="reihe"><button class="knopf voll" id="urt-ok">Antwort speichern</button></div>`;
  }
  return h + `<p class="rueck" id="aufg-r" aria-live="polite"></p></div>`;
}
function aufgabeBinden(a, key, fertig, still) {
  const box = $("#aufg"), r = $("#aufg-r");
  const gut = txt => { r.className = "rueck ok"; r.textContent = txt; box.classList.add("erledigt"); if (!still) melodie([660, 880]); fertig(); };
  const schlecht = txt => { r.className = "rueck falsch"; r.textContent = txt; if (!still) ton(160, .15, "sawtooth"); };
  if (a.typ === "zuordnen" || a.typ === "ursache") {
    let wahl = null, rest = a.paare.length;
    box.querySelectorAll(".zl").forEach(b => b.onclick = () => { if (b.classList.contains("ok")) return; box.querySelectorAll(".zl").forEach(x => x.classList.remove("gewaehlt")); b.classList.add("gewaehlt"); wahl = b; });
    box.querySelectorAll(".zr").forEach(b => b.onclick = () => {
      if (b.classList.contains("ok")) return; if (!wahl) { schlecht("Tippe zuerst links auf ein Kärtchen."); return; }
      if (b.dataset.i === wahl.dataset.i) { [b, wahl].forEach(x => { x.classList.add("ok"); x.classList.remove("gewaehlt"); x.disabled = true; }); wahl = null; if (!still) ton(760, .06); r.textContent = ""; if (--rest === 0) gut("Alles richtig zugeordnet!"); }
      else { b.classList.add("falsch", "wackel"); setTimeout(() => b.classList.remove("falsch", "wackel"), 600); schlecht("Das passt nicht zusammen. Überlege noch einmal."); }
    });
  } else if (a.typ === "reihenfolge") {
    let n = 0; const ziel = $("#rf-ziel");
    box.querySelectorAll("#rf-pool .antw").forEach(b => b.onclick = () => {
      if (+b.dataset.i === n) { if (!n) ziel.innerHTML = ""; ziel.insertAdjacentHTML("beforeend", `<div><b>${n + 1}.</b>${esc(a.items[n])}</div>`); b.remove(); n++; if (!still) ton(700 + n * 40, .06); r.textContent = ""; if (n === a.items.length) gut("Richtige Reihenfolge!"); }
      else { b.classList.add("falsch", "wackel"); setTimeout(() => b.classList.remove("falsch", "wackel"), 600); schlecht(n ? "Das kommt noch nicht dran." : "Das ist noch nicht das erste."); }
    });
  } else if (a.typ === "luecke") {
    const richtig = []; a.text.replace(/\[([^\]]+)\]/g, (_, w) => richtig.push(w));
    const luecken = [...box.querySelectorAll(".luecke")];
    box.querySelectorAll(".wort").forEach(w => w.onclick = () => { const l = luecken.find(x => !x.dataset.w); if (!l) return; l.dataset.w = w.textContent; l.textContent = w.textContent; l.classList.remove("falsch"); w.hidden = true; l._wort = w; });
    luecken.forEach(l => l.onclick = () => { if (!l.dataset.w || l.classList.contains("ok")) return; l._wort.hidden = false; delete l.dataset.w; l.innerHTML = "&nbsp;"; l.classList.remove("falsch"); });
    $("#lk-pruef").onclick = () => {
      if (luecken.some(l => !l.dataset.w)) { schlecht("Fülle zuerst alle Lücken."); return; }
      let f = 0; luecken.forEach((l, i) => { const ok = l.dataset.w === richtig[i]; l.classList.toggle("ok", ok); l.classList.toggle("falsch", !ok); if (ok) l.disabled = true; else f++; });
      if (!f) { $("#lk-pruef").hidden = true; box.querySelectorAll(".wort").forEach(w => w.disabled = true); gut("Alle Lücken richtig!"); } else schlecht(`${f} Lücke${f > 1 ? "n sind" : " ist"} noch falsch. Tippe sie an, um das Wort zurückzulegen.`);
    };
  } else if (a.typ === "quelle") {
    let n = 0; const qf = $("#qf");
    const naechste = () => { if (n >= a.fragen.length) return gut("Quelle erfolgreich untersucht!"); qf.insertAdjacentHTML("beforeend", frageHTML(a.fragen[n], "qf" + n).replace("Quizfrage:", `Frage ${n + 1} zur Quelle:`)); frageBinden("qf" + n, a.fragen[n], () => { n++; naechste(); }, still); };
    naechste();
  } else {
    $("#urt-ok").onclick = () => { const v = $("#urteil").value.trim(), saetze = v.split(/[.!?]+/).filter(x => x.trim().length > 4).length;
      const ms = a.minSaetze || 2; if (v.length < ms * 28 || saetze < ms) { schlecht(`Schreibe bitte mindestens ${ms === 1 ? "einen ganzen Satz" : ms + " ganze Sätze"} mit Begründung (z. B. „…, weil …“).`); return; }
      S.urteile[key] = v.slice(0, 1500); speichern(); $("#urt-ok").textContent = "Gespeichert ✓"; gut(a.typ === "perspektive" ? "Dein Urteil ist gespeichert. Vergleicht eure Urteile in der Klasse!" : "Deine Gedanken sind gespeichert."); };
  }
}
function station(ei, si) {
  const e = E[ei], s = e.stationen[si], k = stKey(ei, si), still = gedenkt(ei, s);
  if (s.stunde && s.stunde.leitfrage && !S.lfStart[e.id + "-" + s.stunde.nr]) return leitfrageStart(ei, s.stunde, () => station(ei, si));
  let h = (still && !e.gedenken ? `<div class="kasten gedenk" style="padding:8px 12px"><b>Diese Station handelt von einem Völkermord.</b> Hier gibt es keine Punkte – lies in Ruhe.</div>` : "") + szenenKopf(ei, si, s);
  if (s.stunde) h += `<div class="kasten" style="border-left:8px solid var(--epo);padding:8px 12px"><b>Stunde ${s.stunde.nr}: ${esc(s.stunde.titel)}</b>${s.stunde.ziel ? `<br><small>Lernziel: ${esc(s.stunde.ziel)}</small>` : ""}</div>`;
  h += `<span class="tag">Level ${ei} · Station ${si + 1} von ${e.stationen.length}</span>${s.z ? `<span class="tag">${esc(s.z)}</span>` : ""}${s.bp ? `<span class="tag">Bildungsplan ${esc(s.bp)}</span>` : ""}`;
  const nv = S.niveau || "M", txtH = s.txt.map(p => `<p>${esc(p)}</p>`).join(""), mehrH = (s.mehr || []).map(p => `<p>${esc(p)}</p>`).join("");
  h += `<div class="lese-kopf">${niveauKnoepfe("nvst")}${kannSprechen ? `<button class="knopf vorl" id="vorl" aria-pressed="false">🔊 Vorlesen</button>` : ""}</div><div id="lesetext">`;
  if (nv === "G" && s.einfach) h += `<p class="einfach">${esc(s.einfach)}</p>`;
  else h += txtH;
  if (s.merke) h += `<div class="kasten merke"><h3>Merke</h3>${esc(s.merke)}</div>`;
  h += `</div>`;
  if (nv === "G" && s.einfach) h += `<details class="kasten genauer"><summary><b>Ganzen Text lesen</b></summary>${txtH}${mehrH}</details>`;
  else if (mehrH) h += nv === "E" ? `<div class="kasten genauer"><h3>Genauer hingeschaut</h3>${mehrH}</div>` : `<details class="kasten genauer"><summary><b>Genauer hingeschaut</b> (für Profis)</summary>${mehrH}</details>`;
  if (s.bild) h += bildQuelleHTML(s.bild);
  if (s.wusst) h += `<div class="kasten wusst"><h3>Wusstest du?</h3>${esc(s.wusst)}</div>`;
  if (s.begriffe && s.begriffe.length) h += `<div class="kasten"><h3>Fachbegriffe</h3><dl>${s.begriffe.map(b => `<dt>${esc(b[0])}</dt><dd>${esc(b[1])}</dd>`).join("")}</dl></div>`;
  const aufgOffen = s.aufgabe && !S.aufg[k] && !S.done[k];
  const auf = s.aufgabe && fuerNiveau(s.aufgabe);
  if (auf) h += aufgabeHTML(auf, k);
  if (s.f) h += `<div id="quizbox" ${aufgOffen ? "hidden" : ""}>${frageHTML(s.f, "fr")}</div>`;
  h += `<div id="belohnung">${S.done[k] ? `<p class="rueck ok" style="margin-top:12px">Diese Wissenskarte hast du schon.</p>` : ""}</div><div class="reihe" id="nach"></div>`;
  if (s.stunde) h += notizFeld(e.id + "-" + s.stunde.nr, `Meine Notizen zu Stunde ${s.stunde.nr}`);
  zeigePanel(s.t, `Level ${ei} · ${e.name}`, e.farbe, h);
  niveauBinden("nvst", () => station(ei, si)); notizenBinden(inhalt); szeneMalen(ei, si); bildBinden();
  const vb = $("#vorl"); if (vb) vb.onclick = () => vorlesen((s.hallo ? s.hallo.replace(/[.!?]?$/, ".") + " " : "") + $("#lesetext").innerText.replace(/\n+/g, ". ").replace(/\.\s*\./g, "."), vb);
  const weiter = () => {
    const a = aktuelleAufgabe(ei);
    $("#nach").innerHTML = `<button class="knopf voll" id="wz">${a.npc && a.npc.typ === "station" ? "Weiter zu Station " + (a.npc.si + 1) : a.tor ? "Zum Zeittor" : "Zur Chronistin"}</button><button class="knopf" id="zu2">Zurück ins Spiel</button>`;
    $("#wz").onclick = () => { schliesse(); wegZeigen(); }; $("#zu2").onclick = schliesse;
  };
  let ersterVersuch = true;
  if (s.f) $("#fr").addEventListener("click", ev => { const b = ev.target.closest(".antw"); if (b && !b.disabled && b.dataset.k !== "0") ersterVersuch = false; }, true);
  const karteGeben = () => {
    if (!S.done[k]) { const plus = still ? 0 : ersterVersuch ? 10 : 4; S.done[k] = 1; S.xp += plus; aktualisiere(); if (!still) { feier("karte"); karteFliegt(s.t, e.farbe); }
      $("#belohnung").innerHTML = `<div class="kasten ${still ? "gedenk" : "ergebnis neu-karte"}"><h3>${still ? "Wissenskarte gespeichert" : `Neue Wissenskarte! (+${plus} XP${ersterVersuch ? ", beim ersten Versuch" : ""})`}</h3><div class="wkarte" style="--epo:${e.farbe}"><b>${esc(s.t)}</b>${esc(wissen(s))}</div><p style="margin:8px 0 0;font-size:14px">Alle Karten findest du im Wissensbuch. Noch ${e.stationen.length - karten(ei)} in diesem Level.</p></div>`;
      const st = s.stunde, skey = e.id + "-" + (st && st.nr);
      if (st && stundeFertig(ei, st) && !S.stundeOk[skey]) { S.stundeOk[skey] = 1; if (!e.gedenken) { S.xp += 20; melodie([523, 659, 784, 1047]); } aktualisiere();
        $("#belohnung").insertAdjacentHTML("beforeend", `<div class="kasten merke ${e.gedenken ? "" : "neu-karte"}"><h3>${e.gedenken ? `Stunde ${st.nr} abgeschlossen` : `Stunde ${st.nr} geschafft! (+20 XP)`}</h3>${st.ziel ? `<b>Dein Lernziel:</b> ${esc(st.ziel)}` : ""}<div class="reihe"><button class="knopf voll" id="stz">${st.leitfrage ? "Leitfrage beantworten" : "Zusammenfassung der Stunde"}</button></div></div>`);
        $("#stz").onclick = () => stundeGeschafft(ei, st);
        if (S.fokus && S.fokus.id === e.id && S.fokus.nr === st.nr) toast(`<b>Stunde ${st.nr} ${e.gedenken ? "abgeschlossen" : "geschafft!"}</b>`, 3000); }
      else if (karten(ei) === e.stationen.length) toast(e.gedenken ? `Alle Stationen gelesen.<br>Die Abschlussfragen findest du bei der Chronistin.` : `<b>Alle Wissenskarten in Level ${ei}!</b><br>Jetzt zur Prüfung bei der Chronistin.`, 3500); }
    weiter(); $("#belohnung").scrollIntoView({ block:"nearest", behavior:"smooth" });
    if (jahrVon(s.z) !== null && !S.zs.includes(k)) { const zb = document.createElement("div"); $("#belohnung").prepend(zb); zsEinordnen(k, zb); }
  };
  if (auf) aufgabeBinden(auf, k, () => {
    if (!S.aufg[k]) { S.aufg[k] = 1; if (!still) S.xp += 5; aktualisiere(); }
    const q = $("#quizbox"); if (q && q.hidden) { q.hidden = false; toast(still ? "Jetzt die Frage zur Station." : "Aufgabe geschafft (+5 XP)! Jetzt noch die Quizfrage.", 2200); setTimeout(() => q.scrollIntoView({ block:"center", behavior:"smooth" }), 300); }
    if (!s.f) karteGeben();
  }, still);
  if (s.f) frageBinden("fr", s.f, karteGeben, still);
  if ((!s.f && !s.aufgabe) || S.done[k]) weiter();
}
function zentrale(i) {
  const e = E[i], ch = chronistVon(i), neu = !S.chronik[e.id];
  if (neu) { S.chronik[e.id] = 1; if (!e.gedenken) S.xp += 5; aktualisiere(); }
  let h = `<div class="sprecher"><canvas data-fig="${esc(ch ? ch.fig : "lehrerin")}" width="20" height="26"></canvas><div><b>${i === 0 ? "Professorin Chrona" : "Chronistin"}</b>Jede Epoche hat einen Anfang und ein Ende – und meistens einen Grund dafür.</div></div>
    ${e.gedenken ? `<div class="kasten gedenk"><b>Ein Level des Erinnerns.</b> Hier gibt es keine Punkte. Am Ende stehen eine Frage zum Nachdenken und ruhige Abschlussfragen.</div>` : ""}
    ${neu && !e.gedenken ? `<div class="kasten ergebnis neu-karte"><b>Aufgabe erledigt (+5 XP).</b> Als Nächstes: Sprich mit den Menschen in diesem Level.</div>` : ""}
    <span class="tag">Level ${i}</span><span class="tag">${esc(e.zeit)}</span>${e.bp ? `<span class="tag">Bildungsplan ${esc(e.bp)}</span>` : ""}
    <div class="kasten beginn"><h3>Warum beginnt diese Epoche?</h3><b>${esc(e.beginn.ereignis)}</b><br>${esc(e.beginn.grund)}</div>
    <div class="kasten ende"><h3>Warum endet sie?</h3><b>${esc(e.ende.ereignis)}</b><br>${esc(e.ende.grund)}</div>
    <h3>Stunden und Menschen in diesem Level</h3>${e.stunden.map(st => `<div class="kasten" style="padding:8px 12px"><b>Stunde ${st.nr}: ${esc(st.titel)}</b>${st.entwurf ? ' <span class="tag">Entwurf</span>' : ""}${st.ziel ? `<br><small>Lernziel: ${esc(st.ziel)}</small>` : ""}<ul class="aufgaben">${st.stationen.map(s => { const k = e.stationen.indexOf(s), ok = S.done[stKey(i, k)]; return `<li><span class="haken ${ok ? "ja" : ""}">${ok ? "✓" : ""}</span><div style="flex:1"><b>Station ${k + 1}: ${esc(s.t)}</b><br><small>${esc(s.rolle || "")}</small></div><button class="knopf" data-s="${k}" style="min-height:38px;padding:2px 10px">Hin</button></li>`; }).join("")}</ul></div>`).join("")}
    ${e.gedenken ? `<div class="kasten gedenk"><h3>Orte des Erinnerns in Baden-Württemberg</h3><ul style="margin:0;padding-left:20px">${GEDENKORTE.map(g => `<li style="margin-bottom:6px"><b>${esc(g[0])}</b><br><small>${esc(g[1])}</small></li>`).join("")}</ul><p style="font-size:14px;margin:8px 0 0">Viele Gedenkstätten bieten Führungen für Schulklassen an. Auch in vielen Orten erinnern „Stolpersteine“ im Gehweg an Verfolgte – vielleicht auch bei dir.</p></div>` : ""}
    <div class="reihe"><button class="knopf voll" id="wz">Los: zur nächsten Aufgabe</button>${karten(i) === e.stationen.length ? `<button class="knopf" id="pruef">${e.gedenken ? (S.stamps[e.id] ? "Abschlussfragen wiederholen" : "Zu den Abschlussfragen") : S.stamps[e.id] ? "Prüfung wiederholen" : "Prüfung starten"}</button>` : ""}</div>`;
  zeigePanel(e.name, `Steckbrief · Level ${i}`, e.farbe, h);
  inhalt.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { const n = npcVon(i, +b.dataset.s); schliesse(); if (n) laufeZu(n.x, n.y, n); });
  $("#wz").onclick = () => { schliesse(); wegZeigen(); };
  const p = $("#pruef"); if (p) p.onclick = () => pruefung(i);
}
function andere(ei, feld, n) {
  return mische(E.map((x, i) => i).filter(i => i !== ei && E[i].id !== "start" && !E[i][feld].ereignis.startsWith("offen") && E[i][feld].ereignis !== E[ei][feld].ereignis)).slice(0, n).map(i => E[i][feld].ereignis);
}
function tor(i) {
  const a = E[i], b = E[i + 1], key = a.id + ">" + b.id;
  const f = { q:`Mit welchem Ereignis beginnt „${b.kurz}“?`, a:[b.beginn.ereignis, ...andere(i + 1, "beginn", 2)], e:"" };
  zeigePanel("Zeittor: Level " + (i + 1), a.kurz + " → " + b.kurz, b.farbe, `<p>Du reist durch das Zeittor: Hier endet <b>${esc(a.name)}</b> und es beginnt <b>${esc(b.name)}</b>.</p>
    <div class="kasten ende"><h3>Warum endet „${esc(a.kurz)}“?</h3><b>${esc(a.ende.ereignis)}</b><br>${esc(a.ende.grund)}</div>
    <div class="kasten beginn"><h3>Warum beginnt „${esc(b.kurz)}“?</h3><b>${esc(b.beginn.ereignis)}</b><br>${esc(b.beginn.grund)}</div>
    ${frageHTML(f, "tf")}<div class="reihe"><button class="knopf voll" id="zu2">Level ${i + 1} erkunden</button></div>`);
  frageBinden("tf", f, () => { if (!S.tore[key]) { S.tore[key] = 1; if (!b.gedenken) S.xp += 5; aktualisiere(); } }, b.gedenken);
  $("#zu2").onclick = schliesse;
}
function pruefung(ei) {
  const e = E[ei];
  const pt = e.gedenken ? "Abschlussfragen: " : "Prüfung: ";
  if (e.gedenken && karten(ei) >= e.stationen.length && S.chronik[e.id] && !S.notizen["reflexion-" + e.id]) return reflexion(ei, () => pruefung(ei));
  if (karten(ei) < e.stationen.length || !S.chronik[e.id]) { zeigePanel(pt + e.kurz, "noch nicht bereit", e.farbe, `<p>Dafür brauchst du alle Wissenskarten dieses Levels und den Steckbrief der Chronistin.</p><div class="reihe"><button class="knopf voll" id="zu2">Weiter sammeln</button></div>`); $("#zu2").onclick = () => { schliesse(); wegZeigen(); }; return; }
  const ev = mische(e.zeitstrahl || []), sortiert = (e.zeitstrahl || []).slice().sort((x, y) => x[0] - y[0]);
  zeitstrahlSpiel(ev, sortiert, z => z[2], z => z[1], pt + e.kurz, "Teil 1 von 2: Zeitstrahl", e.farbe, f => quiz(ei, f), e.gedenken);
}
function zeitstrahlSpiel(ev, sortiert, nameF, jahrF, titel, unter, farbe, danach, still) {
  let gesetzt = 0, fehler = 0;
  const male = () => {
    let h = `<p><b>Zeitstrahl:</b> Tippe die Ereignisse in der richtigen Reihenfolge an – das früheste zuerst.</p>
      <div class="zs-ziel" aria-live="polite">${sortiert.slice(0, gesetzt).map(z => `<div><b>${esc(jahrF(z))}</b>${esc(nameF(z))}</div>`).join("") || "<div>noch leer</div>"}</div>
      <div>${ev.filter(z => sortiert.indexOf(z) >= gesetzt).map(z => `<button class="antw" data-i="${ev.indexOf(z)}">${esc(nameF(z))}</button>`).join("")}</div><p class="rueck" id="zsr"></p>`;
    if (gesetzt === sortiert.length) h += `<div class="kasten ergebnis">Zeitstrahl fertig – mit <b>${fehler}</b> Fehlversuch${fehler === 1 ? "" : "en"}.</div><div class="reihe"><button class="knopf voll" id="zumquiz">Weiter zu den Fragen</button></div>`;
    zeigePanel(titel, unter, farbe, h);
    inhalt.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
      const z = ev[+b.dataset.i];
      if (z === sortiert[gesetzt]) { gesetzt++; if (!still) ton(700 + gesetzt * 40, .08); male(); }
      else { fehler++; if (!still) ton(160, .15, "sawtooth"); b.classList.add("falsch", "wackel"); const r = $("#zsr"); r.className = "rueck falsch"; r.textContent = "Noch nicht – es gibt ein früheres Ereignis."; setTimeout(() => b.classList.remove("wackel", "falsch"), 500); }
    });
    const q = $("#zumquiz"); if (q) q.onclick = () => danach(fehler);
  };
  if (sortiert.length) male(); else danach(0);
}
function fragenRunde(fr, titel, farbe, grenze, fertig, still) {
  let n = 0, richtig = 0;
  const zeige = () => {
    if (n >= fr.length) return fertig(richtig, Math.round(richtig / fr.length * 100) >= grenze);
    const f = fr[n]; let erster = true;
    zeigePanel(titel, `Frage ${n + 1} von ${fr.length}`, farbe, `<div class="balken" style="margin-bottom:12px"><i style="width:${n / fr.length * 100}%"></i></div>` + frageHTML(f, "qz") + `<div class="reihe"><button class="knopf voll" id="naechste" hidden>Nächste Frage</button></div>`);
    $("#qz").addEventListener("click", evt => { const b = evt.target.closest(".antw"); if (b && b.dataset.k !== "0") erster = false; }, true);
    frageBinden("qz", f, () => { if (erster) richtig++; $("#naechste").hidden = false; $("#naechste").focus(); }, still);
    $("#naechste").onclick = () => { n++; zeige(); };
  };
  zeige();
}
/* ---------- Fragen-Pool: abwechslungsreiche Fragen zu einer Station ---------- */
function szenenKopf(ei, si, s) {
  return `<div class="szene"><div class="szene-bild"><canvas id="szene-cv" width="192" height="96"></canvas><canvas class="szene-fig" id="szene-fig" data-fig="${esc(s.figur || "default")}" width="20" height="26"></canvas></div><div class="szene-blase"><b>${esc(s.rolle || "")}</b>${esc(s.hallo || "")}</div></div>`;
}
function szeneMalen(ei, si) {
  const z = Z[ei], cv = $("#szene-cv"); if (!z || !cv) return; if (!z.cv) maleZone(z);
  const slot = z.slots.find(o => o.k === si), c = cv.getContext("2d"); c.imageSmoothingEnabled = false;
  if (!slot || !z.cv) { cv.parentNode.classList.add("ohne"); return; }
  const W = cv.width, H = cv.height, sl = slot.sl;
  const x0 = Math.min(sl[0], sl[2]) * T, x1 = (Math.max(sl[0] + 1, sl[2] + 3)) * T, y0 = Math.min(sl[1] - 1, sl[3]) * T, y1 = Math.max(sl[1] + 1, sl[3] + 3) * T;
  const sx = Math.max(0, Math.min(ZW * T - W, (x0 + x1) / 2 - W / 2)), sy = Math.max(0, Math.min(ZH * T - H, (y0 + y1) / 2 - H / 2));
  const K = z.K || 1; c.drawImage(z.cv, sx * K, sy * K, W * K, H * K, 0, 0, W, H);
  const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .62); g.addColorStop(0, "rgba(10,14,26,0)"); g.addColorStop(1, "rgba(10,14,26,.55)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const f = $("#szene-fig"); if (f) { f.style.left = ((sl[0] * T + 8 - sx) / W * 100) + "%"; f.style.top = ((sl[1] * T + 12 - sy) / H * 100) + "%"; f.style.width = (20 / W * 100 * 1.15) + "%"; const bl = f.closest(".szene").querySelector(".szene-blase"); if (bl) bl.style.setProperty("--zeiger", Math.max(4, Math.min(90, (sl[0] * T + 8 - sx) / W * 100 - 2)) + "%"); }
}
const bildURL = (d, w) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(d.replace(/ /g, "_")) + "?width=" + w;
const bildSeite = d => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(d.replace(/ /g, "_"));
function bildQuelleHTML(b) {
  return `<div class="kasten bildquelle" data-datei="${esc(b.datei)}"><h3>Bildquelle untersuchen</h3>
    <div class="bq-rahmen">${S.bilderOk ? `<img alt="${esc(b.titel)}" loading="lazy">` : `<button class="knopf" data-bq="laden">🖼️ Bild laden</button><small>Das Bild kommt von Wikimedia Commons. Beim Laden wird deine IP-Adresse an Wikimedia übertragen.</small><label class="bq-immer"><input type="checkbox" data-bq="immer"> Bilder immer laden</label>`}</div>
    <p class="bq-titel"><b>${esc(b.titel)}</b><br><small>${esc(b.urheber || "Wikimedia Commons")} · <a href="${bildSeite(b.datei)}" target="_blank" rel="noopener">Datei, Urheber und Lizenz</a></small></p>
    ${b.frage ? `<p class="bq-frage"><b>Frag die Quelle:</b> ${esc(b.frage)}</p>` : ""}</div>`;
}
function bildBinden() {
  inhalt.querySelectorAll(".bildquelle").forEach(box => {
    const d = box.dataset.datei, rahmen = box.querySelector(".bq-rahmen");
    const lade = () => { rahmen.innerHTML = `<img alt="${esc(box.querySelector(".bq-titel b").textContent)}">`; setzeBild(); };
    const setzeBild = () => { const im = rahmen.querySelector("img"); if (!im) return; im.onerror = () => { rahmen.innerHTML = `<small>Das Bild ließ sich gerade nicht laden. <a href="${bildSeite(d)}" target="_blank" rel="noopener">Bei Wikimedia ansehen</a></small>`; }; im.src = bildURL(d, 640); im.onclick = () => window.open(bildSeite(d), "_blank", "noopener"); };
    setzeBild();
    const kn = rahmen.querySelector("[data-bq=laden]"); if (kn) kn.onclick = () => { const im = rahmen.querySelector("[data-bq=immer]"); if (im && im.checked) { S.bilderOk = 1; speichern(); } lade(); };
  });
}
function stationsFragen(ei, s) {
  const e = E[ei], fr = [], j = jahrVon(s.z);
  if (s.f) fr.push(Object.assign({ typ:"quiz" }, s.f));
  if (j !== null) { const schwelle = Math.max(40, Math.abs(j) * .12), kand = E.flatMap(x => x.stationen).filter(x => x.z && x.z !== s.z && jahrVon(x.z) !== null && Math.abs(jahrVon(x.z) - j) > schwelle).sort((x, y) => Math.abs(jahrVon(x.z) - j) - Math.abs(jahrVon(y.z) - j)).map(x => x.z).filter((z, k, a) => a.indexOf(z) === k), andereZ = mische(kand.slice(0, 6)).slice(0, 2);
    if (andereZ.length === 2) fr.push({ typ:"datum", q:`Wann gehört „${s.t}“ hin?`, a:[s.z, ...andereZ], e:`„${s.t}“: ${s.z}.` }); }
  const a = s.aufgabe; if (a && (a.typ === "zuordnen" || a.typ === "ursache") && a.paare.length >= 3) { const p = mische(a.paare.slice())[0]; fr.push({ typ:"paar", q:a.typ === "ursache" ? `Was folgte aus: „${p[0]}“?` : `Was gehört zu „${p[0]}“?`, a:[p[1], ...mische(a.paare.filter(x => x !== p)).slice(0, 2).map(x => x[1])], e:"" }); }
  if (a && a.typ === "reihenfolge" && a.items.length >= 3) { const k = 1 + Math.floor(Math.random() * (a.items.length - 1)); fr.push({ typ:"folge", q:`Was kam direkt vor „${a.items[k]}“?`, a:[a.items[k - 1], ...mische(a.items.filter((x, n) => n !== k && n !== k - 1)).slice(0, 2)], e:a.auftrag || "" }); }
  if (s.begriffe && s.begriffe.length) { const b = mische(s.begriffe.slice())[0], alleB = E.flatMap(x => x.stationen).flatMap(x => x.begriffe || []), f2 = mische(alleB.filter(x => x[0] !== b[0] && x[1] !== b[1])).slice(0, 2).map(x => x[1]); if (f2.length === 2) fr.push({ typ:"begriff", q:`Was bedeutet „${b[0]}“?`, a:[b[1], ...f2], e:"" }); }
  return fr.filter(f => f.a && f.a.length >= 2 && new Set(f.a).size === f.a.length);
}
/* ---------- Gedächtnistraining: Wiederholung früherer Inhalte ---------- */
function gedaechtnis(vorLevel, danach) {
  const pool = Object.keys(S.done).map(k => zsInfo(k)).filter(x => x && (vorLevel === undefined || x.ei < vorLevel) && !gedenkt(x.ei, x.s));
  const fr = mische(pool).slice(0, 12).flatMap(x => mische(stationsFragen(x.ei, x.s)).slice(0, 1)).slice(0, vorLevel === undefined ? 6 : 3);
  if (fr.length < 2) { if (danach) return danach(); return toast("Sammle erst ein paar Wissenskarten – dann kannst du hier wiederholen.", 3000); }
  fragenRunde(fr, "Gedächtnistraining", "#6a4c93", 0, richtig => {
    S.xp += richtig * 3; S.wdh = (S.wdh || 0) + 1; aktualisiere();
    zeigePanel("Gedächtnistraining", "Ergebnis", "#6a4c93", `<div class="kasten ergebnis"><h3>${richtig} von ${fr.length} beim ersten Versuch richtig (+${richtig * 3} XP)</h3>Wer regelmäßig wiederholt, vergisst weniger. Das Training findest du jederzeit im Menü ☰.</div>
      <div class="reihe"><button class="knopf voll" id="wz">${danach ? "Weiter" : "Zurück ins Spiel"}</button><button class="knopf" id="nochm">Noch eine Runde</button></div>`);
    $("#wz").onclick = () => danach ? danach() : schliesse(); $("#nochm").onclick = () => gedaechtnis(vorLevel, danach);
  });
}

function quiz(ei, zsFehler) {
  const e = E[ei], fr = mische(e.stationen.flatMap(s => mische(stationsFragen(ei, s)).slice(0, 1))).slice(0, 5);
  const mitMerke = e.stationen.filter(s => s.merke);
  if (mitMerke.length >= 3) mische(mitMerke).slice(0, 2).forEach(s => fr.push({ q:`Welcher Merksatz gehört zur Station „${s.t}“?`, a:[s.merke, ...mische(mitMerke.filter(x => x !== s)).slice(0, 2).map(x => x.merke)], e:"" }));
  const alleBegr = []; E.forEach(x => x.stationen.forEach(s => (s.begriffe || []).forEach(b => alleBegr.push(b))));
  const eigene = []; e.stationen.forEach(s => (s.begriffe || []).forEach(b => eigene.push(b)));
  mische(eigene).slice(0, 2).forEach(b => { const falsch = mische(alleBegr.filter(x => x[0] !== b[0] && x[1] !== b[1])).slice(0, 2).map(x => x[1]); if (falsch.length === 2) fr.push({ q:`Was bedeutet „${b[0]}“?`, a:[b[1], ...falsch], e:"" }); });
  if (e.id !== "start") fr.push({ q:`Womit beginnt die Epoche „${e.kurz}“?`, a:[e.beginn.ereignis, ...andere(ei, "beginn", 2)], e:e.beginn.grund });
  if (e.id !== "start" && !e.ende.ereignis.startsWith("offen")) fr.push({ q:`Womit endet die Epoche „${e.kurz}“?`, a:[e.ende.ereignis, ...andere(ei, "ende", 2)], e:e.ende.grund });
  const G = !!e.gedenken;
  fragenRunde(fr, (G ? "Abschlussfragen: " : "Prüfung: ") + e.kurz, e.farbe, 80, (richtig, ok) => {
    const neu = ok && !S.stamps[e.id];
    const proz0 = Math.round(richtig / fr.length * 100); if (!S.ergebnis[e.id] || S.ergebnis[e.id].proz < proz0) S.ergebnis[e.id] = { proz:proz0, datum:new Date().toLocaleDateString("de-DE") };
    if (neu) { S.stamps[e.id] = 1; if (!G) { S.xp += 50; feier("level"); konfetti(); } } aktualisiere();
    if (ok && !G) melodie([523, 659, 784, 1047]);
    const proz = Math.round(richtig / fr.length * 100);
    let h = `<div class="kasten ergebnis" aria-live="polite"><h3>${richtig} von ${fr.length} Fragen beim ersten Versuch richtig = ${proz} %</h3>Zeitstrahl: ${zsFehler} Fehlversuch${zsFehler === 1 ? "" : "e"}.</div>`;
    if (ok) {
      h += G ? `<div class="kasten gedenk"><p style="margin:0">Du hast dich mit einem der dunkelsten Kapitel der Geschichte auseinandergesetzt. Erinnern heißt: nicht wegsehen, wenn heute Menschen ausgegrenzt werden.</p>${S.notizen["reflexion-" + e.id] ? `<p style="margin:8px 0 0"><b>Deine Gedanken:</b> ${esc(S.notizen["reflexion-" + e.id])}</p>` : ""}</div>` : `<p class="rueck ok">${neu ? `Level ${ei} geschafft! Der Stempel ist in deinem Zeitpass (+50 XP).` : "Bestanden!"}</p>`;
      if (e.bauteil && neu) h += `<div class="kasten ergebnis neu-karte"><h3>⚙️ Bauteil für die Zeitmaschine: ${esc(e.bauteil)}</h3>Noch ${BAUTEILE().filter(x => !S.stamps[x.id]).length} Bauteile fehlen. <button class="knopf" id="zm" style="min-height:36px;margin-left:6px">Zeitmaschine ansehen</button></div>`;
      if (ei < E.length - 1) h += `<div class="kasten merke"><h3>Das Zeittor zu Level ${ei + 1} ist offen!</h3>Weiter geht es mit „${esc(E[ei + 1].name)}“ (${esc(E[ei + 1].zeit)}).</div>`;
      h += `<h3>Das hast du in Level ${ei} gelernt</h3><div class="wkarten">${e.stationen.map(s => `<div class="wkarte" style="--epo:${e.farbe}"><b>${esc(s.t)}</b>${esc(wissen(s))}</div>`).join("")}</div>`;
    } else h += `<p class="rueck falsch">Du brauchst 80 %. Lies deine Wissenskarten im Wissensbuch noch einmal und versuch es erneut.</p>`;
    h += `<div class="reihe">${ok && ei < E.length - 1 ? `<button class="knopf voll" id="wz">Zum Zeittor laufen</button>` : ""}${ok ? "" : `<button class="knopf voll" id="buch">Wissensbuch öffnen</button><button class="knopf" id="nochmal">Noch einmal</button>`}<button class="knopf" id="zu2">Zurück ins Spiel</button></div>`;
    zeigePanel(G ? (ok ? "Abschluss" : "Noch einmal lesen") : ok ? "Level geschafft!" : "Fast geschafft", "Ergebnis · " + e.kurz, e.farbe, h);
    const wz = $("#wz"); if (wz) wz.onclick = () => { schliesse(); wegZeigen(); };
    const b = $("#buch"); if (b) b.onclick = () => wissensbuch(ei);
    const nm = $("#nochmal"); if (nm) nm.onclick = () => pruefung(ei);
    const zmk = $("#zm"); if (zmk) zmk.onclick = zeitmaschine;
    $("#zu2").onclick = schliesse;
    if (neu && ei < E.length - 1) toast(G ? `Das Zeittor zu Level ${ei + 1} ist offen.` : `<b>Zeittor zu Level ${ei + 1} geöffnet!</b>`, 3000);
  }, G);
}
function finale() {
  const EF = E.filter((e, i) => freigegeben(i)), ep = EF.filter(e => e.id !== "start"), sortiert = ep.slice(), ev = mische(ep);
  zeitstrahlSpiel(ep.length >= 3 ? ev : [], ep.length >= 3 ? sortiert : [], e => e.name, e => e.zeit, FREI ? "Abschlussprüfung" : "Großes Finale", "Teil 1: Die Epochen in die richtige Reihenfolge", "#e06d06", () => {
    const alle = []; EF.forEach(e => e.stationen.forEach(s => s.f && alle.push(s.f)));
    const fr = mische(alle).slice(0, 10).concat(mische(ep.filter(e => !e.ende.ereignis.startsWith("offen"))).slice(0, 2).map(e => ({ q:`Womit endet „${e.kurz}“?`, a:[e.ende.ereignis, ...andere(E.indexOf(e), "ende", 2)], e:e.ende.grund })));
    fragenRunde(fr, "Großes Finale", "#e06d06", 70, (richtig, ok) => {
      if (ok && !finaleGeschafft()) { if (FREI) { S.abschluss = S.abschluss || {}; S.abschluss[finaleKey()] = 1; S.xp += 50; } else { S.finale = true; S.xp += 100; } aktualisiere(); melodie([523, 659, 784, 1047, 1319]); konfetti(); }
      if (ok) return urkunde();
      zeigePanel("Großes Finale", "Noch nicht ganz", "#e06d06", `<p class="rueck falsch">${richtig} von ${fr.length} richtig. Du brauchst 70 % – blättere im Wissensbuch und versuch es nochmal!</p><div class="reihe"><button class="knopf voll" id="buch">Wissensbuch</button><button class="knopf" id="nochmal">Nochmal</button></div>`);
      $("#buch").onclick = () => wissensbuch(); $("#nochmal").onclick = finale;
    });
  });
}
function urkunde() {
  const d = new Date().toLocaleDateString("de-DE", { day:"numeric", month:"long", year:"numeric" });
  zeigePanel("Urkunde", "Zeitreise geschafft!", "#e06d06", `<div class="urkunde"><canvas data-fig="spieler" width="20" height="26" style="width:80px;height:104px;image-rendering:pixelated"></canvas>
    <h2>Urkunde</h2><p><b>Die Zeitmaschine ist repariert!</b></p><p>Hiermit wird bestätigt, dass</p><div class="name">${esc(S.name || "Zeitreisende Person")}</div>
    <p>${FREI ? `die Level „${esc(E.filter((e, i) => freigegeben(i)).map(e => e.kurz).join(", "))}“ der <b>HistoryMap</b> gemeistert hat – mit allen Wissenskarten und der Abschlussprüfung.` : `die Zeitreise der <b>HistoryMap</b> vom Urknall bis heute gemeistert hat:<br>alle ${E.length} Level, ${Object.keys(S.done).length} Wissenskarten und das große Finale.`}</p>
    <p>Fundstücke im Museum: ${Object.keys(S.funde).length} von ${E.filter(e => e.fund).length}</p><p><b>${S.xp} XP</b> · ${esc(d)}</p></div>
    <div class="reihe"><button class="knopf voll" id="druck">Drucken</button><button class="knopf" id="zu2">Zurück ins Spiel</button></div>`);
  $("#druck").onclick = () => { try { window.print(); } catch (e) {} };
  $("#zu2").onclick = schliesse;
}

function aufgabenPanel() {
  const i = Math.max(0, zoneJetzt), e = E[i], L = aufgaben(i), jetzt = aktuelleAufgabe(i), f = fokusIn(i);
  zeigePanel("Aufgaben · Level " + i, e.name, e.farbe, `
    ${f ? `<div class="kasten merke"><h3>Heute im Unterricht: Stunde ${f.nr} – ${esc(f.titel)}</h3>${esc(f.ziel || "")}<div class="reihe"><button class="knopf" id="fokusaus">Stundenmodus beenden</button></div></div>` : ""}
    <p>Erledige die Aufgaben von oben nach unten. Der gelbe Pfeil in der Spielwelt zeigt immer auf die markierte Aufgabe.</p>
    <ul class="aufgaben">${L.map((a, k) => a.kopf ? `<li style="border:0;padding-top:14px"><div><b style="color:var(--epo)">${esc(a.txt)}</b>${a.ok ? " ✓" : ""}${a.ziel ? `<br><small>Lernziel: ${esc(a.ziel)}</small>` : ""}</div></li>` : `<li class="${a === jetzt ? "jetzt" : ""} ${a.gesperrt && !a.ok ? "zu" : ""}"><span class="haken ${a.ok ? "ja" : ""}">${a.ok ? "✓" : a.gesperrt ? "🔒" : ""}</span><div style="flex:1">${esc(a.txt)}</div>${!a.ok && !a.gesperrt && (a.npc || a.tor) ? `<button class="knopf" data-a="${k}" style="min-height:38px;padding:2px 10px">Hin</button>` : ""}</li>`).join("")}</ul>
    <div class="kasten"><h3>Fortschritt</h3>Wissenskarten: ${karten(i)}/${e.stationen.length} · Prüfung: ${S.stamps[e.id] ? "bestanden ✓" : "offen"} · Gesamt: ${Object.keys(S.stamps).length}/${E.length} Level</div>
    <div class="reihe"><button class="knopf voll" id="wz">Weg zur nächsten Aufgabe</button><button class="knopf" id="buch">Wissensbuch</button></div>`);
  inhalt.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const a = L[+b.dataset.a], p = zielPunkt(a); schliesse(); if (p) laufeZu(p[0], p[1], a.npc || null); });
  $("#wz").onclick = () => { schliesse(); wegZeigen(); }; $("#buch").onclick = () => wissensbuch(i);
  const fa = $("#fokusaus"); if (fa) fa.onclick = () => { S.fokus = null; history.replaceState(null, "", location.pathname + location.search); aktualisiere(); aufgabenPanel(); };
}
function stundenStart(i, st) {
  const n = chronistVon(i), fehlt = st.stationen.filter(s => !S.done[stKey(i, E[i].stationen.indexOf(s))]).length;
  dialog(i === 0 ? "Professorin Chrona" : "Chronistin · Level " + i, n ? n.fig : "lehrerin", [`Heute im Unterricht: Stunde ${st.nr} – „${st.titel}“.`, ...(st.leitfrage ? [`Unsere Leitfrage: ${st.leitfrage}`] : []), st.ziel ? `Dein Lernziel: ${st.ziel}` : "Sprich mit allen Menschen dieser Stunde.", `Besuche ${st.stationen.length} Person${st.stationen.length === 1 ? "" : "en"} und hol dir ihre Wissenskarten. ${fehlt < st.stationen.length ? `Dir fehlen noch ${fehlt}.` : ""} Der gelbe Pfeil zeigt dir den Weg!`],
    [["Los geht's", () => { if (!S.chronik[E[i].id]) zentrale(i); else wegZeigen(); }], ["Später", null]]);
}
/* ---------- Mein Zeitstrahl: jede Wissenskarte selbst einordnen ---------- */
function jahrVon(z) {
  if (!z) return null; z = String(z);
  if (/^\s*(heute|seit heute)/i.test(z)) return 2025;
  let m = z.match(/(\d+(?:,\d+)?)\s*Mrd/); if (m) return -parseFloat(m[1].replace(",", ".")) * 1e9;
  m = z.match(/(\d+(?:,\d+)?)\s*Mio/); if (m) return -parseFloat(m[1].replace(",", ".")) * 1e6;
  m = z.match(/vor\s+(?:ca\.\s*)?(\d{1,3}(?:\.\d{3})+|\d+)/); if (m) return 2000 - parseInt(m[1].replace(/\./g, ""), 10);
  m = z.match(/(\d+)\.\s*(Jh|Jahrhundert)/); if (m) { const c = parseInt(m[1], 10), v = /v\.\s*Chr/.test(z); return v ? -c * 100 + 50 : (c - 1) * 100 + 50; }
  const iV = z.search(/v\.\s*Chr/), iN = z.search(/n\.\s*Chr/), re = /(\d{1,3}(?:\.\d{3})+|\d+)(\.)?/g; let r;
  while ((r = re.exec(z))) { const roh = r[1], tag = r[2] && !/\d/.test(z[r.index + r[0].length] || "") && roh.length <= 2;
    if (tag) continue; const zahl = parseInt(roh.replace(/\./g, ""), 10), chr = /^\s*(v|n)\.\s*Chr/.test(z.slice(r.index + roh.length));
    if (roh.length < 3 && !chr && iV < 0 && iN < 0) continue;
    const neg = iV >= 0 && (iN < 0 || r.index < iV); return neg ? -zahl : zahl; }
  if (/heute/i.test(z)) return 2025; return null;
}
const zsJahr = k => { const [id, ...t] = k.split(":"), e = E.find(x => x.id === id), s = e && e.stationen.find(x => x.t === t.join(":")); return s ? jahrVon(s.z) : null; };
const zsInfo = k => { const [id, ...t] = k.split(":"), ei = E.findIndex(x => x.id === id), s = ei >= 0 && E[ei].stationen.find(x => x.t === t.join(":")); return s ? { ei, s, e:E[ei], j:jahrVon(s.z) } : null; };
const zsOffen = () => Object.keys(S.done).filter(k => !S.zs.includes(k) && zsJahr(k) !== null);
function zsEinordnen(k, box, danach) {
  const inf = zsInfo(k); if (!inf || inf.j === null || S.zs.includes(k)) { danach && danach(); return; }
  const liste = S.zs.map(x => ({ k:x, i:zsInfo(x) })).filter(x => x.i).sort((a, b) => a.i.j - b.i.j);
  let versuch = 0;
  const male = () => {
    box.innerHTML = `<div class="kasten zs-einordnen"><h3>📍 In deinen Zeitstrahl einordnen</h3><p style="margin:0 0 8px">Wohin gehört <b>„${esc(inf.s.t)}“</b>? Tippe auf die richtige Lücke.${liste.length ? "" : " (Es ist deine erste Karte.)"}</p>
      <div class="zs-mini">${liste.length ? "" : `<button class="zs-luecke" data-p="0">hier einordnen</button>`}${liste.map((x, p) => `${p === 0 ? `<button class="zs-luecke" data-p="0">⬆ früher als alles hier</button>` : ""}<div class="zs-eintrag" style="--epo:${x.i.e.farbe}"><span>${esc(x.i.s.z)}</span>${esc(x.i.s.t)}</div><button class="zs-luecke" data-p="${p + 1}">${p === liste.length - 1 ? "⬇ später als alles hier" : "⬌ hier dazwischen"}</button>`).join("")}</div>
      <p class="rueck" id="zs-r" aria-live="polite"></p><div class="reihe"><button class="knopf" id="zs-spaeter" style="min-height:38px">Später einordnen</button></div></div>`;
    const mini = box.querySelector(".zs-mini"); if (liste.length > 6) { const gl = liste.findIndex(x => x.i.ei === inf.ei); const el = gl >= 0 ? mini.querySelectorAll(".zs-eintrag")[gl] : null; if (el) mini.scrollTop = Math.max(0, el.offsetTop - mini.offsetTop - 60); }
    box.querySelectorAll(".zs-luecke").forEach(b => b.onclick = () => {
      const p = +b.dataset.p, vor = liste[p - 1], nach = liste[p], ok = (!vor || vor.i.j <= inf.j) && (!nach || inf.j <= nach.i.j);
      if (ok) { S.zs.push(k); if (!versuch && !gedenkt(inf.ei, inf.s)) S.xp += 3; aktualisiere(); ton(880, .06);
        box.innerHTML = `<div class="kasten ergebnis"><b>Richtig eingeordnet!</b> ${!versuch && !gedenkt(inf.ei, inf.s) ? "(+3 XP)" : ""} „${esc(inf.s.t)}“ (${esc(inf.s.z)}) steht jetzt in deinem Zeitstrahl. <button class="knopf" id="zs-zeig" style="min-height:34px;margin-left:6px">Zeitstrahl ansehen</button></div>`;
        $("#zs-zeig").onclick = () => zeitstrahlAnsicht(); danach && danach(); }
      else { versuch++; ton(160, .15, "sawtooth"); b.classList.add("falsch", "wackel"); setTimeout(() => b.classList.remove("falsch", "wackel"), 500);
        const r = $("#zs-r"); r.className = "rueck falsch"; r.textContent = vor && vor.i.j > inf.j ? `Zu spät – „${inf.s.t}“ (${inf.s.z}) liegt vor „${vor.i.s.t}“.` : `Zu früh – „${inf.s.t}“ (${inf.s.z}) liegt nach „${nach.i.s.t}“.`; }
    });
    $("#zs-spaeter").onclick = () => { box.innerHTML = `<p class="hilfe-klein">Du kannst die Karte später unter ☰ → „Mein Zeitstrahl“ einordnen.</p>`; danach && danach(); };
  };
  male();
}
function zeitstrahlAnsicht() {
  const liste = S.zs.map(k => ({ k, i:zsInfo(k) })).filter(x => x.i).sort((a, b) => a.i.j - b.i.j), offen = zsOffen();
  let alt = -1;
  zeigePanel("Mein Zeitstrahl", `${liste.length} Karten eingeordnet${offen.length ? ` · ${offen.length} warten` : ""}`, "#e06d06", `
    <p>Hier steht alles, was du gelernt hast – in der richtigen zeitlichen Reihenfolge. Achtung: Der Zeitstrahl ist nicht maßstabsgetreu, sonst wäre die Menschheitsgeschichte nur ein Strich am Ende!</p>
    ${offen.length ? `<div class="kasten merke"><h3>Noch einzuordnen (${offen.length})</h3><div class="reihe" style="margin-top:4px">${offen.slice(0, 12).map(k => `<button class="knopf" data-zsk="${esc(k)}" style="min-height:36px;padding:2px 10px;font-size:14px">${esc(zsInfo(k).s.t)}</button>`).join("")}</div><div id="zs-box"></div></div>` : ""}
    <div class="zs-gross">${liste.length ? liste.map(x => { const kopf = x.i.ei !== alt ? `<div class="zs-epoche" style="--epo:${x.i.e.farbe}">Level ${x.i.ei}: ${esc(x.i.e.name)}</div>` : ""; alt = x.i.ei; return kopf + `<div class="zs-punkt" style="--epo:${x.i.e.farbe}"><span>${esc(x.i.s.z)}</span><b>${esc(x.i.s.t)}</b><small>${esc(wissen(x.i.s))}</small></div>`; }).join("") : "<p>Noch leer – sammle Wissenskarten und ordne sie ein!</p>"}</div>
    <div class="reihe"><button class="knopf voll" id="zu2">Zurück ins Spiel</button></div>`);
  inhalt.querySelectorAll("[data-zsk]").forEach(b => b.onclick = () => zsEinordnen(b.dataset.zsk, $("#zs-box"), () => setTimeout(zeitstrahlAnsicht, 1400)));
  $("#zu2").onclick = schliesse;
}

/* ---------- Leitfrage: Vermutung am Anfang, Antwort am Ende, Heftseite ---------- */
const lfKey = (i, st) => E[i].id + "-" + st.nr;
function leitfrageStart(i, st, danach) {
  const e = E[i], key = lfKey(i, st);
  zeigePanel(`Stunde ${st.nr}: ${st.titel}`, `Level ${i} · ${e.name}`, e.farbe, `
    <div class="leitfrage"><small>Leitfrage der Stunde</small><b>${esc(st.leitfrage)}</b></div>
    ${st.ziel ? `<p><b>Dein Lernziel:</b> ${esc(st.ziel)}</p>` : ""}
    <label for="lf-verm"><b>Was vermutest du?</b> <small>(Schreib kurz deine Idee auf – es gibt kein Falsch. Am Ende prüfst du, ob du recht hattest.)</small></label>
    <textarea id="lf-verm" rows="3" class="feld">${esc(S.notizen["vermutung-" + key] || "")}</textarea>
    <label for="lf-frage" style="display:block;margin-top:12px"><b>Welche Frage hast du selbst zu diesem Thema?</b> <small>(freiwillig)</small></label>
    <input id="lf-frage" class="feld" value="${esc(S.notizen["frage-" + key] || "")}" placeholder="Ich möchte wissen, …">
    <div class="reihe"><button class="knopf voll" id="lf-los">Los geht's</button></div>`);
  $("#lf-los").onclick = () => {
    const v = $("#lf-verm").value.trim(), f = $("#lf-frage").value.trim();
    if (v) S.notizen["vermutung-" + key] = v.slice(0, 800); if (f) S.notizen["frage-" + key] = f.slice(0, 300);
    S.lfStart[key] = 1; speichern(); danach ? danach() : schliesse();
  };
}
function stundeGeschafft(i, st) {
  const e = E[i], key = lfKey(i, st), verm = S.notizen["vermutung-" + key], frage = S.notizen["frage-" + key], antw = S.notizen["antwort-" + key];
  zeigePanel(`Stunde ${st.nr} geschafft!`, `Level ${i} · ${e.name}`, e.farbe, `
    ${st.leitfrage ? `<div class="leitfrage"><small>Leitfrage der Stunde</small><b>${esc(st.leitfrage)}</b></div>
    ${verm ? `<div class="kasten"><h3>Deine Vermutung am Anfang</h3>${esc(verm)}</div>` : ""}
    <label for="lf-antw"><b>Beantworte jetzt die Leitfrage in eigenen Worten.</b> <small>(mindestens ${S.niveau === "G" ? "zwei Sätze" : S.niveau === "E" ? "vier Sätze mit Begründung" : "drei Sätze"}; nutze deine Wissenskarten unten)</small></label>
    <textarea id="lf-antw" rows="6" class="feld">${esc(antw || "")}</textarea>
    ${verm ? `<p style="margin:6px 0"><b>Vergleiche:</b> Was hattest du richtig vermutet? Was hat dich überrascht?</p>` : ""}
    <p id="lf-r" class="rueck" aria-live="polite"></p>
    <div class="reihe"><button class="knopf voll" id="lf-ok">Antwort speichern</button><button class="knopf" id="heft">Heftseite drucken</button></div>` : `<div class="kasten merke"><h3>Lernziel</h3>${esc(st.ziel || st.titel)}</div>`}
    ${frage ? `<div class="kasten"><h3>Deine eigene Frage</h3>${esc(frage)}<p style="margin:6px 0 0;font-size:14px">Wurde sie beantwortet? Wenn nicht: Frag in der Klasse nach oder recherchiere.</p></div>` : ""}
    <h3>Deine Wissenskarten aus dieser Stunde</h3><div class="wkarten">${st.stationen.map(s => `<div class="wkarte" style="--epo:${e.farbe}"><b>${esc(s.t)}</b>${esc(wissen(s))}</div>`).join("")}</div>
    <div class="reihe"><button class="knopf ${st.leitfrage ? "" : "voll"}" id="wz">Weiter</button><button class="knopf" id="buch">Wissensbuch</button></div>`);
  const weiter = () => { if (S.fokus && S.fokus.id === e.id && S.fokus.nr === st.nr) { S.fokus = null; history.replaceState(null, "", location.pathname + location.search); aktualisiere(); } schliesse(); wegZeigen(); };
  $("#wz").onclick = weiter; $("#buch").onclick = () => wissensbuch(i);
  const h = $("#heft"); if (h) h.onclick = () => { const v = $("#lf-antw").value.trim(); if (v) { S.notizen["antwort-" + key] = v.slice(0, 2000); speichern(); } heftseite(i, st); };
  const ok = $("#lf-ok"); if (ok) ok.onclick = () => {
    const v = $("#lf-antw").value.trim(), n = v.split(/[.!?]+/).filter(x => x.trim().length > 4).length, min = S.niveau === "G" ? 2 : S.niveau === "E" ? 4 : 3;
    if (n < min || v.length < min * 25) { $("#lf-r").className = "rueck falsch"; $("#lf-r").textContent = `Schreibe bitte mindestens ${min} ganze Sätze.`; return; }
    const neu = !S.notizen["antwort-" + key]; S.notizen["antwort-" + key] = v.slice(0, 2000); if (neu && !e.gedenken) S.xp += 10; aktualisiere();
    $("#lf-r").className = "rueck ok"; $("#lf-r").textContent = neu && !e.gedenken ? "Gespeichert! (+10 XP) Deine Antwort steht im Wissensbuch und im Lernnachweis." : "Gespeichert.";
  };
}
function heftseite(i, st) {
  const e = E[i], key = lfKey(i, st), d = new Date().toLocaleDateString("de-DE"), begr = [];
  st.stationen.forEach(s => (s.begriffe || []).forEach(b => begr.push(b)));
  zeigePanel("Heftseite", `Stunde ${st.nr} · ${e.kurz}`, e.farbe, `<div class="heftseite">
    <div class="hs-kopf"><span>${esc(S.name || "Name: ______________")}</span><span>${esc(d)}</span></div>
    <h2>${esc(st.titel)}</h2><p class="hs-epoche">${esc(e.name)} · ${esc(e.zeit)}</p>
    ${st.leitfrage ? `<p class="hs-lf"><b>Leitfrage:</b> ${esc(st.leitfrage)}</p>` : ""}
    ${S.notizen["vermutung-" + key] ? `<p><b>Meine Vermutung:</b> ${esc(S.notizen["vermutung-" + key])}</p>` : ""}
    <h3>Das Wichtigste</h3><ul>${st.stationen.map(s => `<li><b>${esc(s.t)}${s.z ? ` (${esc(s.z)})` : ""}:</b> ${esc(wissen(s))}</li>`).join("")}</ul>
    ${begr.length ? `<h3>Fachbegriffe</h3><dl>${begr.map(b => `<dt>${esc(b[0])}</dt><dd>${esc(b[1])}</dd>`).join("")}</dl>` : ""}
    <h3>Meine Antwort auf die Leitfrage</h3><p class="hs-antwort">${esc(S.notizen["antwort-" + key] || "") || "<span class='linien'></span>"}</p>
    ${S.notizen[e.id + "-" + st.nr] ? `<h3>Meine Notizen</h3><p>${esc(S.notizen[e.id + "-" + st.nr])}</p>` : ""}
  </div><div class="reihe"><button class="knopf voll" id="druck">Drucken</button><button class="knopf" id="zu2">Zurück</button></div>`);
  $("#druck").onclick = () => { try { window.print(); } catch (err) {} }; $("#zu2").onclick = () => stundeGeschafft(i, st);
}
$("#b-aufg").onclick = aufgabenPanel;

const nrVon = (i, k) => { let n = 0; for (let j = 0; j < i; j++) n += E[j].stationen.length; return n + k + 1; };
function wissensbuch(nur) {
  const einzeln = typeof nur === "number", liste = E.map((e, i) => ({ e, i })).filter(o => !einzeln || o.i === nur);
  zeigePanel("Wissensbuch", `${Object.keys(S.done).length} von ${totalSt} Wissenskarten`, "#16804c",
    `<p>Hier sammelst du alles, was du gelernt hast – Level für Level. Lies vor jeder Prüfung noch einmal die Karten des Levels.</p>
    ${einzeln ? `<button class="knopf" id="alle">Alle Level anzeigen</button>` : ""}
    ${liste.map(({ e, i }) => {
      if (!levelOffen(i)) return `<h3 style="color:#8a94a3">Level ${i}: ${esc(e.kurz)} – 🔒 noch verschlossen</h3>`;
      const n = karten(i);
      return `<h3 style="margin-top:22px">Level ${i}: ${esc(e.name)} <small style="font-weight:400">(${n}/${e.stationen.length}${S.stamps[e.id] ? " · Stempel ✓" : ""})</small></h3>
        ${S.chronik[e.id] ? `<p style="font-size:14px"><b>Beginn:</b> ${esc(e.beginn.ereignis)} · <b>Ende:</b> ${esc(e.ende.ereignis)}</p>` : ""}
        ${e.stunden.map(st => `<p style="margin:12px 0 0"><b>Stunde ${st.nr}: ${esc(st.titel)}</b>${st.ziel ? `<br><small>Lernziel: ${esc(st.ziel)}</small>` : ""}</p>
        ${st.leitfrage ? `<p class="notiz-zeige" style="border-color:var(--lo-orange)"><b>Leitfrage:</b> ${esc(st.leitfrage)}${S.notizen["antwort-" + e.id + "-" + st.nr] ? `<br><b>Meine Antwort:</b> ${esc(S.notizen["antwort-" + e.id + "-" + st.nr])}` : ""}</p>` : ""}${S.notizen[e.id + "-" + st.nr] ? `<p class="notiz-zeige"><b>Meine Notiz:</b> ${esc(S.notizen[e.id + "-" + st.nr])}</p>` : ""}<div class="wkarten">${st.stationen.map(s => { const k = e.stationen.indexOf(s); return S.done[stKey(i, k)] ? `<div class="wkarte sammel" style="--epo:${e.farbe}"><div class="sk-kopf"><span>Nr. ${nrVon(i, k)}</span><span>${esc(s.z || e.zeit || "")}</span></div><canvas class="sk-bild" data-sp="${i}:${k}" width="48" height="48"></canvas><b>${esc(s.t)}</b>${esc(wissen(s))}<div class="sk-fuss">${S.aufg[stKey(i, k)] ? "★" : "☆"} Aufgabe${s.bild ? " · 🖼️ Bildquelle" : ""}</div><button class="knopf" data-l="${i}:${k}" style="min-height:34px;padding:0 10px;margin-top:8px;font-size:13px">ganz lesen</button></div>` : `<div class="wkarte leer sammel"><div class="sk-kopf"><span>Nr. ${nrVon(i, k)}</span><span>?</span></div><div class="sk-bild sk-leer">?</div><b>Station ${k + 1}: ???</b>Sprich mit ${esc(s.rolle || "der Person")}, um diese Karte zu bekommen.</div>`; }).join("")}</div>`).join("")}`;
    }).join("")}`);
  inhalt.querySelectorAll("canvas[data-sp]").forEach(cv => { const [i, k] = cv.dataset.sp.split(":").map(Number), ep = E[i], z = Z[i], c = cv.getContext("2d");
    c.fillStyle = "#1a2236"; c.fillRect(0, 0, 48, 48); let stil = schauplatz(ep, ep.stationen[k], z ? z.w.haus : "fachwerk", z && z.w.hausmix, k); try { (G.HAUS[stil] || G.HAUS.fachwerk)(c, 0, 2, ep.farbe); } catch (er) {} });
  inhalt.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { const [i, k] = b.dataset.l.split(":").map(Number); station(i, k); });
  const a = $("#alle"); if (a) a.onclick = () => wissensbuch();
}
$("#b-buch").onclick = () => wissensbuch();

function zeitpass() {
  zeigePanel("Zeitpass" + (S.name ? " von " + S.name : ""), Object.keys(S.stamps).length + " von " + E.length + " Stempeln", "#1d5bd8",
    `<div class="sprecher"><canvas data-fig="spieler" width="20" height="26"></canvas><div><b>${esc(S.name || "Zeitreisende Person")}</b>Wissenskarten: ${Object.keys(S.done).length} von ${totalSt} · XP: ${S.xp}</div></div>
    ${FREI ? `<div class="kasten"><b>Von deiner Lehrkraft freigegeben:</b> ${esc(freigabeText())}${FREI.modus === "offen" ? " (alle sofort spielbar)" : " (nacheinander)"}</div>` : ""}
    ${finaleGeschafft() ? `<div class="kasten ergebnis"><b>Du hast die Zeitreise geschafft!</b> <button class="knopf" id="urk" style="margin-left:8px">Urkunde zeigen</button></div>` : ""}
    <div class="paesse">${E.map((e, i) => !freigegeben(i) ? "" : `<button class="pass ${S.stamps[e.id] ? "hat" : ""}" style="--epo:${e.farbe}" data-z="${i}" ${levelOffen(i) ? "" : "disabled"}><div class="rund">${S.stamps[e.id] ? "✓" : levelOffen(i) ? i : "🔒"}</div>Level ${i}<br>${esc(e.kurz)}</button>`).join("")}</div>
    <h3 style="margin-top:20px">Lesestufe</h3><p style="margin:4px 0 8px;font-size:14px">Einfach: kurze Texte in einfacher Sprache · Normal: ganzer Text · Experte: alles mit Vertiefung offen.</p>${niveauKnoepfe("nvpass")}
    <div class="reihe" style="margin-top:24px"><button class="knopf voll" id="sichern">Spielstand sichern / laden</button><button class="knopf" id="ln">Lernnachweis</button><button class="knopf" id="neu">Figur &amp; Name ändern</button><button class="knopf" id="reset">Fortschritt zurücksetzen (Lehrkraft)</button></div><p id="resetfrage"></p>`);
  inhalt.querySelectorAll(".pass").forEach(b => b.onclick = () => { schliesse(); reise(+b.dataset.z); });
  $("#neu").onclick = () => { schliesse(); startDialog(false); };
  const u = $("#urk"); if (u) u.onclick = urkunde;
  niveauBinden("nvpass", zeitpass);
  $("#sichern").onclick = spielstandPanel; $("#ln").onclick = () => lernnachweis(S, false);
  $("#reset").onclick = () => mitPin(() => { zeitpass(); resetFrage(); });
  const resetFrage = () => {
    $("#resetfrage").innerHTML = `<b>Wirklich alles löschen?</b> <button class="knopf" id="resetja" style="color:var(--lo-rot)">Ja, löschen</button>`;
    $("#resetja").onclick = () => { Object.assign(S, { xp:0, done:{}, stamps:{}, tore:{}, gesehen:{}, chronik:{}, finale:false, offen:{}, fokus:null, stundeOk:{}, ergebnis:{}, notizen:{}, urteile:{}, aufg:{}, funde:{}, spiele:{}, lfStart:{}, zs:[], abschluss:{} }); aktualisiere(); reise(0); zeitpass(); };
  };
}
$("#b-pass").onclick = zeitpass;
$("#b-stand").onclick = () => spielstandPanel();
$("#b-zm").onclick = () => zeitmaschine();
$("#b-zs").onclick = () => zeitstrahlAnsicht();
$("#b-gt").onclick = () => gedaechtnis();

function steuerungHTML() {
  return `<div class="steuer">
    <div class="kasten"><h3>Am Computer</h3><div class="tasten"><span></span><span>↑</span><span></span><span>←</span><span>↓</span><span>→</span></div><br>Laufen mit den <b>Pfeiltasten</b> oder <b>W A S D</b>, rennen mit <b>Umschalt</b>.<br>Sprechen mit <b>E</b>, <b>Leertaste</b> oder <b>Enter</b>.<br>Oder einfach auf den Weg oder eine Person <b>klicken</b>.<br><small>M = Karte · B = Wissensbuch · Q = Weg zeigen · H = Hilfe</small></div>
    <div class="kasten"><h3>Am Handy / Tablet</h3><b>Tippe</b> auf eine Stelle auf dem Weg – deine Figur läuft selbst hin.<br><b>Tippe auf eine Person</b>, um hinzulaufen und mit ihr zu sprechen.<br>Stehst du schon daneben, geht auch der blaue <b>A-Knopf</b> unten rechts.<br>Menü: <b>☰</b> oben rechts.</div>
  </div>`;
}
function hilfe() {
  zeigePanel("Hilfe & Steuerung", "So spielst und lernst du", "#1d5bd8", `
    <h3>Steuerung</h3>${steuerungHTML()}
    <h3 style="margin-top:18px">So funktioniert ein Level</h3>
    <ul class="aufgaben">
      <li><span class="haken ja">1</span><div><b>Chronistin fragen.</b> Am Wahrzeichen in der Mitte erfährst du, warum die Epoche beginnt und endet.</div></li>
      <li><span class="haken ja">2</span><div><b>Menschen besuchen.</b> An den Häusern mit Nummernschild warten Menschen der Zeit. Hör zu, lies und beantworte ihre Frage – dann bekommst du eine <b>Wissenskarte</b>.</div></li>
      <li><span class="haken ja">3</span><div><b>Prüfung ablegen.</b> Mit allen Karten geht es zurück zur Chronistin: Zeitstrahl ordnen und Fragen beantworten (80 %).</div></li>
      <li><span class="haken ja">4</span><div><b>Zeittor öffnen.</b> Nach der Prüfung öffnet sich das Tor zum nächsten Level. Nach dem letzten Level wartet das große Finale mit Urkunde.</div></li>
    </ul>
    <div class="kasten merke"><h3>Nie verlaufen</h3>Oben links steht immer deine <b>Aufgabe</b>. Der <b>gelbe Pfeil</b> zeigt dir die Richtung. Mit <b>„Weg zeigen“</b> läuft deine Figur automatisch zum Ziel. Du kannst nur auf Wegen, Straßen und Plätzen laufen.</div>
    <div class="kasten"><h3>Farben</h3><b style="color:var(--lo-blau)">Blau</b> = das bedienst du · <b style="color:var(--lo-orange)">Orange</b> = Fortschritt und Ergebnis · <b style="color:var(--lo-gruen)">Grün</b> = richtig · <b style="color:var(--lo-rot)">Rot</b> = noch nicht richtig · Gelb = Merke und Ziel</div>
    <div class="reihe"><button class="knopf" id="intro">Einführung noch einmal ansehen</button></div>`);
  $("#intro").onclick = () => { schliesse(); einfuehrung(); };
}
$("#b-hilfe").onclick = hilfe;

function lehrkraefte() {
  const basis = location.href.split("#")[0];
  zeigePanel("Für Lehrkräfte", "Unterricht planen, Stunden ergänzen", "#17212e", `
    <div class="kasten merke"><h3>Stunden-Baukasten</h3>Neue Unterrichtsstunde zusammenstellen: Lernziel, Personen, Texte, Merksätze und Quizfragen eintragen, sofort im Spiel testen und als Datei übernehmen – ohne Programmieren.<div class="reihe"><button class="knopf voll" id="bk">Baukasten öffnen</button></div></div>
    <div class="kasten"><h3>Lernstand einer Schülerin / eines Schülers ansehen</h3>Lassen Sie sich den Spielstand-Code geben (Zeitpass → „Spielstand sichern“) und fügen Sie ihn hier ein. Es wird nur angezeigt, nichts verändert.
      <textarea id="lk-code" rows="3" placeholder="Spielstand-Code" style="width:100%;font:13px/1.4 monospace;padding:8px;margin-top:8px;border:0;box-shadow:0 0 0 2px var(--lo-blau)"></textarea><p id="lk-fehler" class="rueck falsch"></p><div class="reihe"><button class="knopf voll" id="lk-zeig">Lernstand anzeigen</button></div></div>
    <h3>Stunden-Links für den Unterricht</h3>
    <p>Teilen Sie den Link einer Stunde (z. B. im Kursraum oder als QR-Code). Die Schülerinnen und Schüler landen direkt in diesem Level, sehen das Lernziel und genau die Aufgaben dieser Stunde. Das Level wird dafür auf ihrem Gerät freigeschaltet.</p>
    <div style="overflow-x:auto"><table><thead><tr><th>Level</th><th>Stunde</th><th>Link</th></tr></thead><tbody>
    ${E.map((e, i) => e.stunden.map((st, k) => `<tr><td>${k ? "" : `${i} ${esc(e.kurz)}`}</td><td>${st.nr}. ${esc(st.titel)}${st.entwurf ? ' <span class="tag">Entwurf</span>' : ""}<br><small>${esc(st.ziel || "")}</small><br><small>${st.stationen.length} Station${st.stationen.length === 1 ? "" : "en"}</small></td><td style="white-space:nowrap"><button class="knopf" data-link="${e.id}-${st.nr}" style="min-height:36px;padding:0 10px">Link kopieren</button> <button class="knopf" data-test="${e.id}-${st.nr}" style="min-height:36px;padding:0 10px">Testen</button></td></tr>`).join("")).join("")}
    </tbody></table></div><p id="link-info" class="rueck ok" aria-live="polite"></p>
    <div class="kasten" id="fg-box"><h3>Level freigeben (Klassen-Link)</h3>
      <p style="margin-top:0">Wählen Sie, welche Level Ihre Klasse spielen darf. Alle anderen Level sind dann ausgeblendet. Schüler öffnen einmal den erzeugten Link – das Gerät merkt sich die Freigabe.</p>
      <p style="margin:4px 0"><b>Aktuell auf diesem Gerät:</b> ${FREI ? esc(freigabeText()) + (FREI.modus === "offen" ? " · alle sofort offen" : " · nacheinander") : "alle Level (keine Einschränkung)"}</p>
      <div class="reihe" style="margin:8px 0">${[["Klasse 7", [0, 1, 2, 3, 4, 5, 6, 7, 8]], ["Klasse 8", [9, 10, 11]], ["Klasse 9", [12, 13, 14]], ["Klasse 10", [15, 16]], ["Alle", E.map((e, i) => i)]].map(([n, l]) => `<button class="knopf" data-fgv="${l.join(",")}" style="min-height:38px;padding:2px 12px">${n}</button>`).join("")}</div>
      <div class="fg-liste">${E.map((e, i) => `<label><input type="checkbox" data-fg="${i}" ${freigegeben(i) && FREI ? "checked" : ""}> <b>${i}</b> ${esc(e.kurz)} <small>(${esc(e.zeit)})</small></label>`).join("")}</div>
      <p style="margin:10px 0 4px"><b>Reihenfolge</b></p>
      <label style="display:block"><input type="radio" name="fgm" value="reihe" ${!FREI || FREI.modus !== "offen" ? "checked" : ""}> nacheinander – die Prüfung eines Levels öffnet das nächste</label>
      <label style="display:block"><input type="radio" name="fgm" value="offen" ${FREI && FREI.modus === "offen" ? "checked" : ""}> alle freigegebenen Level sofort spielbar</label>
      <div class="reihe"><button class="knopf voll" id="fg-link">Link erzeugen</button><button class="knopf" id="fg-hier">Auf diesem Gerät anwenden</button>${FREI ? `<button class="knopf" id="fg-weg">Freigabe aufheben</button>` : ""}</div>
      <div id="fg-aus"></div>
      <p style="font-size:13px;margin:8px 0 0">Klassen-Vorschläge nach der Gliederung Ihrer Unterrichtsordner (Kl. 7: Steinzeit bis Rom, Kl. 8: Mittelalter bis Revolutionen …) – jederzeit anpassbar. Für alle Geräte gleichzeitig: <code>freigabe</code> in <b>inhalte/einstellungen.js</b>.</p></div>
    <div class="kasten"><h3>Alle Level freischalten</h3>Normalerweise öffnet sich ein Level erst, wenn das vorige geschafft ist. Zum Vorführen können Sie alle Level freischalten (nur auf diesem Gerät).<div class="reihe"><button class="knopf ${S.frei ? "" : "voll"}" id="frei">${S.frei ? "Sperren wieder aktivieren" : "Alle Level freischalten"}</button></div></div>
    <div class="kasten"><h3>PIN ändern</h3>Neuen PIN eingeben – Sie erhalten eine Zeile für die Datei <b>inhalte/einstellungen.js</b>.<input id="neupin" type="password" inputmode="numeric" autocomplete="off" style="width:100%;font:inherit;font-size:16px;min-height:44px;padding:6px 10px;border:0;box-shadow:0 0 0 2px var(--lo-blau);margin:8px 0"><div class="reihe"><button class="knopf" id="pinneu">Zeile erzeugen</button></div><pre id="pinzeile" hidden></pre></div>
    <div class="kasten"><h3>Abmelden</h3>Den Lehrkräfte-Bereich wieder sperren (z. B. bevor Schüler das Gerät nutzen).<div class="reihe"><button class="knopf" id="abmelden">Abmelden</button></div></div>
    <h3>So sind die Inhalte aufgebaut</h3>
    <div class="kasten"><h3>Didaktische Bausteine</h3><ul style="margin:0;padding-left:20px">
      <li><b>Lesestufen</b> Einfach / Normal / Experte (G/M/E) und <b>Vorlesen</b> – Schüler wählen selbst, auch im Zeitpass.</li>
      <li><b>Aufgabenformate</b> vor der Quizfrage: Zuordnen, Ursache-Folge, Reihenfolge, Lückentext, Quellenarbeit, Perspektive mit Urteil, Nachdenken. Urteile und Notizen erscheinen im Lernnachweis – gut als Gesprächsanlass im Plenum.</li>
      <li><b>Gegen Raten:</b> 4 Sekunden Sperre nach Fehlversuch, mehr XP beim ersten Versuch.</li>
      <li><b>Gedenk-Modus</b> in Level 14 und bei „Imperialismus“: keine Punkte, Reflexionsfrage, Gedenkorte in BW.</li>
      <li><b>Rahmengeschichte</b> (Zeitmaschine, Fundstücke als Sachquellen) und <b>Bonus-Minispiele</b> beim Spielmeister.</li></ul></div>
    <p>Level (Epoche) → Stunden (mit Lernziel) → Stationen (Person, Text, einfache Sprache, „Genauer hingeschaut“, Merksatz = Wissenskarte, Aufgabe, Quizfrage). Alle Inhalte liegen im Ordner <b>inhalte/</b>: eine Datei pro Epoche, zusätzliche Stunden als eigene Dateien in <b>inhalte/stunden/</b>. Welche Dateien geladen werden, steht in <b>inhalte/liste.js</b>. Pro Level ist Platz für bis zu 34 Stationen.</p>
    <h3>Bezug zum Bildungsplan (Sek I Geschichte BW 2016)</h3>
    <div style="overflow-x:auto"><table><thead><tr><th>Level</th><th>Epoche</th><th>BP</th><th>Stunden</th><th>Stationen</th></tr></thead><tbody>${E.map((e, i) => `<tr><td>${i}</td><td>${esc(e.name)}</td><td>${esc(e.bp)}</td><td>${e.stunden.length}</td><td>${e.stationen.length}</td></tr>`).join("")}</tbody></table></div>
    ${LADEFEHLER.length ? `<div class="kasten" style="border-left:8px solid var(--lo-rot)"><h3>Ladefehler</h3>${LADEFEHLER.map(esc).join("<br>")}</div>` : ""}
    <p style="margin-top:12px;font-size:14px">Der Fortschritt bleibt nur im Browser des jeweiligen Geräts, es werden keine Daten verschickt. Zum Gerätewechsel oder zur Abgabe dient der Spielstand-Code.</p>`);
  $("#bk").onclick = () => baukasten();
  $("#lk-zeig").onclick = () => { try { lernnachweis(ausCode($("#lk-code").value), true); } catch (e) { $("#lk-fehler").textContent = "Dieser Code ist ungültig."; } };
  $("#pinneu").onclick = () => { const p = $("#neupin").value.trim(); if (p.length < 4) { toast("Der PIN braucht mindestens 4 Zeichen."); return; } const z = $("#pinzeile"); z.hidden = false; z.textContent = `  pin: "${pinHash(p)}",`; };
  $("#abmelden").onclick = () => { try { sessionStorage.removeItem("hm-lk"); } catch (e) {} schliesse(); toast("Lehrkräfte-Bereich gesperrt."); };
  inhalt.querySelectorAll("[data-link]").forEach(b => b.onclick = async () => { const url = basis + "#" + b.dataset.link; try { await navigator.clipboard.writeText(url); $("#link-info").textContent = "Kopiert: " + url; } catch (e) { $("#link-info").textContent = "Link: " + url; } });
  inhalt.querySelectorAll("[data-test]").forEach(b => b.onclick = () => { schliesse(); location.hash = b.dataset.test; });
  const fgWahl = () => { const l = [...inhalt.querySelectorAll("[data-fg]:checked")].map(x => +x.dataset.fg), m = (inhalt.querySelector('[name="fgm"]:checked') || {}).value || "reihe"; return { l, m }; };
  inhalt.querySelectorAll("[data-fgv]").forEach(b => b.onclick = () => { const l = b.dataset.fgv.split(",").map(Number); inhalt.querySelectorAll("[data-fg]").forEach(x => x.checked = l.includes(+x.dataset.fg)); });
  $("#fg-link").onclick = () => { const { l, m } = fgWahl(); if (!l.length) { toast("Bitte mindestens ein Level auswählen."); return; }
    const alle = l.length === E.length, url = location.origin + location.pathname + (alle ? "?level=alle" : `?level=${l.join(",")}&modus=${m}`);
    $("#fg-aus").innerHTML = `<pre id="fg-url" style="white-space:pre-wrap;word-break:break-all">${esc(url)}</pre><div class="reihe"><button class="knopf voll" id="fg-kopie">Link kopieren</button></div><p style="font-size:13px">${alle ? "Dieser Link hebt eine Freigabe wieder auf." : "Tipp: Link in Moodle, Teams oder als QR-Code an die Klasse geben."}</p>`;
    $("#fg-kopie").onclick = async () => { try { await navigator.clipboard.writeText(url); toast("Link kopiert."); } catch (e) { toast("Bitte den Link markieren und kopieren."); } }; };
  $("#fg-hier").onclick = () => { const { l, m } = fgWahl(); try { if (!l.length || l.length === E.length) localStorage.removeItem(FR_KEY); else localStorage.setItem(FR_KEY, JSON.stringify({ level:l, modus:m })); } catch (e) {} location.reload(); };
  const fw = $("#fg-weg"); if (fw) fw.onclick = () => { try { localStorage.removeItem(FR_KEY); } catch (e) {} location.reload(); };
  $("#frei").onclick = () => { S.frei = !S.frei; aktualisiere(); lehrkraefte(); toast(S.frei ? "Alle Level sind freigeschaltet." : "Sperren sind wieder aktiv."); };
}
$("#b-lk").onclick = () => mitPin(lehrkraefte);

/* ---------- Lehrkraft-PIN ---------- */
const pinHash = p => { let h = 2166136261; for (const ch of "hm|" + p) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
const PIN = (HM.einstellungen && HM.einstellungen.pin) || pinHash("2026");
const lkFrei = () => { try { return sessionStorage.getItem("hm-lk") === PIN; } catch (e) { return false; } };
function mitPin(fn) {
  if (lkFrei()) return fn();
  zeigePanel("Bereich für Lehrkräfte", "PIN erforderlich", "#17212e", `<p>Dieser Bereich ist für Lehrkräfte geschützt.</p>
    <label for="pin"><b>Lehrkraft-PIN</b></label><input id="pin" type="password" inputmode="numeric" autocomplete="off" style="width:100%;font:inherit;font-size:18px;min-height:48px;padding:6px 10px;border:0;box-shadow:0 0 0 3px var(--lo-blau);margin:8px 0">
    <p id="pinfehler" class="rueck falsch" aria-live="polite"></p><div class="reihe"><button class="knopf voll" id="pinok">Öffnen</button><button class="knopf" id="zu2">Abbrechen</button></div>`);
  const ok = () => { if (pinHash($("#pin").value.trim()) === PIN) { try { sessionStorage.setItem("hm-lk", PIN); } catch (e) {} fn(); } else { $("#pinfehler").textContent = "Der PIN stimmt nicht."; ton(160, .15, "sawtooth"); } };
  $("#pinok").onclick = ok; $("#pin").onkeydown = ev => { if (ev.key === "Enter") ok(); }; $("#zu2").onclick = schliesse; setTimeout(() => $("#pin").focus(), 50);
}

/* ---------- Spielstand-Code und Lernnachweis ---------- */
function spielstandCode(st = S) {
  const d = {}; E.forEach((e, i) => { const l = e.stationen.map((s, k) => st.done[e.id + ":" + s.t] ? k : -1).filter(k => k >= 0); if (l.length) d[e.id] = l; });
  const o = { v:1, n:st.name, a:[st.hut, st.haar, st.haut, st.farbe], x:st.xp, nv:st.niveau, d, s:Object.keys(st.stamps), c:Object.keys(st.chronik), g:Object.keys(st.gesehen), t:Object.keys(st.tore), o:Object.keys(st.offen || {}), k:Object.keys(st.stundeOk || {}), f:st.finale ? 1 : 0, fu:Object.keys(st.funde || {}), sp:st.spiele || {}, e:st.ergebnis || {}, no:st.notizen || {}, u:st.urteile || {}, au:Object.keys(st.aufg || {}), lf:Object.keys(st.lfStart || {}), zs:st.zs || [] };
  return "HM1." + btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function ausCode(code) {
  const roh = String(code).trim().replace(/^HM1\./, "").replace(/-/g, "+").replace(/_/g, "/");
  const o = JSON.parse(decodeURIComponent(escape(atob(roh + "===".slice((roh.length + 3) % 4)))));
  const st = { name:o.n || "", hut:o.a[0] || 0, haar:o.a[1] || 0, haut:o.a[2] || 0, farbe:o.a[3] || 0, xp:o.x || 0, niveau:o.nv || "M", done:{}, stamps:{}, chronik:{}, gesehen:{}, tore:{}, offen:{}, stundeOk:{}, finale:!!o.f, funde:{}, spiele:o.sp || {}, ergebnis:o.e || {}, notizen:o.no || {}, urteile:o.u || {}, aufg:{}, lfStart:{}, zs:o.zs || [] };
  Object.entries(o.d || {}).forEach(([id, l]) => { const e = E.find(x => x.id === id); if (e) l.forEach(k => { if (e.stationen[k]) st.done[id + ":" + e.stationen[k].t] = 1; }); });
  const set = (feld, l) => (l || []).forEach(k => st[feld][k] = 1);
  set("stamps", o.s); set("chronik", o.c); set("gesehen", o.g); set("tore", o.t); set("offen", o.o); set("stundeOk", o.k); set("funde", o.fu); set("aufg", o.au); set("lfStart", o.lf);
  return st;
}
function spielstandPanel() {
  const code = spielstandCode();
  zeigePanel("Spielstand sichern & laden", "Weiterspielen auf einem anderen Gerät", "#1d5bd8", `
    <div class="kasten merke"><h3>Dein Spielstand-Code</h3>Kopiere den Code und bewahre ihn auf (z. B. in einer Notiz oder per Mail an dich). Auf einem anderen Gerät fügst du ihn unten ein – dann geht es genau hier weiter. Der Code enthält auch deine Notizen.</div>
    <textarea id="mein-code" rows="5" readonly style="width:100%;font:13px/1.4 monospace;padding:8px;border:0;box-shadow:0 0 0 2px var(--lo-tinte)">${esc(code)}</textarea>
    <div class="reihe"><button class="knopf voll" id="cp">Code kopieren</button><button class="knopf" id="ln">Lernnachweis anzeigen</button></div>
    <h3 style="margin-top:22px">Spielstand laden</h3>
    <textarea id="fremd-code" rows="4" placeholder="Code hier einfügen" style="width:100%;font:13px/1.4 monospace;padding:8px;border:0;box-shadow:0 0 0 2px var(--lo-blau)"></textarea>
    <p id="ladefehler" class="rueck falsch" aria-live="polite"></p><div class="reihe"><button class="knopf" id="laden">Spielstand laden</button></div>`);
  $("#cp").onclick = async () => { try { await navigator.clipboard.writeText(code); toast("Code kopiert."); } catch (e) { $("#mein-code").select(); toast("Bitte markierten Code kopieren."); } };
  $("#ln").onclick = () => lernnachweis(S, false);
  $("#laden").onclick = () => { try { const st = ausCode($("#fremd-code").value); Object.assign(S, st, { intro:true, pos2:null }); speichern(); location.reload(); } catch (e) { $("#ladefehler").textContent = "Dieser Code ist ungültig. Bitte vollständig einfügen."; } };
}
function lernnachweis(st, fremd) {
  const d = new Date().toLocaleDateString("de-DE", { day:"numeric", month:"long", year:"numeric" });
  const kart = (i) => E[i].stationen.filter(s => st.done[E[i].id + ":" + s.t]).length;
  const zeilen = E.map((e, i) => {
    const n = kart(i); if (!n && !st.chronik[e.id] && !st.stamps[e.id]) return "";
    const stunden = e.stunden.map(x => `${x.nr}. ${esc(x.titel)} ${x.stationen.every(s => st.done[e.id + ":" + s.t]) ? "✓" : `(${x.stationen.filter(s => st.done[e.id + ":" + s.t]).length}/${x.stationen.length})`}`).join("<br>");
    const notiz = e.stunden.map(x => (st.notizen["antwort-" + e.id + "-" + x.nr] ? `<p style="margin:4px 0"><b>Leitfrage Stunde ${x.nr}:</b> ${esc(x.leitfrage || "")}<br><b>Antwort:</b> ${esc(st.notizen["antwort-" + e.id + "-" + x.nr])}</p>` : "") + (st.notizen[e.id + "-" + x.nr] ? `<p style="margin:4px 0"><b>Notiz Stunde ${x.nr}:</b> ${esc(st.notizen[e.id + "-" + x.nr])}</p>` : "")).join("") + (st.notizen["reflexion-" + e.id] ? `<p style="margin:4px 0"><b>Reflexion:</b> ${esc(st.notizen["reflexion-" + e.id])}</p>` : "");
    const urt = Object.entries(st.urteile || {}).filter(([k]) => k.startsWith(e.id + ":")).map(([k, v]) => `<p style="margin:4px 0"><b>Urteil zu „${esc(k.split(":")[1])}“:</b> ${esc(v)}</p>`).join("");
    const erg = st.ergebnis && st.ergebnis[e.id];
    return `<tr><td>${i}</td><td><b>${esc(e.name)}</b><br><small>${stunden}</small>${notiz}${urt}</td><td>${n}/${e.stationen.length}</td><td>${st.stamps[e.id] ? "✓" : "–"}${erg ? `<br><small>${erg.proz} % (${esc(erg.datum)})</small>` : ""}</td></tr>`;
  }).join("");
  zeigePanel("Lernnachweis", (st.name || "ohne Namen") + " · " + d, "#1d5bd8", `
    <div class="urkunde" style="text-align:left;margin:4px 0 16px"><h2 style="font-size:24px">Lernnachweis HistoryMap</h2><b>Name:</b> ${esc(st.name || "–")} · <b>Stand:</b> ${esc(d)}<br><b>Wissenskarten:</b> ${Object.keys(st.done).length} von ${totalSt} · <b>Level abgeschlossen:</b> ${Object.keys(st.stamps).length} von ${E.length} · <b>Fundstücke:</b> ${Object.keys(st.funde || {}).length} · <b>XP:</b> ${st.xp}${st.finale ? "<br><b>Finale bestanden ✓</b>" : ""}</div>
    <div style="overflow-x:auto"><table><thead><tr><th>Level</th><th>Epoche, Stunden, eigene Texte</th><th>Karten</th><th>Prüfung</th></tr></thead><tbody>${zeilen || '<tr><td colspan="4">Noch keine Einträge.</td></tr>'}</tbody></table></div>
    <div class="reihe">${fremd ? "" : `<button class="knopf voll" id="druck">Drucken</button>`}<button class="knopf" id="zu2">${fremd ? "Zurück" : "Schließen"}</button></div>`);
  const dr = $("#druck"); if (dr) dr.onclick = () => { try { window.print(); } catch (e) {} };
  $("#zu2").onclick = fremd ? lehrkraefte : schliesse;
}

/* ---------- Stunden-Baukasten ---------- */
const ENTW = "hm-entwuerfe";
const leseEntwuerfe = () => { try { return JSON.parse(localStorage.getItem(ENTW) || "[]"); } catch (e) { return []; } };
const leereStation = () => ({ t:"", z:"", figur:"forscherin", rolle:"", hallo:"", einfach:"", txt:[""], mehr:[], merke:"", wusst:"", aufgabe:null, f:{ q:"", a:["", "", ""], e:"" } });
const AUFG_HILFE = {
  zuordnen:"Pro Zeile ein Paar: links = rechts (z. B. „Faustkeil = Sachquelle“).",
  ursache:"Pro Zeile: Ursache = Folge.",
  reihenfolge:"Pro Zeile ein Eintrag – in der RICHTIGEN Reihenfolge. Das Spiel mischt sie.",
  luecke:"Text mit Lücken in eckigen Klammern, z. B. „Bronze ist aus [Kupfer] und [Zinn].“ Optional letzte Zeile: „Zusatz: Eisen, Gold“ (falsche Wörter).",
  quelle:"1. Zeile: Quellentext. 2. Zeile: „Herkunft: …“. Dann je Frage: „Frage: …“, „Richtig: …“, „Falsch: …“, „Falsch: …“.",
  perspektive:"Pro Zeile eine Sicht: „Wer: Aussage“. Letzte Zeile: „Frage: …“ (Urteilsfrage, Freitext).",
  nachdenken:"Eine Zeile: die Frage zum Nachdenken (Freitext)." };
function aufgabeZuText(a) {
  if (!a) return "";
  if (a.typ === "zuordnen" || a.typ === "ursache") return a.paare.map(p => p[0] + " = " + p[1]).join("\n");
  if (a.typ === "reihenfolge") return a.items.join("\n");
  if (a.typ === "luecke") return a.text + (a.extra && a.extra.length ? "\nZusatz: " + a.extra.join(", ") : "");
  if (a.typ === "quelle") return [a.quelle, "Herkunft: " + (a.herkunft || "")].concat(...a.fragen.map(f => ["Frage: " + f.q, "Richtig: " + f.a[0], ...f.a.slice(1).map(x => "Falsch: " + x)])).join("\n");
  if (a.typ === "perspektive") return (a.sichten || []).map(x => x[0] + ": " + x[1]).concat("Frage: " + a.frage).join("\n");
  return a.frage || "";
}
function textZuAufgabe(typ, auftrag, txt) {
  const z = txt.split("\n").map(x => x.trim()).filter(Boolean); if (!typ || !z.length) return null;
  const a = { typ, auftrag };
  if (typ === "zuordnen" || typ === "ursache") { a.paare = z.filter(x => x.includes("=")).map(x => { const i = x.indexOf("="); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }); if (typ === "ursache") { a.links = "Ursache"; a.rechts = "Folge"; } }
  else if (typ === "reihenfolge") a.items = z;
  else if (typ === "luecke") { const ex = z.find(x => /^Zusatz:/i.test(x)); a.text = z.filter(x => x !== ex).join(" "); a.extra = ex ? ex.replace(/^Zusatz:/i, "").split(",").map(x => x.trim()).filter(Boolean) : []; }
  else if (typ === "quelle") { a.quelle = z[0]; const h = z.find(x => /^Herkunft:/i.test(x)); a.herkunft = h ? h.replace(/^Herkunft:/i, "").trim() : ""; a.fragen = [];
    z.forEach(x => { if (/^Frage:/i.test(x)) a.fragen.push({ q:x.replace(/^Frage:/i, "").trim(), a:[], e:"" }); else if (/^Richtig:/i.test(x) && a.fragen.length) a.fragen[a.fragen.length - 1].a.unshift(x.replace(/^Richtig:/i, "").trim()); else if (/^Falsch:/i.test(x) && a.fragen.length) a.fragen[a.fragen.length - 1].a.push(x.replace(/^Falsch:/i, "").trim()); }); }
  else if (typ === "perspektive") { const f = z.find(x => /^Frage:/i.test(x)); a.frage = f ? f.replace(/^Frage:/i, "").trim() : ""; a.sichten = z.filter(x => x !== f && x.includes(":")).map(x => { const i = x.indexOf(":"); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }); }
  else a.frage = z.join(" ");
  return a;
}
function aufgabeFehler(a) {
  if (!a) return "";
  if ((a.typ === "zuordnen" || a.typ === "ursache") && a.paare.length < 2) return "mindestens zwei Paare „links = rechts“";
  if (a.typ === "reihenfolge" && a.items.length < 3) return "mindestens drei Einträge";
  if (a.typ === "luecke" && !/\[[^\]]+\]/.test(a.text)) return "Lücken in [eckigen Klammern]";
  if (a.typ === "quelle" && (!a.quelle || !a.fragen.length || a.fragen.some(f => f.a.length < 2))) return "Quellentext und mindestens eine Frage mit „Richtig:“ und „Falsch:“";
  if (a.typ === "perspektive" && (!a.frage || a.sichten.length < 2)) return "mindestens zwei Sichten „Wer: Aussage“ und eine Zeile „Frage: …“";
  if (a.typ === "nachdenken" && !a.frage) return "eine Frage";
  return "";
}
function baukasten(B) {
  const figs = Object.keys(G.FIG).filter(k => k !== "spieler");
  if (!B) { const e = E[Math.max(1, zoneJetzt)] || E[0]; B = { epoche:e.id, nr:Math.max(0, ...e.stunden.map(s => s.nr)) + 1, titel:"", ziel:"", stationen:[leereStation()] }; }
  const feld = (lab, name, wert, typ = "input", hilfe = "") => `<label style="display:block;margin:8px 0 2px"><b>${lab}</b>${hilfe ? ` <small>${hilfe}</small>` : ""}</label>${typ === "area" ? `<textarea data-n="${name}" rows="4" style="width:100%;font:inherit;font-size:16px;padding:8px;border:0;box-shadow:0 0 0 2px var(--lo-blau)">${esc(wert)}</textarea>` : `<input data-n="${name}" value="${esc(wert)}" style="width:100%;font:inherit;font-size:16px;min-height:44px;padding:6px 10px;border:0;box-shadow:0 0 0 2px var(--lo-blau)">`}`;
  const entw = leseEntwuerfe();
  zeigePanel("Stunden-Baukasten", "Neue Unterrichtsstunde anlegen", "#17212e", `
    <p>Füllen Sie die Felder aus. Jede Station wird im Spiel zu einer Person mit Haus, Text, Wissenskarte und Quizfrage. „Im Spiel testen“ speichert die Stunde als Entwurf nur auf diesem Gerät. Mit „Code erzeugen“ erhalten Sie die Datei für das Repository.</p>
    <label style="display:block;margin:8px 0 2px"><b>Level / Epoche</b></label><select data-n="epoche" style="width:100%;font:inherit;font-size:16px;min-height:44px;border:0;box-shadow:0 0 0 2px var(--lo-blau)">${E.map((e, i) => `<option value="${e.id}" ${e.id === B.epoche ? "selected" : ""}>${i} – ${esc(e.name)} (${e.stunden.length} Stunden)</option>`).join("")}</select>
    ${feld("Nummer der Stunde", "nr", B.nr, "input", "(gibt es die Nummer schon, wird diese Stunde ersetzt)")}
    ${feld("Titel der Stunde", "titel", B.titel)}
    ${feld("Lernziel", "ziel", B.ziel, "input", "(„Ich kann …“)")}
    ${feld("Leitfrage", "leitfrage", B.leitfrage || "", "input", "(problemorientierte Frage, die am Ende beantwortet wird)")}
    ${B.stationen.map((s, k) => `<div class="kasten genauer" style="--epo:#1d5bd8" data-st="${k}"><h3>Station ${k + 1}</h3>
      ${feld("Titel", "t", s.t)}${feld("Zeitangabe", "z", s.z, "input", "(z. B. 1517)")}
      <label style="display:block;margin:8px 0 2px"><b>Figur</b></label><div style="display:flex;gap:10px;align-items:center"><select data-n="figur" style="flex:1;font:inherit;font-size:16px;min-height:44px;border:0;box-shadow:0 0 0 2px var(--lo-blau)">${figs.map(f => `<option ${f === s.figur ? "selected" : ""}>${f}</option>`).join("")}</select><canvas data-fig="${esc(s.figur)}" width="20" height="26" style="width:40px;height:52px;image-rendering:pixelated;background:#2a3a52"></canvas></div>
      ${feld("Wer ist die Figur?", "rolle", s.rolle, "input", "(z. B. Mönch im Skriptorium)")}
      ${feld("Begrüßung der Figur", "hallo", s.hallo)}
      ${feld("Grundwissen", "txt", s.txt.join("\n\n"), "area", "(Absätze mit Leerzeile trennen)")}
      ${feld("Einfache Sprache", "einfach", s.einfach || "", "area", "(Lesestufe „Einfach“: 2–4 kurze Sätze, freiwillig)")}
      ${feld("Genauer hingeschaut", "mehr", (s.mehr || []).join("\n\n"), "area", "(freiwillig)")}
      ${feld("Merksatz = Wissenskarte", "merke", s.merke)}
      ${feld("Wusstest du?", "wusst", s.wusst, "input", "(freiwillig)")}
      <label style="display:block;margin:8px 0 2px"><b>Aufgabe vor der Quizfrage</b> <small>(freiwillig)</small></label><select data-n="atyp" style="width:100%;font:inherit;font-size:16px;min-height:44px;border:0;box-shadow:0 0 0 2px var(--lo-blau)"><option value="">keine Aufgabe</option>${Object.entries(AUFG_NAME).map(([k2, n]) => `<option value="${k2}" ${s.aufgabe && s.aufgabe.typ === k2 ? "selected" : ""}>${n}</option>`).join("")}</select>
      <p class="hilfe-klein" data-ahilfe>${s.aufgabe ? esc(AUFG_HILFE[s.aufgabe.typ]) : "Formate: Zuordnen, Ursache-Folge, Reihenfolge, Lückentext, Quellenarbeit, Perspektiven mit Urteil, Nachdenken."}</p>
      ${feld("Arbeitsauftrag", "aauftrag", s.aufgabe ? s.aufgabe.auftrag || "" : "")}${feld("Inhalt der Aufgabe", "ainhalt", aufgabeZuText(s.aufgabe), "area")}
      ${feld("Quizfrage", "q", s.f.q)}${feld("Richtige Antwort", "a0", s.f.a[0])}${feld("Falsche Antwort 1", "a1", s.f.a[1])}${feld("Warum ist Antwort 1 falsch?", "w1", (s.f.w || [])[0] || "", "input", "(Rückmeldung für Schüler)")}${feld("Falsche Antwort 2", "a2", s.f.a[2] || "", "input", "(freiwillig)")}${feld("Warum ist Antwort 2 falsch?", "w2", (s.f.w || [])[1] || "", "input", "(freiwillig)")}${feld("Erklärung nach der richtigen Antwort", "e", s.f.e)}
      ${B.stationen.length > 1 ? `<div class="reihe"><button class="knopf" data-weg="${k}">Station entfernen</button></div>` : ""}</div>`).join("")}
    <div class="reihe"><button class="knopf" id="plus">+ Station hinzufügen</button></div>
    <p id="bk-fehler" class="rueck falsch" aria-live="polite"></p>
    <div class="reihe"><button class="knopf voll" id="test">Im Spiel testen</button><button class="knopf" id="code">Code erzeugen</button></div>
    <div id="bk-code"></div>
    ${entw.length ? `<h3 style="margin-top:20px">Entwürfe auf diesem Gerät</h3><ul class="aufgaben">${entw.map((x, k) => `<li><div style="flex:1">${esc(x.epoche)} · Stunde ${x.stunde.nr}: ${esc(x.stunde.titel)}</div><button class="knopf" data-bearb="${k}" style="min-height:36px;padding:0 10px">Bearbeiten</button><button class="knopf" data-loesch="${k}" style="min-height:36px;padding:0 10px">Löschen</button></li>`).join("")}</ul>` : ""}`);
  const lies = () => {
    const g = n => inhalt.querySelector(`[data-n="${n}"]`).value.trim();
    const R2 = { epoche:g("epoche"), nr:parseInt(g("nr"), 10) || 1, titel:g("titel"), ziel:g("ziel"), leitfrage:g("leitfrage"), stationen:[] };
    inhalt.querySelectorAll("[data-st]").forEach(d => { const v = n => d.querySelector(`[data-n="${n}"]`).value.trim(), abs = t => t.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
      const st = { t:v("t"), z:v("z"), figur:v("figur"), rolle:v("rolle"), hallo:v("hallo"), einfach:v("einfach"), txt:abs(v("txt")), mehr:abs(v("mehr")), merke:v("merke"), wusst:v("wusst"), aufgabe:textZuAufgabe(v("atyp"), v("aauftrag"), d.querySelector('[data-n="ainhalt"]').value), f:{ q:v("q"), a:[v("a0"), v("a1"), v("a2")].filter(Boolean), e:v("e"), w:[v("w1"), v("w2")].slice(0, [v("a1"), v("a2")].filter(Boolean).length) } };
      R2.stationen.push(st); });
    return R2;
  };
  const pruefe = b => { const f = []; if (!b.titel) f.push("Titel der Stunde fehlt."); b.stationen.forEach((s, k) => { if (!s.t) f.push(`Station ${k + 1}: Titel fehlt.`); if (!s.txt.length) f.push(`Station ${k + 1}: Grundwissen fehlt.`); if (!s.f.q || s.f.a.length < 2) f.push(`Station ${k + 1}: Quizfrage mit richtiger und mindestens einer falschen Antwort fehlt.`); const af = aufgabeFehler(s.aufgabe); if (af) f.push(`Station ${k + 1}: Die Aufgabe braucht ${af}.`); });
    const e = E.find(x => x.id === b.epoche), andere = e.stationen.filter(s => !(s.stunde && s.stunde.nr === b.nr)).length; if (andere + b.stationen.length > 34) f.push("In diesem Level ist nur Platz für 34 Stationen.");
    $("#bk-fehler").innerHTML = f.map(esc).join("<br>"); return !f.length; };
  const sauber = b => ({ nr:b.nr, titel:b.titel, ziel:b.ziel, ...(b.leitfrage ? { leitfrage:b.leitfrage } : {}), stationen:b.stationen.map(s => { const o = { t:s.t }; if (s.z) o.z = s.z; Object.assign(o, { figur:s.figur, rolle:s.rolle, hallo:s.hallo }); if (s.einfach) o.einfach = s.einfach; o.txt = s.txt; if (s.mehr.length) o.mehr = s.mehr; if (s.merke) o.merke = s.merke; if (s.wusst) o.wusst = s.wusst; if (s.aufgabe) o.aufgabe = s.aufgabe; o.f = { q:s.f.q, a:s.f.a, e:s.f.e }; if (s.f.w && s.f.w.some(Boolean)) o.f.w = s.f.w; return o; }) });
  inhalt.querySelectorAll('[data-st] select[data-n="figur"]').forEach(sel => sel.onchange = () => portrait(sel.parentNode.querySelector("canvas"), sel.value));
  inhalt.querySelectorAll('[data-st] select[data-n="atyp"]').forEach(sel => sel.onchange = () => { sel.closest("[data-st]").querySelector("[data-ahilfe]").textContent = AUFG_HILFE[sel.value] || "Keine Aufgabe – nach dem Text folgt direkt die Quizfrage."; });
  $("#plus").onclick = () => { const b = lies(); b.stationen.push(leereStation()); baukasten(b); setTimeout(() => inhalt.scrollTop = inhalt.scrollHeight, 50); };
  inhalt.querySelectorAll("[data-weg]").forEach(btn => btn.onclick = () => { const b = lies(); b.stationen.splice(+btn.dataset.weg, 1); baukasten(b); });
  $("#test").onclick = () => { const b = lies(); if (!pruefe(b)) return; const l = leseEntwuerfe().filter(x => !(x.epoche === b.epoche && x.stunde.nr === b.nr)); l.push({ epoche:b.epoche, stunde:sauber(b) });
    try { localStorage.setItem(ENTW, JSON.stringify(l)); } catch (e) {} S.offen[b.epoche] = true; speichern(); location.hash = b.epoche + "-" + b.nr; location.reload(); };
  $("#code").onclick = () => { const b = lies(); if (!pruefe(b)) return; const datei = `${b.epoche}-${b.nr}.js`;
    const code = `/* Stunde ${b.nr} für „${b.epoche}“ – speichern als: inhalte/stunden/${datei}\n   und in inhalte/liste.js eintragen:   "stunden/${datei}",   */\nHM.stunde(${JSON.stringify(b.epoche)}, ${JSON.stringify(sauber(b), null, 2)});\n`;
    $("#bk-code").innerHTML = `<div class="kasten ergebnis"><h3>So übernehmen Sie die Stunde</h3>1. Im Repository die Datei <b>inhalte/stunden/${esc(datei)}</b> anlegen und den Code einfügen.<br>2. In <b>inhalte/liste.js</b> die Zeile <code>"stunden/${esc(datei)}",</code> ergänzen.<br>3. Fertig – nach dem Hochladen sehen alle die neue Stunde.</div><pre id="bk-pre">${esc(code)}</pre><div class="reihe"><button class="knopf voll" id="kopier">Code kopieren</button></div>`;
    $("#kopier").onclick = async () => { try { await navigator.clipboard.writeText(code); toast("Code kopiert."); } catch (e) { toast("Bitte den Code markieren und kopieren."); } };
    $("#bk-code").scrollIntoView({ block:"start", behavior:"smooth" }); };
  inhalt.querySelectorAll("[data-bearb]").forEach(btn => btn.onclick = () => { const x = leseEntwuerfe()[+btn.dataset.bearb]; baukasten({ epoche:x.epoche, nr:x.stunde.nr, titel:x.stunde.titel, ziel:x.stunde.ziel || "", leitfrage:x.stunde.leitfrage || "", stationen:x.stunde.stationen.map(s => Object.assign(leereStation(), s, { mehr:s.mehr || [], merke:s.merke || "", wusst:s.wusst || "", z:s.z || "", einfach:s.einfach || "", aufgabe:s.aufgabe || null, f:{ q:s.f.q, a:[s.f.a[0] || "", s.f.a[1] || "", s.f.a[2] || ""], e:s.f.e || "", w:s.f.w || [] } })) }); });
  inhalt.querySelectorAll("[data-loesch]").forEach(btn => btn.onclick = () => { const l = leseEntwuerfe(); l.splice(+btn.dataset.loesch, 1); try { localStorage.setItem(ENTW, JSON.stringify(l)); } catch (e) {} toast("Entwurf gelöscht – wird nach dem Neuladen entfernt."); baukasten(); });
}

const tonKnopf = () => { const t = S.ton ? "Ton an" : "Ton aus"; $("#b-ton").textContent = t; $("#m-ton").textContent = t; $("#b-ton").setAttribute("aria-pressed", S.ton); };
$("#b-ton").onclick = () => { S.ton = !S.ton; tonKnopf(); speichern(); ton(660); };
const musikKnopf = () => { const t = S.musik ? "Musik aus" : "Musik an"; $("#b-musik").textContent = t; $("#m-musik").textContent = t; };
$("#b-musik").onclick = () => { S.musik = !S.musik; musikKnopf(); speichern(); if (S.musik) musikStart(); else musikStopp(); };
musikKnopf();
const grafikKnopf = () => { const t = ["Grafik: fein", "Grafik: schnell", "Grafik: sehr schnell"][lStufe] || "Grafik: fein"; $("#m-grafik").textContent = t; };
$("#b-grafik").onclick = () => { grafikStufe((lStufe + 1) % 3); lManuell = true; try { localStorage.setItem("hm-grafik-m", "1"); } catch (e) {} grafikKnopf(); toast(lStufe ? "Grafik vereinfacht – das Spiel läuft flüssiger." : "Feine Grafik eingeschaltet.", 2200); };
/* Aufgabenkarte am Handy einklappbar */
(() => { const q = $("#quest"), kopf = q && q.querySelector(".kopf"); if (!kopf) return;
  const kn = document.createElement("button"); kn.className = "q-klapp"; kn.type = "button"; kn.setAttribute("aria-label", "Aufgabenkarte ein- oder ausklappen"); kopf.appendChild(kn);
  const setze = zu => { q.classList.toggle("zu", zu); kn.textContent = zu ? "▾" : "▴"; kn.setAttribute("aria-expanded", !zu); try { sessionStorage.setItem("hm-qzu", zu ? "1" : ""); } catch (e) {} };
  let start = false; try { start = sessionStorage.getItem("hm-qzu") === "1"; } catch (e) {}
  setze(start); kn.onclick = ev => { ev.stopPropagation(); setze(!q.classList.contains("zu")); };
  kopf.addEventListener("click", ev => { if (document.body.classList.contains("touch") && ev.target !== kn) setze(!q.classList.contains("zu")); }); })();

/* ---------- Titelbild: Panorama durch alle Epochen ---------- */
function titelbild(danach) {
  const box = $("#titel"), tc = $("#titel-cv"), c = tc.getContext("2d"); box.classList.add("zeig");
  // Panorama einmal vorzeichnen: Wahrzeichen aller Epochen nebeneinander
  const BW = 200, PH = 150, pan = document.createElement("canvas"); pan.width = BW * E.length; pan.height = PH;
  const pc = pan.getContext("2d"), lm = document.createElement("canvas"); lm.width = pan.width; lm.height = PH; const lc = lm.getContext("2d");
  E.forEach((e, i) => {
    const w = G.WELT[e.welt] || G.WELT.labor, b = w.boden, x0 = i * BW;
    for (let y = 112; y < PH; y += 2) for (let x = 0; x < BW; x += 2) { const n = G.rauschen(x0 + x, y, 30); R(pc, x0 + x, y, 2, 2, n < .4 ? b[1] : n > .65 ? b[2] : b[0]); }
    for (let x = 0; x < BW; x += 2) { const n = G.rauschen(x0 + x, 7, 9); R(pc, x0 + x, 131, 2, 1, "rgba(60,40,20,.35)"); R(pc, x0 + x, 132, 2, 11, n < .45 ? "#c2a878" : "#d4bc8c"); R(pc, x0 + x, 143, 2, 1, "rgba(60,40,20,.35)"); if (G.rauschen(x0 + x, 50, 4) > .78) R(pc, x0 + x, 134 + (x * 7 % 7), 2, 1, "#9a8460"); }
    try { (G.LM[e.bild] || G.LM.start)(lc, x0 + 20, 6, e.farbe); } catch (err) {}
  });
  try { G.schattiere(lm); G.kontur(lm); } catch (err) {}
  pc.drawImage(lm, 0, 0);
  const himmel = E.map(e => ({ all:["#0b0f2e", "#2a1f5e"], gedenken:["#3a3f4a", "#6a6e78"], industrie:["#4a3a30", "#9a7a5a"], eiszeit:["#7aa0d8", "#dce8f8"], wueste:["#e8a050", "#f8e0a0"], teilung:["#6a7a90", "#b8c4d4"], weimar:["#2a2050", "#e07a50"] }[e.welt] || ["#3a78c8", "#a8d4f8"]));
  const sterne = Array.from({ length:90 }, (_, k) => [Math.random(), Math.random() * .55, Math.random()]);
  let sc = 2, vw = 0, vh = 0, t0 = performance.now(), lauft = true;
  const groesseT = () => { const d = window.devicePixelRatio || 1; sc = Math.max(2, Math.round(d * Math.max(2, innerHeight / 260))); tc.width = Math.ceil(innerWidth * d / sc); tc.height = Math.ceil(innerHeight * d / sc); vw = tc.width; vh = tc.height; c.imageSmoothingEnabled = false; };
  groesseT(); addEventListener("resize", groesseT);
  const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const farbe = (a, b, f) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(",")})`; };
  const male = now => {
    if (!lauft) return;
    const t = (now - t0) / 1000, off = (t * 22) % pan.width, boden = vh - 40, oben = boden - 112;
    const mitte = ((off + vw / 2) / BW) % E.length, i = Math.floor(mitte), f = Math.min(1, Math.max(0, (mitte - i - .7) / .3)), j = (i + 1) % E.length;
    const g = c.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, farbe(himmel[i][0], himmel[j][0], f)); g.addColorStop(1, farbe(himmel[i][1], himmel[j][1], f)); c.fillStyle = g; c.fillRect(0, 0, vw, vh);
    const nacht = (E[i].welt === "all" ? 1 - f : 0) + (E[j].welt === "all" ? f : 0);
    if (nacht > .05) sterne.forEach(s => { c.globalAlpha = nacht * (.5 + .5 * Math.sin(t * 2 + s[2] * 9)); R(c, s[0] * vw, s[1] * vh, 1, 1, "#ffffff"); }); c.globalAlpha = 1;
    for (let k = 0; k < 4; k++) { const cx = ((k * 190 - t * (4 + k)) % (vw + 200) + vw + 200) % (vw + 200) - 100; G.ell(c, Math.round(cx), Math.round(oben - 20 + k * 14), 34, 8, "rgba(255,255,255,.18)"); }
    for (let k = -1; k < Math.ceil(vw / pan.width) + 1; k++) c.drawImage(pan, Math.round(k * pan.width - off), oben);
    R(c, 0, boden + 38, vw, vh, "#0b1018");
    const sp = G.sprite(spielerLook(), "r", Math.floor(t * 8) % 4); G.ell(c, Math.round(vw / 2), boden + 27, 7, 2, "rgba(0,0,0,.3)"); c.drawImage(sp, Math.round(vw / 2 - 10), boden + 2 - (Math.floor(t * 6) % 2), 20, 26);
    const v = c.createRadialGradient(vw / 2, vh / 2, vh * .3, vw / 2, vh / 2, vw * .8); v.addColorStop(0, "rgba(11,16,24,0)"); v.addColorStop(1, "rgba(11,16,24,.6)"); c.fillStyle = v; c.fillRect(0, 0, vw, vh);
    requestAnimationFrame(male);
  };
  requestAnimationFrame(male);
  $(".titel-vor").textContent = FREI ? "Freigegeben: " + freigabeText() : `Eine Zeitreise in ${E.length} Leveln`;
  const kn = $("#titel-knoepfe");
  kn.innerHTML = S.name && S.intro ? `<button class="knopf voll" id="t-weiter">▶ Weiterspielen als ${esc(S.name)}</button><button class="knopf" id="t-figur">Figur ändern</button>` : `<button class="knopf voll" id="t-los">▶ Zeitreise starten</button>`;
  $("#titel-tipp").textContent = istTouch ? "Tipp: Mit dem Handy quer siehst du mehr von der Welt." : "Drücke Enter zum Starten";
  const ende = (figur) => { lauft = false; removeEventListener("resize", groesseT); removeEventListener("keydown", taste); box.classList.remove("zeig"); try { sessionStorage.setItem("hm-titel", "1"); } catch (e) {} ton(523); setTimeout(() => ton(784), 90); if (figur) startDialog(); else danach(); };
  const taste = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ende(false); } };
  addEventListener("keydown", taste);
  const w = $("#t-weiter"), l = $("#t-los"), fg = $("#t-figur");
  if (w) { w.onclick = () => ende(false); w.focus(); } if (l) { l.onclick = () => ende(false); l.focus(); } if (fg) fg.onclick = () => ende(true);
}

/* ---------- Figur erstellen & Einführung ---------- */
function startDialog() {
  const st = $("#start"); st.style.display = "grid";
  const wahl = (sel, liste, feld, label) => {
    const w = $(sel);
    w.innerHTML = liste.map((x, i) => `<button aria-pressed="${i === S[feld]}" data-i="${i}" aria-label="${esc(label(x, i))}"><canvas width="20" height="26"></canvas></button>`).join("");
    w.querySelectorAll("button").forEach((b, i) => { const alt = S[feld]; S[feld] = i; portrait(b.querySelector("canvas"), spielerLook()); S[feld] = alt;
      b.onclick = () => { S[feld] = i; alleWahl(); }; });
  };
  const alleWahl = () => { wahl("#w-hut", HUETE, "hut", x => x[2]); wahl("#w-haar", HAARE, "haar", x => x[2]); wahl("#w-haut", HAUTE, "haut", (x, i) => "Hautfarbe " + (i + 1)); wahl("#w-farbe", FARBEN, "farbe", x => x[2]); portrait($("#vorschau"), spielerLook()); };
  alleWahl();
  const nvw = () => { $("#w-niveau").innerHTML = niveauKnoepfe("nvstart"); niveauBinden("nvstart", nvw); };
  nvw();
  $("#name").value = S.name || ""; $("#name-fehler").textContent = "";
  if (!istTouch) setTimeout(() => $("#name").focus(), 50);
  const los = () => {
    const n = $("#name").value.trim().replace(/\s+/g, " ").slice(0, 14);
    if (n.length < 2) { $("#name-fehler").textContent = "Bitte gib deiner Figur einen Namen (mindestens 2 Buchstaben)."; $("#name").focus(); ton(160, .15, "sawtooth"); return; }
    S.name = n; speichern(); $("#name").blur(); st.style.display = "none"; ton(523); aktualisiere(); questAnzeigen();
    if (!S.intro) einfuehrung();
  };
  $("#los").onclick = los; $("#name").onkeydown = ev => { if (ev.key === "Enter") los(); };
}
function einfuehrung() {
  const fi = S.fokus ? E.findIndex(e => e.id === S.fokus.id) : -1, fst = fi >= 0 ? fokusIn(fi) : null;
  if (!fst) reise(ersterLevel());
  const steuer = istTouch
    ? "So steuerst du: Tippe auf eine Stelle auf dem Weg – deine Figur läuft selbst hin. Tippe auf eine Person, um zu ihr zu laufen und mit ihr zu sprechen. Stehst du schon daneben, geht auch der blaue A-Knopf."
    : "So steuerst du: Lauf mit den Pfeiltasten oder W A S D, mit der Umschalttaste rennst du. Du kannst auch auf den Weg klicken. Stehst du neben einer Person, drückst du E oder die Leertaste, um zu sprechen.";
  dialog("Professorin Chrona", "lehrerin", [
    `Hallo ${S.name}! Ich bin Professorin Chrona. Willkommen in meiner Zeitwerkstatt!`,
    "Ich habe ein Problem: Bei meiner letzten Reise ist meine Zeitmaschine zerbrochen. Ihre Bauteile sind in allen Epochen verstreut – vom Urknall bis heute. Hilfst du mir, sie zurückzuholen?",
    steuer,
    "Du kannst nur auf Wegen, Straßen und Plätzen laufen. Oben links steht immer deine nächste Aufgabe. Der gelbe Pfeil zeigt dir, wohin du musst – und mit „Weg zeigen“ läuft deine Figur von allein dorthin.",
    "Jede Epoche ist ein Level. Dort sprichst du mit Menschen der Zeit und sammelst Wissenskarten. Hast du alle, legst du die Prüfung ab – dann bekommst du ein Bauteil zurück und das Zeittor zum nächsten Level öffnet sich. Und halte die Augen offen: In jedem Level liegt ein funkelndes Fundstück auf dem Rundweg!",
    fst ? `Heute im Unterricht arbeitest du in Level ${fi}: „${E[fi].name}“. Los geht's!` : "Fang gleich an: Ich stehe direkt vor dir. Sprich mich an, und ich erkläre dir die erste Epoche!"
  ], [["Los geht's!", () => { S.intro = true; speichern(); if (fst) return stundenStart(fi, fst); toast(istTouch ? "Tipp: Drück <b>A</b>, um mit Professorin Chrona zu sprechen." : "Tipp: Drück <b>E</b>, um mit Professorin Chrona zu sprechen.", 3500); }]]);
}

/* ---------- Los ---------- */
if (!E.length) { document.body.insertAdjacentHTML("beforeend", `<p style="position:fixed;top:40%;left:0;right:0;text-align:center;color:#fff">Die Datei epochen.js wurde nicht gefunden.</p>`); }
else {
  Z.forEach(baueZone); baueTore(); sperren(); legeFunde();
  px = (Z[0].tx + 20) * T + 8; py = (Z[0].ty + 15) * T + 12;
  if (S.pos2 && kannStehen(S.pos2[0], S.pos2[1]) && levelOffen(Math.max(0, zoneAn(S.pos2[0], S.pos2[1])))) [px, py] = S.pos2;
  else if (!levelOffen(0)) { const z0 = Z[ersterLevel()]; px = (z0.tx + 20) * T + 8; py = (z0.ty + 15) * T + 12; }
  // alte Spielstände (Station = Nummer) auf neue Schlüssel (Station = Titel) umstellen
  Object.keys(S.done).forEach(k => { const m = k.match(/^([a-z]+):(\d+)$/); if (m && ALT[m[1]] && ALT[m[1]][+m[2]]) { S.done[m[1] + ":" + ALT[m[1]][+m[2]]] = 1; delete S.done[k]; } });
  S.offen = S.offen || {}; S.stundeOk = S.stundeOk || {};
  // Zonen in feiner Auflösung: erst die aktuelle, die übrigen nach und nach im Hintergrund
  { const z0 = Math.max(0, zoneAn(px, py)); maleZone(Z[z0]);
    const rest = Z.filter(z => !z.cv).sort((a, b) => Math.abs(a.i - z0) - Math.abs(b.i - z0));
    const weiter = () => { const z = rest.shift(); if (!z) { miniBild = null; return; } if (!z.cv) maleZone(z); setTimeout(weiter, 15); }; setTimeout(weiter, 200); }
  RQ = lStufe >= 1 ? .5 : 1; window.__aus = lStufe >= 2 ? { soft:1, grau:1 } : {};
  groesse(); tonKnopf(); aktualisiere(); grafikKnopf();
  { const v = String(window.HM_V || ""), mv = $("#m-version"); if (mv && v.length >= 12) mv.textContent = `Version vom ${v.slice(6, 8)}.${v.slice(4, 6)}.${v.slice(0, 4)}, ${v.slice(8, 10)}:${v.slice(10, 12)} Uhr`; }
  const hashStunde = () => {
    const m = decodeURIComponent(location.hash.slice(1)).match(/^([a-z0-9]+)-(\d+)$/); if (!m) return;
    const i = E.findIndex(e => e.id === m[1]); if (i < 0) return; const st = E[i].stunden.find(x => x.nr === +m[2]); if (!st) return;
    S.fokus = { id:E[i].id, nr:st.nr }; S.offen[E[i].id] = true; aktualisiere(); reise(i);
    if (S.name && S.intro) setTimeout(() => stundenStart(i, st), 300);
  };
  addEventListener("hashchange", hashStunde); hashStunde();
  HM.dev = { Z, musikStart, musikStopp, gedaechtnis, stationsFragen, zeitstrahlAnsicht, jahrVon, NPC, titelbild, feier, konfetti, minispiel, zentrale, pruefung, station, reise, S, FUNDE, zeitmaschine, setzePos:(x, y) => { px = x; py = y; }, pos:() => [px, py, bewegt], geh:(x, y) => kannStehen(x, y) };
  $("#start").style.display = "none";
  let titelGesehen = false; try { titelGesehen = sessionStorage.getItem("hm-titel") === "1"; } catch (e) {}
  const weiterNachTitel = () => { if (S.name && S.intro) { questAnzeigen(); if (zoneJetzt >= 0) zeigeBanner(zoneJetzt); } else startDialog(); };
  if (titelGesehen) weiterNachTitel(); else titelbild(weiterNachTitel);
  if (LADEFEHLER.length) toast("Einige Inhalte konnten nicht geladen werden:<br><b>" + LADEFEHLER.map(esc).join(", ") + "</b>", 6000);
  requestAnimationFrame(schritt);
}
}
