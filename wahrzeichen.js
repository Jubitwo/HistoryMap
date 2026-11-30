/* =====================================================================
   HISTORYMAP – Wahrzeichen in feiner Auflösung (16-Bit-Stufe)
   Jedes Wahrzeichen steht in der Mitte seines Levels (10 x 7 Kacheln).
   Gezeichnet wird direkt in doppelter Auflösung: Fläche 320 x 224,
   Leinwand 340 x 260 (Rand für Fahnen und Rauch), Boden auf Zeile 216.
   ===================================================================== */
(function () {
const G = window.GFX, mix = G.mix;
const LM2 = {};
function neu() { const cv = document.createElement("canvas"); cv.width = 340; cv.height = 260; const c = cv.getContext("2d"); c.translate(10, 30); return [cv, c]; }
const P = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const TON = col => [mix(col, "#000000", .45), mix(col, "#000000", .24), col, mix(col, "#ffffff", .2), mix(col, "#ffffff", .42)];
const hs = (x, y) => (((x * 374761393 + y * 668265263) ^ (x * 1013)) >>> 0) % 1000 / 1000;
const ellF = (c, cx, cy, rx, ry, col) => { for (let dy = -ry; dy <= ry; dy++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2))); P(c, cx - w, cy + dy, w * 2 + 1, 1, col); } };
const schatten = (c, cx, cy, rx, ry) => { c.fillStyle = "rgba(10,8,30,.22)"; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.fill(); };
// Quadermauerwerk: jeder Stein leicht anders getönt, Lichtkante oben, Fuge unten
function quader(c, x, y, w, h, col, bw = 12, bh = 6, fuge) {
  const t = TON(col), fg = fuge || mix(col, "#000000", .35);
  P(c, x, y, w, h, fg);
  for (let r = 0, yy = y; yy < y + h; r++, yy += bh) for (let xx = x - ((r % 2) * (bw >> 1)); xx < x + w; xx += bw) {
    const x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw - 1), y1 = Math.min(y + h, yy + bh - 1); if (x1 <= x0) continue;
    const v = hs(xx + 999, r * 7 + 3), f = v < .25 ? t[1] : v > .8 ? t[3] : t[2];
    P(c, x0, yy, x1 - x0, y1 - yy, f); P(c, x0, yy, x1 - x0, 1, mix(f, "#ffffff", .25)); if (y1 - yy > 2) P(c, x1 - 1, yy + 1, 1, y1 - yy - 1, mix(f, "#000000", .18));
    if (v > .93) P(c, x0 + 2, yy + 2, 2, 1, t[0]);
  }
}
// Stroh: Halme in mehreren Tönen, Lagen
function stroh(c, x, y, w, h, col) {
  const t = TON(col); P(c, x, y, w, h, t[2]);
  for (let i = 0; i < w; i++) { const v = hs(i + x, 11); P(c, x + i, y, 1, h, v < .2 ? t[1] : v > .85 ? t[3] : t[2]); }
  for (let r = 10; r < h; r += 12) for (let i = 0; i < w; i++) P(c, x + i, y + r + Math.round(Math.sin(i * .3) * 1), 1, 2, i % 3 ? t[1] : t[0]);
}
function fahne(c, x, y, farben, w = 18, h = 12) { P(c, x, y, 2, h + 18, "#3a2a1a"); const n = farben.length; farben.forEach((f, i) => { for (let k = 0; k < w; k++) P(c, x + 2 + k, y + i * h / n + Math.round(Math.sin(k * .45) * 1.2), 1, Math.ceil(h / n), f); }); }
function fertig(cv) { G.schattiere2(cv, false); G.kontur(cv, "#1a1424"); return cv; }

/* ---------- Altsteinzeit: Höhle mit Malereien, Feuer, Fellvorhang ---------- */
LM2.hoehle = () => { const [cv, c] = neu();
  schatten(c, 160, 214, 150, 12);
  const fels = "#7e6e60", t = TON(fels);
  for (let y = 40; y <= 216; y++) { const dy = (y - 140) / 100, w = Math.round(152 * Math.sqrt(Math.max(0, 1 - dy * dy * (dy < 0 ? 1 : .2)))); if (w <= 0) continue;
    for (let x = 160 - w; x <= 160 + w; x++) { const band = Math.floor((y + Math.sin(x * .05) * 6) / 11), v = hs(x >> 2, band);
      let f = band % 3 === 0 ? mix(fels, "#000000", .1) : band % 3 === 1 ? t[2] : mix(fels, "#a0907a", .25); if (v < .08) f = t[0]; if (x - (160 - w) < 4 || y - 40 < 3) f = t[3]; if (160 + w - x < 6) f = t[1]; P(c, x, y, 1, 1, f); } }
  // Schnee oben
  for (let x = 40; x < 280; x++) { const dy = 1 - ((x - 160) / 152) ** 2; if (dy <= 0) continue; const top = 140 - Math.round(100 * Math.sqrt(dy)); const h = 6 + Math.round(hs(x >> 3, 5) * 8 + Math.sin(x * .1) * 3); P(c, x, top, 1, h, x % 7 ? "#f4f8ff" : "#dbe6f4"); }
  // Höhleneingang mit Tiefe
  for (let r = 0; r < 6; r++) ellF(c, 160, 190, 58 - r * 7, 54 - r * 7, ["#3a3024", "#2a2219", "#211a13", "#191410", "#120e0b", "#0d0a08"][r]);
  P(c, 102, 190, 117, 27, "#2a2219"); P(c, 110, 196, 100, 21, "#191410");
  c.fillStyle = "rgba(255,150,60,.25)"; c.beginPath(); c.ellipse(150, 196, 34, 20, 0, 0, 7); c.fill();
  // Feuer in der Höhle
  for (let i = 0; i < 5; i++) P(c, 138 + i * 6, 206 - (i % 2) * 2, 7, 3, "#5a3a1a");
  P(c, 144, 194, 14, 12, "#e06d06"); P(c, 147, 188, 9, 14, "#f2a33a"); P(c, 150, 184, 4, 12, "#ffe27a"); P(c, 151, 181, 2, 4, "#fff6c0");
  // Fellvorhang links am Eingang
  for (let x = 104; x < 124; x++) { const h = 50 + Math.round(Math.sin(x * .7) * 3); P(c, x, 158 + (x - 104) * .6, 1, h, (x % 4 === 0) ? "#6b4f30" : (x % 4 === 1 ? "#9a7a52" : "#8a6a44")); }
  for (let y = 166; y < 210; y += 6) P(c, 106, y, 16, 1, "#5a3e22");
  // Höhlenmalerei: Bison, Pferd, Hände
  const bison = (x, y, f) => { ellF(c, x, y, 11, 6, f); ellF(c, x + 9, y - 4, 6, 6, f); P(c, x - 9, y + 4, 2, 7, f); P(c, x - 3, y + 4, 2, 7, f); P(c, x + 5, y + 4, 2, 7, f); P(c, x + 10, y + 4, 2, 6, f); P(c, x + 14, y - 9, 2, 3, f); P(c, x - 12, y - 1, 3, 2, f); };
  const pferd = (x, y, f) => { ellF(c, x, y, 10, 4, f); P(c, x + 8, y - 8, 4, 8, f); P(c, x + 10, y - 10, 6, 4, f); for (const d of [-8, -4, 4, 8]) P(c, x + d, y + 3, 1, 8, f); P(c, x - 13, y - 2, 4, 1, f); };
  bison(70, 120, "#a8452a"); pferd(236, 112, "#5a3a2a"); bison(250, 150, "#b8602a"); pferd(80, 160, "#3a2a1e");
  for (const [hx, hy] of [[196, 128], [206, 124]]) { P(c, hx, hy, 5, 5, "#a8452a"); for (let k = 0; k < 4; k++) P(c, hx - 1 + k * 2, hy - 4, 1, 4, "#a8452a"); P(c, hx + 5, hy + 1, 2, 1, "#a8452a"); }
  // Speere, Knochen, Steine
  for (let k = 0; k < 2; k++) for (let i = 0; i < 46; i++) P(c, 236 + k * 8 + i * .4, 170 + i, 2, 1, "#6b4520");
  P(c, 236, 166, 3, 5, "#9a9a9a"); P(c, 244, 166, 3, 5, "#9a9a9a");
  P(c, 50, 208, 14, 3, "#efe8d8"); P(c, 48, 206, 3, 3, "#efe8d8"); P(c, 63, 206, 3, 3, "#efe8d8"); P(c, 270, 210, 10, 5, "#8a8a80"); P(c, 271, 210, 6, 1, "#b8b8aa");
  return fertig(cv); };

