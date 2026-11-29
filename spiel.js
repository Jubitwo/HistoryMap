/* =====================================================================
   HISTORYMAP – Spiel (Welt, Steuerung, Dialoge, Infoseiten, Prüfungen)
   Inhalte stehen in epochen.js, Grafik in grafik.js.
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
let S = { name:"", hut:0, haar:0, haut:0, xp:0, done:{}, stamps:{}, tore:{}, gesehen:{}, pos2:null, ton:true };
try { const g = JSON.parse(localStorage.getItem(KEY) || "null"); if (g) S = Object.assign(S, g); } catch (e) {}
const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- Ton ---------- */
let AC = null;
function ton(f = 440, d = .06, typ = "square", v = .035) {
  if (!S.ton) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain();
    o.type = typ; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(AC.destination); o.start();
    g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.stop(AC.currentTime + d + .02); } catch (e) {}
}
const melodie = fs => fs.forEach((f, i) => setTimeout(() => ton(f, .1), i * 100));

/* ---------- Welt-Raster ---------- */
const ZW = 40, ZH = 30, COLS = 4, ROWS = Math.ceil(E.length / COLS);
const WT = COLS * ZW, HT = ROWS * ZH;
const walk = new Uint8Array(WT * HT), occ = new Uint8Array(WT * HT), nass = new Uint8Array(WT * HT), grenze = new Uint8Array(WT * HT);
const besitzer = new Int16Array(WT * HT).fill(-1);
const id = (x, y) => y * WT + x;
const begehbar = (tx, ty) => tx >= 0 && ty >= 0 && tx < WT && ty < HT && walk[id(tx, ty)] > 0;

const Z = E.map((ep, i) => {
  const r = Math.floor(i / COLS), c = r % 2 ? COLS - 1 - (i % COLS) : i % COLS;
  return { ep, i, r, c, tx: c * ZW, ty: r * ZH, w: G.WELT[ep.welt] || G.WELT.mittelalter, welt: G.WELT[ep.welt] ? ep.welt : "mittelalter" };
});
const seite = (a, b) => b.r > a.r ? "D" : b.r < a.r ? "U" : b.c > a.c ? "R" : "L";
const SLOTS = [ // NPC-Kachel und Gebäude (3x3) – lokal im Bezirk
  [16,3,15,0],[22,26,21,27],[35,9,36,8],[4,21,1,20],[30,3,29,0],[14,26,13,27],[4,9,1,8],[35,21,36,20],[24,3,23,0],[30,26,29,27],[6,9,7,8],[33,21,30,20],[6,21,7,20],[33,9,30,8]];
const NPC = [];   // alle Figuren mit denen man sprechen kann
const ANIM = [];  // animierte Dinge
const PASS = [];  // Passanten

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
  // Wahrzeichen + Chronistin
  const chronist = { typ:"chronist", ei:z.i, x:(X + 20) * T + 8, y:(Y + 13) * T + 12, fig:z.w.chronist || "lehrerin" };
  NPC.push(chronist); const cn = NPC.length - 1;
  for (let lx = 15; lx <= 24; lx++) for (let ly = 6; ly <= 12; ly++) O(lx, ly, cn);
  // Stationen
  z.slots = [];
  z.ep.stationen.forEach((s, k) => {
    const sl = SLOTS[k]; if (!sl) return;
    W(sl[0], sl[1]);
    const n = { typ:"station", ei:z.i, si:k, x:(X + sl[0]) * T + 8, y:(Y + sl[1]) * T + 12, fig:s.figur || "default" };
    NPC.push(n); const nn = NPC.length - 1;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) O(sl[2] + a, sl[3] + b, nn);
    z.slots.push({ sl, k });
  });
  // Ring für Passanten
  z.ring = [];
  for (let lx = 5; lx <= 34; lx++) z.ring.push([lx, 4]);
  for (let ly = 5; ly <= 25; ly++) z.ring.push([34, ly]);
  for (let lx = 33; lx >= 5; lx--) z.ring.push([lx, 25]);
  for (let ly = 24; ly >= 5; ly--) z.ring.push([5, ly]);
  (z.w.passanten || []).forEach((f, k) => PASS.push({ z, fig:f, pos: k * z.ring.length / 2 + 7, v: 1.4 + k * .3, x:0, y:0, dir:"r" }));
  // Deko verteilen
  z.props = [];
  const rnd = zufall(z.i * 131 + 7);
  for (let ly = 0; ly < ZH; ly++) for (let lx = 0; lx < ZW; lx++) {
    const k = id(X + lx, Y + ly); if (walk[k] || occ[k] || nass[k]) continue;
    const ufer = z.w.ufer && (lx === 25 || lx === 29);
    const unten = z.w.unten && ly >= 15, ost = z.w.ost && lx > 27;
    const liste = ufer ? z.w.ufer : unten ? z.w.unten.props : ost ? z.w.ost.props : z.w.props;
    if (rnd() > (ufer ? .55 : z.w.dichte)) continue;
    const summe = liste.reduce((a, p) => a + p[1], 0); let wahl = rnd() * summe, name = liste[0][0];
    for (const p of liste) { wahl -= p[1]; if (wahl <= 0) { name = p[0]; break; } }
    const def = G.P[name]; if (!def) continue;
    const [pw, ph] = def;
    let frei = lx + pw <= ZW && ly + ph <= ZH;
    for (let a = 0; frei && a < pw; a++) for (let b = 0; b < ph; b++) { const kk = id(X + lx + a, Y + ly + b); if (walk[kk] || occ[kk] || nass[kk]) { frei = false; break; } }
    if (!frei) continue;
    for (let a = 0; a < pw; a++) for (let b = 0; b < ph; b++) occ[id(X + lx + a, Y + ly + b)] = 1;
    z.props.push({ name, lx, ly });
    if (def[3]) ANIM.push({ typ:def[3], x:(X + lx) * T, y:(Y + ly) * T, w:pw * T, h:ph * T, s:rnd() * 6 });
  }
  if (z.ep.bild === "hoehle") ANIM.push({ typ:"feuer", x:(X + 20) * T - 8, y:(Y + 11) * T, w:16, h:16, s:0 });
  if (z.ep.bild === "gedenken") ANIM.push({ typ:"kerze", x:(X + 20) * T - 8, y:(Y + 12) * T - 6, w:16, h:16, s:0 });
  if (z.ep.bild === "fabrik") { ANIM.push({ typ:"rauch", x:(X + 15) * T + 124, y:(Y + 6) * T + 4, w:16, h:16, s:1 }); ANIM.push({ typ:"rauch", x:(X + 15) * T + 142, y:(Y + 6) * T + 30, w:16, h:16, s:3 }); }
}

