/* =====================================================================
   HISTORYMAP – Spiel
   Level = Epoche. In jedem Level: Chronistin fragen → alle Menschen
   besuchen und Wissenskarten sammeln → Prüfung → Zeittor öffnet sich.
   Inhalte: epochen.js · Grafik: grafik.js
   ===================================================================== */
{
const G = window.GFX, T = G.T, R = G.R;
const E = (window.ZEITREISE && window.ZEITREISE.epochen) || [];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const mische = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };
const zufall = seed => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

/* ---------- Speicher ---------- */
const KEY = "zeitreise-v1";
let S = { name:"", hut:0, haar:0, haut:0, farbe:0, xp:0, done:{}, stamps:{}, tore:{}, gesehen:{}, chronik:{}, pos2:null, ton:true, frei:false, finale:false, intro:false };
try { const g = JSON.parse(localStorage.getItem(KEY) || "null"); if (g) S = Object.assign(S, g); } catch (e) {}
const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- Ton ---------- */
let AC = null;
function ton(f = 440, d = .06, typ = "square", v = .035) {
  if (!S.ton) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(); o.type = typ; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(AC.destination); o.start();
    g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.stop(AC.currentTime + d + .02); } catch (e) {}
}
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
const SLOTS = [[16,3,15,0],[22,26,21,27],[35,9,36,8],[4,21,1,20],[30,3,29,0],[14,26,13,27],[4,9,1,8],[35,21,36,20],[24,3,23,0],[30,26,29,27],[6,9,7,8],[33,21,30,20],[6,21,7,20],[33,9,30,8]];
const NPC = [], ANIM = [], PASS = [], TORE = [];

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
  for (let lx = 15; lx <= 24; lx++) for (let ly = 6; ly <= 12; ly++) O(lx, ly, cn);
  z.slots = [];
  z.ep.stationen.forEach((s, k) => {
    const sl = SLOTS[k]; if (!sl) return;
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
  (z.w.passanten || []).forEach((f, k) => PASS.push({ z, fig:f, pos:k * z.ring.length / 2 + 7, v:1.4 + k * .3, x:0, y:0, dir:"r" }));
  z.props = [];
  const rnd = zufall(z.i * 131 + 7);
  for (let ly = 0; ly < ZH; ly++) for (let lx = 0; lx < ZW; lx++) {
    const k = id(X + lx, Y + ly); if (walk[k] || occ[k] || nass[k]) continue;
    const ufer = z.w.ufer && (lx === 25 || lx === 29);
    const liste = ufer ? z.w.ufer : (z.w.unten && ly >= 15) ? z.w.unten.props : (z.w.ost && lx > 27) ? z.w.ost.props : z.w.props;
    if (rnd() > (ufer ? .55 : z.w.dichte * 1.15)) continue;
    const summe = liste.reduce((a, p) => a + p[1], 0); let wahl = rnd() * summe, name = liste[0][0];
    for (const p of liste) { wahl -= p[1]; if (wahl <= 0) { name = p[0]; break; } }
    const def = G.P[name]; if (!def) continue;
    const [pw, ph] = def;
    let frei = lx + pw <= ZW && ly + ph <= ZH;
    for (let a = 0; frei && a < pw; a++) for (let b = 0; b < ph; b++) { const kk = id(X + lx + a, Y + ly + b); if (walk[kk] || occ[kk] || nass[kk]) { frei = false; break; } }
    if (!frei) continue;
    for (let a = 0; a < pw; a++) for (let b = 0; b < ph; b++) occ[id(X + lx + a, Y + ly + b)] = 1;
    z.props.push({ name, lx, ly });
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
const levelOffen = i => i <= 0 || S.frei || !!S.stamps[E[i - 1].id];
function sperren() { TORE.forEach(t => { zu[t.k] = levelOffen(t.i + 1) ? 0 : 1; }); }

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
  z.slots.forEach(({ sl }) => { let stil = z.w.haus; if (z.welt === "teilung" && sl[2] > 27) stil = "plattenbau"; (G.HAUS[stil] || G.HAUS.fachwerk)(o, sl[2] * T, sl[3] * T, z.ep.farbe); });
  z.props.sort((a, b) => a.ly - b.ly).forEach(p => G.P[p.name][2](o, p.lx * T, p.ly * T, rnd, z.welt));
  (G.LM[z.ep.bild] || G.LM.start)(o, 15 * T, 6 * T, z.ep.farbe);
  G.kontur(ob);
  c.drawImage(ob, 0, 0);
  z.slots.forEach(({ sl, k }) => {
    const sx = sl[0] * T + (sl[0] < sl[2] ? -3 : sl[0] > sl[2] + 2 ? 9 : 10), sy = sl[1] * T + (sl[1] > sl[3] + 2 ? -2 : sl[1] < sl[3] ? 0 : -4), w2 = k + 1 > 9 ? 13 : 9;
    R(c, sx + 2, sy + 4, 1, 6, "#4a2f14"); R(c, sx - 2, sy - 3, w2, 9, "#1a1424"); R(c, sx - 1, sy - 2, w2 - 2, 7, "#fffdf3"); G.zahl(c, sx, sy - 1, k + 1, "#17212e");
  });
  z.cv = cv;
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
const ueberlagert = () => panelOffen() || dialogOffen() || $("#karte").classList.contains("offen") || $("#menue").classList.contains("offen") || $("#start").style.display !== "none";
addEventListener("keydown", ev => {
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
let SC = 3, VW = 0, VH = 0, camX = 0, camY = 0;
function groesse() {
  const m = Math.min(innerWidth, innerHeight);
  SC = istTouch ? (m < 500 ? 2 : 3) : Math.max(2, Math.min(4, Math.round(m / 260)));
  VW = Math.ceil(innerWidth / SC); VH = Math.ceil(innerHeight / SC);
  cv.width = VW; cv.height = VH; ctx.imageSmoothingEnabled = false;
}
addEventListener("resize", groesse);
cv.addEventListener("pointerdown", ev => {
  if (dialogOffen()) { dialogWeiter(); return; }
  if (panelOffen()) { schliesse(); return; }
  const wx = ev.clientX / SC + camX, wy = ev.clientY / SC + camY;
  const tx = Math.floor(wx / T), ty = Math.floor(wy / T);
  let npc = NPC.find(n => Math.abs(n.x - wx) < 10 && wy > n.y - 20 && wy < n.y + 4);
  if (!npc && tx >= 0 && ty >= 0 && tx < WT && ty < HT && besitzer[id(tx, ty)] >= 0) npc = NPC[besitzer[id(tx, ty)]];
  if (npc) { if (Math.hypot(npc.x - px, npc.y - py) < 34) sprich(npc); else laufeZu(npc.x, npc.y, npc); }
  else if (!laufeZu(wx, wy, null)) { const t = TORE.find(q => zu[q.k] && Math.abs(q.gx - wx) < 30 && Math.abs(q.gy - wy) < 30); if (t) pruefeTor(t.gx + 8, t.gy + 8); }
});

/* ---------- Aufgaben ---------- */
const stKey = (ei, si) => E[ei].id + ":" + si;
const totalSt = E.reduce((a, e) => a + e.stationen.length, 0);
const karten = i => E[i].stationen.filter((s, k) => S.done[stKey(i, k)]).length;
const alleStempel = () => E.every(e => S.stamps[e.id]);
const chronistVon = i => NPC.find(n => n.typ === "chronist" && n.ei === i);
const npcVon = (i, k) => NPC.find(n => n.typ === "station" && n.ei === i && n.si === k);
function aufgaben(i) {
  const e = E[i], L = [];
  L.push({ txt:i === 0 ? "Sprich mit Professorin Chrona: Wie funktioniert die Zeitreise?" : `Sprich mit der Chronistin: Warum beginnt und endet „${e.kurz}“?`, ok:!!S.chronik[e.id], npc:chronistVon(i) });
  e.stationen.forEach((s, k) => L.push({ txt:`Station ${k + 1}: ${s.rolle || "Person"} – „${s.t}“ (Wissenskarte holen)`, ok:!!S.done[stKey(i, k)], npc:npcVon(i, k), station:k }));
  const bereit = karten(i) === e.stationen.length && S.chronik[e.id];
  L.push({ txt:`Lege bei ${i === 0 ? "Professorin Chrona" : "der Chronistin"} die Prüfung ab${bereit ? "" : " (erst, wenn du alle Wissenskarten hast)"}`, ok:!!S.stamps[e.id], npc:chronistVon(i), gesperrt:!bereit });
  if (i < E.length - 1) { const key = e.id + ">" + E[i + 1].id; L.push({ txt:`Geh durch das Zeittor zu Level ${i + 1}: ${E[i + 1].kurz}`, ok:!!S.gesehen[key], tor:TORE[i], gesperrt:!levelOffen(i + 1) }); }
  else L.push({ txt:"Großes Finale: Hast du alle Level geschafft, wartet bei der Chronistin die Abschlussprüfung!", ok:!!S.finale, npc:chronistVon(i), gesperrt:!alleStempel() });
  return L;
}
function aktuelleAufgabe(i) {
  const L = aufgaben(i), a = L.find(x => !x.ok && !x.gesperrt) || L.find(x => !x.ok);
  if (a) return a;
  if (i < E.length - 1) return { txt:`Level geschafft! Weiter zu Level ${i + 1}: ${E[i + 1].kurz}`, ok:false, tor:TORE[i], fertig:true };
  return { txt:"Du hast die ganze Zeitreise geschafft! Deine Urkunde findest du im Zeitpass.", ok:true, fertig:true };
}
const zielPunkt = a => a ? (a.npc ? [a.npc.x, a.npc.y] : a.tor ? a.tor.ziel : null) : null;
function wegZeigen() {
  const a = aktuelleAufgabe(Math.max(0, zoneJetzt)); const p = zielPunkt(a);
  if (!p) { toast("Für diese Aufgabe musst du nirgends hinlaufen."); return; }
  if (Math.hypot(p[0] - px, p[1] - py) < 34 && a.npc) { sprich(a.npc); return; }
  if (!laufeZu(p[0], p[1], a.npc || null)) toast("Hierhin führt gerade kein offener Weg.");
}
$("#b-weg").onclick = wegZeigen;
function questAnzeigen() {
  const i = Math.max(0, zoneJetzt), e = E[i], a = aktuelleAufgabe(i), n = karten(i), m = e.stationen.length;
  $("#quest").style.setProperty("--epo", e.farbe);
  $("#q-level").textContent = "Level " + i; $("#q-titel").textContent = e.name;
  $("#q-text").textContent = a.txt;
  $("#q-bar").style.width = Math.round((n + (S.chronik[e.id] ? 1 : 0) + (S.stamps[e.id] ? 1 : 0)) / (m + 2) * 100) + "%";
  $("#q-fort").textContent = `Wissenskarten ${n}/${m}` + (S.stamps[e.id] ? " · Stempel ✓" : "");
}

/* ---------- Spielschleife ---------- */
let zoneJetzt = -1, naechster = null, tAlt = performance.now(), tSp = 0, tQ = 0;
const zoneAn = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return Z.findIndex(z => tx >= z.tx && tx < z.tx + ZW && ty >= z.ty && ty < z.ty + ZH); };
function schritt(t) {
  const dt = Math.min(.05, (t - tAlt) / 1000); tAlt = t;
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
  if (dx || dy) { if (dx && dy) dy = 0; schiebe(dx, dy, v); bewegt = true; dir = dx < 0 ? "l" : dx > 0 ? "r" : dy < 0 ? "u" : "d"; }
  else if (pfad && !pause) {
    const [wx, wy] = pfad[0], ex = wx - px, ey = wy - py, l = Math.hypot(ex, ey), st = Math.min(l, 100 * dt);
    if (l > .5) { px += ex / l * st; py += ey / l * st; bewegt = true; dir = Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? "l" : "r") : (ey < 0 ? "u" : "d"); }
    if (l < 1.5) pfad.shift();
    if (ziel && Math.hypot(ziel.x - px, ziel.y - py) < 24) { const n = ziel; pfad = null; ziel = null; sprich(n); }
    else if (pfad && !pfad.length) { pfad = null; if (ziel) { const n = ziel; ziel = null; sprich(n); } }
  }
  if (bewegt) lauf += dt * 8;
  PASS.forEach(p => {
    p.pos = (p.pos + p.v * dt) % p.z.ring.length;
    const a = p.z.ring[p.pos | 0], b = p.z.ring[((p.pos | 0) + 1) % p.z.ring.length], f = p.pos % 1;
    p.x = (p.z.tx + a[0] + (b[0] - a[0]) * f) * T + 8; p.y = (p.z.ty + a[1] + (b[1] - a[1]) * f) * T + 12;
    p.dir = b[0] > a[0] ? "r" : b[0] < a[0] ? "l" : b[1] > a[1] ? "d" : "u";
  });
  const zn = zoneAn(px, py);
  if (zn >= 0 && zn !== zoneJetzt) {
    const alt = zoneJetzt; zoneJetzt = zn; zeigeBanner(zn); leisteMarkieren(); questAnzeigen();
    if (alt >= 0 && zn === alt + 1) { const key = E[alt].id + ">" + E[zn].id; if (!S.gesehen[key]) { S.gesehen[key] = 1; S.xp += 5; aktualisiere(); setTimeout(() => tor(alt), 300); } }
  }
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
  const was = n.typ === "chronist" ? (n.ei === 0 ? "Professorin Chrona" : `Chronistin von „${E[n.ei].kurz}“`) : `${E[n.ei].stationen[n.si].rolle || "Person"} (Station ${n.si + 1})`;
  h.innerHTML = `${istTouch ? "<kbd>A</kbd>" : "<kbd>E</kbd>"} sprechen mit ${esc(was)}`; h.style.display = "block";
}
$("#hinweis").onclick = () => naechster && sprich(naechster);

/* ---------- Zeichnen ---------- */
const DRAUSSEN = ["savanne", "dorf", "wald", "aegaeis", "rom", "mittelalter", "barock", "stadt19", "modern", "weimar", "wueste", "teilung"];
const VOEGEL = ["savanne", "dorf", "wald", "aegaeis", "rom", "mittelalter", "barock", "modern", "wueste"];
const FALTER = ["dorf", "mittelalter", "barock", "modern", "rom"];
function zeichne(t) {
  camX = Math.round(Math.max(0, Math.min(WT * T - VW, px - VW / 2)));
  camY = Math.round(Math.max(0, Math.min(HT * T - VH, py - VH / 2 - 8)));
  if (WT * T < VW) camX = Math.round((WT * T - VW) / 2);
  if (HT * T < VH) camY = Math.round((HT * T - VH) / 2);
  ctx.fillStyle = "#17212e"; ctx.fillRect(0, 0, VW, VH);
  Z.forEach(z => { const x = z.tx * T - camX, y = z.ty * T - camY; if (x < VW && y < VH && x + ZW * T > 0 && y + ZH * T > 0) ctx.drawImage(z.cv, x, y); });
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
  const liste = [], sicht = (x, y) => x - camX > -24 && x - camX < VW + 24 && y - camY > -10 && y - camY < VH + 30;
  NPC.forEach(n => { if (sicht(n.x, n.y)) liste.push({ y:n.y, s:G.sprite(n.fig, n.typ === "chronist" ? "d" : richtung(n), 0), x:n.x, h:((t * 1.5 + n.x) | 0) % 2 }); });
  PASS.forEach(p => { if (sicht(p.x, p.y)) liste.push({ y:p.y, s:G.sprite(p.fig, p.dir, (t * 4 | 0) % 2), x:p.x, h:0 }); });
  liste.push({ y:py, s:G.sprite(spielerLook(), dir, bewegt ? (lauf | 0) % 2 : 0), x:px, h:0 });
  liste.sort((a, b) => a.y - b.y).forEach(o => ctx.drawImage(o.s, Math.round(o.x - 10 - camX), Math.round(o.y - 24 - camY - o.h)));
  if (S.name) { ctx.font = "bold 8px Lexend, system-ui"; ctx.textBaseline = "top"; const w = Math.ceil(ctx.measureText(S.name).width) + 6, x = Math.round(px - camX - w / 2), y = Math.round(py - camY - 36);
    R(ctx, x - 1, y - 1, w + 2, 12, "#1a1424"); R(ctx, x, y, w, 10, FARBEN[S.farbe % 4][0]); ctx.fillStyle = "#fff"; ctx.fillText(S.name, x + 3, y + 1); }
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
  if (z && DRAUSSEN.includes(z.welt)) for (let i = 0; i < 3; i++) { const cx = ((i * 700 + t * 9) % (VW + 500)) - 250, cy = ((i * 311 + Math.sin(t * .05 + i) * 40) % (VH + 100)) - 20; G.ell(ctx, Math.round(cx), Math.round(cy), 90, 34, "rgba(23,33,46,.07)"); }
  if (z && z.welt === "eiszeit") for (let i = 0; i < 60; i++) { const sx = (i * 53 + Math.sin(t + i) * 8 + t * 6) % VW, sy = (i * 97 + t * (18 + i % 5 * 4)) % VH; R(ctx, sx, sy, i % 3 ? 1 : 2, i % 3 ? 1 : 2, "#ffffff"); }
  if (z && z.welt === "wueste") for (let i = 0; i < 20; i++) { const sx = (i * 71 + t * (30 + i % 4 * 10)) % VW, sy = (i * 53 + Math.sin(t * 2 + i) * 4) % VH; R(ctx, sx, sy, 2, 1, "rgba(240,217,160,.8)"); }
  if (z && z.welt === "all") for (let i = 0; i < 4; i++) { const ph = (t * .3 + i * .27) % 1, sx = (i * 137) % VW + ph * 120, sy = (i * 89) % VH + ph * 40; R(ctx, sx, sy, 2, 1, `rgba(255,255,255,${1 - ph})`); }
  if (z && VOEGEL.includes(z.welt)) for (let i = 0; i < 3; i++) { const bx = ((t * (22 + i * 6) + i * 260) % (VW + 80)) - 40, by = 40 + i * 47 + Math.sin(t * 1.3 + i) * 10, fl = ((t * 6 + i) | 0) % 2; R(ctx, bx, by, 2, 1, "#1a1424"); R(ctx, bx - 2, by - fl, 2, 1, "#1a1424"); R(ctx, bx + 2, by - fl, 2, 1, "#1a1424"); }
  if (z && FALTER.includes(z.welt)) for (let i = 0; i < 5; i++) { const bx = (i * 173 + Math.sin(t * .7 + i) * 60 + 400) % VW, by = (i * 131 + Math.cos(t * .9 + i * 2) * 30 + 300) % VH, fl = ((t * 10 + i) | 0) % 2, f = ["#f2e14a", "#ffffff", "#e86a8a", "#8ab0ff", "#e06d06"][i]; R(ctx, bx - 2, by, 2, fl ? 2 : 1, f); R(ctx, bx + 1, by, 2, fl ? 2 : 1, f); R(ctx, bx, by, 1, 2, "#1a1424"); }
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
  const x = p[0] - camX, y = p[1] - camY - 42, b = Math.round(Math.sin(t * 6) * 2);
  if (x > 8 && x < VW - 8 && y > 8 && y < VH - 8) {
    if (naechster && a.npc === naechster) return;
    R(ctx, x - 6, y - 3 + b, 13, 7, "#1a1424"); R(ctx, x - 5, y - 2 + b, 11, 5, "#ffe27a");
    for (let i = 0; i < 6; i++) { R(ctx, x - 6 + i, y + 4 + i + b, 13 - i * 2, 1, "#1a1424"); R(ctx, x - 5 + i, y + 3 + i + b, 11 - i * 2, 1, "#ffe27a"); }
  } else {
    const cx = VW / 2, cy = VH / 2, ang = Math.atan2(y + 42 - cy, x - cx);
    const fx = Math.abs((VW / 2 - 22) / (Math.cos(ang) || 1e-6)), fy = Math.abs((VH / 2 - 22) / (Math.sin(ang) || 1e-6)), r = Math.min(fx, fy) - 4 + b;
    ctx.save(); ctx.translate(Math.round(cx + Math.cos(ang) * r), Math.round(cy + Math.sin(ang) * r)); ctx.rotate(ang);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = "#1a1424"; ctx.fillRect(-7 + i, -10 + i, 1, 20 - i * 2); ctx.fillStyle = "#ffe27a"; ctx.fillRect(-6 + i, -8 + i, 1, Math.max(0, 16 - i * 2)); }
    ctx.restore();
  }
}
function richtung(n) { const ex = px - n.x, ey = py - n.y; if (Math.hypot(ex, ey) > 60) return "d"; return Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? "l" : "r") : (ey < 0 ? "u" : "d"); }

/* ---------- Banner, Toast, Minikarte, Leiste ---------- */
let bannerT, toastT;
function zeigeBanner(i) {
  const b = $("#banner"); b.style.setProperty("--epo", E[i].farbe);
  b.querySelector("b").textContent = "Level " + i + " · " + E[i].name; b.querySelector("span").textContent = E[i].zeit;
  b.classList.add("zeig"); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove("zeig"), 2600); melodie([523, 659]);
}
function toast(html, ms = 2600) { const t = $("#toast"); t.innerHTML = html; t.classList.add("zeig"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("zeig"), ms); }
const mini = $("#mini");
function zeichneMini(t = 0) {
  mini.width = COLS * 8; mini.height = ROWS * 6; const c = mini.getContext("2d");
  c.fillStyle = "#17212e"; c.fillRect(0, 0, mini.width, mini.height);
  Z.forEach(z => { c.fillStyle = levelOffen(z.i) ? z.ep.farbe : "#3a4252"; c.globalAlpha = S.stamps[z.ep.id] ? 1 : .6; c.fillRect(z.c * 8 + 1, z.r * 6 + 1, 6, 4); });
  c.globalAlpha = 1; mini.style.height = (150 * ROWS * 6 / (COLS * 8)) + "px";
  if ((t / 400 | 0) % 2) { c.fillStyle = "#fff"; c.fillRect(Math.floor(px / T / ZW * 8), Math.floor(py / T / ZH * 6), 1, 1); }
}
setInterval(() => zeichneMini(performance.now()), 400);
mini.addEventListener("click", () => karte(true));
function zeichneLeiste() {
  $("#leiste-unten").innerHTML = E.map((e, i) => `<button data-z="${i}" ${levelOffen(i) ? "" : "disabled"}><i class="${S.stamps[e.id] ? "stempel" : ""}" style="color:${e.farbe}"></i>${i} ${esc(e.kurz)}${levelOffen(i) ? "" : " 🔒"}</button>`).join("");
  leisteMarkieren();
}
function leisteMarkieren() {
  document.querySelectorAll("#leiste-unten button").forEach(b => { const h = +b.dataset.z === zoneJetzt; b.classList.toggle("hier", h); if (h) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
  const h = document.querySelector("#leiste-unten .hier"); if (h) h.scrollIntoView({ block:"nearest", inline:"nearest" });
}
$("#leiste-unten").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b && !b.disabled) reise(+b.dataset.z); });
function reise(i) {
  if (!levelOffen(i)) { toast(`Level ${i} ist noch verschlossen.`); return; }
  px = (Z[i].tx + 20) * T + 8; py = (Z[i].ty + 15) * T + 12; pfad = null; ziel = null; zoneJetzt = i; zeigeBanner(i); leisteMarkieren(); questAnzeigen(); karte(false);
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
    k.drawImage(z.cv, zx, zy, zw, zh);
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

/* ---------- Dialog ---------- */
const dlg = $("#dialog");
const dialogOffen = () => dlg.classList.contains("offen");
let tippen = null, seiten = [], seiteNr = 0, knoepfe = [];
function portrait(cvs, fig) { const c = cvs.getContext("2d"); c.clearRect(0, 0, cvs.width, cvs.height); c.drawImage(G.sprite(fig, "d", 0), 0, 0); }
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
    $("#d-knoepfe").innerHTML = `<button>Weiter ▶</button>`; $("#d-knoepfe button").onclick = ev => { ev.stopPropagation(); dialogWeiter(); }; return;
  }
  $("#d-knoepfe").innerHTML = knoepfe.map((k, i) => `<button data-i="${i}" ${k[2] ? "disabled" : ""}>${esc(k[0])}</button>`).join("");
  $("#d-knoepfe").querySelectorAll("button").forEach(b => b.onclick = ev => { ev.stopPropagation(); const k = knoepfe[+b.dataset.i]; dialogZu(); k[1] && k[1](); });
}
function dialogWeiter() {
  if (tippen) { fertigTippen(); return; }
  if (seiteNr < seiten.length - 1) { seiteNr++; tippeSeite(); return; }
  const k = knoepfe.find(x => !x[2]); dialogZu(); k && k[1] && k[1]();
}
function dialogZu() { dlg.classList.remove("offen"); document.body.classList.remove("dlg-offen"); clearInterval(tippen); tippen = null; questAnzeigen(); }
dlg.addEventListener("click", ev => { if (!ev.target.closest("button")) dialogWeiter(); });