/* ---------- Jungsteinzeit: Langhaus mit Garten ---------- */
LM2.langhaus = () => { const [cv, c] = neu();
  schatten(c, 160, 214, 150, 10);
  // Wände aus Flechtwerk und Lehm
  const lehm = "#b89a72", tl = TON(lehm);
  P(c, 26, 128, 268, 84, lehm);
  for (let y = 128; y < 212; y += 4) for (let x = 26 + ((y / 4) % 2) * 4; x < 294; x += 8) { P(c, x, y, 6, 2, tl[3]); P(c, x, y + 2, 6, 1, tl[1]); }
  for (let i = 0; i < 8; i++) { const r = hs(i, 3); P(c, 40 + i * 33, 140 + r * 50, 10, 6, tl[1]); P(c, 42 + i * 33, 141 + r * 50, 6, 2, tl[0]); }
  for (let x = 26; x <= 290; x += 24) { P(c, x, 122, 5, 92, "#5a3a1a"); P(c, x, 122, 1, 92, "#7a5228"); }
  // Strohdach
  for (let y = 26; y < 134; y++) { const e = Math.round((134 - y) * .42), x0 = 10 + e, w = 300 - 2 * e; const t = TON("#d9b84a");
    for (let x = x0; x < x0 + w; x++) { const v = hs(x, y >> 3); let f = v < .2 ? t[1] : v > .86 ? t[3] : t[2]; if ((y - 26) % 14 >= 12) f = t[1]; if (x - x0 < 3) f = t[3]; if (x0 + w - x < 4) f = t[1]; if (y > 130) f = t[0]; P(c, x, y, 1, 1, f); } }
  for (let x = 56; x < 264; x++) P(c, x, 24 + Math.round(Math.sin(x * .2)), 1, 4, "#8a6a2a");
  // Rauchloch und Rauch
  P(c, 150, 20, 20, 6, "#3a2a1a"); for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(200,200,200,${.5 - i * .1})`; c.beginPath(); c.arc(160 + i * 6, 10 - i * 10, 6 + i * 2, 0, 7); c.fill(); }
  // Tür und Luke
  P(c, 144, 158, 32, 56, "#3e2a16"); P(c, 140, 154, 40, 4, "#5a3a1a"); P(c, 140, 154, 4, 60, "#5a3a1a"); P(c, 176, 154, 4, 60, "#5a3a1a");
  for (let x = 148; x < 174; x += 6) P(c, x, 160, 1, 54, "#2a1a0c");
  P(c, 70, 150, 14, 10, "#2a1e12"); P(c, 236, 150, 14, 10, "#2a1e12");
  // Garten: Zaun, Getreide, Vorratsgefäße
  for (let x = 6; x < 120; x += 8) { P(c, x, 200, 3, 16, "#6b4520"); } P(c, 6, 204, 114, 2, "#7a5228"); P(c, 6, 210, 114, 2, "#7a5228");
  for (let x = 200; x < 300; x += 5) { const h = 10 + Math.round(hs(x, 2) * 6); P(c, x, 216 - h, 1, h, "#9a8a3a"); P(c, x - 1, 216 - h, 3, 3, "#e0c060"); }
  for (const [vx, vy, r] of [[100, 206, 7], [114, 208, 5]]) { ellF(c, vx, vy, r, r, "#a0603a"); P(c, vx - r + 2, vy - r, 2 * r - 3, 2, "#7a4a2a"); P(c, vx - 3, vy - 2, 2, 4, "#c07a4a"); }
  return fertig(cv); };

/* ---------- Metallzeit: Keltische Höhensiedlung (Heuneburg) mit Lehmziegelmauer ---------- */
LM2.kelten = () => { const [cv, c] = neu();
  // Hügel
  for (let y = 150; y < 218; y++) { const w = Math.round(165 * Math.sqrt(Math.max(0, 1 - ((y - 218) / 70) ** 2))); P(c, 160 - w, y, w * 2, 1, (y + (y % 3)) % 9 < 2 ? "#4f8a3e" : "#5c9a46"); }
  // Häuser hinter der Mauer
  for (const [hx, hw] of [[40, 60], [120, 70], [210, 66]]) { P(c, hx, 86, hw, 20, "#b89a72"); for (let i = 0; i < 30; i++) { const b = 4 + i * (hw + 8) / 30; P(c, hx + hw / 2 - b / 2, 56 + i, b, 1, i % 4 ? "#c9a440" : "#a8882a"); P(c, hx + hw / 2 - b / 2, 56 + i, 2, 1, "#e0c060"); } }
  // Steinsockel und weiß verputzte Lehmziegelmauer mit Türmen
  quader(c, 6, 170, 308, 22, "#8a8678", 10, 5);
  P(c, 6, 112, 308, 58, "#ece2cc"); for (let y = 114; y < 170; y += 6) for (let x = 6 + ((y / 6) % 2) * 7; x < 314; x += 14) P(c, x, y, 1, 5, "#d8ccb0");
  for (let y = 112; y < 170; y += 6) P(c, 6, y, 308, 1, "#ddd2b8");
  for (const tx of [6, 66, 126, 228, 288]) { P(c, tx, 96, 26, 74, "#f4ecd8"); P(c, tx, 96, 3, 74, "#fffaf0"); P(c, tx + 22, 96, 4, 74, "#d0c4a8"); P(c, tx - 2, 92, 30, 6, "#8a6a44"); for (let i = 0; i < 12; i++) { const b = 4 + i * 2.4; P(c, tx + 13 - b / 2, 80 + i, b, 1, i % 3 ? "#c9a440" : "#a8882a"); } P(c, tx + 10, 116, 6, 8, "#3a2a1a"); }
  P(c, 6, 108, 308, 4, "#8a6a44"); for (let x = 6; x < 314; x += 10) P(c, x, 102, 4, 6, "#7a5a3a");
  // Tor
  P(c, 160, 120, 46, 72, "#3a2a1a"); P(c, 164, 126, 18, 66, "#6b4520"); P(c, 184, 126, 18, 66, "#7a5228"); for (let y = 132; y < 190; y += 10) P(c, 164, y, 38, 2, "#4a2f14");
  P(c, 156, 116, 54, 6, "#5a3a1a"); fahne(c, 182, 60, ["#3a7a3a", "#e0b400"], 22, 12);
  return fertig(cv); };

/* ---------- Ägypten: Pyramiden von Gizeh mit Sphinx ---------- */
LM2.pyramide = () => { const [cv, c] = neu();
  c.fillStyle = "rgba(255,226,122,.35)"; c.beginPath(); c.arc(290, 20, 26, 0, 7); c.fill(); ellF(c, 290, 20, 14, 14, "#ffe27a"); ellF(c, 287, 17, 6, 6, "#fff6c0");
  const pyr = (ax, ay, bx0, bx1, by, hell, dunkel) => {
    for (let y = ay; y <= by; y++) { const f = (y - ay) / (by - ay), l = Math.round(ax - (ax - bx0) * f), r = Math.round(ax + (bx1 - ax) * f), reihe = (y - ay) % 6 === 5;
      for (let x = l; x <= r; x++) { const links = x < ax, fuge = !reihe && ((x + ((((y - ay) / 6) | 0) % 2) * 6) % 12 === 0), v = hs(x >> 2, (y - ay) / 6 | 0);
        let col = links ? hell : dunkel; if (y - ay < (by - ay) * .14) col = links ? "#f6efd8" : "#ddd0aa"; else if (reihe || fuge) col = mix(col, "#000000", .18); else if (v < .12) col = mix(col, "#000000", .08); else if (v > .9) col = mix(col, "#ffffff", .1);
        if (x === l) col = mix(hell, "#ffffff", .2); P(c, x, y, 1, 1, col); } } };
  schatten(c, 140, 214, 130, 10); pyr(120, 14, 4, 236, 214, "#e3c27a", "#c49a3e");
  pyr(262, 92, 196, 318, 214, "#dcb870", "#b98e38");
  // Sphinx
  P(c, 206, 192, 60, 22, "#d9b870"); P(c, 206, 192, 60, 3, "#ecd090"); ellF(c, 254, 182, 10, 12, "#d9b870");
  for (let i = 0; i < 6; i++) P(c, 244, 172 + i * 4, 20, 2, i % 2 ? "#2a4c9b" : "#e0c070"); P(c, 252, 178, 6, 10, "#c9a060"); P(c, 254, 181, 2, 2, "#3a2a1a"); P(c, 262, 206, 14, 8, "#d9b870");
  // Dünen
  for (let x = 0; x < 320; x++) { const h = 6 + Math.round(Math.sin(x * .05) * 3 + Math.sin(x * .13) * 2); P(c, x, 216 - h, 1, h, (x % 5) ? "#e6c98a" : "#d9b874"); }
  return fertig(cv); };

/* ---------- Griechenland: Parthenon ---------- */
LM2.tempel = () => { const [cv, c] = neu();
  schatten(c, 160, 214, 156, 10);
  const mar = "#f2efe0", t = TON(mar);
  for (let s = 0; s < 3; s++) { P(c, 4 + s * 6, 196 + s * 7 - 14, 312 - s * 12, 7, s % 2 ? t[2] : t[3]); P(c, 4 + s * 6, 202 + s * 7 - 14, 312 - s * 12, 1, t[1]); }
  P(c, 4, 202, 312, 14, t[2]); P(c, 4, 202, 312, 2, t[4]); P(c, 4, 214, 312, 2, t[1]);
  // Säulen mit Kanneluren und Kapitell
  for (let i = 0; i < 8; i++) { const x = 18 + i * 38;
    for (let k = 0; k < 20; k++) P(c, x + k, 98, 1, 84, k < 3 ? t[4] : k % 4 === 0 ? t[1] : k > 15 ? t[1] : t[2]);
    P(c, x - 3, 92, 26, 6, t[3]); P(c, x - 5, 88, 30, 4, t[2]); P(c, x - 5, 88, 30, 1, t[4]); P(c, x - 2, 182, 24, 3, t[1]); }
  // Gebälk: Architrav, Fries mit Triglyphen und Metopen, Gesims
  P(c, 6, 74, 308, 14, t[2]); P(c, 6, 74, 308, 1, t[4]); P(c, 6, 86, 308, 2, t[1]);
  for (let i = 0; i < 20; i++) { const x = 8 + i * 15.4; P(c, x, 58, 6, 16, "#3a5a8a"); P(c, x + 2, 58, 1, 16, "#2a3a6a"); P(c, x + 4, 58, 1, 16, "#2a3a6a"); P(c, x + 6, 58, 9, 16, i % 2 ? "#c0603a" : "#d8c8a8"); P(c, x + 8, 62, 5, 8, i % 2 ? "#a04a2a" : "#b8a888"); }
  P(c, 2, 52, 316, 6, t[3]); P(c, 2, 52, 316, 1, t[4]); P(c, 2, 57, 316, 1, t[1]);
  // Giebel mit Figuren
  for (let y = 0; y < 40; y++) { const w = Math.round(316 * y / 40); P(c, 160 - w / 2, 12 + y, w, 1, y < 3 ? t[4] : t[2]); if (y > 4) P(c, 160 - w / 2 + 8, 12 + y, Math.max(0, w - 16), 1, mix(mar, "#2a4c9b", .25)); }
  for (const [fx, fh] of [[110, 14], [130, 20], [150, 26], [170, 26], [190, 20], [210, 14], [90, 8], [230, 8]]) { P(c, fx, 52 - fh, 8, fh, t[3]); P(c, fx + 2, 52 - fh - 4, 4, 4, t[3]); P(c, fx + 6, 52 - fh, 2, fh, t[1]); }
  for (let y = 0; y < 42; y++) { const w = Math.round(320 * y / 42); P(c, 160 - w / 2 - 2, 10 + y, 3, 1, "#c0603a"); P(c, 160 + w / 2 - 1, 10 + y, 3, 1, "#a04a2a"); }
  return fertig(cv); };

/* ---------- Rom: Kolosseum ---------- */
LM2.kolosseum = () => { const [cv, c] = neu();
  schatten(c, 160, 214, 156, 10);
  const trav = "#dcc9a0", t = TON(trav);
  const oben = x => 28 + Math.round(24 * (1 - Math.sqrt(Math.max(0, 1 - ((x - 160) / 165) ** 2))));
  for (let x = 2; x < 318; x++) { const o = oben(x); for (let y = o; y < 212; y++) { const v = hs(x >> 1, y >> 2); P(c, x, y, 1, 1, v < .1 ? t[1] : v > .92 ? t[3] : t[2]); } P(c, x, o, 1, 2, t[4]); }
  // Stockwerke: Attika mit Fenstern, drei Arkadenreihen
  const stock = [[0, 22], [1, 46], [2, 46], [3, 46]];
  let y0 = 0; stock.forEach(([s, h], k) => {
    for (let x = 4; x < 316; x++) { const o = oben(x) + y0; P(c, x, o + h - 3, 1, 3, t[1]); P(c, x, o + h - 4, 1, 1, t[4]); }
    for (let i = 0; i < 13; i++) { const ax = 10 + i * 24, o = oben(ax + 8) + y0;
      if (s === 0) { if (i % 2 === 0) { P(c, ax + 6, o + 8, 8, 8, "#5a4a32"); P(c, ax + 6, o + 8, 8, 1, "#3a2e1e"); } continue; }
      const aw = 14, ah = h - 14, ay = o + 6;
      for (let yy = 0; yy < ah; yy++) { const r = yy < 7 ? Math.round(Math.sqrt(49 - (7 - yy) ** 2)) : 7; const g = yy / ah; P(c, ax + 9 - r, ay + yy, r * 2, 1, mix("#3a2e1e", "#7a6a4a", g * .6)); }
      P(c, ax + 2, ay + 7, 4, ah - 7, "#c9b48a"); P(c, ax + 2, ay + 7, 1, ah - 7, t[4]); P(c, ax + 1, ay + 5, 6, 3, t[3]);
      if (s === 1 && i % 3 === 1) P(c, ax + 7, ay + ah - 10, 4, 10, "#8a7a5a");
    }
    y0 += h; });
  // Fahnenmasten (Velarium) und Laufsteg
  for (let i = 0; i < 9; i++) { const x = 20 + i * 35; P(c, x, oben(x) - 10, 1, 12, "#6b4520"); }
  return fertig(cv); };

/* ---------- Mittelalter: Burg mit Bergfried, Torhaus, Zugbrücke, Wassergraben ---------- */
LM2.burg = f => { const [cv, c] = neu(); f = f || "#6a4c93";
  const st = "#a7a3b5";
  // Graben
  for (let y = 196; y < 218; y++) for (let x = 0; x < 320; x++) { const w = (y + Math.sin(x * .2) * 1.5) % 6; P(c, x, y, 1, 1, w < 1 ? "#5a9ad0" : y < 199 ? "#2a5a8a" : "#3a78b8"); }
  // Palas hinten rechts
  quader(c, 196, 64, 80, 70, "#b8b0c0", 10, 5); for (let i = 0; i < 26; i++) { const b = 8 + i * 3.3; P(c, 236 - b / 2, 38 + i, b, 1, i % 3 ? "#b0402a" : "#8a2a1a"); P(c, 236 - b / 2, 38 + i, b * .3, 1, "#c85a40"); }
  for (let i = 0; i < 3; i++) { P(c, 206 + i * 24, 80, 10, 14, "#2a2438"); P(c, 206 + i * 24, 80, 10, 4, "#4a4458"); ellF(c, 211 + i * 24, 80, 5, 3, "#4a4458"); P(c, 208 + i * 24, 84, 2, 2, "#8ab0e8"); }
  // Bergfried
  quader(c, 82, 14, 52, 136, "#9a96aa", 9, 5);
  for (let i = 0; i < 6; i++) P(c, 80 + i * 10, 4, 7, 10, "#9a96aa"); P(c, 78, 12, 58, 3, "#7a7690");
  for (const wy of [34, 64, 94]) { P(c, 104, wy, 6, 14, "#1a1424"); P(c, 105, wy, 1, 14, "#3a3448"); }
  fahne(c, 106, -26, [f, mix(f, "#ffffff", .5)], 24, 14);
  // Ringmauer mit Zinnen
  quader(c, 8, 108, 304, 90, st, 12, 6);
  for (let x = 8; x < 312; x += 14) { quader(c, x, 98, 9, 10, st, 9, 5); }
  P(c, 8, 106, 304, 3, "#8a86a0");
  for (const sx of [40, 70, 250, 282]) { P(c, sx, 130, 4, 16, "#1a1424"); P(c, sx - 2, 136, 8, 3, "#1a1424"); }
  // Rundtürme an den Ecken mit Kegeldach
  for (const tx of [2, 278]) { for (let x = 0; x < 40; x++) { const k = x / 40, f2 = k < .3 ? .2 : k > .7 ? -.25 : 0; for (let y = 70; y < 200; y += 6) for (let yy = 0; yy < 5; yy++) P(c, tx + x, y + yy, 1, 1, mix(st, f2 > 0 ? "#ffffff" : "#000000", Math.abs(f2) + (hs(tx + (x >> 3), y) < .2 ? .08 : 0))); for (let y = 75; y < 200; y += 6) P(c, tx + x, y, 1, 1, "#6a667c"); }
    for (let i = 0; i < 40; i++) { const b = 2 + i * 1.12; for (let x = 0; x < b; x++) P(c, tx + 20 - b / 2 + x, 30 + i, 1, 1, x < b * .35 ? "#c0503a" : i % 5 === 4 ? "#7a2a1a" : "#a0402a"); }
    P(c, tx + 18, 78, 4, 10, "#1a1424"); }
  // Torhaus mit Fallgitter und Zugbrücke
  quader(c, 136, 92, 50, 106, "#9a96aa", 10, 5); for (let i = 0; i < 4; i++) P(c, 136 + i * 13, 84, 9, 8, "#9a96aa");
  for (let yy = 0; yy < 60; yy++) { const r = yy < 14 ? Math.round(Math.sqrt(196 - (14 - yy) ** 2)) : 14; P(c, 161 - r, 138 + yy, r * 2, 1, "#1a1424"); }
  for (let x = 149; x < 175; x += 5) P(c, x, 140, 2, 40, "#5a5a6a"); for (let y = 146; y < 180; y += 6) P(c, 147, y, 28, 2, "#5a5a6a");
  for (let y = 198; y < 216; y++) P(c, 145, y, 32, 1, (y % 4) ? "#8a5a2b" : "#6b4520"); P(c, 142, 180, 2, 20, "#3a3a3a"); P(c, 178, 180, 2, 20, "#3a3a3a");
  return fertig(cv); };

/* ---------- Frühe Neuzeit: Karavelle im Hafen ---------- */
LM2.schiff = () => { const [cv, c] = neu();
  for (let y = 140; y < 218; y++) for (let x = 0; x < 320; x++) { const w = (y + Math.sin((x + y) * .15) * 2) % 9; P(c, x, y, 1, 1, w < 1 ? "#7ab8e8" : y < 160 ? "#3a88c8" : "#2f78b5"); }
  quader(c, 0, 132, 70, 20, "#8a8678", 10, 5); P(c, 0, 128, 70, 4, "#6a6658"); for (let i = 0; i < 3; i++) { P(c, 10 + i * 20, 116, 6, 12, "#6b4520"); }
  // Rumpf
  for (let y = 150; y < 192; y++) { const k = (y - 150) / 42, l = Math.round(70 + k * k * 28), r = Math.round(282 - k * k * 40); for (let x = l; x < r; x++) P(c, x, y, 1, 1, (y - 150) % 6 === 5 ? "#4a2a12" : x - l < 3 ? "#a0703a" : (y < 158 ? "#c09040" : "#7a4a24")); }
  for (let y = 120; y < 152; y++) { P(c, 70, y, 46, 1, (y % 6 === 5) ? "#4a2a12" : "#8a5a2b"); P(c, 240, y + 10, 42, 1, (y % 6 === 5) ? "#4a2a12" : "#8a5a2b"); }
  for (let i = 0; i < 5; i++) { P(c, 80 + i * 8, 126, 4, 6, "#ffe27a"); } P(c, 96, 152, 180, 3, "#e0b400");
  // Masten, Segel mit Kreuz, Takelage
  for (const [mx, mh] of [[130, 140], [190, 160], [250, 100]]) P(c, mx, 150 - mh, 4, mh, "#3e2a16");
  const segel = (x, y, w, h, kreuz) => { for (let yy = 0; yy < h; yy++) { const b = Math.round(Math.sin(yy / h * Math.PI) * 6); P(c, x - b, y + yy, w + 2 * b, 1, yy % 8 === 7 ? "#d8d0b8" : "#f4efdc"); P(c, x - b, y + yy, 2, 1, "#fffaf0"); }
    if (kreuz) { P(c, x + w / 2 - 4, y + 8, 8, h - 16, "#c4322b"); P(c, x + 6, y + h / 2 - 4, w - 12, 8, "#c4322b"); } };
  segel(104, 30, 56, 62, true); segel(166, 14, 52, 70, true); segel(232, 64, 40, 40, false);
  c.strokeStyle = "rgba(40,30,20,.8)"; c.lineWidth = 1; c.beginPath(); for (const [ax, ay, bx, by] of [[132, 10, 72, 120], [192, -10, 132, 10], [192, -10, 280, 150], [252, 50, 282, 150]]) { c.moveTo(ax, ay); c.lineTo(bx, by); } c.stroke();
  fahne(c, 192, -26, ["#c4322b", "#f2efe0"], 16, 10);
  // Ruderboot
  for (let y = 196; y < 204; y++) P(c, 20 + (y - 196), y, 40 - 2 * (y - 196), 1, "#8a5a2b");
  return fertig(cv); };

/* ---------- Revolutionen: Sturm auf die Bastille ---------- */
LM2.revolution = () => { const [cv, c] = neu();
  schatten(c, 160, 212, 150, 10);
  const st = "#6e6e78";
  quader(c, 30, 70, 260, 140, st, 12, 6, "#4a4a54");
  for (const tx of [10, 86, 194, 270]) { for (let x = 0; x < 42; x++) { const k = x / 42, sh = k < .3 ? .15 : k > .7 ? -.3 : 0; for (let y = 44; y < 210; y++) { const v = hs(tx + (x >> 3), y >> 2); let f = mix(st, sh > 0 ? "#ffffff" : "#000000", Math.abs(sh)); if ((y - 44) % 6 === 5) f = mix(f, "#000000", .25); else if (v < .15) f = mix(f, "#000000", .1); P(c, tx + x, y, 1, 1, f); } }
    for (let i = 0; i < 5; i++) P(c, tx + i * 9, 36, 6, 8, st); P(c, tx - 2, 44, 46, 3, "#4a4a54"); P(c, tx + 18, 80, 5, 12, "#1a1a20"); P(c, tx + 18, 130, 5, 12, "#1a1a20"); }
  for (let yy = 0; yy < 56; yy++) { const r = yy < 14 ? Math.round(Math.sqrt(196 - (14 - yy) ** 2)) : 14; P(c, 160 - r, 154 + yy, r * 2, 1, "#1a1a20"); }
  // Trikolore senkrecht gestreift
  P(c, 158, -14, 2, 60, "#3a2a1a"); for (let k = 0; k < 30; k++) { const yy = -12 + Math.round(Math.sin(k * .4) * 1.2); P(c, 160 + k, yy, 1, 20, k < 10 ? "#2b4c9b" : k < 20 ? "#f2efe0" : "#c4322b"); }
  // Pulverdampf
  for (let i = 0; i < 7; i++) { c.fillStyle = `rgba(210,210,210,${.55 - i * .05})`; c.beginPath(); c.arc(60 + i * 34, 30 - (i % 3) * 10, 12 + (i % 3) * 4, 0, 7); c.fill(); }
  // Menschenmenge mit Piken und Kokarden
  for (let i = 0; i < 22; i++) { const x = 8 + i * 14 + (i % 2) * 4, y = 200 + (i % 3) * 4, f = ["#2b4c9b", "#7a5a3a", "#c4322b", "#4a4a5a", "#e8dcc0"][i % 5];
    P(c, x, y, 7, 12, f); ellF(c, x + 3, y - 4, 3, 3, "#e0b090"); P(c, x, y - 8, 7, 3, i % 3 ? "#2a2a2a" : "#c4322b"); if (i % 3 === 0) { P(c, x + 7, y - 26, 1, 34, "#5a3a1a"); P(c, x + 6, y - 30, 3, 4, "#b8b8c0"); } }
  return fertig(cv); };

/* ---------- Industrialisierung: Fabrik mit Schornsteinen und Dampflok ---------- */
LM2.fabrik = () => { const [cv, c] = neu();
  const zg = "#a04a3a";
  quader(c, 10, 74, 230, 118, zg, 8, 4, "#6a2a1e");
  for (let i = 0; i < 5; i++) { const x = 10 + i * 46; for (let k = 0; k < 24; k++) { P(c, x + k, 74 - k, 46 - k * 1.9 > 0 ? 3 : 0, 1, "#5a5a62"); P(c, x + k * 1.9, 74 - k, 2, 1, "#3a3a42"); } P(c, x + 30, 52, 16, 22, "#8ab0d0"); P(c, x + 31, 54, 6, 18, "#b8d8f0"); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = 18 + i * 25, y = 90 + r * 44; P(c, x, y, 16, 26, "#2a2a32"); P(c, x + 1, y + 1, 14, 24, "#f2d890"); P(c, x + 7, y + 1, 1, 24, "#2a2a32"); P(c, x + 1, y + 12, 14, 1, "#2a2a32"); P(c, x + 2, y + 2, 4, 3, "#fff6c0"); P(c, x - 2, y - 3, 20, 3, "#d8c8a8"); }
  P(c, 100, 150, 40, 42, "#3a2a1e"); P(c, 104, 154, 32, 38, "#5a3a1e"); for (let y = 158; y < 192; y += 6) P(c, 104, y, 32, 1, "#3a2a1e");
  G.text(c, 92, 80, "SPINNEREI", "#f2efe0");
  for (const [sx, sh] of [[250, 200], [286, 170]]) { for (let y = 192 - sh; y < 192; y++) { const w = 14 + Math.round((y - (192 - sh)) / sh * 8); for (let x = 0; x < w; x++) P(c, sx + 12 - w / 2 + x, y, 1, 1, (y % 4 === 3) ? "#6a2a1e" : x < 3 ? "#c06050" : x > w - 4 ? "#7a3428" : zg); } P(c, sx + 2, 192 - sh, 20, 6, "#4a4a4a"); for (let y = 192 - sh + 30; y < 192; y += 40) P(c, sx + 2, y, 20, 3, "#e8e0d0"); }
  for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(90,90,96,${.6 - i * .06})`; c.beginPath(); c.arc(262 - i * 8 + Math.sin(i) * 4, -14 - i * 2, 9 + i * 2, 0, 7); c.fill(); }
  // Gleis und Dampflok
  for (let x = 0; x < 320; x += 10) P(c, x, 206, 6, 10, "#5a4030"); P(c, 0, 207, 320, 2, "#a8a8b4"); P(c, 0, 213, 320, 2, "#a8a8b4");
  P(c, 150, 180, 70, 20, "#1a1a22"); P(c, 150, 182, 70, 3, "#3a3a46"); P(c, 200, 160, 26, 40, "#2a2a34"); P(c, 202, 164, 10, 10, "#f2d890"); P(c, 160, 164, 10, 16, "#2a2a34"); P(c, 158, 160, 14, 4, "#3a3a46");
  for (const wx of [160, 182, 204]) { ellF(c, wx, 202, 8, 8, "#c4322b"); ellF(c, wx, 202, 3, 3, "#3a1a1a"); }
  P(c, 146, 192, 6, 6, "#e0b400"); P(c, 150, 196, 70, 2, "#5a5a66");
  for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(240,240,240,${.7 - i * .15})`; c.beginPath(); c.arc(166 - i * 10, 150 - i * 8, 6 + i * 3, 0, 7); c.fill(); }
  return fertig(cv); };

/* ---------- Weimarer Republik: Reichstag ---------- */
LM2.parlament = () => { const [cv, c] = neu();
  schatten(c, 160, 214, 156, 10);
  const sand = "#d8c8a0", t = TON(sand);
  quader(c, 8, 96, 304, 118, sand, 14, 7);
  // Ecktürme
  for (const tx of [4, 268]) { quader(c, tx, 56, 48, 158, "#cfbe94", 12, 6); P(c, tx - 2, 50, 52, 6, t[1]); for (let i = 0; i < 16; i++) P(c, tx + 4 + i * 0, 0, 0, 0, "#000"); for (let i = 0; i < 12; i++) { const b = 44 - i * 3; P(c, tx + 24 - b / 2, 38 + i, b, 1, "#5a7a6a"); }
    for (let r = 0; r < 3; r++) { P(c, tx + 18, 70 + r * 42, 12, 22, "#3a4050"); ellF(c, tx + 24, 70 + r * 42, 6, 4, "#3a4050"); P(c, tx + 20, 72 + r * 42, 2, 18, "#9ab0c8"); }
    fahne(c, tx + 22, 4, ["#1a1a1a", "#c4322b", "#e0b400"], 20, 15); }
  // Fensterreihen
  for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const x = 60 + i * 18; if (x > 112 && x < 200) continue; P(c, x, 112 + r * 44, 10, 22, "#3a4050"); ellF(c, x + 5, 112 + r * 44, 5, 3, "#3a4050"); P(c, x + 2, 113 + r * 44, 2, 20, "#9ab0c8"); P(c, x - 2, 134 + r * 44, 14, 3, t[3]); }
  // Portikus mit 6 Säulen, Giebel, Inschrift
  P(c, 110, 98, 100, 116, t[1]);
  for (let i = 0; i < 6; i++) { const x = 116 + i * 16; for (let k = 0; k < 10; k++) P(c, x + k, 108, 1, 96, k < 2 ? t[4] : k > 7 ? t[1] : t[3]); P(c, x - 2, 104, 14, 4, t[3]); P(c, x - 2, 202, 14, 3, t[2]); }
  P(c, 106, 84, 108, 14, t[3]); G.text(c, 112, 88, "DEM DEUTSCHEN VOLKE", "#4a3a20");
  for (let y = 0; y < 30; y++) { const w = Math.round(112 * y / 30); P(c, 160 - w / 2, 54 + y, w, 1, y < 2 ? t[4] : t[2]); }
  for (let s = 0; s < 3; s++) P(c, 96 - s * 8, 206 + s * 3, 128 + s * 16, 3, s % 2 ? t[2] : t[3]);
  // Kuppel aus Stahl und Glas
  for (let y = 0; y < 34; y++) { const w = Math.round(76 * Math.sqrt(1 - ((34 - y) / 36) ** 2)); for (let x = -w; x <= w; x++) P(c, 160 + x, 18 + y, 1, 1, (Math.abs(x) % 9 === 0 || y % 8 === 0) ? "#4a5a6a" : x < -w * .4 ? "#c8e0ec" : "#8ab0c8"); }
  P(c, 82, 50, 156, 4, "#5a6a7a"); P(c, 154, 10, 12, 8, "#4a5a6a");
  return fertig(cv); };

/* ---------- Teilung: Brandenburger Tor hinter der Mauer ---------- */
LM2.mauer = () => { const [cv, c] = neu();
  const sand = "#e0d2b0", t = TON(sand);
  // Tor
  P(c, 40, 40, 240, 22, t[2]); P(c, 40, 40, 240, 2, t[4]); P(c, 40, 60, 240, 2, t[1]); P(c, 36, 62, 248, 6, t[3]);
  for (let i = 0; i < 6; i++) { const x = 50 + i * 42; for (let k = 0; k < 14; k++) P(c, x + k, 68, 1, 100, k < 3 ? t[4] : k > 11 ? t[1] : k % 4 === 0 ? t[1] : t[2]); P(c, x - 3, 64, 20, 4, t[3]); P(c, x - 2, 166, 18, 4, t[1]); }
  P(c, 120, 20, 80, 20, t[2]); P(c, 120, 20, 80, 2, t[4]);
  // Quadriga
  for (let i = 0; i < 4; i++) { const x = 128 + i * 15; P(c, x, 6, 12, 7, "#4a7a5a"); P(c, x + 9, 0, 3, 7, "#4a7a5a"); P(c, x + 1, 13, 2, 7, "#3a6a4a"); P(c, x + 8, 13, 2, 7, "#3a6a4a"); }
  P(c, 154, -16, 10, 18, "#4a7a5a"); P(c, 158, -24, 2, 8, "#3a6a4a"); P(c, 150, -26, 18, 4, "#3a6a4a");
  // Todesstreifen mit Lampen
  P(c, 0, 168, 320, 16, "#d8c8a0"); for (let x = 0; x < 320; x += 3) if (hs(x, 1) < .3) P(c, x, 170 + hs(x, 4) * 12, 2, 1, "#b8a880");
  for (const lx of [30, 150, 270]) { P(c, lx, 130, 2, 40, "#5a5a5a"); P(c, lx - 4, 128, 10, 3, "#5a5a5a"); P(c, lx - 2, 131, 6, 2, "#fff6c0"); }
  // Mauer mit Rundrohr und Graffiti (Westseite)
  for (let x = 0; x < 320; x++) { for (let y = 184; y < 216; y++) P(c, x, y, 1, 1, (x % 40 === 0) ? "#a8a8a0" : y < 188 ? "#f0f0e8" : "#d8d8d0"); }
  for (let x = 0; x < 320; x++) { P(c, x, 178, 1, 6, x % 40 < 2 ? "#c8c8c0" : "#e8e8e0"); P(c, x, 178, 1, 1, "#ffffff"); }
  const gf = [["#e86a8a", 14], ["#4a8ae0", 60], ["#f2c94a", 110], ["#3ab06a", 170], ["#c070e0", 220], ["#e06d06", 270]];
  gf.forEach(([f, x], i) => { for (let k = 0; k < 30; k++) P(c, x + k, 194 + Math.round(Math.sin(k * .35 + i) * 5), 2, 5, f); if (i % 2) { ellF(c, x + 14, 205, 7, 5, mix(f, "#ffffff", .3)); P(c, x + 11, 203, 2, 2, "#1a1a1a"); P(c, x + 16, 203, 2, 2, "#1a1a1a"); } });
  // Wachturm
  P(c, 296, 96, 18, 82, "#c8c8c0"); P(c, 292, 84, 26, 14, "#6a6a6a"); P(c, 294, 88, 22, 6, "#9ab0c8"); P(c, 298, 80, 14, 4, "#5a5a5a");
  return fertig(cv); };

/* ---------- Erste Menschen: Ausgrabung in Laetoli (Tansania) mit Fußspuren und Forscherzelt ---------- */
LM2.spuren = () => { const [cv, c] = neu();
  // Grabungsfläche, etwas eingetieft, mit Schnurraster
  schatten(c, 110, 200, 110, 8);
  for (let y = 70; y < 200; y++) for (let x = 6; x < 214; x++) { const v = hs(x >> 1, y >> 1); P(c, x, y, 1, 1, v < .12 ? "#8a6a3a" : v > .9 ? "#c9a46a" : "#a8834e"); }
  P(c, 6, 70, 208, 4, "#6b4f2a"); P(c, 6, 70, 3, 130, "#6b4f2a"); P(c, 6, 196, 208, 4, "#c9a46a"); P(c, 210, 70, 4, 130, "#c9a46a");
  // Fußspuren: zwei Spuren nebeneinander, mit Ferse, Ballen und Zehen
  const fuss = (x, y, links) => { const d = links ? -1 : 1; ellF(c, x, y + 6, 4, 5, "#6b4a28"); ellF(c, x + d, y - 2, 5, 6, "#6b4a28"); ellF(c, x, y + 6, 2, 3, "#7a5a32");
    for (let k = 0; k < 5; k++) P(c, x - 5 + k * 2.4 + (links ? 0 : 1), y - 10 - (k === 0 || k === 4 ? 0 : 1), 2, 2, "#5a3a1e"); };
  for (let i = 0; i < 7; i++) { fuss(30 + i * 25, 176 - i * 14, i % 2 === 0); fuss(44 + i * 25, 186 - i * 14 + (i % 2 ? 4 : 0), i % 2 === 1); }
  for (let x = 6; x < 214; x += 26) P(c, x, 70, 1, 130, "#f2efe0"); for (let y = 70; y < 200; y += 26) P(c, 6, y, 208, 1, "#f2efe0");
  for (let x = 6; x <= 214; x += 26) for (const y of [66, 200]) { P(c, x - 1, y - 2, 3, 6, "#8a5a2b"); }
  // Schild
  P(c, 150, 30, 2, 40, "#5a3a1a"); P(c, 92, 30, 2, 40, "#5a3a1a"); P(c, 86, 20, 72, 22, "#f2efe0"); P(c, 86, 20, 72, 2, "#ffffff"); P(c, 86, 40, 72, 2, "#c8c0a8");
  G.text(c, 98, 24, "LAETOLI", "#5a3a1a"); G.text(c, 90, 32, "3,7 MIO. J.", "#a0402a");
  // Forscherzelt (Firstzelt, schräg von vorn): Dachfläche, Giebel mit offener Klappe, Spannschnüre
  const zf = "#b8b07a", zt = TON(zf);
  for (let y = 0; y < 60; y++) { P(c, 236 + y * .55, 60 + y, 70, 1, y % 10 === 9 ? zt[1] : zt[2]); P(c, 236 + y * .55, 60 + y, 3, 1, zt[3]); }
  for (let y = 0; y < 62; y++) { const b = Math.round(y * .62); P(c, 236 - b, 60 + y, b * 2 + 1, 1, zt[3]); }
  for (let y = 18; y < 62; y++) { const b = Math.round((y - 18) * .45); P(c, 236 - b, 60 + y, b * 2 + 1, 1, "#3a3020"); }
  for (let y = 18; y < 62; y++) { const b = Math.round((y - 18) * .62); P(c, 236 - b - 4, 60 + y, 5, 1, zt[1]); }
  P(c, 236, 52, 2, 70, "#5a4a3a"); P(c, 236 + 70 * .0 + 70, 52, 2, 10, "#5a4a3a");
  c.strokeStyle = "rgba(90,70,40,.9)"; c.lineWidth = 1; c.beginPath(); c.moveTo(237, 60); c.lineTo(214, 112); c.moveTo(306, 60); c.lineTo(318, 104); c.moveTo(270, 118); c.lineTo(282, 126); c.stroke();
  for (const [px2, py2] of [[212, 112], [316, 104]]) P(c, px2, py2, 3, 4, "#6b4520");
  // Tisch mit Funden: Schädel, Knochen, Pinsel; Sieb und Schaufel
  P(c, 214, 150, 80, 6, "#8a5a2b"); P(c, 214, 150, 80, 1, "#a8743a"); P(c, 218, 156, 3, 30, "#6b4520"); P(c, 288, 156, 3, 30, "#6b4520");
  ellF(c, 236, 142, 9, 8, "#e8dcc0"); P(c, 230, 140, 3, 3, "#5a4a3a"); P(c, 238, 140, 3, 3, "#5a4a3a"); P(c, 233, 148, 8, 2, "#d0c4a8");
  P(c, 252, 146, 22, 3, "#efe6d0"); ellF(c, 252, 147, 2, 2, "#efe6d0"); ellF(c, 274, 147, 2, 2, "#efe6d0"); P(c, 278, 144, 10, 2, "#c4322b"); P(c, 286, 143, 4, 4, "#e0c070");
  ellF(c, 254, 190, 14, 5, "#7a6a5a"); for (let i = -12; i < 14; i += 3) P(c, 254 + i, 188, 1, 5, "#3a3a3a"); P(c, 240, 186, 28, 2, "#8a5a2b");
  for (let i = 0; i < 34; i++) P(c, 296 + i * .3, 162 + i, 2, 1, "#6b4520"); P(c, 302, 194, 8, 8, "#9a9aa8");
  return fertig(cv); };

/* ---------- Gegenwart: Globus mit Europasternen ---------- */
LM2.globus = () => { const [cv, c] = neu();
  schatten(c, 160, 214, 70, 8);
  P(c, 150, 170, 20, 40, "#8a8a96"); P(c, 150, 170, 4, 40, "#b8b8c4"); P(c, 120, 206, 80, 10, "#6a6a76"); P(c, 120, 206, 80, 2, "#9a9aa6");
  const cx = 160, cy = 96, r = 78;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (x * x + y * y > r * r) continue;
    const nx = x / r, ny = y / r, l = Math.max(0, -nx * .5 - ny * .6 + Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)) * .6);
    // Kontinente: Europa, Afrika, Arabien, Teile Asiens (vereinfachte Formen mit unruhigen Küsten)
    const jx = (hs((x + 99) >> 2, (y + 99) >> 2) - .5) * 7, jy = (hs((x + 7) >> 2, (y + 55) >> 2) - .5) * 7, lx = x + 6 + jx, ly = y + 4 + jy;
    const in_ = (ex, ey, rx, ry) => ((lx - ex) / rx) ** 2 + ((ly - ey) / ry) ** 2 < 1;
    const afrika = in_(-2, 28, 32, 26) || in_(10, 56, 20, 20) || in_(-18, 18, 16, 14), europa = in_(-6, -26, 28, 12) || in_(6, -46, 9, 14) || in_(-30, -14, 10, 8) || in_(-14, -40, 8, 6);
    const asien = in_(58, -28, 34, 26) || in_(36, 2, 12, 12), land = afrika || europa || asien, wueste = afrika && ly < 26 || in_(36, 2, 12, 12);
    let f = land ? (wueste ? "#d4b46a" : "#4a9a4a") : "#2f7fb5"; f = mix(f, l > .6 ? "#ffffff" : "#0a1a3a", l > .6 ? (l - .6) * .6 : (.6 - l) * .7);
    if ((Math.abs(y) % 22 === 0) || (Math.abs(Math.round(x / Math.sqrt(Math.max(.01, 1 - ny * ny)))) % 26 === 0)) f = mix(f, "#ffffff", .12);
    P(c, cx + x, cy + y, 1, 1, f); }
  c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.ellipse(cx - 30, cy - 34, 18, 10, -.6, 0, 7); c.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, sx = cx + Math.cos(a) * 104, sy = cy + Math.sin(a) * 92; P(c, sx - 1, sy - 4, 3, 9, "#ffd400"); P(c, sx - 4, sy - 1, 9, 3, "#ffd400"); P(c, sx - 2, sy - 2, 5, 5, "#ffd400"); P(c, sx, sy - 1, 1, 1, "#fff6b0"); }
  return fertig(cv); };

G.LM2 = LM2;
})();