function maleZone(z) {
  const cv = document.createElement("canvas"); cv.width = ZW * T; cv.height = ZH * T;
  const c = cv.getContext("2d"), X = z.tx, Y = z.ty, rnd = zufall(z.i * 977 + 3);
  for (let ly = 0; ly < ZH; ly++) for (let lx = 0; lx < ZW; lx++) {
    const k = id(X + lx, Y + ly), px = lx * T, py = ly * T;
    const b = (z.w.unten && ly >= 15) ? z.w.unten.boden : (z.w.ost && lx > 27) ? z.w.ost.boden : z.w.boden;
    if (nass[k] && !walk[k]) G.wasser(c, px, py, rnd);
    else if (walk[k]) {
      if (nass[k]) G.bruecke(c, px, py);
      else G.weg(c, px, py, z.w.weg, [begehbar(X + lx, Y + ly - 1), begehbar(X + lx + 1, Y + ly), begehbar(X + lx, Y + ly + 1), begehbar(X + lx - 1, Y + ly)], rnd);
    } else G.boden(c, px, py, b, (z.w.unten && ly >= 15) ? "kiesel" : z.w.deko, rnd);
    if (grenze[k] === 1) { R(c, px + 3, py, 10, T, "#c8c8c0"); R(c, px + 3, py, 10, 2, "#e8e8e0"); R(c, px + 3, py + 15, 10, 1, "#9a9a94"); R(c, px + 5, py + 6, 2, 4, ["#c4322b", "#2b4c9b", "#e0b400", "#16804c"][(ly + z.i) % 4]); }
    if (grenze[k] === 2) { R(c, px, py + 1, 2, 14, "#5a5a5a"); R(c, px + 14, py + 1, 2, 14, "#5a5a5a"); R(c, px + 2, py + 2, 12, 2, "#c4322b"); R(c, px + 5, py + 2, 3, 2, "#ffffff"); }
  }
  // Gebäude der Stationen
  z.slots.forEach(({ sl, k }) => {
    let stil = z.w.haus; if (z.welt === "teilung" && sl[2] > 27) stil = "plattenbau";
    (G.HAUS[stil] || G.HAUS.fachwerk)(c, sl[2] * T, sl[3] * T, z.ep.farbe);
    const sx = sl[0] * T + (sl[0] < sl[2] ? -3 : sl[0] > sl[2] + 2 ? 9 : 10), sy = sl[1] * T + (sl[1] > sl[3] + 2 ? -2 : sl[1] < sl[3] ? 0 : -4);
    R(c, sx + 2, sy + 4, 1, 6, "#4a2f14"); R(c, sx - 2, sy - 3, k + 1 > 9 ? 13 : 9, 9, "#4a2f14"); R(c, sx - 1, sy - 2, k + 1 > 9 ? 11 : 7, 7, "#fffdf3"); G.zahl(c, sx, sy - 1, k + 1, "#17212e");
  });
  // Deko (von oben nach unten)
  z.props.sort((a, b) => a.ly - b.ly).forEach(p => G.P[p.name][2](c, p.lx * T, p.ly * T, rnd, z.welt));
  // Wahrzeichen
  (G.LM[z.ep.bild] || G.LM.start)(c, 15 * T, 6 * T, z.ep.farbe);
  z.cv = cv;
}

/* ---------- Spieler ---------- */
const HUETE = [["tropen", "#c9b27a", "Forscherhut"], ["muetze", "#e06d06", "Mütze"], ["kappe", "#1d5bd8", "Kappe"], ["", "", "ohne"]];
const HAARE = [["#5a3a1a", "", "kurz, braun"], ["#1a1a1a", "l", "lang, schwarz"], ["#d9b05a", "", "kurz, blond"], ["#a0482a", "l", "lang, rot"]];
const HAUTE = ["#f2c9a0", "#d9a066", "#a86b3c", "#6b4226"];
const spielerLook = () => { const h = HUETE[S.hut % 4], a = HAARE[S.haar % 4]; return { haut:HAUTE[S.haut % 4], haar:a[0], oben:"#1d5bd8", unten:"#17212e", hut:h[0], hf:h[1], m:a[1] }; };
const startPos = () => [(Z[0].tx + 20) * T + 8, (Z[0].ty + 16) * T + 12];
let px, py, dir = "d", lauf = 0, bewegt = false;

const frei = (x, y) => begehbar(Math.floor(x / T), Math.floor(y / T));
const kannStehen = (x, y) => frei(x - 4, y - 3) && frei(x + 3, y - 3) && frei(x - 4, y) && frei(x + 3, y);
function schiebe(dx, dy, st) {
  if (dx) { const nx = px + dx * st; if (kannStehen(nx, py)) px = nx; else for (let o = 1; o <= 8; o++) { let ok = false; for (const sg of [-1, 1]) if (kannStehen(nx, py + sg * o)) { py += sg * Math.min(o, st); ok = true; break; } if (ok) break; } }
  if (dy) { const ny = py + dy * st; if (kannStehen(px, ny)) py = ny; else for (let o = 1; o <= 8; o++) { let ok = false; for (const sg of [-1, 1]) if (kannStehen(px + sg * o, ny)) { px += sg * Math.min(o, st); ok = true; break; } if (ok) break; } }
}