function sprich(n) {
  pfad = null; ziel = null; ton(880, .05);
  if (n.typ === "chronist") return sprichChronistin(n);
  const s = E[n.ei].stationen[n.si], fertig = S.done[stKey(n.ei, n.si)];
  dialog((s.rolle || "Zeitzeuge") + " · Station " + (n.si + 1), n.fig, [s.hallo || s.txt[0], fertig ? "Schön, dich wiederzusehen! Willst du noch einmal nachlesen?" : "Hör mir gut zu und beantworte danach meine Frage – dann bekommst du eine Wissenskarte."],
    [[fertig ? "Nochmal lesen" : "Zuhören & Wissenskarte holen", () => station(n.ei, n.si)], ["Tschüss", null]]);
}
function sprichChronistin(n) {
  const i = n.ei, e = E[i], name = i === 0 ? "Professorin Chrona" : "Chronistin · Level " + i;
  const fehlt = e.stationen.length - karten(i), letzt = i === E.length - 1;
  if (!S.chronik[e.id]) return dialog(name, n.fig, [`Willkommen in Level ${i}: „${e.name}“ (${e.zeit})!`, "Bevor du losziehst, erkläre ich dir, warum diese Epoche beginnt und warum sie endet. Das ist der Rahmen für alles, was du hier lernst."], [["Steckbrief lesen", () => zentrale(i)], ["Später", null]]);
  if (fehlt > 0) return dialog(name, n.fig, `Sprich mit allen Menschen in diesem Level und löse ihre Fragen. Dir fehlen noch ${fehlt} Wissenskarte${fehlt === 1 ? "" : "n"}. Der gelbe Pfeil zeigt dir den Weg!`, [["Weg zur nächsten Person", wegZeigen], ["Steckbrief", () => zentrale(i)], ["Tschüss", null]]);
  if (!S.stamps[e.id]) return dialog(name, n.fig, "Du hast alle Wissenskarten gesammelt – stark! Bist du bereit für die Prüfung? Erst ordnest du Ereignisse auf dem Zeitstrahl, dann beantwortest du Fragen. Mit 80 % öffnet sich das Zeittor.", [["Prüfung starten", () => pruefung(i)], ["Erst nochmal lernen", () => wissensbuch(i)], ["Später", null]]);
  if (letzt && alleStempel() && !S.finale) return dialog(name, n.fig, ["Unglaublich – du hast alle Level geschafft!", "Jetzt wartet das große Finale: Bring alle Epochen in die richtige Reihenfolge und beantworte Fragen aus der ganzen Zeitreise. Danach bekommst du deine Urkunde."], [["Großes Finale starten", finale], ["Später", null]]);
  if (letzt && S.finale) return dialog(name, n.fig, "Du bist ein echter Profi der Zeitreise! Deine Urkunde findest du im Zeitpass.", [["Urkunde zeigen", urkunde], ["Tschüss", null]]);
  return dialog(name, n.fig, letzt ? "Level geschafft! Für das große Finale brauchst du die Stempel aller Level – schau in deinen Zeitpass, welche noch fehlen." : `Level geschafft! Das Zeittor zu Level ${i + 1} („${E[i + 1].kurz}“) ist offen. Gute Reise!`, [[letzt ? "Zeitpass" : "Zum Zeittor laufen", letzt ? zeitpass : wegZeigen], ["Prüfung wiederholen", () => pruefung(i)], ["Tschüss", null]]);
}