/* ---------- Wegfindung ---------- */
function weg(sx, sy, gx, gy) {
  if (!begehbar(gx, gy)) return null;
  const vor = new Int32Array(WT * HT).fill(-1), q = [id(sx, sy)]; vor[q[0]] = q[0];
  for (let h = 0; h < q.length; h++) {
    const k = q[h]; if (k === id(gx, gy)) break;
    const x = k % WT, y = k / WT | 0;
    for (const [ax, ay] of [[1,0],[-1,0],[0,1],[0,-1]]) { const nx = x + ax, ny = y + ay; if (!begehbar(nx, ny)) continue; const nk = id(nx, ny); if (vor[nk] >= 0) continue; vor[nk] = k; q.push(nk); }
  }
  if (vor[id(gx, gy)] < 0) return null;
  const pfad = []; for (let k = id(gx, gy); k !== id(sx, sy); k = vor[k]) pfad.push([(k % WT) * T + 8, (k / WT | 0) * T + 12]);
  return pfad.reverse();
}
let pfad = null, ziel = null;
function laufeZu(wx, wy, npc) {
  let gx = Math.floor(wx / T), gy = Math.floor(wy / T);
  if (!begehbar(gx, gy)) { let best = null, bd = 1e9; for (let r = 1; r < 7 && !best; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (begehbar(gx + a, gy + b)) { const d = a * a + b * b; if (d < bd) { bd = d; best = [gx + a, gy + b]; } } if (!best) return; [gx, gy] = best; }
  const p = weg(Math.floor(px / T), Math.floor(py / T), gx, gy);
  if (p) { pfad = p; ziel = npc || null; if (!p.length && npc) sprich(npc); }
}

/* ---------- Eingaben ---------- */
const tasten = new Set();
addEventListener("keydown", ev => {
  if (ev.target.tagName === "INPUT") return;
  const k = ev.key.toLowerCase();
  if (k === "escape") { if ($("#karte").classList.contains("offen")) karte(false); else if (panelOffen()) schliesse(); else if (dialogOffen()) dialogZu(); return; }
  if (k === "m" && !panelOffen()) { karte(!$("#karte").classList.contains("offen")); return; }
  if (dialogOffen()) { if (k === " " || k === "e" || k === "enter") { ev.preventDefault(); dialogWeiter(); } return; }
  if (panelOffen() || $("#karte").classList.contains("offen")) return;
  if (["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","shift"].includes(k)) { tasten.add(k); pfad = null; if (k.startsWith("arrow")) ev.preventDefault(); }
  if ((k === "e" || k === " " || k === "enter") && naechster) { ev.preventDefault(); sprich(naechster); }
});
addEventListener("keyup", ev => tasten.delete(ev.key.toLowerCase()));
addEventListener("blur", () => tasten.clear());
document.querySelectorAll("#pad button").forEach(b => {
  const an = ev => { ev.preventDefault(); tasten.add(b.dataset.k); pfad = null; }, aus = () => tasten.delete(b.dataset.k);
  b.addEventListener("pointerdown", an); b.addEventListener("pointerup", aus); b.addEventListener("pointerleave", aus); b.addEventListener("pointercancel", aus);
});
$("#a-knopf").addEventListener("click", () => { if (dialogOffen()) dialogWeiter(); else if (naechster) sprich(naechster); });
if (matchMedia("(pointer: coarse)").matches) document.body.classList.add("touch");

const cv = $("#spiel"), ctx = cv.getContext("2d");
let SC = 3, VW = 0, VH = 0, camX = 0, camY = 0;
function groesse() {
  SC = Math.max(2, Math.min(4, Math.round(Math.min(innerWidth, innerHeight) / 260)));
  VW = Math.ceil(innerWidth / SC); VH = Math.ceil(innerHeight / SC);
  cv.width = VW; cv.height = VH; ctx.imageSmoothingEnabled = false;
}
addEventListener("resize", groesse);
cv.addEventListener("pointerdown", ev => {
  if (dialogOffen()) { dialogZu(); return; }
  if (panelOffen()) { schliesse(); return; }
  const wx = ev.clientX / SC + camX, wy = ev.clientY / SC + camY;
  const tx = Math.floor(wx / T), ty = Math.floor(wy / T);
  let npc = NPC.find(n => Math.abs(n.x - wx) < 9 && wy > n.y - 18 && wy < n.y + 3);
  if (!npc && tx >= 0 && ty >= 0 && tx < WT && ty < HT && besitzer[id(tx, ty)] >= 0) npc = NPC[besitzer[id(tx, ty)]];
  if (npc) { if (Math.hypot(npc.x - px, npc.y - py) < 22) sprich(npc); else laufeZu(npc.x, npc.y, npc); }
  else laufeZu(wx, wy, null);
});

/* ---------- Spielschleife ---------- */
let zoneJetzt = -1, naechster = null, tAlt = performance.now(), tSp = 0;
const zoneAn = (x, y) => { const tx = Math.floor(x / T), ty = Math.floor(y / T); return Z.findIndex(z => tx >= z.tx && tx < z.tx + ZW && ty >= z.ty && ty < z.ty + ZH); };

function schritt(t) {
  const dt = Math.min(.05, (t - tAlt) / 1000); tAlt = t;
  const pause = panelOffen() || dialogOffen() || $("#karte").classList.contains("offen");
  let dx = 0, dy = 0;
  if (!pause) {
    if (tasten.has("arrowleft") || tasten.has("a")) dx--;
    if (tasten.has("arrowright") || tasten.has("d")) dx++;
    if (tasten.has("arrowup") || tasten.has("w")) dy--;
    if (tasten.has("arrowdown") || tasten.has("s")) dy++;
  }
  const v = (tasten.has("shift") ? 120 : 72) * dt;
  bewegt = false;
  if (dx || dy) {
    if (dx && dy) dy = 0; // keine Diagonalen – wie im klassischen Rollenspiel
    schiebe(dx, dy, v); bewegt = true; dir = dx < 0 ? "l" : dx > 0 ? "r" : dy < 0 ? "u" : "d";
  } else if (pfad && !pause) {
    const [wx, wy] = pfad[0], ex = wx - px, ey = wy - py, l = Math.hypot(ex, ey);
    const st = Math.min(l, 96 * dt);
    if (l > .5) { px += ex / l * st; py += ey / l * st; bewegt = true; dir = Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? "l" : "r") : (ey < 0 ? "u" : "d"); }
    if (l < 1.5) pfad.shift();
    if (ziel && Math.hypot(ziel.x - px, ziel.y - py) < 20) { const n = ziel; pfad = null; ziel = null; sprich(n); }
    else if (pfad && !pfad.length) { pfad = null; if (ziel) { const n = ziel; ziel = null; sprich(n); } }
  }
  if (bewegt) { lauf += dt * 8; if ((lauf | 0) % 2 && Math.random() < .02) ton(90, .02, "triangle", .02); }
  // Passanten
  PASS.forEach(p => {
    p.pos = (p.pos + p.v * dt) % p.z.ring.length;
    const a = p.z.ring[p.pos | 0], b = p.z.ring[((p.pos | 0) + 1) % p.z.ring.length], f = p.pos % 1;
    const nx = (p.z.tx + a[0] + (b[0] - a[0]) * f) * T + 8, ny = (p.z.ty + a[1] + (b[1] - a[1]) * f) * T + 12;
    p.dir = b[0] > a[0] ? "r" : b[0] < a[0] ? "l" : b[1] > a[1] ? "d" : "u"; p.x = nx; p.y = ny;
  });
  // Bezirk
  const zn = zoneAn(px, py);
  if (zn >= 0 && zn !== zoneJetzt) {
    const alt = zoneJetzt; zoneJetzt = zn; zeigeBanner(zn); leisteMarkieren();
    if (alt >= 0 && zn === alt + 1) { const key = E[alt].id + ">" + E[zn].id; if (!S.gesehen[key]) { S.gesehen[key] = 1; speichern(); setTimeout(() => tor(alt), 250); } }
  }
  // Nähe
  let best = null, bd = 22;
  NPC.forEach(n => { const d = Math.hypot(n.x - px, n.y - py); if (d < bd) { bd = d; best = n; } });
  naechster = best;
  hinweis();
  zeichne(t / 1000);
  if (t - tSp > 2000) { tSp = t; S.pos2 = [Math.round(px), Math.round(py)]; speichern(); }
  requestAnimationFrame(schritt);
}

function hinweis() {
  const h = $("#hinweis");
  if (!naechster || panelOffen() || dialogOffen()) { h.style.display = "none"; return; }
  const n = naechster, touch = document.body.classList.contains("touch");
  const was = n.typ === "chronist" ? `Chronistin von „${E[n.ei].kurz}“` : `Station ${n.si + 1}: ${E[n.ei].stationen[n.si].t}`;
  h.innerHTML = `${touch ? "<kbd>A</kbd>" : "<kbd>E</kbd>"} sprechen · ${esc(was)}`; h.style.display = "block";
}

/* ---------- Zeichnen ---------- */
function zeichne(t) {
  camX = Math.round(Math.max(0, Math.min(WT * T - VW, px - VW / 2)));
  camY = Math.round(Math.max(0, Math.min(HT * T - VH, py - VH / 2 - 8)));
  if (WT * T < VW) camX = Math.round((WT * T - VW) / 2);
  if (HT * T < VH) camY = Math.round((HT * T - VH) / 2);
  ctx.fillStyle = "#17212e"; ctx.fillRect(0, 0, VW, VH);
  Z.forEach(z => { const x = z.tx * T - camX, y = z.ty * T - camY; if (x < VW && y < VH && x + ZW * T > 0 && y + ZH * T > 0) ctx.drawImage(z.cv, x, y); });
  // Wasser glitzert
  const fx = Math.floor(camX / T), fy = Math.floor(camY / T);
  for (let ty = fy; ty < fy + VH / T + 2 && ty < HT; ty++) for (let tx = fx; tx < fx + VW / T + 2 && tx < WT; tx++) {
    if (!nass[id(tx, ty)] || walk[id(tx, ty)]) continue;
    const o = ((t * 6 + tx * 3 + ty * 5) | 0) % 16; R(ctx, tx * T - camX + o, ty * T - camY + (tx * 7 + ty) % 14, 3, 1, "#9fd0ff");
  }
  // Animationen
  ANIM.forEach(a => {
    const x = a.x - camX, y = a.y - camY; if (x < -40 || y < -60 || x > VW + 40 || y > VH + 40) return;
    const f = (t * 8 + a.s) | 0;
    if (a.typ === "feuer") { R(ctx, x + 5, y + 6 + f % 2, 6, 7, "#e06d06"); R(ctx, x + 6 + f % 3 - 1, y + 3 + f % 2, 4, 6, "#f2a33a"); R(ctx, x + 7, y + 8, 2, 4, "#ffe27a"); }
    if (a.typ === "kerze") { R(ctx, x + 7, y + 5 + f % 2, 2, 4, "#e06d06"); R(ctx, x + 7, y + 7, 2, 2, "#ffe27a"); }
    if (a.typ === "stern") { const h = (Math.sin(t * 3 + a.s) + 1) / 2; R(ctx, x + 7, y + 4, 2, 8, `rgba(255,240,180,${.3 + h * .7})`); R(ctx, x + 4, y + 7, 8, 2, `rgba(255,240,180,${.3 + h * .7})`); R(ctx, x + 7, y + 7, 2, 2, "#fff"); }
    if (a.typ === "lava") { R(ctx, x + 14, y + 4 - f % 3, 4, 3, "#ffe27a"); R(ctx, x + 12 + f % 4, y + 1 - f % 2, 2, 2, "#e06d06"); }
    if (a.typ === "rauch") for (let i = 0; i < 4; i++) { const ph = (t * .8 + i / 4 + a.s) % 1; ctx.fillStyle = `rgba(180,180,180,${.7 - ph * .7})`; ctx.fillRect(Math.round(x + 6 + ph * 10 + Math.sin(ph * 6 + i) * 3), Math.round(y - ph * 30), 5 + ph * 6 | 0, 4 + ph * 4 | 0); }
    if (a.typ === "rotor") { const w = t * 3 + a.s, cx = x + 8, cy = y + 10; for (let k = 0; k < 3; k++) { const an = w + k * 2.094; for (let r = 2; r < 14; r++) R(ctx, cx + Math.cos(an) * r, cy + Math.sin(an) * r, 2, 2, "#ffffff"); } R(ctx, cx - 1, cy - 1, 3, 3, "#c8c8c8"); }
  });
  // Figuren nach Tiefe sortiert
  const liste = [];
  NPC.forEach(n => { if (n.x - camX > -20 && n.x - camX < VW + 20 && n.y - camY > -10 && n.y - camY < VH + 30) liste.push({ y:n.y, f:() => G.figur(ctx, Math.round(n.x - 8 - camX), Math.round(n.y - 16 - camY + (((t * 2 + n.x) | 0) % 2 ? 0 : 0)), n.fig, n.typ === "chronist" ? "d" : richtung(n), 0) }); });
  PASS.forEach(p => { if (p.x - camX > -20 && p.x - camX < VW + 20 && p.y - camY > -10 && p.y - camY < VH + 30) liste.push({ y:p.y, f:() => G.figur(ctx, Math.round(p.x - 8 - camX), Math.round(p.y - 16 - camY), p.fig, p.dir, (t * 4 | 0) % 2) }); });
  liste.push({ y:py, f:() => G.figur(ctx, Math.round(px - 8 - camX), Math.round(py - 16 - camY), spielerLook(), dir, bewegt ? (lauf | 0) % 2 : 0) });
  liste.sort((a, b) => a.y - b.y).forEach(o => o.f());
  // Zeittore
  for (let i = 0; i < Z.length - 1; i++) {
    const a = Z[i], s = seite(a, Z[i + 1]); let gx, gy, quer;
    if (s === "R") { gx = (a.tx + ZW) * T; gy = (a.ty + 15) * T; quer = false; }
    else if (s === "L") { gx = a.tx * T; gy = (a.ty + 15) * T; quer = false; }
    else { gx = (a.tx + 10) * T; gy = (a.ty + ZH) * T; quer = true; }
    const x = gx - camX, y = gy - camY; if (x < -60 || y < -60 || x > VW + 60 || y > VH + 60) continue;
    const fb = Z[i + 1].ep.farbe, glanz = (Math.sin(t * 4) + 1) / 2;
    if (!quer) { R(ctx, x - 2, y + 2, 4, 12, `rgba(255,255,255,${.25 + glanz * .35})`); R(ctx, x - 1, y, 2, 16, fb);
      for (const yy of [y - 22, y + 16]) { R(ctx, x - 5, yy, 10, 22, "#8d88a0"); R(ctx, x - 5, yy, 10, 3, "#b8b4c8"); R(ctx, x - 3, yy + 4, 6, 6, fb); } }
    else { R(ctx, x + 2, y - 2, 12, 4, `rgba(255,255,255,${.25 + glanz * .35})`); R(ctx, x, y - 1, 16, 2, fb);
      for (const xx of [x - 16, x + 16]) { R(ctx, xx + 3, y - 20, 10, 22, "#8d88a0"); R(ctx, xx + 3, y - 20, 10, 3, "#b8b4c8"); R(ctx, xx + 5, y - 16, 6, 6, fb); } }
  }
  // Sprechblase über der nächsten Figur
  if (naechster && !dialogOffen()) {
    const x = Math.round(naechster.x - camX), y = Math.round(naechster.y - camY - 28 - ((t * 3 | 0) % 2));
    R(ctx, x - 4, y - 1, 9, 11, "#17212e"); R(ctx, x - 3, y, 7, 9, "#fffdf3"); R(ctx, x, y + 1, 1, 5, "#c4322b"); R(ctx, x, y + 7, 1, 1, "#c4322b");
  }
  // Fortschritt: Haken über erledigten Stationen
  NPC.forEach(n => { if (n.typ === "station" && S.done[stKey(n.ei, n.si)]) { const x = Math.round(n.x - camX), y = Math.round(n.y - camY - 22); if (x > -10 && y > -10 && x < VW + 10 && y < VH + 10 && n !== naechster) { R(ctx, x - 3, y, 7, 6, "#16804c"); R(ctx, x - 2, y + 2, 1, 1, "#fff"); R(ctx, x - 1, y + 3, 1, 1, "#fff"); R(ctx, x, y + 2, 1, 1, "#fff"); R(ctx, x + 1, y + 1, 1, 1, "#fff"); } } });
}
function richtung(n) { const ex = px - n.x, ey = py - n.y; if (Math.hypot(ex, ey) > 60) return "d"; return Math.abs(ex) > Math.abs(ey) ? (ex < 0 ? "l" : "r") : (ey < 0 ? "u" : "d"); }