/* ---------- Fortschritt ---------- */
function aktualisiere() {
  const st = Object.keys(S.done).length + "/" + totalSt, sp = Object.keys(S.stamps).length + "/" + E.length;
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
function schliesse() { panel.classList.remove("offen"); questAnzeigen(); }
$("#schliessen").addEventListener("click", schliesse);
const wissen = s => s.merke || s.txt[0];

function frageHTML(f, idd) {
  const ant = mische(f.a.map((t, k) => ({ t, k })));
  return `<div class="frage" id="${idd}"><h3>Quizfrage: ${esc(f.q)}</h3>${ant.map(a => `<button class="antw" data-k="${a.k}">${esc(a.t)}</button>`).join("")}<div class="rueck" aria-live="polite"></div></div>`;
}
function frageBinden(idd, f, beiRichtig) {
  const box = document.getElementById(idd);
  box.addEventListener("click", ev => {
    const b = ev.target.closest(".antw"); if (!b || b.disabled) return;
    const r = box.querySelector(".rueck");
    if (b.dataset.k === "0") { b.classList.add("ok"); box.querySelectorAll(".antw").forEach(x => x.disabled = true); r.className = "rueck ok"; r.textContent = "Richtig! " + (f.e || ""); melodie([660, 880, 1320]); beiRichtig && beiRichtig(); }
    else { b.classList.add("falsch"); b.disabled = true; r.className = "rueck falsch"; r.textContent = "Noch nicht richtig – lies noch einmal oben nach und versuch es erneut."; ton(160, .15, "sawtooth"); }
  });
}
function station(ei, si) {
  const e = E[ei], s = e.stationen[si], k = stKey(ei, si);
  let h = `<div class="sprecher"><canvas data-fig="${esc(s.figur || "default")}" width="20" height="26"></canvas><div><b>${esc(s.rolle || "")}</b>${esc(s.hallo || "")}</div></div>`;
  h += `<span class="tag">Level ${ei} · Station ${si + 1} von ${e.stationen.length}</span>${s.z ? `<span class="tag">${esc(s.z)}</span>` : ""}${s.bp ? `<span class="tag">Bildungsplan ${esc(s.bp)}</span>` : ""}`;
  h += s.txt.map(p => `<p>${esc(p)}</p>`).join("");
  if (s.merke) h += `<div class="kasten merke"><h3>Merke</h3>${esc(s.merke)}</div>`;
  if (s.mehr && s.mehr.length) h += `<div class="kasten genauer"><h3>Genauer hingeschaut</h3>${s.mehr.map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
  if (s.wusst) h += `<div class="kasten wusst"><h3>Wusstest du?</h3>${esc(s.wusst)}</div>`;
  if (s.begriffe && s.begriffe.length) h += `<div class="kasten"><h3>Fachbegriffe</h3><dl>${s.begriffe.map(b => `<dt>${esc(b[0])}</dt><dd>${esc(b[1])}</dd>`).join("")}</dl></div>`;
  if (s.f) h += frageHTML(s.f, "fr");
  h += `<div id="belohnung">${S.done[k] ? `<p class="rueck ok" style="margin-top:12px">Diese Wissenskarte hast du schon.</p>` : ""}</div><div class="reihe" id="nach"></div>`;
  zeigePanel(s.t, `Level ${ei} · ${e.name}`, e.farbe, h);
  const weiter = () => {
    const a = aktuelleAufgabe(ei);
    $("#nach").innerHTML = `<button class="knopf voll" id="wz">${a.npc && a.npc.typ === "station" ? "Weiter zu Station " + (a.npc.si + 1) : a.tor ? "Zum Zeittor" : "Zur Chronistin"}</button><button class="knopf" id="zu2">Zurück ins Spiel</button>`;
    $("#wz").onclick = () => { schliesse(); wegZeigen(); }; $("#zu2").onclick = schliesse;
  };
  if (s.f) frageBinden("fr", s.f, () => {
    if (!S.done[k]) { S.done[k] = 1; S.xp += 10; aktualisiere();
      $("#belohnung").innerHTML = `<div class="kasten ergebnis neu-karte"><h3>Neue Wissenskarte! (+10 XP)</h3><div class="wkarte" style="--epo:${e.farbe}"><b>${esc(s.t)}</b>${esc(wissen(s))}</div><p style="margin:8px 0 0;font-size:14px">Alle Karten findest du im Wissensbuch. Noch ${e.stationen.length - karten(ei)} in diesem Level.</p></div>`;
      if (karten(ei) === e.stationen.length) toast(`<b>Alle Wissenskarten in Level ${ei}!</b><br>Jetzt zur Prüfung bei der Chronistin.`, 3500); }
    weiter(); $("#belohnung").scrollIntoView({ block:"nearest", behavior:"smooth" });
  });
  if (!s.f || S.done[k]) weiter();
}
function zentrale(i) {
  const e = E[i], ch = chronistVon(i), neu = !S.chronik[e.id];
  if (neu) { S.chronik[e.id] = 1; S.xp += 5; aktualisiere(); }
  let h = `<div class="sprecher"><canvas data-fig="${esc(ch ? ch.fig : "lehrerin")}" width="20" height="26"></canvas><div><b>${i === 0 ? "Professorin Chrona" : "Chronistin"}</b>Jede Epoche hat einen Anfang und ein Ende – und meistens einen Grund dafür.</div></div>
    ${neu ? `<div class="kasten ergebnis neu-karte"><b>Aufgabe erledigt (+5 XP).</b> Als Nächstes: Sprich mit den Menschen in diesem Level.</div>` : ""}
    <span class="tag">Level ${i}</span><span class="tag">${esc(e.zeit)}</span>${e.bp ? `<span class="tag">Bildungsplan ${esc(e.bp)}</span>` : ""}
    <div class="kasten beginn"><h3>Warum beginnt diese Epoche?</h3><b>${esc(e.beginn.ereignis)}</b><br>${esc(e.beginn.grund)}</div>
    <div class="kasten ende"><h3>Warum endet sie?</h3><b>${esc(e.ende.ereignis)}</b><br>${esc(e.ende.grund)}</div>
    <h3>Menschen in diesem Level</h3><ul class="aufgaben">${e.stationen.map((s, k) => `<li><span class="haken ${S.done[stKey(i, k)] ? "ja" : ""}">${S.done[stKey(i, k)] ? "✓" : ""}</span><div style="flex:1"><b>Station ${k + 1}: ${esc(s.t)}</b><br><small>${esc(s.rolle || "")}</small></div><button class="knopf" data-s="${k}" style="min-height:38px;padding:2px 10px">Hin</button></li>`).join("")}</ul>
    <div class="reihe"><button class="knopf voll" id="wz">Los: zur nächsten Aufgabe</button>${karten(i) === e.stationen.length ? `<button class="knopf" id="pruef">${S.stamps[e.id] ? "Prüfung wiederholen" : "Prüfung starten"}</button>` : ""}</div>`;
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
  frageBinden("tf", f, () => { if (!S.tore[key]) { S.tore[key] = 1; S.xp += 5; aktualisiere(); } });
  $("#zu2").onclick = schliesse;
}
function pruefung(ei) {
  const e = E[ei];
  if (karten(ei) < e.stationen.length || !S.chronik[e.id]) { zeigePanel("Prüfung: " + e.kurz, "noch nicht bereit", e.farbe, `<p>Für die Prüfung brauchst du alle Wissenskarten dieses Levels und den Steckbrief der Chronistin.</p><div class="reihe"><button class="knopf voll" id="zu2">Weiter sammeln</button></div>`); $("#zu2").onclick = () => { schliesse(); wegZeigen(); }; return; }
  const ev = mische(e.zeitstrahl || []), sortiert = (e.zeitstrahl || []).slice().sort((x, y) => x[0] - y[0]);
  zeitstrahlSpiel(ev, sortiert, z => z[2], z => z[1], "Prüfung: " + e.kurz, "Teil 1 von 2: Zeitstrahl", e.farbe, f => quiz(ei, f));
}
function zeitstrahlSpiel(ev, sortiert, nameF, jahrF, titel, unter, farbe, danach) {
  let gesetzt = 0, fehler = 0;
  const male = () => {
    let h = `<p><b>Zeitstrahl:</b> Tippe die Ereignisse in der richtigen Reihenfolge an – das früheste zuerst.</p>
      <div class="zs-ziel" aria-live="polite">${sortiert.slice(0, gesetzt).map(z => `<div><b>${esc(jahrF(z))}</b>${esc(nameF(z))}</div>`).join("") || "<div>noch leer</div>"}</div>
      <div>${ev.filter(z => sortiert.indexOf(z) >= gesetzt).map(z => `<button class="antw" data-i="${ev.indexOf(z)}">${esc(nameF(z))}</button>`).join("")}</div><p class="rueck" id="zsr"></p>`;
    if (gesetzt === sortiert.length) h += `<div class="kasten ergebnis">Zeitstrahl fertig – mit <b>${fehler}</b> Fehlversuch${fehler === 1 ? "" : "en"}.</div><div class="reihe"><button class="knopf voll" id="zumquiz">Weiter zu den Fragen</button></div>`;
    zeigePanel(titel, unter, farbe, h);
    inhalt.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
      const z = ev[+b.dataset.i];
      if (z === sortiert[gesetzt]) { gesetzt++; ton(700 + gesetzt * 40, .08); male(); }
      else { fehler++; ton(160, .15, "sawtooth"); b.classList.add("falsch", "wackel"); const r = $("#zsr"); r.className = "rueck falsch"; r.textContent = "Noch nicht – es gibt ein früheres Ereignis."; setTimeout(() => b.classList.remove("wackel", "falsch"), 500); }
    });
    const q = $("#zumquiz"); if (q) q.onclick = () => danach(fehler);
  };
  if (sortiert.length) male(); else danach(0);
}
function fragenRunde(fr, titel, farbe, grenze, fertig) {
  let n = 0, richtig = 0;
  const zeige = () => {
    if (n >= fr.length) return fertig(richtig, Math.round(richtig / fr.length * 100) >= grenze);
    const f = fr[n]; let erster = true;
    zeigePanel(titel, `Frage ${n + 1} von ${fr.length}`, farbe, `<div class="balken" style="margin-bottom:12px"><i style="width:${n / fr.length * 100}%"></i></div>` + frageHTML(f, "qz") + `<div class="reihe"><button class="knopf voll" id="naechste" hidden>Nächste Frage</button></div>`);
    $("#qz").addEventListener("click", evt => { const b = evt.target.closest(".antw"); if (b && b.dataset.k !== "0") erster = false; }, true);
    frageBinden("qz", f, () => { if (erster) richtig++; $("#naechste").hidden = false; $("#naechste").focus(); });
    $("#naechste").onclick = () => { n++; zeige(); };
  };
  zeige();
}
function quiz(ei, zsFehler) {
  const e = E[ei], fr = mische(e.stationen.filter(s => s.f).map(s => s.f)).slice(0, 5);
  if (e.id !== "start") fr.push({ q:`Womit beginnt die Epoche „${e.kurz}“?`, a:[e.beginn.ereignis, ...andere(ei, "beginn", 2)], e:e.beginn.grund });
  if (e.id !== "start" && !e.ende.ereignis.startsWith("offen")) fr.push({ q:`Womit endet die Epoche „${e.kurz}“?`, a:[e.ende.ereignis, ...andere(ei, "ende", 2)], e:e.ende.grund });
  fragenRunde(fr, "Prüfung: " + e.kurz, e.farbe, 80, (richtig, ok) => {
    const neu = ok && !S.stamps[e.id];
    if (neu) { S.stamps[e.id] = 1; S.xp += 50; aktualisiere(); }
    if (ok) melodie([523, 659, 784, 1047]);
    const proz = Math.round(richtig / fr.length * 100);
    let h = `<div class="kasten ergebnis" aria-live="polite"><h3>${richtig} von ${fr.length} Fragen beim ersten Versuch richtig = ${proz} %</h3>Zeitstrahl: ${zsFehler} Fehlversuch${zsFehler === 1 ? "" : "e"}.</div>`;
    if (ok) {
      h += `<p class="rueck ok">${neu ? `Level ${ei} geschafft! Der Stempel ist in deinem Zeitpass (+50 XP).` : "Bestanden!"}</p>`;
      if (ei < E.length - 1) h += `<div class="kasten merke"><h3>Das Zeittor zu Level ${ei + 1} ist offen!</h3>Weiter geht es mit „${esc(E[ei + 1].name)}“ (${esc(E[ei + 1].zeit)}).</div>`;
      h += `<h3>Das hast du in Level ${ei} gelernt</h3><div class="wkarten">${e.stationen.map(s => `<div class="wkarte" style="--epo:${e.farbe}"><b>${esc(s.t)}</b>${esc(wissen(s))}</div>`).join("")}</div>`;
    } else h += `<p class="rueck falsch">Du brauchst 80 %. Lies deine Wissenskarten im Wissensbuch noch einmal und versuch es erneut.</p>`;
    h += `<div class="reihe">${ok && ei < E.length - 1 ? `<button class="knopf voll" id="wz">Zum Zeittor laufen</button>` : ""}${ok ? "" : `<button class="knopf voll" id="buch">Wissensbuch öffnen</button><button class="knopf" id="nochmal">Noch einmal</button>`}<button class="knopf" id="zu2">Zurück ins Spiel</button></div>`;
    zeigePanel(ok ? "Level geschafft!" : "Fast geschafft", "Ergebnis · " + e.kurz, e.farbe, h);
    const wz = $("#wz"); if (wz) wz.onclick = () => { schliesse(); wegZeigen(); };
    const b = $("#buch"); if (b) b.onclick = () => wissensbuch(ei);
    const nm = $("#nochmal"); if (nm) nm.onclick = () => pruefung(ei);
    $("#zu2").onclick = schliesse;
    if (neu && ei < E.length - 1) toast(`<b>Zeittor zu Level ${ei + 1} geöffnet!</b>`, 3000);
  });
}
function finale() {
  const ep = E.slice(1), sortiert = ep.slice(), ev = mische(ep);
  zeitstrahlSpiel(ev, sortiert, e => e.name, e => e.zeit, "Großes Finale", "Teil 1: Alle Epochen in die richtige Reihenfolge", "#e06d06", () => {
    const alle = []; E.forEach(e => e.stationen.forEach(s => s.f && alle.push(s.f)));
    const fr = mische(alle).slice(0, 10).concat(mische(E.slice(1, -1)).slice(0, 2).map(e => ({ q:`Womit endet „${e.kurz}“?`, a:[e.ende.ereignis, ...andere(E.indexOf(e), "ende", 2)], e:e.ende.grund })));
    fragenRunde(fr, "Großes Finale", "#e06d06", 70, (richtig, ok) => {
      if (ok && !S.finale) { S.finale = true; S.xp += 100; aktualisiere(); melodie([523, 659, 784, 1047, 1319]); }
      if (ok) return urkunde();
      zeigePanel("Großes Finale", "Noch nicht ganz", "#e06d06", `<p class="rueck falsch">${richtig} von ${fr.length} richtig. Du brauchst 70 % – blättere im Wissensbuch und versuch es nochmal!</p><div class="reihe"><button class="knopf voll" id="buch">Wissensbuch</button><button class="knopf" id="nochmal">Nochmal</button></div>`);
      $("#buch").onclick = () => wissensbuch(); $("#nochmal").onclick = finale;
    });
  });
}
function urkunde() {
  const d = new Date().toLocaleDateString("de-DE", { day:"numeric", month:"long", year:"numeric" });
  zeigePanel("Urkunde", "Zeitreise geschafft!", "#e06d06", `<div class="urkunde"><canvas data-fig="spieler" width="20" height="26" style="width:80px;height:104px;image-rendering:pixelated"></canvas>
    <h2>Urkunde</h2><p>Hiermit wird bestätigt, dass</p><div class="name">${esc(S.name || "Zeitreisende Person")}</div>
    <p>die Zeitreise der <b>HistoryMap</b> vom Urknall bis heute gemeistert hat:<br>alle ${E.length} Level, ${Object.keys(S.done).length} Wissenskarten und das große Finale.</p>
    <p><b>${S.xp} XP</b> · ${esc(d)}</p></div>
    <div class="reihe"><button class="knopf voll" id="druck">Drucken</button><button class="knopf" id="zu2">Zurück ins Spiel</button></div>`);
  $("#druck").onclick = () => { try { window.print(); } catch (e) {} };
  $("#zu2").onclick = schliesse;
}

function aufgabenPanel() {
  const i = Math.max(0, zoneJetzt), e = E[i], L = aufgaben(i), jetzt = aktuelleAufgabe(i);
  zeigePanel("Aufgaben · Level " + i, e.name, e.farbe, `
    <p>So schaffst du dieses Level: Erledige die Aufgaben von oben nach unten. Der gelbe Pfeil in der Spielwelt zeigt immer auf die markierte Aufgabe.</p>
    <ul class="aufgaben">${L.map((a, k) => `<li class="${a === jetzt ? "jetzt" : ""} ${a.gesperrt && !a.ok ? "zu" : ""}"><span class="haken ${a.ok ? "ja" : ""}">${a.ok ? "✓" : a.gesperrt ? "🔒" : ""}</span><div style="flex:1">${esc(a.txt)}</div>${!a.ok && !a.gesperrt && (a.npc || a.tor) ? `<button class="knopf" data-a="${k}" style="min-height:38px;padding:2px 10px">Hin</button>` : ""}</li>`).join("")}</ul>
    <div class="kasten merke"><h3>Fortschritt</h3>Wissenskarten: ${karten(i)}/${e.stationen.length} · Prüfung: ${S.stamps[e.id] ? "bestanden ✓" : "offen"} · Gesamt: ${Object.keys(S.stamps).length}/${E.length} Level</div>
    <div class="reihe"><button class="knopf voll" id="wz">Weg zur nächsten Aufgabe</button><button class="knopf" id="buch">Wissensbuch</button></div>`);
  inhalt.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const a = L[+b.dataset.a], p = zielPunkt(a); schliesse(); if (p) laufeZu(p[0], p[1], a.npc || null); });
  $("#wz").onclick = () => { schliesse(); wegZeigen(); }; $("#buch").onclick = () => wissensbuch(i);
}
$("#b-aufg").onclick = aufgabenPanel;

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
        <div class="wkarten">${e.stationen.map((s, k) => S.done[stKey(i, k)] ? `<div class="wkarte" style="--epo:${e.farbe}"><b>${esc(s.t)}</b>${esc(wissen(s))}<br><button class="knopf" data-l="${i}:${k}" style="min-height:34px;padding:0 10px;margin-top:8px;font-size:13px">ganz lesen</button></div>` : `<div class="wkarte leer"><b>Station ${k + 1}: ???</b>Sprich mit ${esc(s.rolle || "der Person")}, um diese Karte zu bekommen.</div>`).join("")}</div>`;
    }).join("")}`);
  inhalt.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { const [i, k] = b.dataset.l.split(":").map(Number); station(i, k); });
  const a = $("#alle"); if (a) a.onclick = () => wissensbuch();
}
$("#b-buch").onclick = () => wissensbuch();

function zeitpass() {
  zeigePanel("Zeitpass" + (S.name ? " von " + S.name : ""), Object.keys(S.stamps).length + " von " + E.length + " Stempeln", "#1d5bd8",
    `<div class="sprecher"><canvas data-fig="spieler" width="20" height="26"></canvas><div><b>${esc(S.name || "Zeitreisende Person")}</b>Wissenskarten: ${Object.keys(S.done).length} von ${totalSt} · XP: ${S.xp}</div></div>
    ${S.finale ? `<div class="kasten ergebnis"><b>Du hast die Zeitreise geschafft!</b> <button class="knopf" id="urk" style="margin-left:8px">Urkunde zeigen</button></div>` : ""}
    <div class="paesse">${E.map((e, i) => `<button class="pass ${S.stamps[e.id] ? "hat" : ""}" style="--epo:${e.farbe}" data-z="${i}" ${levelOffen(i) ? "" : "disabled"}><div class="rund">${S.stamps[e.id] ? "✓" : levelOffen(i) ? i : "🔒"}</div>Level ${i}<br>${esc(e.kurz)}</button>`).join("")}</div>
    <div class="reihe" style="margin-top:24px"><button class="knopf voll" id="neu">Figur &amp; Name ändern</button><button class="knopf" id="reset">Fortschritt zurücksetzen</button></div><p id="resetfrage"></p>`);
  inhalt.querySelectorAll(".pass").forEach(b => b.onclick = () => { schliesse(); reise(+b.dataset.z); });
  $("#neu").onclick = () => { schliesse(); startDialog(false); };
  const u = $("#urk"); if (u) u.onclick = urkunde;
  $("#reset").onclick = () => {
    $("#resetfrage").innerHTML = `<b>Wirklich alles löschen?</b> <button class="knopf" id="resetja" style="color:var(--lo-rot)">Ja, löschen</button>`;
    $("#resetja").onclick = () => { Object.assign(S, { xp:0, done:{}, stamps:{}, tore:{}, gesehen:{}, chronik:{}, finale:false }); aktualisiere(); reise(0); zeitpass(); };
  };
}
$("#b-pass").onclick = zeitpass;

function steuerungHTML() {
  return `<div class="steuer">
    <div class="kasten"><h3>Am Computer</h3><div class="tasten"><span></span><span>↑</span><span></span><span>←</span><span>↓</span><span>→</span></div><br>Laufen mit den <b>Pfeiltasten</b> oder <b>W A S D</b>, rennen mit <b>Umschalt</b>.<br>Sprechen mit <b>E</b>, <b>Leertaste</b> oder <b>Enter</b>.<br>Oder einfach auf den Weg oder eine Person <b>klicken</b>.<br><small>M = Karte · B = Wissensbuch · Q = Weg zeigen · H = Hilfe</small></div>
    <div class="kasten"><h3>Am Handy / Tablet</h3>Laufen mit dem <b>Steuerkreuz</b> unten links.<br>Sprechen mit dem blauen <b>A-Knopf</b> unten rechts.<br>Oder einfach auf den Weg oder eine Person <b>tippen</b> – deine Figur läuft selbst hin.<br>Menü: <b>☰</b> oben rechts.</div>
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
  const figs = Object.keys(G.FIG).filter(k => k !== "spieler");
  zeigePanel("Für Lehrkräfte", "Ablauf, Bildungsplan, Erweitern", "#17212e", `
    <div class="kasten merke"><h3>Alle Level freischalten</h3>Normalerweise öffnet sich ein Level erst, wenn das vorige geschafft ist. Zum Vorführen oder für gezielte Themen können Sie alle Level freischalten (gilt nur auf diesem Gerät).<div class="reihe"><button class="knopf ${S.frei ? "" : "voll"}" id="frei">${S.frei ? "Sperren wieder aktivieren" : "Alle Level freischalten"}</button></div></div>
    <h3>Ablauf für Schülerinnen und Schüler</h3>
    <p>Jede Epoche ist ein Level. Pro Level: Steckbrief bei der Chronistin (Beginn und Ende der Epoche) → alle Stationen besuchen, Text lesen, Quizfrage lösen (= Wissenskarte) → Epochen-Prüfung aus Zeitstrahl und Fragen (80 %) → Zeittor öffnet sich. Nach dem letzten Level: Finale (alle Epochen ordnen + 12 Fragen, 70 %) und Urkunde zum Drucken. Das Wissensbuch fasst alle Kernaussagen zusammen.</p>
    <h3>Erweitern</h3>
    <p>Alle Inhalte stehen in <b>epochen.js</b>, die Pixelgrafik in <b>grafik.js</b>, das Spiel in <b>spiel.js</b>. Neue Stationen erscheinen automatisch als neue Person mit Haus, Aufgabe und Wissenskarte (bis zu 14 pro Level). Neue Epochen werden automatisch zu neuen Leveln.</p>
    <pre>{ t:"Titel", z:"Zeitangabe", bp:"3.2.1",
  figur:"moench", rolle:"Mönch im Skriptorium",
  hallo:"Begrüßung der Figur",
  txt:["Grundwissen 1", "Grundwissen 2"],
  mehr:["Genauer hingeschaut 1", "…"],
  merke:"Kernaussage = Text der Wissenskarte",
  wusst:"…", begriffe:[["Begriff","Erklärung"]],
  f:{ q:"Frage?", a:["richtig","falsch","falsch"], e:"Erklärung" } }</pre>
    <h3>Figuren für „figur“</h3><div class="galerie">${figs.map(k => `<div><canvas data-fig="${k}" width="20" height="26"></canvas>${k}</div>`).join("")}</div>
    <h3 style="margin-top:18px">Bezug zum Bildungsplan (Sek I Geschichte BW 2016)</h3>
    <div style="overflow-x:auto"><table><thead><tr><th>Level</th><th>Epoche</th><th>BP</th><th>Stationen</th></tr></thead><tbody>${E.map((e, i) => `<tr><td>${i}</td><td>${esc(e.name)}</td><td>${esc(e.bp)}</td><td>${e.stationen.length}</td></tr>`).join("")}</tbody></table></div>
    <p style="margin-top:12px;font-size:14px">Der Fortschritt bleibt nur im Browser des jeweiligen Geräts, es werden keine Daten verschickt.</p>`);
  $("#frei").onclick = () => { S.frei = !S.frei; aktualisiere(); lehrkraefte(); toast(S.frei ? "Alle Level sind freigeschaltet." : "Sperren sind wieder aktiv."); };
}
$("#b-lk").onclick = lehrkraefte;
const tonKnopf = () => { const t = S.ton ? "Ton an" : "Ton aus"; $("#b-ton").textContent = t; $("#m-ton").textContent = t; $("#b-ton").setAttribute("aria-pressed", S.ton); };
$("#b-ton").onclick = () => { S.ton = !S.ton; tonKnopf(); speichern(); ton(660); };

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
  $("#name").value = S.name || ""; $("#name-fehler").textContent = "";
  if (!istTouch) setTimeout(() => $("#name").focus(), 50);
  const los = () => {
    const n = $("#name").value.trim().replace(/\s+/g, " ").slice(0, 14);
    if (n.length < 2) { $("#name-fehler").textContent = "Bitte gib deiner Figur einen Namen (mindestens 2 Buchstaben)."; $("#name").focus(); ton(160, .15, "sawtooth"); return; }
    S.name = n; speichern(); $("#name").blur(); st.style.display = "none"; ton(523); questAnzeigen();
    if (!S.intro) einfuehrung();
  };
  $("#los").onclick = los; $("#name").onkeydown = ev => { if (ev.key === "Enter") los(); };
}
function einfuehrung() {
  reise(0);
  const steuer = istTouch
    ? "So steuerst du: Lauf mit dem Steuerkreuz unten links. Oder tippe einfach auf eine Stelle auf dem Weg – deine Figur läuft selbst hin. Stehst du neben einer Person, drückst du den blauen A-Knopf, um zu sprechen."
    : "So steuerst du: Lauf mit den Pfeiltasten oder W A S D, mit der Umschalttaste rennst du. Du kannst auch auf den Weg klicken. Stehst du neben einer Person, drückst du E oder die Leertaste, um zu sprechen.";
  dialog("Professorin Chrona", "lehrerin", [
    `Hallo ${S.name}! Ich bin Professorin Chrona. Willkommen in meiner Zeitwerkstatt – hier beginnt deine Reise vom Urknall bis heute.`,
    steuer,
    "Du kannst nur auf Wegen, Straßen und Plätzen laufen. Oben links steht immer deine nächste Aufgabe. Der gelbe Pfeil zeigt dir, wohin du musst – und mit „Weg zeigen“ läuft deine Figur von allein dorthin.",
    "Jede Epoche ist ein Level. Dort sprichst du mit Menschen der Zeit und sammelst Wissenskarten. Hast du alle, legst du die Prüfung ab – dann öffnet sich das Zeittor zum nächsten Level.",
    "Fang gleich an: Ich stehe direkt vor dir. Sprich mich an, und ich erkläre dir die erste Epoche!"
  ], [["Los geht's!", () => { S.intro = true; speichern(); toast(istTouch ? "Tipp: Drück <b>A</b>, um mit Professorin Chrona zu sprechen." : "Tipp: Drück <b>E</b>, um mit Professorin Chrona zu sprechen.", 3500); }]]);
}

/* ---------- Los ---------- */
if (!E.length) { document.body.insertAdjacentHTML("beforeend", `<p style="position:fixed;top:40%;left:0;right:0;text-align:center;color:#fff">Die Datei epochen.js wurde nicht gefunden.</p>`); }
else {
  Z.forEach(baueZone); baueTore(); sperren(); Z.forEach(maleZone);
  px = (Z[0].tx + 20) * T + 8; py = (Z[0].ty + 15) * T + 12;
  if (S.pos2 && kannStehen(S.pos2[0], S.pos2[1]) && levelOffen(Math.max(0, zoneAn(S.pos2[0], S.pos2[1])))) [px, py] = S.pos2;
  groesse(); tonKnopf(); aktualisiere();
  if (S.name && S.intro) $("#start").style.display = "none"; else startDialog();
  requestAnimationFrame(schritt);
}
}