/* ---------- Banner, Minikarte, Zeitleiste ---------- */
let bannerT;
function zeigeBanner(i) {
  const b = $("#banner"); b.style.setProperty("--epo", E[i].farbe);
  b.querySelector("b").textContent = i + " · " + E[i].name; b.querySelector("span").textContent = E[i].zeit;
  b.classList.add("zeig"); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove("zeig"), 2800);
  melodie([523, 659]);
}
const mini = $("#mini");
function zeichneMini() {
  mini.width = COLS * 8; mini.height = ROWS * 6; const c = mini.getContext("2d");
  c.fillStyle = "#17212e"; c.fillRect(0, 0, mini.width, mini.height);
  Z.forEach(z => { c.fillStyle = z.ep.farbe; c.globalAlpha = S.stamps[z.ep.id] ? 1 : .55; c.fillRect(z.c * 8 + 1, z.r * 6 + 1, 6, 4); });
  c.globalAlpha = 1; mini.style.height = (150 * ROWS * 6 / (COLS * 8)) + "px";
}
function miniPunkt(t) {
  const c = mini.getContext("2d"); zeichneMini();
  if ((t / 400 | 0) % 2) { c.fillStyle = "#fff"; c.fillRect(Math.floor(px / T / ZW * 8), Math.floor(py / T / ZH * 6), 1, 1); }
}
setInterval(() => miniPunkt(performance.now()), 400);
mini.addEventListener("click", () => karte(true));
function zeichneLeiste() {
  $("#leiste-unten").innerHTML = E.map((e, i) => `<button data-z="${i}"><i class="${S.stamps[e.id] ? "stempel" : ""}" style="color:${e.farbe}"></i>${esc(e.kurz)}</button>`).join("");
  leisteMarkieren();
}
function leisteMarkieren() {
  document.querySelectorAll("#leiste-unten button").forEach(b => { const h = +b.dataset.z === zoneJetzt; b.classList.toggle("hier", h); if (h) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
  const h = document.querySelector("#leiste-unten .hier"); if (h) h.scrollIntoView({ block:"nearest", inline:"nearest" });
}
$("#leiste-unten").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) reise(+b.dataset.z); });
function reise(i) { px = (Z[i].tx + 20) * T + 8; py = (Z[i].ty + 16) * T + 12; pfad = null; ziel = null; zoneJetzt = i; zeigeBanner(i); leisteMarkieren(); karte(false); }

/* ---------- Große Karte ---------- */
function karte(an) {
  $("#karte").classList.toggle("offen", an);
  if (!an) return;
  const c = $("#karte-c"), s = Math.min(1, (innerWidth - 40) / (WT * T), (innerHeight - 110) / (HT * T)) || .2;
  c.width = Math.round(WT * T * s); c.height = Math.round(HT * T * s);
  const k = c.getContext("2d"); k.imageSmoothingEnabled = false; k.fillStyle = "#17212e"; k.fillRect(0, 0, c.width, c.height);
  Z.forEach(z => k.drawImage(z.cv, Math.round(z.tx * T * s), Math.round(z.ty * T * s), Math.round(ZW * T * s), Math.round(ZH * T * s)));
  const fs = Math.max(11, Math.min(15, Math.round(ZW * T * s / 11))); k.font = `700 ${fs}px Lexend, system-ui`;
  Z.forEach(z => { const tx = z.tx * T * s + 4, ty = z.ty * T * s + 4; const txt = z.i + " " + z.ep.kurz; k.fillStyle = "rgba(23,33,46,.85)"; k.fillRect(tx, ty, k.measureText(txt).width + 8, fs + 6); k.fillStyle = S.stamps[z.ep.id] ? "#ffe27a" : "#fff"; k.fillText(txt, tx + 4, ty + fs + 1); });
  k.fillStyle = "#1d5bd8"; k.fillRect(px * s - 5, py * s - 5, 10, 10); k.strokeStyle = "#fff"; k.lineWidth = 2; k.strokeRect(px * s - 5, py * s - 5, 10, 10);
  c.onclick = ev => { const r = c.getBoundingClientRect(); const wx = (ev.clientX - r.left) / r.width * WT * T, wy = (ev.clientY - r.top) / r.height * HT * T; const i = zoneAn(wx, wy); if (i >= 0) reise(i); };
}
$("#b-karte").onclick = () => karte(!$("#karte").classList.contains("offen"));
$("#karte").addEventListener("click", ev => { if (ev.target.id === "karte") karte(false); });

/* ---------- Dialog ---------- */
const dlg = $("#dialog");
const dialogOffen = () => dlg.classList.contains("offen");
let tippen = null, volltext = "", knoepfe = [];
function portrait(cvs, fig) { const c = cvs.getContext("2d"); c.clearRect(0, 0, cvs.width, cvs.height); G.figur(c, 0, 3, fig, "d", 0); }
function dialog(name, fig, text, kn) {
  dlg.classList.add("offen"); $("#d-name").textContent = name; portrait($("#portrait"), fig);
  volltext = text; knoepfe = kn; const p = $("#d-text"); p.textContent = ""; $("#d-knoepfe").innerHTML = "";
  let i = 0; clearInterval(tippen);
  tippen = setInterval(() => { i += 2; p.textContent = volltext.slice(0, i); if (i % 6 === 0) ton(660 + (i % 5) * 40, .025, "square", .02); if (i >= volltext.length) fertigTippen(); }, 22);
}
function fertigTippen() {
  clearInterval(tippen); tippen = null; $("#d-text").textContent = volltext;
  $("#d-knoepfe").innerHTML = knoepfe.map((k, i) => `<button data-i="${i}">${esc(k[0])}</button>`).join("");
  $("#d-knoepfe").querySelectorAll("button").forEach(b => b.onclick = () => { const k = knoepfe[+b.dataset.i]; dialogZu(); k[1] && k[1](); });
}
function dialogWeiter() { if (tippen) fertigTippen(); else { const k = knoepfe[0]; dialogZu(); k && k[1] && k[1](); } }
function dialogZu() { dlg.classList.remove("offen"); clearInterval(tippen); tippen = null; }

function sprich(n) {
  pfad = null; ziel = null; ton(880, .05);
  if (n.typ === "chronist") {
    const e = E[n.ei];
    dialog("Chronistin · " + e.kurz, n.fig, `Willkommen in der Epoche „${e.name}“ (${e.zeit})! Ich erzähle dir, warum sie beginnt und warum sie endet. Hier kannst du auch die Epochen-Prüfung ablegen.`,
      [["Steckbrief ansehen", () => zentrale(n.ei)], [S.stamps[e.id] ? "Prüfung wiederholen" : "Prüfung starten", () => pruefung(n.ei)], ["Tschüss", null]]);
  } else {
    const s = E[n.ei].stationen[n.si];
    dialog((s.rolle || "Zeitzeuge") + " · Station " + (n.si + 1), n.fig, s.hallo || s.txt[0], [["Mehr erfahren & Quiz", () => station(n.ei, n.si)], ["Tschüss", null]]);
  }
}

/* ---------- Fortschritt ---------- */
const stKey = (ei, si) => E[ei].id + ":" + si;
const totalSt = E.reduce((a, e) => a + e.stationen.length, 0);
function aktualisiere() {
  $("#xp").textContent = S.xp; $("#st").textContent = Object.keys(S.done).length + "/" + totalSt;
  $("#sp").textContent = Object.keys(S.stamps).length + "/" + E.length;
  zeichneMini(); zeichneLeiste(); speichern();
}

/* ---------- Infoseiten ---------- */
const panel = $("#panel"), inhalt = $("#inhalt");
const panelOffen = () => panel.classList.contains("offen");
function zeigePanel(titel, unter, farbe, html) {
  $("#p-titel").textContent = titel; $("#p-unter").textContent = unter || "";
  panel.style.setProperty("--epo", farbe || "#6b7a90"); inhalt.innerHTML = html; inhalt.scrollTop = 0;
  panel.classList.add("offen"); $("#schliessen").focus({ preventScroll:true });
  inhalt.querySelectorAll("canvas[data-fig]").forEach(c => portrait(c, c.dataset.fig === "spieler" ? spielerLook() : c.dataset.fig));
}
function schliesse() { panel.classList.remove("offen"); cv.focus && cv.focus(); }
$("#schliessen").addEventListener("click", schliesse);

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
    else { b.classList.add("falsch"); b.disabled = true; r.className = "rueck falsch"; r.textContent = "Noch nicht richtig – versuch es noch einmal."; ton(160, .15, "sawtooth"); }
  });
}

function station(ei, si) {
  const e = E[ei], s = e.stationen[si], k = stKey(ei, si);
  let h = `<div class="sprecher"><canvas data-fig="${esc(s.figur || "default")}" width="16" height="20"></canvas><div><b>${esc(s.rolle || "")}</b>${esc(s.hallo || "")}</div></div>`;
  h += `<span class="tag">Station ${si + 1} von ${e.stationen.length}</span>${s.z ? `<span class="tag">${esc(s.z)}</span>` : ""}${s.bp ? `<span class="tag">Bildungsplan ${esc(s.bp)}</span>` : ""}`;
  h += s.txt.map(p => `<p>${esc(p)}</p>`).join("");
  if (s.merke) h += `<div class="kasten merke"><h3>Merke</h3>${esc(s.merke)}</div>`;
  if (s.mehr && s.mehr.length) h += `<div class="kasten genauer"><h3>Genauer hingeschaut</h3>${s.mehr.map(p => `<p>${esc(p)}</p>`).join("")}</div>`;
  if (s.wusst) h += `<div class="kasten wusst"><h3>Wusstest du?</h3>${esc(s.wusst)}</div>`;
  if (s.begriffe && s.begriffe.length) h += `<div class="kasten"><h3>Fachbegriffe</h3><dl>${s.begriffe.map(b => `<dt>${esc(b[0])}</dt><dd>${esc(b[1])}</dd>`).join("")}</dl></div>`;
  if (s.f) h += frageHTML(s.f, "fr");
  if (S.done[k]) h += `<p class="rueck ok" style="margin-top:12px">Diese Station hast du schon geschafft.</p>`;
  h += `<div class="reihe">${si + 1 < e.stationen.length ? `<button class="knopf voll" id="weiter">Zur nächsten Station laufen</button>` : `<button class="knopf voll" id="zurzentrale">Zur Chronistin laufen</button>`}<button class="knopf" id="zu">Zurück ins Spiel</button></div>`;
  zeigePanel(s.t, e.name, e.farbe, h);
  if (s.f) frageBinden("fr", s.f, () => { if (!S.done[k]) { S.done[k] = 1; S.xp += 10; aktualisiere(); } });
  const lauf = n => { schliesse(); if (n) laufeZu(n.x, n.y, n); };
  const w = $("#weiter"); if (w) w.onclick = () => lauf(NPC.find(n => n.typ === "station" && n.ei === ei && n.si === si + 1));
  const zz = $("#zurzentrale"); if (zz) zz.onclick = () => lauf(NPC.find(n => n.typ === "chronist" && n.ei === ei));
  $("#zu").onclick = schliesse;
}

function zentrale(ei) {
  const e = E[ei], ch = NPC.find(n => n.typ === "chronist" && n.ei === ei);
  let h = `<div class="sprecher"><canvas data-fig="${esc(ch ? ch.fig : "lehrerin")}" width="16" height="20"></canvas><div><b>Chronistin</b>Jede Epoche hat einen Anfang und ein Ende – und meistens einen Grund dafür.</div></div>
    <span class="tag">${esc(e.zeit)}</span>${e.bp ? `<span class="tag">Bildungsplan ${esc(e.bp)}</span>` : ""}
    <div class="kasten beginn"><h3>Warum beginnt diese Epoche?</h3><b>${esc(e.beginn.ereignis)}</b><br>${esc(e.beginn.grund)}</div>
    <div class="kasten ende"><h3>Warum endet sie?</h3><b>${esc(e.ende.ereignis)}</b><br>${esc(e.ende.grund)}</div>
    <h3>Menschen in diesem Bezirk</h3><ul class="liste">${e.stationen.map((s, k) => `<li><span class="punkt ${S.done[stKey(ei, k)] ? "fertig" : ""}"></span><button class="knopf" data-s="${k}" style="flex:1;text-align:left">${k + 1}. ${esc(s.t)}<br><small style="font-weight:400;color:#3c4a5e">${esc(s.rolle || "")}</small></button></li>`).join("")}</ul>
    <div class="kasten ergebnis"><h3>Epochen-Prüfung</h3>${S.stamps[e.id] ? "Bestanden – der Stempel ist in deinem Zeitpass." : "Ordne Ereignisse auf dem Zeitstrahl und beantworte Quizfragen. Mit 80 % bekommst du den Stempel."}</div>
    <div class="reihe"><button class="knopf voll" id="pruef">${S.stamps[e.id] ? "Prüfung wiederholen" : "Prüfung starten"}</button></div>`;
  zeigePanel(e.name, "Steckbrief der Epoche", e.farbe, h);
  inhalt.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { const n = NPC.find(q => q.typ === "station" && q.ei === ei && q.si === +b.dataset.s); schliesse(); if (n) laufeZu(n.x, n.y, n); else station(ei, +b.dataset.s); });
  $("#pruef").onclick = () => pruefung(ei);
}

function andere(ei, feld, n) {
  return mische(E.map((x, i) => i).filter(i => i !== ei && E[i].id !== "start" && !E[i][feld].ereignis.startsWith("offen") && E[i][feld].ereignis !== E[ei][feld].ereignis)).slice(0, n).map(i => E[i][feld].ereignis);
}
function tor(i) {
  const a = E[i], b = E[i + 1], key = a.id + ">" + b.id;
  const f = { q:`Mit welchem Ereignis beginnt die Epoche „${b.kurz}“?`, a:[b.beginn.ereignis, ...andere(i + 1, "beginn", 2)], e:"" };
  zeigePanel("Zeittor", a.kurz + " → " + b.kurz, b.farbe, `<p>Du reist durch das Zeittor: Hier endet <b>${esc(a.name)}</b> und es beginnt <b>${esc(b.name)}</b>.</p>
    <div class="kasten ende"><h3>Warum endet „${esc(a.kurz)}“?</h3><b>${esc(a.ende.ereignis)}</b><br>${esc(a.ende.grund)}</div>
    <div class="kasten beginn"><h3>Warum beginnt „${esc(b.kurz)}“?</h3><b>${esc(b.beginn.ereignis)}</b><br>${esc(b.beginn.grund)}</div>
    ${frageHTML(f, "tf")}<div class="reihe"><button class="knopf voll" id="zu">Weiter erkunden</button></div>`);
  frageBinden("tf", f, () => { if (!S.tore[key]) { S.tore[key] = 1; S.xp += 5; aktualisiere(); } });
  $("#zu").onclick = schliesse;
}

function pruefung(ei) {
  const e = E[ei], ev = mische(e.zeitstrahl || []), sortiert = (e.zeitstrahl || []).slice().sort((x, y) => x[0] - y[0]);
  let gesetzt = 0, fehler = 0;
  const male = () => {
    let h = `<p><b>Teil 1: Zeitstrahl.</b> Tippe die Ereignisse in der richtigen Reihenfolge an – das früheste zuerst.</p>
      <div class="zs-ziel" aria-live="polite">${sortiert.slice(0, gesetzt).map(z => `<div><b>${esc(z[1])}</b>${esc(z[2])}</div>`).join("") || "<div>noch leer</div>"}</div>
      <div>${ev.filter(z => sortiert.indexOf(z) >= gesetzt).map(z => `<button class="antw" data-i="${ev.indexOf(z)}">${esc(z[2])}</button>`).join("")}</div><p class="rueck" id="zsr"></p>`;
    if (gesetzt === sortiert.length) h += `<div class="kasten ergebnis">Zeitstrahl fertig – mit <b>${fehler}</b> Fehlversuch${fehler === 1 ? "" : "en"}.</div><div class="reihe"><button class="knopf voll" id="zumquiz">Weiter zu Teil 2: Quiz</button></div>`;
    zeigePanel("Prüfung: " + e.kurz, "Teil 1 von 2", e.farbe, h);
    inhalt.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
      const z = ev[+b.dataset.i];
      if (z === sortiert[gesetzt]) { gesetzt++; ton(700 + gesetzt * 60, .08); male(); }
      else { fehler++; ton(160, .15, "sawtooth"); b.classList.add("falsch", "wackel"); const r = $("#zsr"); r.className = "rueck falsch"; r.textContent = "Noch nicht – es gibt ein früheres Ereignis."; setTimeout(() => b.classList.remove("wackel", "falsch"), 500); }
    });
    const q = $("#zumquiz"); if (q) q.onclick = () => quiz(ei, fehler);
  };
  if (sortiert.length) male(); else quiz(ei, 0);
}
function quiz(ei, zsFehler) {
  const e = E[ei];
  const fr = mische(e.stationen.filter(s => s.f).map(s => s.f)).slice(0, 5);
  if (e.id !== "start") fr.push({ q:`Womit beginnt die Epoche „${e.kurz}“?`, a:[e.beginn.ereignis, ...andere(ei, "beginn", 2)], e:e.beginn.grund });
  if (e.id !== "start" && !e.ende.ereignis.startsWith("offen")) fr.push({ q:`Womit endet die Epoche „${e.kurz}“?`, a:[e.ende.ereignis, ...andere(ei, "ende", 2)], e:e.ende.grund });
  let n = 0, richtig = 0;
  const zeige = () => {
    if (n >= fr.length) return fertig();
    const f = fr[n]; let erster = true;
    zeigePanel("Prüfung: " + e.kurz, `Teil 2 · Frage ${n + 1} von ${fr.length}`, e.farbe, frageHTML(f, "qz") + `<div class="reihe"><button class="knopf voll" id="naechste" hidden>Nächste Frage</button></div>`);
    $("#qz").addEventListener("click", evt => { const b = evt.target.closest(".antw"); if (b && b.dataset.k !== "0") erster = false; }, true);
    frageBinden("qz", f, () => { if (erster) richtig++; $("#naechste").hidden = false; $("#naechste").focus(); });
    $("#naechste").onclick = () => { n++; zeige(); };
  };
  const fertig = () => {
    const proz = Math.round(richtig / fr.length * 100), ok = proz >= 80;
    if (ok && !S.stamps[e.id]) { S.stamps[e.id] = 1; S.xp += 50; aktualisiere(); }
    if (ok) melodie([523, 659, 784, 1047]);
    zeigePanel("Ergebnis: " + e.kurz, ok ? "Bestanden!" : "Fast geschafft", e.farbe,
      `<div class="kasten ergebnis" aria-live="polite"><h3>${richtig} von ${fr.length} Fragen beim ersten Versuch richtig = ${proz} %</h3>Zeitstrahl: ${zsFehler} Fehlversuch${zsFehler === 1 ? "" : "e"}.</div>
       <p class="rueck ${ok ? "ok" : "falsch"}">${ok ? "Super! Der Stempel für „" + esc(e.kurz) + "“ ist jetzt in deinem Zeitpass." : "Du brauchst 80 %. Sprich noch einmal mit den Menschen im Bezirk und versuch es erneut."}</p>
       <div class="reihe"><button class="knopf voll" id="nochmal">Noch einmal</button><button class="knopf" id="zu">Zurück ins Spiel</button></div>`);
    $("#nochmal").onclick = () => pruefung(ei); $("#zu").onclick = schliesse;
  };
  zeige();
}

function zeitpass() {
  zeigePanel("Zeitpass" + (S.name ? " von " + S.name : ""), Object.keys(S.stamps).length + " von " + E.length + " Stempeln", "#1d5bd8",
    `<div class="sprecher"><canvas data-fig="spieler" width="16" height="20"></canvas><div><b>${esc(S.name || "Zeitreisende Person")}</b>Stationen: ${Object.keys(S.done).length} von ${totalSt} · XP: ${S.xp}</div></div>
    <div class="paesse">${E.map((e, i) => `<button class="pass ${S.stamps[e.id] ? "hat" : ""}" style="--epo:${e.farbe}" data-z="${i}"><div class="rund">${S.stamps[e.id] ? "✓" : i}</div>${esc(e.kurz)}</button>`).join("")}</div>
    <div class="reihe" style="margin-top:24px"><button class="knopf" id="neu">Avatar ändern</button><button class="knopf" id="reset">Fortschritt zurücksetzen</button></div><p id="resetfrage"></p>`);
  inhalt.querySelectorAll(".pass").forEach(b => b.onclick = () => { schliesse(); reise(+b.dataset.z); });
  $("#neu").onclick = () => { schliesse(); startDialog(); };
  $("#reset").onclick = () => {
    $("#resetfrage").innerHTML = `<b>Wirklich alles löschen?</b> <button class="knopf" id="resetja" style="color:var(--lo-rot)">Ja, löschen</button>`;
    $("#resetja").onclick = () => { Object.assign(S, { xp:0, done:{}, stamps:{}, tore:{}, gesehen:{} }); aktualisiere(); zeitpass(); };
  };
}
function hilfe() {
  zeigePanel("So funktioniert's", "Steuerung und Ziele", "#1d5bd8", `
    <dl><dt>Laufen</dt><dd>Pfeiltasten oder W A S D (Umschalt = rennen), Steuerkreuz auf dem Tablet – oder einfach ein Ziel antippen: Dein Avatar sucht sich den Weg.</dd>
    <dt>Sprechen</dt><dd>E, Leertaste oder Enter (Tablet: A) – oder eine Figur oder ein Gebäude antippen</dd>
    <dt>Karte</dt><dd>M oder „Karte“: ganze Welt sehen und schnell reisen</dd><dt>Schließen</dt><dd>Esc</dd></dl>
    <div class="kasten merke"><h3>Dein Auftrag</h3>Du kannst nur auf Wegen, Straßen und Plätzen laufen. Sprich in jedem Bezirk mit den Menschen der Zeit (Station + Quizfrage = 10 XP), lies an den Zeittoren, warum Epochen enden und beginnen (5 XP), und lege bei der Chronistin vor dem Wahrzeichen die Epochen-Prüfung ab (50 XP + Stempel).</div>
    <div class="kasten"><h3>Farben</h3><b style="color:var(--lo-blau)">Blau</b> = das bedienst du · <b style="color:var(--lo-orange)">Orange</b> = Ergebnis · <b style="color:var(--lo-gruen)">Grün</b> = richtig · <b style="color:var(--lo-rot)">Rot</b> = noch nicht richtig · Gelb = Merke</div>`);
}
function lehrkraefte() {
  const figs = Object.keys(G.FIG).filter(k => k !== "spieler");
  zeigePanel("Für Lehrkräfte", "Inhalte, Bildungsplan, Erweitern", "#17212e", `
    <p>Alle Inhalte stehen in <b>epochen.js</b>, die Pixelgrafik in <b>grafik.js</b>, das Spiel in <b>spiel.js</b>. Die Welt baut sich aus epochen.js automatisch auf: Jede Epoche wird ein Bezirk mit Ringstraße, Platz, Wahrzeichen und bis zu 14 Stationen.</p>
    <div class="kasten merke"><h3>Neue Station ergänzen</h3>In der passenden Epoche bei <code>stationen</code> einen Block kopieren. Bei der Frage steht die richtige Antwort immer an erster Stelle – das Spiel mischt selbst.</div>
    <pre>{ t:"Titel", z:"Zeitangabe", bp:"3.2.1",
  figur:"moench", rolle:"Mönch im Skriptorium",
  hallo:"Begrüßung der Figur",
  txt:["Grundwissen 1", "Grundwissen 2"],
  mehr:["Genauer hingeschaut 1", "…"],
  merke:"…", wusst:"…",
  begriffe:[["Begriff","Erklärung"]],
  f:{ q:"Frage?", a:["richtig","falsch","falsch"], e:"Erklärung" } }</pre>
    <div class="kasten"><h3>Neue Epoche</h3>Epochen-Block kopieren, neue <code>id</code>, <code>beginn</code> und <code>ende</code> (Ereignis + Grund) ausfüllen, Wahrzeichen über <code>bild</code> und Landschaft über <code>welt</code> wählen, <code>zeitstrahl</code> anlegen.</div>
    <h3>Figuren für „figur“</h3><div class="galerie">${figs.map(k => `<div><canvas data-fig="${k}" width="16" height="20"></canvas>${k}</div>`).join("")}</div>
    <h3 style="margin-top:18px">Bezug zum Bildungsplan (Sek I Geschichte BW 2016)</h3>
    <div style="overflow-x:auto"><table><thead><tr><th>Bezirk</th><th>BP</th><th>Stationen</th></tr></thead><tbody>${E.map(e => `<tr><td>${esc(e.name)}</td><td>${esc(e.bp)}</td><td>${e.stationen.length}</td></tr>`).join("")}</tbody></table></div>
    <p style="margin-top:12px;font-size:14px">Der Fortschritt bleibt nur im Browser des jeweiligen Geräts, es werden keine Daten verschickt.</p>`);
}
$("#b-pass").onclick = zeitpass; $("#b-hilfe").onclick = hilfe; $("#b-lk").onclick = lehrkraefte;
const tonKnopf = () => { $("#b-ton").textContent = S.ton ? "Ton an" : "Ton aus"; $("#b-ton").setAttribute("aria-pressed", S.ton); };
$("#b-ton").onclick = () => { S.ton = !S.ton; tonKnopf(); speichern(); ton(660); };

/* ---------- Start ---------- */
function startDialog() {
  const st = document.getElementById("start") || (() => { const d = document.createElement("div"); d.id = "start"; d.innerHTML = startHTML; document.body.appendChild(d); return d; })();
  st.style.display = "grid";
  const wahl = (sel, liste, feld, look) => {
    const w = $(sel); w.innerHTML = liste.map((x, i) => `<button aria-pressed="${i === S[feld]}" data-i="${i}" aria-label="${esc(Array.isArray(x) ? x[2] : "Hautfarbe " + (i + 1))}"><canvas width="16" height="20"></canvas></button>`).join("");
    w.querySelectorAll("button").forEach((b, i) => { const alt = S[feld]; S[feld] = i; portrait(b.querySelector("canvas"), spielerLook()); S[feld] = alt;
      b.onclick = () => { S[feld] = i; w.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); vorschau(); }; });
  };
  const vorschau = () => portrait($("#vorschau"), spielerLook());
  wahl("#w-hut", HUETE, "hut"); wahl("#w-haar", HAARE, "haar"); wahl("#w-haut", HAUTE, "haut"); vorschau();
  $("#name").value = S.name || "";
  const los = () => { S.name = $("#name").value.trim().slice(0, 14); speichern(); st.style.display = "none"; ton(523); if (!S.pos2) hilfe(); };
  $("#los").onclick = los; $("#name").onkeydown = ev => { if (ev.key === "Enter") los(); };
}
const startHTML = $("#start").innerHTML;

/* ---------- Los ---------- */
if (!E.length) { document.body.insertAdjacentHTML("beforeend", `<p style="position:fixed;top:40%;left:0;right:0;text-align:center;color:#fff">Die Datei epochen.js wurde nicht gefunden.</p>`); }
else {
  Z.forEach(baueZone); Z.forEach(maleZone);
  [px, py] = startPos();
  if (S.pos2 && kannStehen(S.pos2[0], S.pos2[1])) [px, py] = S.pos2;
  groesse(); tonKnopf(); aktualisiere();
  if (S.name) $("#start").style.display = "none"; else startDialog();
  requestAnimationFrame(schritt);
}
}
