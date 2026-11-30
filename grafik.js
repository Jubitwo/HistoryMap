/* =====================================================================
   HISTORYMAP – Pixelgrafik (16-Bit-Stil: gezeichnet in 8 Bit, verfeinert in doppelter Auflösung)
   Alles wird mit Rechtecken auf eine kleine Leinwand gezeichnet und
   dann vergrößert. Hier stehen: Landschaften, Wege, Gebäude, Deko,
   Wahrzeichen und Figuren.
   ===================================================================== */
window.GFX = (function () {
const T = 16;
const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const ell = (c, cx, cy, rx, ry, col) => { for (let dy = -ry; dy <= ry; dy++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2))); R(c, cx - w, cy + dy, w * 2 + 1, 1, col); } };
const tri = (c, cx, y, h, col, st = 1) => { for (let i = 0; i < h; i++) R(c, cx - i * st, y + i, i * st * 2 + 1, 1, col); };
const schatten = (c, cx, cy, rx) => ell(c, cx, cy, rx, Math.max(2, rx / 4 | 0), "rgba(0,0,0,.18)");

/* ---------- Ziffern 3x5 für Schilder ---------- */
const ZIF = [0x7b6f,0x2c97,0x73e7,0x73cf,0x5bc9,0x79cf,0x79ef,0x7292,0x7bef,0x7bcf];
function ziffer(c, x, y, n, col) { const b = ZIF[n]; for (let i = 0; i < 15; i++) if (b & (1 << (14 - i))) R(c, x + i % 3, y + (i / 3 | 0), 1, 1, col); }
function zahl(c, x, y, n, col) { String(n).split("").forEach((d, k) => ziffer(c, x + k * 4, y, +d, col)); }

/* ---------- Landschaften ---------- */
const WELT = {
  labor:      { boden:["#7ab05a","#6aa04c","#8ac06a"], weg:"kies", hausmix:[["campus",3],["werkstatt",1]], haus:"campus", dichte:.16, deko:"blumen",
                props:[["laubbaum",4],["busch",2],["bank",1],["laterne",1],["blumenbeet",2],["sonnenuhr",1],["teleskop",1],["globus",1],["buecherstand",1],["wiesenblumen",2]], chronist:"lehrerin", passanten:["forscher","archivar"] },
  all:        { boden:["#12143a","#0d0f2e","#1b1e4d"], weg:"stern", haus:"sternwarte", dichte:.25, deko:"sterne",
                props:[["planet",2],["stern",4],["asteroid",2],["komet",1]], unten:{ boden:["#3d3a2c","#34311f","#4a4634"], props:[["vulkan",1],["farn",4],["dino",1],["fels",2]] }, chronist:"astronomin", passanten:[] },
  savanne:    { boden:["#c9b25a","#b49a45","#dccb7a"], weg:"erde", hausmix:[["grabung",2],["windschirm",2]], haus:"grabung", dichte:.18, deko:"gras",
                props:[["steine",2],["akazie",3],["fels",2],["termiten",1],["grasbusch",4],["antilope",1]], chronist:"forscherin", passanten:["urmensch","urmensch","sammlerin"] },
  eiszeit:    { boden:["#e8eef5","#d6dfea","#ffffff"], weg:"schnee", hausmix:[["zelt",3],["felshoehle",2],["windschirm",2]], haus:"zelt", dichte:.2, deko:"schnee",
                props:[["steine",1],["holzstapel",1],["tanne",3],["fels_s",2],["mammut",1],["feuer",2],["rentier",2],["schneehaufen",2],["knochen",1],["fellgestell",1]], chronist:"fell_frau", passanten:["fell","fell_frau","jaeger","sammlerin"] },
  dorf:       { boden:["#7aa35a","#6a924c","#8ab86a"], weg:"erde", hausmix:[["langhaus",4],["pfahlbau",2],["speicher",2]], haus:"langhaus", dichte:.24, deko:"blumen",
                props:[["wiesenblumen",2],["holzstapel",1],["steine",1],["laubbaum",3],["acker",5],["schaf",2],["rind",1],["ziege",1],["zaun",1],["busch",2],["toepfe",1],["mahlstein",1]], chronist:"bauer_neo", passanten:["bauer_neo","toepferin","bauer_neo"] },
  wald:       { boden:["#4e7a3a","#426b31","#5c8a46"], weg:"erde", hausmix:[["rundhaus",3],["keltenhaus",3],["werkstatt",1]], haus:"rundhaus", dichte:.32, deko:"gras",
                props:[["pilze",2],["baumstumpf",2],["holzstapel",1],["eiche",4],["tanne",2],["grabhuegel",1],["palisade",1],["feuer",1],["busch",2]], chronist:"kelte", passanten:["kelte","schmied","keltin"] },
  wueste:     { boden:["#e6c98a","#d9b874","#f0d9a0"], weg:"sand", hausmix:[["lehmhaus",4],["pylon",1]], haus:"lehmhaus", dichte:.14, deko:"kiesel",
                props:[["palme",2],["obelisk",1],["minipyramide",1],["esel",1],["fels",1],["duene",2]], ufer:[["papyrus",3],["palme",2]], chronist:"schreiber", passanten:["bauer_eg","arbeiter_eg","aegypterin"] },
  aegaeis:    { boden:["#c8c07a","#b5ad68","#d6cf90"], weg:"kies", hausmix:[["griechhaus",4],["tempel",1]], haus:"griechhaus", dichte:.2, deko:"kiesel",
                props:[["steine",2],["wiesenblumen",1],["olive",4],["zypresse",2],["saeule",1],["amphore",1],["fels",2],["ziege",1]], chronist:"philosoph", passanten:["grieche","hoplit","philosoph"] },
  rom:        { boden:["#8ab05a","#7a9e4c","#9cc06a"], weg:"roemerstrasse", hausmix:[["villa",3],["insula",3]], haus:"villa", dichte:.2, deko:"blumen",
                props:[["wiesenblumen",1],["steine",1],["pinie",3],["zypresse",2],["meilenstein",1],["statue",1],["saeule",1],["weinrebe",2]], chronist:"senator", passanten:["roemer","legionaer","roemerin2","sklave_rom"] },
  mittelalter:{ boden:["#7aa35a","#6a924c","#8ab86a"], weg:"erde", hausmix:[["fachwerk",3],["bauernhaus",3],["muehle",1],["kirche",1]], haus:"fachwerk", dichte:.24, deko:"blumen",
                props:[["wiesenblumen",2],["holzstapel",1],["baumstumpf",1],["laubbaum",3],["acker",4],["brunnen",1],["marktstand",1],["schaf",1],["schwein",1],["huhn",2],["heuhaufen",2],["busch",2],["zaun",2]], chronist:"moench", passanten:["bauer_ma","buerger_ma","baeuerin_ma","ritter","magd","haendler_ma"] },
  barock:     { boden:["#6aa04a","#5c8e40","#7ab45a"], weg:"kies", hausmix:[["stadthaus",3],["fachwerk",1],["kirche",1]], haus:"stadthaus", dichte:.22, deko:"blumen",
                props:[["wiesenblumen",2],["hecke",4],["springbrunnen",1],["statue",1],["laubbaum",2],["blumenbeet",2]], chronist:"gelehrter", passanten:["adlige","student16","soldat30"] },
  stadt19:    { boden:["#8aa86a","#7a9a5c","#9ab87a"], weg:"pflaster", hausmix:[["pariser",3],["altbau",1]], haus:"pariser", dichte:.2, deko:"gras",
                props:[["wiesenblumen",1],["laubbaum",3],["laterne",2],["barrikade",1],["fahne_fr",1],["bank",1],["blumenbeet",1]], chronist:"student19", passanten:["revolutionaer","bauer_fr","soldat_nap"] },
  industrie:  { boden:["#7a7a6a","#6a6a5c","#8a8a78"], weg:"pflaster", hausmix:[["backstein",3],["arbeiterhaus",2],["fabrik",1]], haus:"backstein", dichte:.2, deko:"kiesel",
                props:[["schlot",2],["kohle",2],["fass",2],["busch",1],["laterne",1],["lore",1]], chronist:"arbeiterin", passanten:["arbeiter","ingenieur","arbeiterin"] },
  weimar:     { boden:["#7a9a5a","#6a8a4c","#8aaa6a"], weg:"asphalt", hausmix:[["wohnhaus20",3],["altbau",2]], haus:"wohnhaus20", dichte:.2, deko:"gras",
                props:[["wiesenblumen",1],["laterne",3],["litfass",2],["auto20",2],["laubbaum",2],["bank",1]], chronist:"frau20", passanten:["mann20","zeitungsjunge","frau20"] },
  gedenken:   { boden:["#6a6a60","#5c5c52","#76766a"], weg:"pflaster", haus:"ruine", dichte:.18, deko:"kiesel",
                props:[["steine",2],["baumstumpf",1],["truemmer",3],["kahlbaum",2],["gedenkstein",2],["kerze",2]], chronist:"guide", passanten:["zeitzeugin"] },
  teilung:    { boden:["#7a9a5a","#6a8a4c","#8aaa6a"], weg:"asphalt", haus:"altbau", dichte:.18, deko:"gras",
                props:[["laterne",2],["kaefer",1],["laubbaum",2],["bank",1]], ost:{ boden:["#8a8a72","#7a7a64","#96967e"], props:[["laterne",2],["trabi",2],["kahlbaum",1],["wachturm",1]] }, chronist:"reporter", passanten:["truemmerfrau","ddr_jugend"] },
  modern:     { boden:["#6ab04a","#5aa040","#7ac05a"], weg:"asphalt", hausmix:[["glas",3],["wohnhaus20",1]], haus:"glas", dichte:.2, deko:"blumen",
                props:[["wiesenblumen",2],["windrad",1],["solar",2],["laubbaum",3],["fahrrad",2],["eu_fahne",1],["bank",1]], chronist:"eu", passanten:["schuelerin","informatikerin"] }
};

const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const MIXC = new Map();
const mix = (a, b, t) => { const k = a + b + t; let v = MIXC.get(k); if (v) return v; const A = hx(a), B = hx(b); v = "rgb(" + A.map((x, i) => Math.round(x + (B[i] - x) * t)).join(",") + ")"; MIXC.set(k, v); return v; };
const hash = (x, y) => { let h = x * 374761393 + y * 668265263; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; };
const glatt = t => t * t * (3 - 2 * t);
function rauschen(x, y, s) { const gx = Math.floor(x / s), gy = Math.floor(y / s), fx = glatt(x / s - gx), fy = glatt(y / s - gy);
  const a = hash(gx, gy), b = hash(gx + 1, gy), c = hash(gx, gy + 1), d = hash(gx + 1, gy + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; }
function boden(c, x, y, b, deko, rnd, wx, wy) {
  // großflächige, weiche Farbflächen (4x4 Pixel-Blöcke)
  for (let yy = 0; yy < T; yy += 2) for (let xx = 0; xx < T; xx += 2) {
    const n = rauschen((wx || 0) + xx, (wy || 0) + yy, 56) + (hash(wx + xx, wy + yy) - .5) * .12;
    const gross = rauschen((wx || 0) + xx + 5000, (wy || 0) + yy + 3000, 190);
    let col = n < .38 ? b[1] : n > .66 ? b[2] : b[0];
    if (gross < .34) col = mix(col, "#10142a", gross < .26 ? .16 : .08); else if (gross > .7) col = mix(col, "#fff6d0", gross > .78 ? .12 : .06);
    R(c, x + xx, y + yy, 2, 2, col);
  }
  for (let i = 0; i < 8; i++) R(c, x + (rnd() * 16 | 0), y + (rnd() * 16 | 0), 1, 1, rnd() < .5 ? b[1] : b[2]);
  const r = rnd();
  if ((deko === "gras" || deko === "blumen") && r < .7) for (let k = 0; k < 3; k++) { const gx = x + 2 + (rnd() * 11 | 0), gy = y + 4 + (rnd() * 9 | 0); R(c, gx, gy, 1, 3, b[1]); R(c, gx + 2, gy + 1, 1, 2, b[1]); R(c, gx - 2, gy + 1, 1, 2, b[1]); R(c, gx, gy, 1, 1, b[2]); }
  if (deko === "blumen" && r < .16) { const gx = x + 3 + (rnd() * 10 | 0), gy = y + 3 + (rnd() * 10 | 0), f = ["#f2e14a","#e86a8a","#ffffff","#8ab0ff","#c070e0"][rnd() * 5 | 0]; R(c, gx, gy, 2, 2, f); R(c, gx + 2, gy + 1, 1, 1, f); R(c, gx, gy + 2, 1, 2, b[1]); }
  if (deko === "kiesel" && r < .35) { const gx = x + (rnd() * 13 | 0), gy = y + (rnd() * 13 | 0); R(c, gx, gy, 2, 1, "#9a8f7a"); R(c, gx, gy + 1, 2, 1, "#6e6556"); }
  if (deko === "schnee" && r < .25) { R(c, x + (rnd() * 14 | 0), y + (rnd() * 14 | 0), 1, 1, "#9fb3cc"); R(c, x + (rnd() * 14 | 0), y + (rnd() * 14 | 0), 1, 1, "#ffffff"); }
  if (deko === "sterne" && r < .45) R(c, x + (rnd() * 15 | 0), y + (rnd() * 15 | 0), 1, 1, rnd() < .3 ? "#ffe27a" : "#ffffff");
  if (deko === "holz") { R(c, x, y + 7, T, 1, b[1]); R(c, x, y + 15, T, 1, b[1]); R(c, x + ((y >> 4) % 2 ? 4 : 11), y, 1, 7, b[1]); R(c, x + ((y >> 4) % 2 ? 9 : 2), y + 8, 1, 7, b[1]); if (r < .3) R(c, x + 6, y + 3, 2, 1, b[2]); }
}

const WEG = {
  erde:   ["#9a7a50","#86683f","#ae8e62"], sand: ["#c9a466","#b8935a","#d8b67a"], schnee: ["#b8c4d4","#a5b2c4","#cbd5e2"],
  kies:   ["#d8d2c0","#c4bda8","#e8e2d2"], pflaster: ["#8a8a8a","#6e6e6e","#a0a0a0"], roemerstrasse: ["#7a7a82","#5c5c64","#8e8e96"],
  asphalt:["#4a4a50","#3a3a40","#5a5a60"], stern: ["#5a3fa8","#46308a","#7a5fd0"], teppich: ["#a03a3a","#802a2a","#e0b040"]
};
function weg(c, x, y, art, nb, rnd, b) { // nb: [oben, rechts, unten, links] begehbar?
  const w = WEG[art] || WEG.erde;
  R(c, x, y, T, T, w[0]);
  if (art === "pflaster" || art === "roemerstrasse") {
    const s = art === "pflaster" ? 4 : 8;
    for (let yy = 0; yy < T; yy += s) for (let xx = ((yy / s) % 2) * (s / 2) - (s / 2); xx < T; xx += s) {
      const v = rnd(); R(c, x + Math.max(0, xx), y + yy, Math.min(s - 1, T - Math.max(0, xx)), s - 1, v < .3 ? w[0] : w[2]);
      R(c, x + Math.max(0, xx), y + yy + s - 2, Math.min(s - 1, T - Math.max(0, xx)), 1, w[1]); }
  } else if (art === "asphalt") {
    for (let i = 0; i < 6; i++) R(c, x + (rnd() * 15 | 0), y + (rnd() * 15 | 0), 1, 1, rnd() < .5 ? w[2] : w[1]);
  } else if (art === "stern") {
    for (let i = 0; i < 4; i++) R(c, x + (rnd() * 15 | 0), y + (rnd() * 15 | 0), 1, 1, rnd() < .5 ? "#c9b8ff" : "#ffffff");
  } else if (art === "teppich") {
    for (let i = 2; i < T; i += 6) R(c, x + i, y + i % 12, 2, 2, w[1]);
  } else {
    for (let i = 0; i < 9; i++) R(c, x + (rnd() * 15 | 0), y + (rnd() * 15 | 0), rnd() < .5 ? 2 : 1, 1, rnd() < .5 ? w[1] : w[2]);
    if (rnd() < .25) { R(c, x + (rnd() * 12 | 0), y + (rnd() * 13 | 0), 2, 2, "#8a8580"); }
  }
  const k = art === "teppich" ? w[2] : w[1];
  if (!nb[0]) R(c, x, y, T, 1, k); if (!nb[2]) R(c, x, y + T - 1, T, 1, k);
  if (!nb[3]) R(c, x, y, 1, T, k); if (!nb[1]) R(c, x + T - 1, y, 1, T, k);
  if (art === "asphalt") { const bo = "#b0b0b0", bd = "#8a8a8a"; if (!nb[0]) { R(c, x, y, T, 2, bo); R(c, x, y + 2, T, 1, bd); } if (!nb[2]) { R(c, x, y + T - 3, T, 1, bd); R(c, x, y + T - 2, T, 2, bo); } if (!nb[3]) { R(c, x, y, 2, T, bo); R(c, x + 2, y, 1, T, bd); } if (!nb[1]) { R(c, x + T - 3, y, 1, T, bd); R(c, x + T - 2, y, 2, T, bo); } }
  else if (b && art !== "teppich" && art !== "stern" && art !== "pflaster" && art !== "roemerstrasse") {
    // ausgefranste Ränder: Bodenfarbe greift in den Weg
    for (let i = 0; i < T; i++) {
      if (!nb[0] && rnd() < .45) R(c, x + i, y, 1, 1 + (rnd() * 2 | 0), b[0]);
      if (!nb[2] && rnd() < .45) R(c, x + i, y + T - 1 - (rnd() * 2 | 0), 1, 2, b[0]);
      if (!nb[3] && rnd() < .45) R(c, x, y + i, 1 + (rnd() * 2 | 0), 1, b[0]);
      if (!nb[1] && rnd() < .45) R(c, x + T - 1 - (rnd() * 2 | 0), y + i, 2, 1, b[0]);
    }
  } else if (art === "pflaster" || art === "roemerstrasse") {
    if (!nb[0]) R(c, x, y, T, 2, "#5a5a5a"); if (!nb[2]) R(c, x, y + T - 2, T, 2, "#5a5a5a"); if (!nb[3]) R(c, x, y, 2, T, "#5a5a5a"); if (!nb[1]) R(c, x + T - 2, y, 2, T, "#5a5a5a");
  }
}
function wasser(c, x, y, rnd) { R(c, x, y, T, T, "#2f7fb5"); for (let i = 0; i < 3; i++) R(c, x + (rnd() * 12 | 0), y + (rnd() * 15 | 0), 4, 1, "#4c9ad0"); }
function bruecke(c, x, y) { R(c, x, y, T, T, "#8a5a2b"); for (let i = 0; i < T; i += 4) R(c, x, y + i, T, 1, "#6b4520"); R(c, x, y, 1, T, "#4a2f14"); R(c, x + T - 1, y, 1, T, "#4a2f14"); }

/* ---------- Deko-Objekte: [Breite, Höhe in Kacheln, Zeichenfunktion] ---------- */
const P = {
  laubbaum:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,6);R(c,x+7,y+9,2,6,"#6b4520");ell(c,x+8,y+6,6,5,"#3f7a2f");ell(c,x+7,y+5,4,3,"#5a9a3f");R(c,x+5,y+3,2,1,"#7ab85a");}],
  eiche:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,7);R(c,x+7,y+9,3,6,"#5a3a1a");ell(c,x+8,y+6,7,6,"#2f5a24");ell(c,x+7,y+5,4,3,"#3f7a2f");}],
  tanne:[1,1,(c,x,y,r,w)=>{schatten(c,x+8,y+15,5);R(c,x+7,y+12,2,4,"#5a3a1a");const g=w==="eiszeit"?"#2f5a4a":"#24502c";tri(c,x+8,y,6,g);tri(c,x+8,y+4,6,g);tri(c,x+8,y+7,6,g);if(w==="eiszeit"){R(c,x+6,y+5,4,1,"#fff");R(c,x+5,y+9,6,1,"#fff");}}],
  akazie:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,6);R(c,x+7,y+6,2,10,"#6b4520");R(c,x+4,y+5,3,1,"#6b4520");R(c,x+10,y+4,3,1,"#6b4520");R(c,x,y+2,16,3,"#5c7a2a");R(c,x+2,y+1,12,1,"#6e8f34");}],
  palme:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,5);for(let i=0;i<10;i++)R(c,x+8+(i<5?0:1),y+5+i,2,1,"#8a6a3a");R(c,x+2,y+3,12,2,"#3f8a3a");R(c,x+5,y+1,6,2,"#4f9a45");R(c,x+1,y+5,3,1,"#3f8a3a");R(c,x+12,y+5,3,1,"#3f8a3a");R(c,x+7,y+5,2,2,"#6b4520");}],
  olive:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,6);R(c,x+7,y+9,2,6,"#7a6a5a");R(c,x+6,y+11,1,2,"#7a6a5a");ell(c,x+8,y+6,6,4,"#7a8a5a");R(c,x+5,y+4,3,2,"#9aaa7a");}],
  zypresse:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,3);ell(c,x+8,y+7,3,8,"#24502c");R(c,x+7,y+3,1,8,"#2f6a3a");}],
  pinie:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,6);R(c,x+7,y+5,2,11,"#7a4a2a");ell(c,x+8,y+4,8,3,"#3f6a2f");R(c,x+3,y+2,10,1,"#5a8a3f");}],
  kahlbaum:[1,1,(c,x,y)=>{R(c,x+7,y+4,2,12,"#4a3a2a");R(c,x+4,y+5,3,1,"#4a3a2a");R(c,x+9,y+3,4,1,"#4a3a2a");R(c,x+3,y+3,1,2,"#4a3a2a");R(c,x+12,y+1,1,2,"#4a3a2a");}],
  busch:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,6);ell(c,x+8,y+11,6,4,"#3f7a2f");R(c,x+5,y+9,3,1,"#5a9a3f");}],
  hecke:[1,1,(c,x,y)=>{R(c,x+1,y+5,14,10,"#2f6a2a");R(c,x+1,y+5,14,2,"#4a8a3a");R(c,x+1,y+14,14,1,"#1f4a1a");}],
  grasbusch:[1,1,(c,x,y)=>{for(let i=0;i<6;i++)R(c,x+3+i*2,y+8-(i%3)*2,1,7+(i%3)*2,"#9a8a3a");}],
  farn:[1,1,(c,x,y)=>{for(let i=0;i<5;i++){R(c,x+8,y+4+i*2,1,1,"#2f6a2a");R(c,x+3+i,y+6+i,4,1,"#3f8a3a");R(c,x+9,y+5+i,4-i/2,1,"#3f8a3a");}R(c,x+8,y+3,1,12,"#2f5a24");}],
  pflanze:[1,1,(c,x,y)=>{R(c,x+5,y+10,6,5,"#b5762a");R(c,x+5,y+10,6,1,"#8a5a2b");ell(c,x+8,y+6,5,4,"#3f8a3a");}],
  papyrus:[1,1,(c,x,y)=>{for(let i=0;i<4;i++){R(c,x+3+i*3,y+4+i%2*2,1,11,"#4f8a3a");R(c,x+2+i*3,y+2+i%2*2,3,2,"#7ab05a");}}],
  weinrebe:[1,1,(c,x,y)=>{R(c,x+2,y+3,1,12,"#6b4520");R(c,x+13,y+3,1,12,"#6b4520");R(c,x+2,y+4,12,1,"#6b4520");ell(c,x+8,y+8,6,3,"#4f8a3a");R(c,x+5,y+10,2,2,"#5a2a6a");R(c,x+10,y+9,2,2,"#5a2a6a");}],
  fels:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,6);ell(c,x+8,y+11,6,4,"#8a8580");R(c,x+5,y+8,4,2,"#a8a29c");}],
  fels_s:[1,1,(c,x,y)=>{ell(c,x+8,y+11,6,4,"#8a8f99");R(c,x+3,y+7,10,2,"#ffffff");}],
  schneehaufen:[1,1,(c,x,y)=>{ell(c,x+8,y+12,7,3,"#ffffff");R(c,x+4,y+13,8,1,"#c8d4e2");}],
  duene:[1,1,(c,x,y)=>{ell(c,x+8,y+12,8,3,"#d9b874");R(c,x+3,y+10,7,1,"#f0d9a0");}],
  termiten:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,5);tri(c,x+8,y+2,8,"#a5652d");R(c,x+5,y+9,6,6,"#a5652d");R(c,x+7,y+4,1,8,"#8a5225");}],
  acker:[1,1,(c,x,y,r,w)=>{R(c,x,y,T,T,"#8a6a3a");for(let i=1;i<T;i+=3){R(c,x+1,y+i,14,1,"#6b4f2a");if(w!=="dorf"||i%2)for(let j=1;j<15;j+=2)R(c,x+j,y+i-1,1,1,"#d9c060");}}],
  blumenbeet:[1,1,(c,x,y,r)=>{R(c,x+1,y+6,14,8,"#5a3a1a");for(let i=0;i<8;i++)R(c,x+2+(i*7)%13,y+7+(i*5)%6,2,2,["#e86a8a","#f2e14a","#ffffff","#c4322b"][i%4]);}],
  zaun:[1,1,(c,x,y)=>{R(c,x,y+8,16,1,"#8a6a3a");R(c,x,y+12,16,1,"#8a6a3a");for(let i=1;i<16;i+=5)R(c,x+i,y+6,2,9,"#6b4520");}],
  palisade:[1,1,(c,x,y)=>{for(let i=0;i<16;i+=3){R(c,x+i,y+2,3,13,"#7a5a3a");R(c,x+i+1,y+1,1,1,"#7a5a3a");R(c,x+i,y+2,1,13,"#5a3a1a");}}],
  grabhuegel:[2,1,(c,x,y)=>{ell(c,x+16,y+11,15,5,"#4f8a3a");ell(c,x+16,y+10,11,4,"#5c9a46");R(c,x+15,y+3,2,4,"#8a8580");}],
  feuer:[1,1,(c,x,y)=>{for(let i=0;i<5;i++)R(c,x+3+i*2,y+12-(i%2),3,2,"#6b4520");R(c,x+4,y+14,8,1,"#5a5a5a");},"feuer"],
  stern:[1,1,(c,x,y)=>{},"stern"],
  planet:[2,2,(c,x,y,r)=>{const f=["#c0603a","#4a8ac0","#c0a04a","#8a5ac0"][r()*4|0];ell(c,x+16,y+16,11,11,f);ell(c,x+13,y+13,5,5,"rgba(255,255,255,.25)");if(r()<.5){R(c,x+1,y+16,30,2,"#e0d0a0");}}],
  asteroid:[1,1,(c,x,y)=>{ell(c,x+8,y+8,5,4,"#7a7068");R(c,x+6,y+6,2,2,"#5a524a");R(c,x+10,y+9,1,1,"#5a524a");}],
  komet:[2,1,(c,x,y)=>{for(let i=0;i<14;i++)R(c,x+2+i,y+8+(i>>2),2,1,i<7?"rgba(180,220,255,.4)":"#cfe8ff");ell(c,x+20,y+11,3,3,"#ffffff");}],
  vulkan:[2,2,(c,x,y)=>{tri(c,x+16,y+6,26,"#5a4a3a");R(c,x+13,y+6,7,3,"#e06d06");R(c,x+14,y+9,2,6,"#e06d06");R(c,x+17,y+9,1,9,"#c4322b");},"lava"],
  knochen:[1,1,(c,x,y)=>{R(c,x+3,y+11,9,2,"#e8e0d0");R(c,x+2,y+10,2,2,"#e8e0d0");R(c,x+11,y+10,2,2,"#e8e0d0");R(c,x+5,y+7,2,5,"#d8d0c0");ell(c,x+6,y+6,2,2,"#e8e0d0");}],
  fellgestell:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,6);R(c,x+2,y+2,2,13,"#6b4520");R(c,x+12,y+2,2,13,"#6b4520");R(c,x+2,y+2,12,2,"#6b4520");R(c,x+4,y+4,8,8,"#9a7a52");R(c,x+5,y+5,6,6,"#b89a70");}],
  toepfe:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,6);ell(c,x+5,y+10,3,4,"#a0603a");R(c,x+3,y+5,4,1,"#7a4a2a");ell(c,x+11,y+11,3,3,"#b87040");for(let i=0;i<3;i++)R(c,x+3,y+8+i*2,5,1,"#7a4a2a");}],
  mahlstein:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,7);ell(c,x+8,y+11,6,3,"#8a8a80");ell(c,x+8,y+9,3,2,"#a8a89a");R(c,x+5,y+12,6,1,"#e8dcb0");}],
  heuhaufen:[1,1,(c,x,y)=>{schatten(c,x+8,y+15,7);for(let i=0;i<10;i++){const b=4+i*1.2;R(c,x+8-b/2,y+5+i,b,1,i%3?"#e0c060":"#c0a040");}R(c,x+7,y+2,1,4,"#6b4520");}],
  huhn:[1,1,(c,x,y)=>{ell(c,x+7,y+11,3,2,"#f2efe0");R(c,x+9,y+8,2,3,"#f2efe0");R(c,x+10,y+7,1,1,"#c4322b");R(c,x+11,y+9,1,1,"#e0b400");R(c,x+6,y+13,1,2,"#e0b400");R(c,x+8,y+13,1,2,"#e0b400");}],
  schwein:[1,1,(c,x,y)=>{ell(c,x+7,y+10,5,3,"#e8a0a0");R(c,x+11,y+8,3,4,"#e8a0a0");R(c,x+13,y+9,1,2,"#c87878");R(c,x+11,y+8,1,1,"#000");R(c,x+4,y+12,1,3,"#c87878");R(c,x+9,y+12,1,3,"#c87878");}],
  dino:[2,1,(c,x,y)=>{schatten(c,x+16,y+15,12);R(c,x+6,y+6,16,6,"#4f8a3a");R(c,x+20,y+2,4,6,"#4f8a3a");R(c,x+22,y,6,4,"#4f8a3a");R(c,x+26,y+1,1,1,"#000");R(c,x,y+7,6,2,"#4f8a3a");R(c,x+8,y+12,3,4,"#3f7a2f");R(c,x+16,y+12,3,4,"#3f7a2f");for(let i=0;i<4;i++)R(c,x+8+i*3,y+5,2,1,"#c0a040");}],
  mammut:[2,2,(c,x,y)=>{schatten(c,x+16,y+30,13);R(c,x+5,y+10,22,14,"#6b4a2b");ell(c,x+24,y+10,7,7,"#6b4a2b");R(c,x+28,y+14,3,12,"#6b4a2b");R(c,x+24,y+20,6,2,"#f2efe0");R(c,x+29,y+21,2,3,"#f2efe0");R(c,x+7,y+24,4,6,"#5a3a1a");R(c,x+19,y+24,4,6,"#5a3a1a");R(c,x+25,y+8,1,1,"#000");for(let i=0;i<20;i+=3)R(c,x+6+i,y+22,2,3,"#5a3a1a");}],
  rentier:[1,1,(c,x,y)=>{R(c,x+3,y+7,9,4,"#8a6a4a");R(c,x+11,y+4,3,4,"#8a6a4a");R(c,x+10,y+1,1,3,"#5a3a1a");R(c,x+14,y+1,1,3,"#5a3a1a");R(c,x+4,y+11,1,4,"#5a3a1a");R(c,x+10,y+11,1,4,"#5a3a1a");R(c,x+4,y+7,8,1,"#e8e0d0");}],
  antilope:[1,1,(c,x,y)=>{R(c,x+3,y+7,9,4,"#b5762a");R(c,x+11,y+4,3,4,"#b5762a");R(c,x+12,y+1,1,3,"#3a2a1a");R(c,x+4,y+11,1,4,"#8a5225");R(c,x+10,y+11,1,4,"#8a5225");R(c,x+3,y+10,9,1,"#f2efe0");}],
  schaf:[1,1,(c,x,y)=>{ell(c,x+7,y+9,5,3,"#f2efe0");R(c,x+11,y+7,3,3,"#3a3a3a");R(c,x+4,y+12,1,3,"#3a3a3a");R(c,x+9,y+12,1,3,"#3a3a3a");}],
  rind:[1,1,(c,x,y)=>{R(c,x+2,y+6,10,5,"#8a5a3a");R(c,x+11,y+5,4,4,"#8a5a3a");R(c,x+11,y+4,1,1,"#e8e0d0");R(c,x+14,y+4,1,1,"#e8e0d0");R(c,x+3,y+11,2,4,"#6b4520");R(c,x+9,y+11,2,4,"#6b4520");R(c,x+5,y+7,3,2,"#e8e0d0");}],
  ziege:[1,1,(c,x,y)=>{R(c,x+3,y+7,8,4,"#e8e0d0");R(c,x+10,y+4,3,4,"#e8e0d0");R(c,x+10,y+2,1,2,"#7a6a5a");R(c,x+4,y+11,1,4,"#7a6a5a");R(c,x+9,y+11,1,4,"#7a6a5a");R(c,x+12,y+8,1,2,"#bbb");}],
  esel:[1,1,(c,x,y)=>{R(c,x+2,y+7,10,4,"#8a8580");R(c,x+11,y+4,3,5,"#8a8580");R(c,x+11,y+1,1,3,"#8a8580");R(c,x+13,y+1,1,3,"#8a8580");R(c,x+3,y+11,1,4,"#5a5550");R(c,x+10,y+11,1,4,"#5a5550");R(c,x+5,y+5,4,2,"#c0a060");}],
  obelisk:[1,2,(c,x,y)=>{schatten(c,x+8,y+30,5);R(c,x+5,y+6,6,24,"#d9c08a");tri(c,x+8,y+2,4,"#e0b030");R(c,x+5,y+6,2,24,"#c9b07a");for(let i=0;i<5;i++)R(c,x+8,y+9+i*4,1,2,"#8a6a3a");}],
  minipyramide:[2,1,(c,x,y)=>{tri(c,x+16,y+1,15,"#e3c27a");for(let i=0;i<15;i++)R(c,x+16,y+1+i,i+1,1,"#c99a2e");}],
  saeule:[1,2,(c,x,y)=>{schatten(c,x+8,y+30,5);R(c,x+4,y+4,8,3,"#f2efe0");R(c,x+5,y+7,6,21,"#e8e2d2");R(c,x+6,y+7,1,21,"#c8c2b2");R(c,x+9,y+7,1,21,"#c8c2b2");R(c,x+4,y+28,8,3,"#d8d2c0");}],
  amphore:[1,1,(c,x,y)=>{ell(c,x+8,y+9,4,5,"#c0603a");R(c,x+7,y+2,2,3,"#c0603a");R(c,x+5,y+3,1,3,"#a04a2a");R(c,x+10,y+3,1,3,"#a04a2a");R(c,x+5,y+9,6,1,"#1a1a1a");}],
  statue:[1,2,(c,x,y)=>{R(c,x+3,y+22,10,9,"#c8c2b2");R(c,x+3,y+22,10,2,"#e8e2d2");R(c,x+6,y+6,4,16,"#e8e2d2");ell(c,x+8,y+5,2,2,"#e8e2d2");R(c,x+10,y+8,3,2,"#e8e2d2");}],
  meilenstein:[1,1,(c,x,y)=>{R(c,x+5,y+3,6,12,"#b8b0a0");R(c,x+5,y+3,6,2,"#d8d2c0");R(c,x+6,y+7,4,1,"#5a5a5a");R(c,x+6,y+9,3,1,"#5a5a5a");}],
  brunnen:[1,1,(c,x,y)=>{ell(c,x+8,y+11,6,3,"#8a8580");ell(c,x+8,y+10,4,2,"#2f7fb5");R(c,x+2,y+2,1,9,"#6b4520");R(c,x+13,y+2,1,9,"#6b4520");R(c,x+2,y+2,12,1,"#6b4520");R(c,x+7,y+3,1,5,"#8a8a8a");}],
  marktstand:[2,1,(c,x,y)=>{R(c,x+2,y+8,28,7,"#8a6a3a");R(c,x+1,y+2,30,4,"#c4322b");for(let i=1;i<30;i+=6)R(c,x+i,y+2,3,4,"#f2efe0");R(c,x+4,y+7,5,2,"#e06d06");R(c,x+12,y+7,5,2,"#7ab05a");R(c,x+21,y+7,5,2,"#e3c25c");}],
  springbrunnen:[2,2,(c,x,y)=>{ell(c,x+16,y+20,14,7,"#c8c2b2");ell(c,x+16,y+19,11,5,"#4c9ad0");R(c,x+15,y+8,2,11,"#c8c2b2");R(c,x+12,y+6,8,2,"#c8c2b2");R(c,x+15,y+2,2,4,"#9fd0ff");}],
  laterne:[1,1,(c,x,y,r,w)=>{R(c,x+7,y+3,2,12,"#2a2a2a");R(c,x+5,y+14,6,2,"#2a2a2a");R(c,x+5,y,6,4,w==="modern"?"#cfd8e3":"#2a2a2a");R(c,x+6,y+1,4,2,"#ffe27a");}],
  bank:[1,1,(c,x,y)=>{R(c,x+1,y+8,14,2,"#8a5a2b");R(c,x+1,y+5,14,2,"#8a5a2b");R(c,x+2,y+10,1,4,"#2a2a2a");R(c,x+13,y+10,1,4,"#2a2a2a");}],
  barrikade:[2,1,(c,x,y)=>{R(c,x+2,y+8,8,7,"#8a6a3a");R(c,x+9,y+5,9,10,"#6b4520");ell(c,x+22,y+11,5,4,"#7a5a3a");R(c,x+12,y+3,8,2,"#a0a0a0");R(c,x+26,y+6,4,9,"#8a6a3a");}],
  fahne_fr:[1,2,(c,x,y)=>{R(c,x+3,y+2,1,30,"#3a3a3a");R(c,x+4,y+2,4,8,"#2b4c9b");R(c,x+8,y+2,4,8,"#ffffff");R(c,x+12,y+2,4,8,"#c4322b");}],
  schlot:[1,2,(c,x,y)=>{R(c,x+4,y+2,8,30,"#8a3a2a");for(let i=4;i<30;i+=4)R(c,x+4,y+i,8,1,"#6e2a1e");R(c,x+3,y+2,10,2,"#5a2a1e");},"rauch"],
  kohle:[1,1,(c,x,y)=>{ell(c,x+8,y+11,6,4,"#2a2a2a");R(c,x+5,y+8,2,1,"#4a4a4a");R(c,x+9,y+10,2,1,"#4a4a4a");}],
  fass:[1,1,(c,x,y)=>{R(c,x+4,y+4,8,11,"#8a5a2b");R(c,x+4,y+6,8,1,"#3a3a3a");R(c,x+4,y+12,8,1,"#3a3a3a");R(c,x+5,y+4,2,11,"#a06a3a");}],
  lore:[1,1,(c,x,y)=>{R(c,x+1,y+13,14,1,"#5a5a5a");R(c,x+3,y+5,10,6,"#6a6a6a");R(c,x+4,y+4,8,2,"#2a2a2a");R(c,x+4,y+11,2,2,"#2a2a2a");R(c,x+10,y+11,2,2,"#2a2a2a");}],
  litfass:[1,1,(c,x,y)=>{R(c,x+4,y+2,8,13,"#e8dcc0");R(c,x+3,y,10,2,"#2a5a3a");R(c,x+4,y+4,8,3,"#c4322b");R(c,x+4,y+9,8,3,"#2b4c9b");}],
  auto20:[2,1,(c,x,y)=>{schatten(c,x+16,y+15,12);R(c,x+3,y+7,26,5,"#1a1a1a");R(c,x+9,y+2,12,6,"#1a1a1a");R(c,x+11,y+3,8,3,"#9fd0ff");R(c,x+5,y+11,5,4,"#3a3a3a");R(c,x+22,y+11,5,4,"#3a3a3a");R(c,x+27,y+8,2,2,"#ffe27a");}],
  trabi:[2,1,(c,x,y)=>{schatten(c,x+16,y+15,12);R(c,x+4,y+6,24,6,"#9ab0a0");R(c,x+9,y+2,13,5,"#9ab0a0");R(c,x+11,y+3,9,3,"#cfe8ff");R(c,x+6,y+11,4,4,"#2a2a2a");R(c,x+22,y+11,4,4,"#2a2a2a");}],
  kaefer:[2,1,(c,x,y)=>{schatten(c,x+16,y+15,12);ell(c,x+16,y+8,12,5,"#c4322b");R(c,x+4,y+8,24,4,"#c4322b");R(c,x+12,y+4,8,3,"#cfe8ff");R(c,x+6,y+11,4,4,"#2a2a2a");R(c,x+22,y+11,4,4,"#2a2a2a");}],
  wachturm:[1,2,(c,x,y)=>{R(c,x+5,y+8,6,24,"#a0a0a0");R(c,x+2,y+2,12,7,"#8a8a8a");R(c,x+3,y+4,10,2,"#3a4a5a");R(c,x+1,y,14,2,"#5a5a5a");}],
  truemmer:[1,1,(c,x,y)=>{R(c,x+2,y+10,12,5,"#8a7a6a");R(c,x+4,y+7,5,3,"#a04a3a");R(c,x+9,y+5,3,5,"#6a5a4a");R(c,x+3,y+12,2,1,"#5a4a3a");}],
  gedenkstein:[1,1,(c,x,y)=>{R(c,x+4,y+3,8,12,"#4a4a4e");R(c,x+4,y+3,8,1,"#6a6a6e");R(c,x+6,y+7,4,1,"#9a9aa0");R(c,x+6,y+9,4,1,"#9a9aa0");}],
  kerze:[1,1,(c,x,y)=>{R(c,x+6,y+9,4,6,"#f2efe0");R(c,x+5,y+14,6,1,"#8a8a8a");},"kerze"],
  windrad:[1,3,(c,x,y)=>{R(c,x+7,y+10,2,38,"#e8eef5");R(c,x+6,y+46,4,2,"#a0a0a0");},"rotor"],
  solar:[1,1,(c,x,y)=>{R(c,x+1,y+5,14,8,"#2a3a6a");for(let i=1;i<15;i+=4)R(c,x+i,y+5,1,8,"#8aa0d0");R(c,x+1,y+9,14,1,"#8aa0d0");R(c,x+7,y+13,2,3,"#8a8a8a");}],
  fahrrad:[1,1,(c,x,y)=>{ell(c,x+4,y+11,3,3,"#2a2a2a");ell(c,x+4,y+11,2,2,"rgba(0,0,0,0)");ell(c,x+12,y+11,3,3,"#2a2a2a");R(c,x+4,y+8,8,1,"#1d5bd8");R(c,x+7,y+6,1,5,"#1d5bd8");R(c,x+6,y+5,3,1,"#2a2a2a");}],
  eu_fahne:[1,2,(c,x,y)=>{R(c,x+2,y+2,1,30,"#8a8a8a");R(c,x+3,y+2,12,9,"#003399");for(let i=0;i<8;i++){const a=i/8*6.28;R(c,x+9+Math.cos(a)*3,y+6+Math.sin(a)*3,1,1,"#ffcc00");}}],
  regal:[1,1,(c,x,y)=>{R(c,x+1,y+1,14,14,"#6b4520");for(let r=0;r<3;r++)for(let i=0;i<6;i++)R(c,x+2+i*2,y+2+r*4,2,3,["#c4322b","#2b4c9b","#16804c","#e0b400","#6a4c93"][(i+r)%5]);}],
  globus:[1,1,(c,x,y)=>{R(c,x+5,y+12,6,4,"#a8a29c");R(c,x+7,y+10,2,2,"#8a8580");ell(c,x+8,y+7,5,5,"#2f7fb5");R(c,x+5,y+5,3,3,"#5aa05a");R(c,x+9,y+8,2,2,"#5aa05a");}],
  standuhr:[1,1,(c,x,y)=>{R(c,x+4,y,8,16,"#6b4520");ell(c,x+8,y+4,3,3,"#f2efe0");R(c,x+8,y+2,1,2,"#000");R(c,x+7,y+10,2,4,"#e0b400");}],
  sonnenuhr:[1,1,(c,x,y)=>{ell(c,x+8,y+11,6,3,"#a8a29c");ell(c,x+8,y+10,5,2,"#e8e2d2");R(c,x+8,y+5,1,5,"#3a3a3a");R(c,x+9,y+9,4,1,"rgba(0,0,0,.4)");for(let i=0;i<6;i++)R(c,x+3+i*2,y+10-(i%2),1,1,"#5a5a5a");}],
  teleskop:[1,1,(c,x,y)=>{R(c,x+7,y+9,1,6,"#3a3a3a");R(c,x+5,y+14,1,2,"#3a3a3a");R(c,x+9,y+14,1,2,"#3a3a3a");for(let i=0;i<7;i++)R(c,x+4+i,y+8-i,3,2,i<2?"#c9a440":"#b5762a");R(c,x+11,y+1,2,2,"#9fc4e8");}],
  buecherstand:[1,1,(c,x,y)=>{R(c,x+1,y+6,14,8,"#8a5a2b");for(let i=0;i<6;i++)R(c,x+2+i*2,y+4,2,4,["#c4322b","#2b4c9b","#16804c","#e0b400","#6a4c93","#f2efe0"][i]);R(c,x+2,y+14,2,2,"#2a2a2a");R(c,x+12,y+14,2,2,"#2a2a2a");R(c,x,y+5,16,1,"#6b4520");}],
  wiesenblumen:[1,1,(c,x,y,r)=>{for(let i=0;i<7;i++){const fx=x+2+(r()*12|0),fy=y+5+(r()*9|0);R(c,fx,fy+2,1,3,"#3f7a2f");R(c,fx-1,fy,3,2,["#f2e14a","#e86a8a","#ffffff","#c070e0"][i%4]);R(c,fx,fy,1,1,"#e06d06");}}],
  steine:[1,1,(c,x,y)=>{ell(c,x+5,y+11,3,2,"#8a8580");ell(c,x+11,y+12,2,2,"#a8a29c");ell(c,x+9,y+8,2,1,"#7a7570");}],
  baumstumpf:[1,1,(c,x,y)=>{schatten(c,x+8,y+14,5);R(c,x+4,y+8,8,6,"#6b4520");ell(c,x+8,y+8,4,2,"#c8a070");ell(c,x+8,y+8,2,1,"#a07a4a");R(c,x+3,y+13,2,1,"#6b4520");R(c,x+11,y+13,2,1,"#6b4520");}],
  holzstapel:[1,1,(c,x,y)=>{for(let r=0;r<3;r++)for(let i=0;i<3-r;i++){ell(c,x+4+i*4+r*2,y+12-r*3,2,2,"#8a5a2b");R(c,x+4+i*4+r*2,y+12-r*3,1,1,"#c8a070");}}],
  pilze:[1,1,(c,x,y)=>{for(const [a,b] of [[4,10],[9,12],[11,8]]){R(c,x+a+1,y+b,1,3,"#f2efe0");R(c,x+a-1,y+b-2,5,2,"#c4322b");R(c,x+a,y+b-2,1,1,"#fff");}}],
  tisch:[1,1,(c,x,y)=>{R(c,x+1,y+6,14,3,"#8a5a2b");R(c,x+2,y+9,1,6,"#6b4520");R(c,x+13,y+9,1,6,"#6b4520");R(c,x+4,y+4,4,2,"#f2efe0");R(c,x+10,y+3,2,3,"#2b4c9b");}]
};

/* ---------- Bau-Helfer für detailreiche Gebäude ---------- */
let REC = null; const rec = o => { if (REC) REC.push(o); };
function dach(c, x, y, w, h, col, dunkel) { rec({ typ:"dach", x, y, w, h, col, d:dunkel }); for (let i = 0; i < h; i++) R(c, x + h - i - 1, y + i, w - 2 * (h - i - 1), 1, i % 3 ? col : dunkel); }
function fenster(c, x, y, w, h, rahmen, glas, sprossen = true) { rec({ typ:"fenster", x:x - 1, y:y - 1, w:w + 2, h:h + 2, col:glas || "#4a6a90", d:rahmen || "#f2efe0" });
  R(c, x - 1, y - 1, w + 2, h + 2, rahmen || "#f2efe0"); R(c, x, y, w, h, glas || "#4a6a90");
  R(c, x, y, w, 1, "#2a3a52"); R(c, x + 1, y + 1, Math.max(1, w / 3 | 0), 1, "#9fc4e8");
  if (sprossen && w > 3) R(c, x + (w >> 1), y, 1, h, rahmen || "#f2efe0");
  if (sprossen && h > 4) R(c, x, y + (h >> 1), w, 1, rahmen || "#f2efe0");
  R(c, x - 1, y + h + 1, w + 2, 1, "rgba(0,0,0,.25)");
}
function tuer(c, x, y, w, h, col, stufe) { rec({ typ:"tuer", x, y, w, h, col:col || "#6b4520" });
  R(c, x - 1, y - 1, w + 2, h + 1, "#3a2a1a"); R(c, x, y, w, h, col || "#6b4520");
  R(c, x + 1, y + 2, (w >> 1) - 1, (h >> 1) - 2, "rgba(0,0,0,.18)"); R(c, x + (w >> 1) + 1, y + 2, (w >> 1) - 2, (h >> 1) - 2, "rgba(0,0,0,.18)");
  R(c, x + w - 3, y + (h >> 1), 1, 2, "#e0b400");
  if (stufe !== false) { R(c, x - 2, y + h, w + 4, 2, "#a8a29c"); R(c, x - 2, y + h, w + 4, 1, "#c8c2b2"); }
}
function mauer(c, x, y, w, h, col, fuge) { rec({ typ:"mauer", x, y, w, h, col, d:fuge });
  R(c, x, y, w, h, col);
  for (let r = 0; r < h; r += 4) { R(c, x, y + r + 3, w, 1, fuge); for (let i = (r / 4 % 2) * 4; i < w; i += 8) R(c, x + i, y + r, 1, 3, fuge); }
}
function bretter(c, x, y, w, h, col, dunkel) { rec({ typ:"bretter", x, y, w, h, col, d:dunkel }); R(c, x, y, w, h, col); for (let i = 0; i < w; i += 4) R(c, x + i, y, 1, h, dunkel); }
function giebel(c, x, y, w, h, col, dunkel, ueber = 2) { rec({ typ:"dach", x:x - ueber, y, w:w + ueber * 2, h, col, d:dunkel });
  for (let i = 0; i < h; i++) { const b = Math.round((w + ueber * 2) * (i + 1) / h); R(c, x + w / 2 - b / 2, y + i, b, 1, i % 3 === 2 ? dunkel : col); }
  for (let i = 3; i < h; i += 3) { const b = Math.round((w + ueber * 2) * i / h); for (let k = (i / 3 % 2) * 3; k < b; k += 6) R(c, x + w / 2 - b / 2 + k, y + i - 2, 1, 2, dunkel); }
  R(c, x + w / 2 - 1, y, 2, 2, dunkel);
}
function walmdach(c, x, y, w, h, col, dunkel) { rec({ typ:"dach", x, y, w, h, col, d:dunkel });
  for (let i = 0; i < h; i++) { const e = Math.max(0, h - i - 1) * 1.2; R(c, x + e, y + i, w - 2 * e, 1, i % 3 === 2 ? dunkel : col); }
  for (let i = 2; i < h; i += 3) { const e = Math.max(0, h - i - 1) * 1.2; for (let k = (i % 2) * 3; k < w - 2 * e; k += 6) R(c, x + e + k, y + i - 1, 1, 2, dunkel); }
}
function strohdach(c, x, y, w, h, col, dunkel) { rec({ typ:"stroh", x, y, w, h, col, d:dunkel });
  for (let i = 0; i < h; i++) { const e = (h - i - 1) * 0.9; R(c, x + e, y + i, w - 2 * e, 1, col); }
  for (let i = 0; i < w; i += 2) { const len = 3 + (i * 7) % 5; R(c, x + i, y + h - len, 1, len, dunkel); }
  R(c, x, y + h - 1, w, 1, dunkel);
}
function bodenschatten(c, x, y, w) { R(c, x + 2, y, w, 3, "rgba(0,0,0,.16)"); }

/* ---------- Stationsgebäude (3x3 Kacheln = 48x48) ---------- */
const HAUS = {
  campus:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);mauer(c,x+4,y+18,40,26,"#b8604a","#8a3a2a");giebel(c,x+4,y+4,40,15,"#5a6a80","#3a4a60");fenster(c,x+9,y+23,7,8,"#f2efe0");fenster(c,x+32,y+23,7,8,"#f2efe0");tuer(c,x+20,y+31,8,13,"#2b4c9b");R(c,x+18,y+19,12,4,"#f2efe0");R(c,x+20,y+20,8,2,"#1d5bd8");},
  sternwarte:(c,x,y)=>{bodenschatten(c,x+6,y+44,38);mauer(c,x+8,y+24,32,20,"#d8d8e0","#b8b8c8");ell(c,x+24,y+22,17,13,"#e8e8f0");ell(c,x+20,y+17,7,4,"#ffffff");R(c,x+22,y+9,5,15,"#2a2f6a");R(c,x+23,y+6,3,4,"#8a8aa0");tuer(c,x+20,y+33,8,11,"#3a3f8f");fenster(c,x+11,y+29,4,4);fenster(c,x+33,y+29,4,4);},
  grabung:(c,x,y)=>{R(c,x+2,y+26,28,18,"#8a6a3a");R(c,x+4,y+28,24,14,"#6b4f2a");for(let i=2;i<30;i+=7)R(c,x+i,y+26,1,18,"#f2efe0");for(let i=26;i<44;i+=6)R(c,x+2,y+i,28,1,"#f2efe0");R(c,x+10,y+34,3,2,"#e8dcc0");R(c,x+20,y+31,2,2,"#e8dcc0");for(let i=0;i<15;i++){R(c,x+36+i*.5,y+10+i,10,1,i%5===4?"#8a8458":"#b8b07a");R(c,x+36-i*.6,y+10+i,i*1.2+1,1,"#d0c890");}R(c,x+34,y+18,4,7,"#3a3020");R(c,x+36,y+8,1,17,"#5a4a3a");R(c,x+32,y+38,10,4,"#a08060");R(c,x+33,y+36,8,2,"#c0c0c0");},
  zelt:(c,x,y)=>{bodenschatten(c,x+6,y+44,36);for(let i=0;i<36;i++){const b=i*1.8;R(c,x+24-b/2,y+8+i,b,1,i%4===3?"#6b4f30":"#8a6a4a");}for(let i=0;i<36;i+=6)R(c,x+24-i*0.9+2,y+8+i,i*1.8-4,1,"#a0805a");R(c,x+20,y+30,8,14,"#2a1e12");R(c,x+19,y+2,2,8,"#e8e0d0");R(c,x+27,y+2,2,8,"#e8e0d0");R(c,x+23,y+4,2,6,"#e8e0d0");R(c,x+8,y+38,4,2,"#c06a3a");},
  langhaus:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);bretter(c,x+4,y+26,40,18,"#8a5a2b","#6b4520");strohdach(c,x,y+6,48,22,"#d9b84a","#a8882a");tuer(c,x+20,y+32,8,12,"#3e2a16",false);R(c,x+8,y+32,3,3,"#2a1e12");R(c,x+37,y+32,3,3,"#2a1e12");},
  rundhaus:(c,x,y)=>{bodenschatten(c,x+6,y+44,36);R(c,x+8,y+26,32,18,"#a08060");for(let i=8;i<40;i+=3)R(c,x+i,y+26,1,18,"#8a6a4a");for(let r=28;r<44;r+=4)R(c,x+8,y+r,32,1,"#b8986e");for(let i=0;i<24;i++){const b=i*2+6;R(c,x+24-b/2,y+3+i,b,1,i%3?"#c9a440":"#a8882a");}tuer(c,x+20,y+32,8,12,"#3e2a16",false);R(c,x+22,y+1,4,3,"#8a6a4a");},
  lehmhaus:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);R(c,x+4,y+14,40,30,"#d9b874");for(let i=0;i<14;i++)R(c,x+6+(i*13)%36,y+18+(i*7)%22,2,1,"#c9a466");R(c,x+3,y+12,42,3,"#c9a466");R(c,x+3,y+12,42,1,"#e8d090");fenster(c,x+9,y+20,5,5,"#c9a466","#2a2218",false);fenster(c,x+34,y+20,5,5,"#c9a466","#2a2218",false);tuer(c,x+20,y+30,8,14,"#5a3a1a");R(c,x+36,y+6,8,7,"#d9b874");R(c,x+38,y+8,4,5,"#2a2218");},
  griechhaus:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+4,y+18,40,26,"#f2efe0");R(c,x+4,y+18,40,2,"#d8d2c0");walmdach(c,x+2,y+8,44,11,"#c0603a","#8a3a1e");for(let i=0;i<4;i++){R(c,x+7+i*10,y+20,4,24,"#ffffff");R(c,x+10+i*10,y+20,1,24,"#d8d2c0");}tuer(c,x+20,y+30,8,14,"#5a4a3a");R(c,x+3,y+42,42,2,"#d8d2c0");},
  villa:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+4,y+18,40,26,"#e8d8b0");R(c,x+4,y+36,40,8,"#d8c8a0");walmdach(c,x+2,y+8,44,11,"#b0402a","#7a2a1a");tuer(c,x+19,y+30,10,14,"#5a3a1a");fenster(c,x+8,y+23,6,6,"#c8b890","#2a2218",false);fenster(c,x+34,y+23,6,6,"#c8b890","#2a2218",false);R(c,x+6,y+44,36,1,"#a89870");},
  fachwerk:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);R(c,x+4,y+18,40,26,"#f2efe0");for(const v of [4,15,29,42])R(c,x+v,y+18,2,26,"#4a2f14");R(c,x+4,y+30,40,2,"#4a2f14");R(c,x+4,y+18,40,2,"#4a2f14");for(let i=0;i<5;i++){R(c,x+6+i*2,y+20+i*2,2,2,"#4a2f14");R(c,x+38-i*2,y+20+i*2,2,2,"#4a2f14");}giebel(c,x+4,y+1,40,18,"#8a3a2a","#5a2418");fenster(c,x+18,y+21,8,7,"#4a2f14","#7aa8d0");fenster(c,x+32,y+34,6,6,"#4a2f14","#7aa8d0");tuer(c,x+8,y+33,8,11,"#5a3a1a");R(c,x+20,y+7,8,7,"#f2efe0");R(c,x+23,y+8,2,5,"#4a2f14");},
  stadthaus:(c,x,y)=>{bodenschatten(c,x+6,y+44,38);R(c,x+6,y+10,36,34,"#f0d8a8");R(c,x+6,y+10,36,2,"#c8a878");for(let i=0;i<9;i++)R(c,x+24-i*2,y+1+i,i*4+1,1,"#f0d8a8");R(c,x+22,y+3,4,3,"#c8a878");for(let r=0;r<2;r++)for(let i=0;i<3;i++)fenster(c,x+10+i*11,y+15+r*10,6,7,"#ffffff","#5a7aa0");tuer(c,x+20,y+34,8,10,"#6b4520");R(c,x+6,y+32,36,1,"#c8a878");R(c,x+4,y+43,40,1,"#a89870");},
  pariser:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+4,y+16,40,28,"#e8dcc0");for(let r=18;r<44;r+=5)R(c,x+4,y+r,40,1,"#d8ccb0");R(c,x+2,y+4,44,12,"#5a6a80");for(let i=0;i<44;i+=4)R(c,x+2+i,y+4,1,12,"#4a5a70");for(let i=0;i<4;i++){R(c,x+6+i*10,y+6,7,8,"#e8dcc0");fenster(c,x+7+i*10,y+8,5,5,"#e8dcc0","#3a4a6a");}for(let i=0;i<4;i++){if(i===1)continue;fenster(c,x+7+i*10,y+20,5,8,"#ffffff","#3a4a6a");R(c,x+6+i*10,y+29,7,1,"#2a2a2a");R(c,x+6+i*10,y+30,1,2,"#2a2a2a");R(c,x+12+i*10,y+30,1,2,"#2a2a2a");}tuer(c,x+16,y+32,8,12,"#2b4c9b");},
  backstein:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);mauer(c,x+4,y+12,40,32,"#a04a3a","#7a3428");for(let i=0;i<3;i++){fenster(c,x+8+i*12,y+17,7,9,"#d8c8a8","#3a4a5a");R(c,x+7+i*12,y+15,9,2,"#c8b8a0");}tuer(c,x+20,y+32,8,12,"#3a2a1a");mauer(c,x+34,y+2,6,10,"#8a3a2a","#6a2a1e");R(c,x+33,y+1,8,2,"#4a2a1e");R(c,x+2,y+10,44,2,"#4a2a1e");},
  wohnhaus20:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);R(c,x+4,y+8,40,36,"#f2efe0");R(c,x+4,y+8,40,3,"#c8c2b2");R(c,x+2,y+7,44,2,"#a8a29c");for(let r=0;r<2;r++){R(c,x+8,y+15+r*11,32,6,"#2a3a52");for(let i=0;i<4;i++)R(c,x+8+i*8,y+15+r*11,1,6,"#f2efe0");R(c,x+9,y+16+r*11,6,1,"#9fc4e8");}tuer(c,x+30,y+34,8,10,"#1d5bd8");R(c,x+4,y+38,22,2,"#c8c2b2");R(c,x+8,y+40,14,4,"#a8a29c");},
  ruine:(c,x,y)=>{mauer(c,x+4,y+22,40,22,"#8a7a6a","#6a5a4a");mauer(c,x+4,y+10,10,12,"#8a7a6a","#6a5a4a");mauer(c,x+30,y+14,14,8,"#8a7a6a","#6a5a4a");R(c,x+14,y+18,4,4,"#8a7a6a");R(c,x+26,y+19,4,3,"#8a7a6a");fenster(c,x+8,y+27,6,7,"#6a5a4a","#1a1a1a",false);fenster(c,x+32,y+27,6,7,"#6a5a4a","#1a1a1a",false);R(c,x+20,y+34,8,10,"#2a2a2a");ell(c,x+24,y+45,18,3,"#6a5a4a");for(let i=0;i<6;i++)R(c,x+6+i*7,y+43-(i%2),4,2,"#9a8a7a");},
  altbau:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);R(c,x+4,y+6,40,38,"#e0cfa8");R(c,x+2,y+4,44,3,"#a08a6a");R(c,x+4,y+16,40,1,"#c8b890");R(c,x+4,y+26,40,1,"#c8b890");for(let r=0;r<3;r++)for(let i=0;i<4;i++){if(r===2&&(i===1||i===2))continue;fenster(c,x+8+i*9,y+9+r*10,5,6,"#f2efe0","#4a5a7a");}tuer(c,x+20,y+33,8,11,"#5a3a1a");},
  plattenbau:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+2,y+2,44,42,"#b8b8b0");for(let r=0;r<5;r++){R(c,x+2,y+2+r*8,44,1,"#8a8a84");for(let i=0;i<5;i++){R(c,x+4+i*9,y+4+r*8,6,4,"#4a5a6a");R(c,x+4+i*9,y+4+r*8,6,1,"#2a3a4a");}}for(let i=11;i<44;i+=9)R(c,x+i,y+2,1,42,"#a0a098");R(c,x+20,y+36,8,8,"#5a5a5a");},
  glas:(c,x,y)=>{bodenschatten(c,x+6,y+44,38);R(c,x+6,y,36,44,"#5a8ac0");for(let i=6;i<42;i+=6)R(c,x+i,y,1,44,"#3a6aa0");for(let r=0;r<44;r+=5)R(c,x+6,y+r,36,1,"#3a6aa0");for(let i=0;i<9;i++)R(c,x+8+i*2,y+2+i*2,6,1,"rgba(255,255,255,.35)");R(c,x+18,y+34,12,10,"#2a3a5a");R(c,x+18,y+34,12,1,"#c8d8e8");R(c,x+4,y,40,2,"#c8d0d8");}
};
HAUS.labor = HAUS.campus;
/* ---------- Schauplätze: eigene Gebäude für besondere Stationen ---------- */
Object.assign(HAUS, {
  kirche:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);mauer(c,x+4,y+22,30,22,"#c8c0b0","#a8a090");giebel(c,x+3,y+10,32,13,"#6a5a8a","#4a3a6a");mauer(c,x+34,y+10,10,34,"#c8c0b0","#a8a090");tri(c,x+39,y,10,"#6a5a8a");R(c,x+38,y+3,2,6,"#e0b400");R(c,x+36,y+5,6,2,"#e0b400");R(c,x+15,y+30,8,14,"#4a2a1a");ell(c,x+19,y+30,4,3,"#4a2a1a");fenster(c,x+7,y+27,4,8,"#a8a090","#8ab0e8",false);fenster(c,x+27,y+27,4,8,"#a8a090","#8ab0e8",false);R(c,x+37,y+16,4,6,"#2a2a3a");ell(c,x+39,y+16,2,2,"#2a2a3a");},
  burg:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);mauer(c,x+4,y+20,40,24,"#9a96a0","#7a7680");for(let i=0;i<5;i++)R(c,x+4+i*9,y+16,5,4,"#9a96a0");mauer(c,x+16,y+2,16,18,"#a8a4b0","#888490");for(let i=0;i<3;i++)R(c,x+16+i*6,y-1,4,3,"#a8a4b0");R(c,x+20,y+30,8,14,"#3a2a1a");ell(c,x+24,y+30,4,4,"#3a2a1a");R(c,x+22,y+8,4,6,"#1a1a2a");R(c,x+30,y-6,1,8,"#4a2f14");R(c,x+31,y-6,6,4,"#c4322b");},
  werkstatt:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);bretter(c,x+4,y+20,40,24,"#a0703a","#7a5028");giebel(c,x+2,y+6,44,15,"#7a4a2a","#5a3418");R(c,x+8,y+28,14,16,"#3a2414");R(c,x+9,y+29,12,15,"#5a3a1e");fenster(c,x+28,y+26,10,8,"#5a3a1e","#f2d890");R(c,x+36,y-2,5,10,"#6a6a6a");R(c,x+30,y+12,14,6,"#e8dcc0");R(c,x+31,y+13,12,4,"#2a2a3a");R(c,x+33,y+14,2,2,"#e8dcc0");R(c,x+37,y+14,4,1,"#e8dcc0");},
  tempel:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+2,y+40,44,4,"#d8d2c0");R(c,x+4,y+37,40,3,"#e8e2d0");for(let i=0;i<5;i++){R(c,x+6+i*8,y+18,5,19,"#f2efe0");R(c,x+10+i*8,y+18,1,19,"#c8c2b0");}R(c,x+3,y+15,42,4,"#e8e2d0");tri(c,x+24,y+3,12,"#e8e2d0",2);tri(c,x+24,y+7,7,"#c8a060",2);},
  pyramide:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);for(let i=0;i<40;i++){const b=i*1.1;R(c,x+24-b,y+4+i,b,1,"#e0c070");R(c,x+24,y+4+i,b,1,"#c09a50");}R(c,x+21,y+36,6,8,"#3a2a1a");R(c,x+23,y+3,2,2,"#f2e14a");},
  moschee:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);mauer(c,x+4,y+24,32,20,"#f0e6d0","#d8ccb0");ell(c,x+20,y+22,12,9,"#2a8a7a");R(c,x+8,y+22,24,3,"#f0e6d0");R(c,x+19,y+8,2,5,"#e0b400");R(c,x+38,y+6,6,38,"#f0e6d0");R(c,x+37,y+16,8,2,"#d8ccb0");tri(c,x+41,y,6,"#2a8a7a");R(c,x+15,y+32,10,12,"#2a5a6a");ell(c,x+20,y+32,5,4,"#2a5a6a");for(let i=0;i<3;i++)R(c,x+7+i*10,y+28,3,4,"#2a5a6a");},
  hafen:(c,x,y)=>{R(c,x,y+30,48,18,"#3a78c8");for(let i=0;i<6;i++)R(c,x+3+i*8,y+34+(i%2)*6,5,1,"#8ab8f0");bretter(c,x+2,y+26,22,6,"#8a5a2b","#6b4520");for(let i=0;i<3;i++)R(c,x+4+i*8,y+32,2,10,"#5a3a1a");R(c,x+28,y+30,16,6,"#6b4520");R(c,x+30,y+28,12,2,"#8a5a2b");R(c,x+35,y+6,2,22,"#4a2f14");R(c,x+31,y+8,10,12,"#f2efe0");R(c,x+31,y+8,10,2,"#c4322b");},
  schloss:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+2,y+16,44,28,"#f2e2b8");R(c,x+2,y+12,44,5,"#5a6a80");R(c,x+18,y+6,12,10,"#f2e2b8");ell(c,x+24,y+6,6,4,"#5a6a80");R(c,x+23,y,2,3,"#e0b400");for(let i=0;i<5;i++){fenster(c,x+5+i*8,y+20,5,8,"#fffdf3","#7aa0d0");fenster(c,x+5+i*8,y+32,5,7,"#fffdf3","#7aa0d0");}tuer(c,x+20,y+33,8,11,"#7a4a2a");},
  parlament:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+2,y+18,44,26,"#d8d0c0");for(let i=0;i<6;i++)R(c,x+5+i*7,y+20,3,18,"#f2efe0");R(c,x+2,y+15,44,4,"#c8c0b0");tri(c,x+24,y+5,10,"#c8c0b0",2);R(c,x+20,y+38,8,6,"#5a3a1a");R(c,x+38,y-4,1,14,"#2a2a2a");R(c,x+39,y-4,7,2,"#1a1a1a");R(c,x+39,y-2,7,2,"#c4322b");R(c,x+39,y,7,2,"#e0b400");},
  fabrik:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);mauer(c,x+2,y+20,40,24,"#9a4a3a","#7a3428");for(let i=0;i<4;i++){tri(c,x+7+i*10,y+12,8,"#6a6a6a");R(c,x+7+i*10,y+12,1,8,"#4a4a4a");}mauer(c,x+40,y,6,44,"#8a3a2a","#6a2a1e");for(let i=0;i<4;i++)fenster(c,x+5+i*9,y+26,6,7,"#c8b8a0","#f2d890");R(c,x+16,y+34,10,10,"#3a3a3a");},
  graben:(c,x,y)=>{R(c,x,y+20,48,24,"#5a4a32");R(c,x,y+18,48,3,"#7a6a4a");for(let i=0;i<8;i++){ell(c,x+3+i*6,y+17,3,2,"#b8a070");ell(c,x+3+i*6,y+14,3,2,"#a89060");}R(c,x,y+28,48,10,"#3a2e1e");for(let i=0;i<12;i++)R(c,x+i*4,y+38,3,1,"#8a6a3a");for(let i=0;i<4;i++){R(c,x+4+i*12,y+4,1,10,"#3a3a3a");}for(let i=0;i<40;i+=2)R(c,x+4+i,y+6+(i%4===0?0:2),2,1,"#5a5a5a");},
  mauer_ost:(c,x,y)=>{R(c,x,y+22,48,22,"#c8c8c0");R(c,x,y+20,48,4,"#e0e0d8");ell(c,x+24,y+21,24,2,"#d8d8d0");for(let i=0;i<48;i+=12)R(c,x+i,y+24,1,20,"#a8a8a0");R(c,x+34,y,10,22,"#d8d8d0");R(c,x+32,y,14,6,"#5a5a5a");R(c,x+33,y+2,12,3,"#9ab0c8");R(c,x+38,y+6,2,16,"#a8a8a0");R(c,x+6,y+28,10,4,"#e86a8a");R(c,x+20,y+30,12,3,"#4a8ae0");},
  wohnhaus20:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);R(c,x+4,y+10,40,34,"#f2efe0");R(c,x+2,y+8,44,3,"#4a4a4a");R(c,x+4,y+22,40,2,"#c4322b");for(let i=0;i<3;i++){fenster(c,x+8+i*12,y+13,8,6,"#2a2a2a","#9ab8d8");fenster(c,x+8+i*12,y+28,8,6,"#2a2a2a","#9ab8d8");}tuer(c,x+30,y+34,7,10,"#2b4c9b");R(c,x+4,y+44,40,1,"#8a8a8a");},
  zelt_rot:(c,x,y)=>{bodenschatten(c,x+4,y+44,42);for(let i=0;i<30;i++){const b=i*1.4+4;R(c,x+24-b/2,y+14+i,b,1,i%5===4?"#8a2a20":"#b8402a");}R(c,x+20,y+32,8,12,"#3a1a10");R(c,x+23,y+4,2,11,"#4a2f14");R(c,x+25,y+4,8,5,"#e0b400");R(c,x+26,y+5,2,2,"#c4322b");}
});
HAUS.dorfhaus = HAUS.langhaus;
/* ---------- weitere Gebäude, damit jede Epoche zum Unterricht passt ---------- */
Object.assign(HAUS, {
  // Altsteinzeit: Höhle im Fels mit Fellvorhang und Knochen
  felshoehle:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);ell(c,x+24,y+28,23,17,"#8a7a6a");ell(c,x+20,y+22,15,10,"#9a8a7a");ell(c,x+30,y+18,8,5,"#a89888");ell(c,x+24,y+38,10,8,"#2a221a");R(c,x+14,y+38,20,7,"#2a221a");R(c,x+15,y+31,4,12,"#8a6a4a");R(c,x+16,y+31,1,12,"#a8885a");R(c,x+30,y+42,6,2,"#e8e0d0");R(c,x+33,y+40,2,5,"#e8e0d0");R(c,x+8,y+20,5,3,"#a0402a");R(c,x+11,y+18,2,2,"#a0402a");},
  // Altsteinzeit: Windschirm aus Fellen und Stangen
  windschirm:(c,x,y)=>{bodenschatten(c,x+6,y+44,36);for(let i=0;i<5;i++)R(c,x+8+i*8,y+10+Math.abs(2-i)*3,2,32-Math.abs(2-i)*3,"#6b4520");for(let i=0;i<24;i++)R(c,x+8,y+14+i,34,1,i%5===4?"#6b4f30":"#9a7a52");R(c,x+12,y+20,6,4,"#c0a070");R(c,x+28,y+26,8,4,"#7a5a3a");for(let i=0;i<5;i++)R(c,x+20+i*2,y+42-(i%2),3,2,"#6b4520");R(c,x+22,y+38,4,3,"#e06d06");R(c,x+23,y+36,2,2,"#f2c94a");},
  // Jungsteinzeit: Pfahlbau (Federsee, Bodensee) und Speicher
  pfahlbau:(c,x,y)=>{R(c,x,y+34,48,14,"#5a8a9a");for(let i=0;i<6;i++)R(c,x+3+i*8,y+38+(i%2)*4,5,1,"#8ab8c8");for(let i=0;i<6;i++)R(c,x+5+i*7,y+28,2,18,"#5a3a1a");bretter(c,x+2,y+26,44,4,"#8a5a2b","#6b4520");bretter(c,x+8,y+14,32,12,"#a07040","#7a5028");strohdach(c,x+4,y,40,16,"#d9b84a","#a8882a");tuer(c,x+20,y+18,7,8,"#3e2a16",false);},
  speicher:(c,x,y)=>{bodenschatten(c,x+8,y+44,32);for(let i=0;i<4;i++)R(c,x+12+i*8,y+30,2,14,"#5a3a1a");for(let i=0;i<4;i++)ell(c,x+13+i*8,y+30,2,1,"#9a8a7a");bretter(c,x+10,y+18,28,12,"#9a7040","#7a5028");strohdach(c,x+6,y+4,36,16,"#d9b84a","#a8882a");R(c,x+38,y+30,2,14,"#7a5028");for(let i=0;i<5;i++)R(c,x+37,y+32+i*3,4,1,"#7a5028");},
  // Metallzeit: Keltenhaus mit Flechtwerk
  keltenhaus:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+4,y+24,40,20,"#b89a72");for(let r=24;r<44;r+=3)for(let i=4+(r%2)*3;i<44;i+=6)R(c,x+i,y+r,3,1,"#9a7a52");R(c,x+4,y+24,2,20,"#6b4520");R(c,x+42,y+24,2,20,"#6b4520");strohdach(c,x,y+4,48,22,"#c9a440","#a8882a");tuer(c,x+20,y+32,8,12,"#4a2f14",false);R(c,x+8,y+40,6,4,"#8a8a8a");},
  // Ägypten: Tempeltor (Pylon) mit Fahnen
  pylon:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);for(let i=0;i<34;i++){const e=i*.18;R(c,x+2+(8-e),y+10+i,18-(8-e)*0,1,"#e0c890");R(c,x+28,y+10+i,18,1,"#d8bc80");}R(c,x+20,y+24,8,20,"#c8ac70");R(c,x+21,y+28,6,16,"#4a3a2a");for(let i=0;i<4;i++){R(c,x+6+i*3,y+16+(i%2)*6,2,4,"#2a4c9b");R(c,x+32+i*3,y+18+(i%2)*6,2,4,"#c4322b");}R(c,x+4,y+10,16,2,"#b89a60");R(c,x+28,y+10,16,2,"#b89a60");R(c,x+5,y,1,10,"#5a3a1a");R(c,x+6,y,4,3,"#c4322b");R(c,x+42,y,1,10,"#5a3a1a");R(c,x+38,y,4,3,"#2a4c9b");},
  // Rom: Mietshaus (Insula) mit Läden unten
  insula:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+4,y+8,40,36,"#d8a870");walmdach(c,x+2,y,44,9,"#b0402a","#7a2a1a");for(let r=0;r<2;r++)for(let i=0;i<4;i++)fenster(c,x+8+i*9,y+12+r*9,5,5,"#b08850","#3a2a1a",false);for(let i=0;i<3;i++){R(c,x+6+i*13,y+32,10,12,"#5a3a1a");ell(c,x+11+i*13,y+32,5,3,"#5a3a1a");}R(c,x+8,y+38,6,3,"#c8402a");R(c,x+34,y+38,6,3,"#e0b400");},
  // Mittelalter: Bauernhaus mit Strohdach und Scheunentor, Windmühle
  bauernhaus:(c,x,y)=>{bodenschatten(c,x+2,y+44,44);R(c,x+4,y+24,40,20,"#e8dcc0");for(const v of [4,18,30,42])R(c,x+v,y+24,2,20,"#5a3a1a");R(c,x+4,y+33,40,2,"#5a3a1a");strohdach(c,x,y+4,48,22,"#c9a440","#a8882a");R(c,x+30,y+30,12,14,"#7a5028");R(c,x+35,y+30,1,14,"#5a3a1a");R(c,x+30,y+36,12,1,"#5a3a1a");tuer(c,x+9,y+32,7,12,"#5a3a1a",false);fenster(c,x+21,y+27,6,5,"#5a3a1a","#7aa8d0");R(c,x+2,y+40,6,4,"#d9b84a");},
  muehle:(c,x,y)=>{bodenschatten(c,x+8,y+44,32);for(let i=0;i<30;i++){const b=14+i*.4;R(c,x+24-b/2,y+14+i,b,1,i%6===5?"#c8b8a0":"#e0d4bc");}tri(c,x+24,y+6,9,"#8a3a2a");tuer(c,x+21,y+34,6,10,"#5a3a1a",false);fenster(c,x+22,y+22,4,4,"#5a3a1a","#7aa8d0",false);for(let i=-16;i<=16;i++){R(c,x+24+i,y+14+i,2,2,"#6b4520");R(c,x+24+i,y+14-i,2,2,"#6b4520");}for(const [dx,dy] of [[10,10],[-14,10],[10,-14],[-14,-14]])R(c,x+24+dx,y+14+dy,5,5,"#f2efe0");R(c,x+23,y+13,3,3,"#4a2f14");}
});
HAUS.arbeiterhaus = HAUS.altbau;
/* ---------- Rand-Landschaften: jede Epoche bekommt eine eigene Kulisse ---------- */
const RAND = {
  mauer:(c,x,y,art)=>{ // Stadtmauer-Kachel; art: "w" waagrecht, "s" senkrecht, "t" Turm
    if(art==="t"){mauer(c,x-2,y-10,20,26,"#9a96a0","#7a7680");for(let i=0;i<3;i++)R(c,x-2+i*7,y-14,5,4,"#9a96a0");R(c,x+6,y-2,4,6,"#1a1a2a");return;}
    mauer(c,x,y+2,16,14,"#a8a4b0","#888490");for(let i=0;i<16;i+=6)R(c,x+i,y-1,4,3,"#a8a4b0");},
  palisade:(c,x,y)=>{for(let i=0;i<16;i+=3){R(c,x+i,y+1,3,15,i%6?"#8a5a2b":"#6b4520");tri(c,x+i+1,y-1,2,"#8a5a2b");}},
  gleis:(c,x,y)=>{for(let i=0;i<16;i+=4)R(c,x+i,y+4,3,9,"#5a4030");R(c,x,y+5,16,2,"#9a9aa8");R(c,x,y+10,16,2,"#9a9aa8");},
  gletscher:(c,x,y,a,r)=>{R(c,x,y,16,16,"#dce8f8");R(c,x,y+12,16,4,"#a8c4e8");if(r<.5)R(c,x+3,y+4,6,2,"#ffffff");if(r>.7)R(c,x+9,y+8,4,3,"#8ab0e0");},
  hecke:(c,x,y,a,r)=>{R(c,x,y+3,16,11,"#2f6a2a");R(c,x,y+3,16,2,"#4a8a3a");if(r<.3){R(c,x+6,y+6,4,4,"#e86a8a");}},
  schienen_tram:(c,x,y)=>{R(c,x,y+5,16,2,"#7a7a88");R(c,x,y+10,16,2,"#7a7a88");R(c,x+7,y-6,1,6,"#3a3a3a");}
};


/* ---------- Wahrzeichen (10x7 Kacheln = 160x112) ---------- */
const LM = {
  start:(c,x,y,f)=>{bodenschatten(c,x+14,y+104,134);mauer(c,x+14,y+56,132,50,"#b8604a","#8a3a2a");walmdach(c,x+8,y+38,144,20,"#5a6a80","#3a4a60");for(let i=0;i<4;i++){const fx=x+22+i*32+(i>1?8:0);fenster(c,fx,y+64,12,14,"#f2efe0","#4a6a90");R(c,fx-2,y+62,16,2,"#d8d2c0");}mauer(c,x+60,y+8,40,50,"#c87a5a","#9a4a32");for(let i=0;i<14;i++)R(c,x+80-i*1.6,y-6+i,i*3.2+1,1,i%3===2?"#3a4a60":"#5a6a80");ell(c,x+80,y+28,14,14,"#f2efe0");ell(c,x+80,y+28,12,12,"#ffffff");for(let k=0;k<12;k++)R(c,x+80+Math.cos(k*.5236)*10,y+28+Math.sin(k*.5236)*10,1,1,"#17212e");R(c,x+79,y+19,2,10,"#17212e");R(c,x+80,y+27,7,2,"#17212e");R(c,x+79,y+27,2,2,"#c4322b");tuer(c,x+72,y+82,16,24,"#2b4c9b");R(c,x+68,y+76,24,4,"#f2efe0");R(c,x+70,y+77,20,2,"#1d5bd8");R(c,x+30,y+96,2,10,"#3a3a3a");R(c,x+128,y+96,2,10,"#3a3a3a");},
  galaxie:(c,x,y)=>{ell(c,x+80,y+56,64,40,"rgba(120,90,200,.25)");for(let i=0;i<260;i++){const a=i*.12,r=4+i*.22;R(c,x+80+Math.cos(a)*r,y+56+Math.sin(a)*r*.6,2,2,i%3?"#c9b8ff":"#ffe27a");R(c,x+80-Math.cos(a)*r,y+56-Math.sin(a)*r*.6,2,2,i%4?"#9fd0ff":"#ffffff");}ell(c,x+80,y+56,10,7,"#fff8d0");},
  spuren:(c,x,y)=>{R(c,x+10,y+46,100,56,"#b8955a");for(let i=10;i<110;i+=10)R(c,x+i,y+46,1,56,"#f2efe0");for(let j=46;j<102;j+=10)R(c,x+10,y+j,100,1,"#f2efe0");for(let i=0;i<8;i++){const fx=x+20+i*11,fy=y+90-i*5;ell(c,fx,fy,2,4,"#6b4520");}tri(c,x+132,y+38,30,"#e8dcc0");R(c,x+128,y+58,8,10,"#5a4a3a");R(c,x+116,y+80,30,16,"#8a6a3a");R(c,x+120,y+76,22,4,"#f2efe0");},
  hoehle:(c,x,y)=>{schatten(c,x+80,y+106,76);ell(c,x+80,y+70,76,44,"#8a7a6a");ell(c,x+70,y+56,50,30,"#9a8a7a");ell(c,x+80,y+92,26,20,"#2a221a");R(c,x+54,y+92,52,20,"#2a221a");R(c,x+30,y+56,10,6,"#a0402a");R(c,x+40,y+54,4,4,"#a0402a");R(c,x+110,y+60,14,6,"#7a3a1a");R(c,x+112,y+66,2,4,"#7a3a1a");R(c,x+120,y+66,2,4,"#7a3a1a");R(c,x+46,y+44,4,5,"#c06a3a");},
  langhaus:(c,x,y)=>{schatten(c,x+80,y+108,72);R(c,x+14,y+58,132,48,"#8a5a2b");for(let i=16;i<146;i+=8)R(c,x+i,y+58,1,48,"#6b4520");dach(c,x+4,y+18,152,44,"#d9b84a","#b8952f");R(c,x+72,y+76,16,30,"#3e2a16");for(let i=0;i<5;i++)R(c,x+20+i*28,y+100,2,8,"#6b4520");},
  kelten:(c,x,y)=>{ell(c,x+80,y+84,80,28,"#5c9a46");R(c,x+8,y+40,144,56,"#e8dcc0");for(let i=8;i<152;i+=4)R(c,x+i,y+40,1,56,"#d8ccb0");for(let i=0;i<6;i++)R(c,x+8+i*27,y+30,14,14,"#f2efe0");R(c,x+70,y+70,20,26,"#5a3a1a");tri(c,x+40,y+10,22,"#c9a440");tri(c,x+120,y+10,22,"#c9a440");R(c,x+32,y+30,16,12,"#a08060");R(c,x+112,y+30,16,12,"#a08060");},
  pyramide:(c,x,y)=>{ell(c,x+132,y+16,12,12,"#ffe27a");schatten(c,x+70,y+108,70);for(let i=0;i<70;i++){R(c,x+60-i,y+30+i*1.1,i*2+1,2,"#e3c27a");R(c,x+60,y+30+i*1.1,i+1,2,"#c99a2e");}for(let i=0;i<40;i++){R(c,x+128-i,y+64+i,i*2+1,1,"#e3c27a");R(c,x+128,y+64+i,i+1,1,"#c99a2e");}},
  tempel:(c,x,y)=>{schatten(c,x+80,y+108,76);R(c,x+4,y+96,152,12,"#d8d2c0");R(c,x+10,y+90,140,6,"#e8e2d2");for(let i=0;i<8;i++){R(c,x+16+i*18,y+40,10,50,"#f2efe0");R(c,x+18+i*18,y+40,2,50,"#d8d2c0");}R(c,x+8,y+30,144,10,"#e8e2d2");for(let i=0;i<9;i++)R(c,x+10+i*16,y+32,8,6,i%2?"#2f7fb5":"#c0603a");for(let i=0;i<24;i++)R(c,x+80-i*3,y+6+i,i*6+1,1,"#f2efe0");R(c,x+60,y+20,40,6,"#2f7fb5");},
  kolosseum:(c,x,y)=>{schatten(c,x+80,y+108,78);ell(c,x+80,y+70,76,40,"#d9c7a0");R(c,x+4,y+30,152,70,"#d9c7a0");for(let r=0;r<3;r++)for(let i=0;i<12;i++){R(c,x+10+i*12,y+38+r*20,7,12,"#8a7a5a");R(c,x+10+i*12,y+38+r*20,7,2,"#c8b690");}R(c,x+4,y+30,152,4,"#c8b690");R(c,x+4,y+96,152,4,"#b8a680");R(c,x+120,y+20,36,12,"#c8b690");},
  burg:(c,x,y,f)=>{bodenschatten(c,x+6,y+104,150);mauer(c,x+10,y+50,140,56,"#a7a3b5","#8a86a0");for(let i=10;i<150;i+=10)R(c,x+i,y+44,6,6,"#a7a3b5");mauer(c,x+60,y+6,40,100,"#8d88a0","#76728a");for(let i=60;i<100;i+=9)R(c,x+i,y,6,6,"#8d88a0");fenster(c,x+70,y+20,5,9,"#6a667c","#1a1424",false);fenster(c,x+86,y+20,5,9,"#6a667c","#1a1424",false);fenster(c,x+78,y+46,5,8,"#6a667c","#1a1424",false);R(c,x+66,y+78,28,28,"#3a3046");ell(c,x+80,y+78,14,10,"#3a3046");for(let i=0;i<6;i++)R(c,x+68+i*4,y+80,1,26,"#5a4a3a");R(c,x+78,y-20,2,20,"#17212e");R(c,x+80,y-20,18,10,f);R(c,x+80,y-16,18,1,"rgba(0,0,0,.2)");mauer(c,x+4,y+40,20,66,"#8d88a0","#76728a");mauer(c,x+136,y+40,20,66,"#8d88a0","#76728a");for(const tx of [4,136])for(let i=0;i<4;i++)R(c,x+tx+i*5,y+34,3,6,"#8d88a0");fenster(c,x+11,y+56,4,7,"#6a667c","#1a1424",false);fenster(c,x+143,y+56,4,7,"#6a667c","#1a1424",false);},
  schiff:(c,x,y)=>{R(c,x,y+70,160,42,"#2f7fb5");for(let i=0;i<10;i++)R(c,x+(i*37)%150,y+76+(i*13)%30,8,1,"#4c9ad0");R(c,x,y+66,160,6,"#8a7a6a");R(c,x+30,y+84,80,14,"#7a4a24");R(c,x+20,y+80,100,6,"#8a5a2b");R(c,x+60,y+30,3,52,"#3e2a16");R(c,x+90,y+40,3,42,"#3e2a16");R(c,x+42,y+34,38,30,"#f2efe0");R(c,x+58,y+40,8,2,"#c4322b");R(c,x+61,y+37,2,8,"#c4322b");R(c,x+80,y+44,26,22,"#f2efe0");R(c,x+108,y+8,48,58,"#e8d8b0");dach(c,x+104,y,56,12,"#8a3a2a","#6e2a1e");R(c,x+124,y+44,12,22,"#5a3a1a");R(c,x+112,y+20,10,10,"#3a4a6a");R(c,x+140,y+20,10,10,"#3a4a6a");},
  revolution:(c,x,y)=>{schatten(c,x+80,y+108,78);R(c,x+20,y+40,120,66,"#6a6a72");for(const tx of [10,52,92,134]){R(c,x+tx-4,y+24,24,82,"#5a5a62");for(let i=0;i<4;i++)R(c,x+tx-4+i*7,y+18,4,6,"#5a5a62");}R(c,x+70,y+80,20,26,"#2a2a30");R(c,x+79,y-12,2,32,"#17212e");R(c,x+81,y-12,8,14,"#2b4c9b");R(c,x+89,y-12,8,14,"#ffffff");R(c,x+97,y-12,8,14,"#c4322b");for(let i=0;i<5;i++)R(c,x+20+i*8,y+100+i%2*2,6,4,"#8a7a6a");},
  fabrik:(c,x,y)=>{R(c,x,y+100,160,2,"#5a5a5a");R(c,x,y+106,160,2,"#5a5a5a");for(let i=0;i<160;i+=6)R(c,x+i,y+99,3,10,"#6b4520");R(c,x+10,y+40,110,56,"#a04a3a");for(let i=0;i<5;i++){for(let k=0;k<12;k++)R(c,x+10+i*22+k,y+40-k,22-k*2>0?2:0,1,"#7a3a2a");}for(let i=0;i<5;i++)R(c,x+16+i*20,y+56,10,14,"#e0c070");R(c,x+124,y+4,14,92,"#8a3a2a");R(c,x+144,y+30,10,66,"#8a3a2a");R(c,x+20,y+86,40,12,"#2a2a2a");R(c,x+50,y+80,14,18,"#2a2a2a");R(c,x+54,y+74,4,8,"#2a2a2a");ell(c,x+28,y+98,5,5,"#c4322b");ell(c,x+46,y+98,5,5,"#c4322b");},
  parlament:(c,x,y)=>{schatten(c,x+80,y+108,78);R(c,x+6,y+44,148,62,"#d8c8a0");for(const tx of [6,134])R(c,x+tx,y+30,20,76,"#c8b890");R(c,x+50,y+44,60,62,"#e0d0a8");tri(c,x+80,y+30,16,"#c8b890",3.5);for(let i=0;i<6;i++)R(c,x+54+i*10,y+56,5,40,"#f2efe0");ell(c,x+80,y+20,22,14,"#9fc0d0");for(let i=-20;i<22;i+=6)R(c,x+80+i,y+8,1,14,"#5a7a8a");R(c,x+79,y-16,2,14,"#17212e");R(c,x+81,y-16,16,4,"#000000");R(c,x+81,y-12,16,4,"#dd0000");R(c,x+81,y-8,16,4,"#ffcc00");for(let i=0;i<6;i++)R(c,x+14+i*20+(i>2?40:0),y+60,8,12,"#5a6a80");},
  gedenken:(c,x,y)=>{for(let r=0;r<5;r++)for(let i=0;i<9;i++){const h=10+((i*7+r*3)%5)*5;R(c,x+6+i*17,y+20+r*18-h+20,13,h,"#5a5d63");R(c,x+6+i*17,y+20+r*18-h+20,13,2,"#7a7d83");}R(c,x+74,y+100,12,8,"#f2efe0");},
  mauer:(c,x,y)=>{schatten(c,x+80,y+70,70);R(c,x+20,y+20,120,12,"#e8dcc0");for(let i=0;i<6;i++)R(c,x+24+i*22,y+32,10,40,"#e8dcc0");R(c,x+20,y+70,120,4,"#c8bca0");R(c,x+66,y+4,28,16,"#e8dcc0");R(c,x+70,y,20,6,"#4a6a4a");R(c,x+74,y-6,4,6,"#4a6a4a");R(c,x+84,y-6,4,6,"#4a6a4a");for(let i=0;i<10;i++){R(c,x+i*16,y+84,15,26,"#c8c8c0");R(c,x+i*16,y+82,15,4,"#e8e8e0");}R(c,x+30,y+92,12,4,"#c4322b");R(c,x+100,y+90,20,6,"#2b4c9b");},
  globus:(c,x,y)=>{R(c,x+4,y+20,56,86,"#5a8ac0");for(let i=4;i<60;i+=8)R(c,x+i,y+20,1,86,"#3a6aa0");for(let r=20;r<106;r+=8)R(c,x+4,y+r,56,1,"#3a6aa0");schatten(c,x+104,y+106,30);R(c,x+98,y+86,12,20,"#8a8a8a");ell(c,x+104,y+56,30,30,"#2f7fb5");R(c,x+86,y+40,16,14,"#5aa05a");R(c,x+108,y+60,14,16,"#5aa05a");R(c,x+92,y+70,8,6,"#5aa05a");R(c,x+140,y+30,2,76,"#8a8a8a");R(c,x+142,y+30,16,12,"#003399");for(let i=0;i<8;i++){const a=i/8*6.28;R(c,x+150+Math.cos(a)*4,y+36+Math.sin(a)*4,1,1,"#ffcc00");}}
};

/* ---------- Figuren ---------- */
const HAUT = { h1:"#f2c9a0", h2:"#d9a066", h3:"#a86b3c", h4:"#6b4226" };
// haut|haar|oben|unten|hut|hutfarbe|merkmale (k=langes Gewand, b=Bart, g=Brille, l=lange Haare, d=Dutt)
const FIG = {
  spieler:"h1|#5a3a1a|#1d5bd8|#17212e|tropen|#c9b27a|",
  forscherin:"h1|#8a5a2b|#c9b27a|#6b5a3a|tropen|#c9b27a|l", forscher:"h2|#3b2a1a|#c9b27a|#6b5a3a|tropen|#c9b27a|b",
  archivar:"h1|#9a9a9a|#5a4a3a|#3a3a3a|||g", moench:"h1|#6b4a2b|#6b4a2b|#3e2a16|tonsur||k", lehrerin:"h1|#c0392b|#2f7fb5|#3a3a4a|||lg",
  astronomin:"h2|#2a1a0a|#ffffff|#3a3a5a|||lg", geologe:"h1|#7a5a3a|#b5762a|#4a4a4a|kappe|#3a5a3a|b", biologin:"h3|#1a1a1a|#ffffff|#2f7f5a|||dg",
  uhrmacherin:"h1|#a05a2a|#5a3a6a|#3a2a2a|||l", spielmeister:"h2|#3a2a1a|#c4322b|#f2c14a|muetze|#6a4c93|g", urmensch:"h3|#2a1a0a|#7a5030|#7a5030|||b",
  fell:"h2|#3b2a1a|#8a6d3b|#6b5230|kapuze|#a08050|b", fell_frau:"h2|#3b2a1a|#8a6d3b|#6b5230|||l",
  bauer_neo:"h2|#5a3a1a|#d8c9a0|#8a7a5a|||", schmied:"h1|#3b2a1a|#7a4a2a|#3a3a3a|||b", kelte:"h1|#c06a2a|#3a7a3a|#a03a2a|||b",
  bauer_eg:"h3|#1a1a1a|h3|#f2efe0|||", schreiber:"h3|#1a1a1a|#f2efe0|#f2efe0|||k", priester:"h3|h3|#f2efe0|#e0c070|||k",
  arbeiter_eg:"h3|#1a1a1a|h3|#f2efe0|kopftuch|#f2efe0|", schreiber_meso:"h3|#1a1a1a|#d8c9a0|#8a5a3a|||kb",
  grieche:"h2|#3b2a1a|#f2efe0|#2f7fb5|||kb", hoplit:"h2|#3b2a1a|#a03a2a|#c08a2a|helm_gr|#c08a2a|", philosoph:"h2|#bbbbbb|#f2efe0|#8a7a5a|||kb",
  roemer:"h1|#3b2a1a|#f2efe0|#f2efe0|||k", senator:"h1|#9a9a9a|#f2efe0|#7a2a6a|||k", roemerin:"h1|#3b2a1a|#b5762a|#e0c070|||kd",
  legionaer:"h1|#3b2a1a|#a03a2a|#7a7a7a|helm_rom|#9aa0a6|", haendler_cn:"h1|#1a1a1a|#2a5a9a|#1a1a1a|han|#1a1a1a|k",
  christin:"h1|#5a3a1a|#8aa0c0|#6a6a6a|kopftuch|#e8e0d0|k", germane:"h1|#c0a060|#5a6a3a|#6b5230|||b",
  gelehrter_isl:"h2|#1a1a1a|#2a6a5a|#e0c070|turban|#f2efe0|kb", franke:"h1|#7a5a3a|#3a5a9a|#8a6d3b|||b",
  ritter:"h1|#7a5a3a|#9aa0a6|#6a6a6a|helm_ritter|#9aa0a6|", bauer_ma:"h1|#7a5a3a|#8a6d3b|#5a4a3a|strohhut|#e3c25c|",
  buerger_ma:"h1|#5a3a1a|#2a5a9a|#8a3a2a|barett|#8a3a2a|", jude_ma:"h1|#3b2a1a|#4a4a6a|#2a2a3a|||kb",
  arzt_ma:"h1|#5a3a1a|#6a2a2a|#3a2a2a|barett|#2a2a2a|k", gelehrter:"h1|#5a3a1a|#1a1a1a|#3a3a3a|barett|#7a2a2a|b",
  drucker:"h1|#7a5a3a|#e8e0d0|#5a4a3a|kappe|#5a4a3a|", osmane:"h2|#1a1a1a|#a03a2a|#2a5a9a|turban|#f2efe0|kb",
  seefahrer:"h2|#3b2a1a|#a07a3a|#5a4a3a|muetze|#a03a2a|b", student16:"h1|#7a5a3a|#3a3a5a|#2a2a2a|barett|#2a2a2a|",
  soldat30:"h1|#7a5a3a|#a03a2a|#e0c070|landsknecht|#5a3a2a|b", adlige:"h1|#eeeeee|#7a9ad0|#e8d0e0|peruecke||k",
  bauer_fr:"h1|#5a3a1a|#a08a6a|#6a5a4a|haube|#f2efe0|k", revolutionaer:"h1|#3b2a1a|#2a4c9b|#e8e0d0|jakobiner|#c4322b|",
  soldat_nap:"h1|#7a5a3a|#2a4c9b|#f2efe0|tschako|#1a1a2a|", student19:"h1|#c0a060|#1a1a1a|#3a3a3a|kappe|#c4322b|",
  revolutionaer48:"h1|#3b2a1a|#3a5a3a|#5a4a3a|fedora|#3a3a3a|b", soldat_pr:"h1|#7a5a3a|#2a3a5a|#1a1a1a|pickel|#1a1a1a|b",
  lokfuehrer:"h1|#3b2a1a|#2a2a4a|#2a2a2a|kappe|#2a2a4a|b", arbeiterin:"h1|#5a3a1a|#6a7a9a|#4a4a4a|kopftuch|#c0392b|k",
  arbeiter:"h1|#3b2a1a|#4a6a9a|#4a4a4a|kappe|#4a4a4a|", ingenieur:"h1|#5a3a1a|#3a3a3a|#2a2a2a|melone|#1a1a1a|b",
  frauenrechtlerin:"h1|#7a5a3a|#6a2a6a|#f2efe0|haube|#6a2a6a|k", soldat14:"h1|#7a5a3a|#6b6f4e|#5a5e40|stahlhelm|#6b6f4e|",
  frau20:"h1|#1a1a1a|#c06a8a|#2a2a2a|glocke|#5a2a4a|k", zeitungsjunge:"h1|#c0a060|#8a7a5a|#4a4a4a|kappe|#5a5a5a|",
  mann20:"h1|#3b2a1a|#4a4a5a|#2a2a3a|fedora|#3a3a3a|", zeitzeugin:"h1|#dddddd|#7a5a8a|#4a4a5a|||kdg",
  abgeordneter:"h1|#9a9a9a|#2a2a2a|#2a2a2a|||gb", zeitzeuge:"h1|#dddddd|#5a6a7a|#3a3a3a|||g", guide:"h1|#7a5a3a|#2a5a5a|#2a2a3a|||l",
  truemmerfrau:"h1|#5a3a1a|#8a7a6a|#4a4a4a|kopftuch|#5a7a9a|k", jaeger:"h2|#3b2a1a|#7a5a3a|#5a4028|kapuze|#8a6a4a|b", sammlerin:"h2|#5a3a1a|#9a7a52|#6b5230|||l", toepferin:"h2|#3b2a1a|#c8b890|#8a7a5a|||l", baeuerin_ma:"h1|#7a5a3a|#9a6a4a|#5a4a3a|haube|#f2efe0|k", magd:"h1|#c0a060|#7a8a5a|#5a4a3a|kopftuch|#e8e0d0|k", haendler_ma:"h1|#3b2a1a|#8a3a2a|#4a3a2a|barett|#2a5a9a|b", nonne:"h1|#3b2a1a|#2a2a2a|#2a2a2a|haube|#ffffff|k", sklave_rom:"h2|#2a1a0a|#a08a6a|#7a6a4a|||", roemerin2:"h1|#1a1a1a|#7a9ad0|#e8e0d0|||k", aegypterin:"h3|#1a1a1a|#f2efe0|#f2efe0|||lk", keltin:"h1|#c06a2a|#a03a2a|#3a7a3a|||l", pilot:"h1|#7a5a3a|#6a5030|#3a4a5a|pilot|#5a3a2a|",
  reporter:"h1|#3b2a1a|#8a8a8a|#2a2a3a|fedora|#5a5a5a|g", gastarbeiter:"h1|#1a1a1a|#2a6a9a|#3a3a3a|||b",
  ddr_jugend:"h1|#c0a060|#4a7aaa|#3a4a7a|||l", studentin:"h4|#1a1a1a|#e0a020|#2a5a3a|||l", eu:"h2|#5a3a1a|#2a3a8a|#2a2a3a|||l",
  informatikerin:"h3|#1a1a1a|#5a2a7a|#2a2a3a|||lg", klimaforscherin:"h1|#c06a2a|#3a8a5a|#3a3a4a|muetze|#c4322b|l",
  reporterin:"h2|#3b2a1a|#c0392b|#2a2a3a|||l", schuelerin:"h2|#3b2a1a|#1d5bd8|#3a3a4a|||l"
};
const cache = {};
function look(k) {
  if (typeof k === "object") return k;
  if (cache[k]) return cache[k];
  const s = (FIG[k] || "h1|#5a3a1a|#8a8a8a|#4a4a4a|||").split("|");
  const hc = v => HAUT[v] || v;
  return cache[k] = { haut:hc(s[0]), haar:hc(s[1]), oben:hc(s[2]), unten:hc(s[3]), hut:s[4], hf:s[5], m:s[6] || "" };
}
function figur(c, X, Y, k, dir, frame) {
  const L = look(k), m = L.m, spiegel = dir === "l";
  const r = (x, y, w, h, col) => R(c, X + (spiegel ? 16 - x - w : x), Y + y, w, h, col);
  const seite = dir === "l" || dir === "r", hinten = dir === "u";
  r(4, 15, 8, 1, "rgba(0,0,0,.25)");
  // Beine
  const a = frame ? 1 : 0;
  if (m.includes("k")) { r(4, 7, 8, 8, L.oben); r(4, 10, 8, 1, L.unten); r(5, 15, 2, 1, "#2a2a2a"); r(9, 15, 2, 1, "#2a2a2a"); }
  else if (seite) { r(6, 12, 3, 3 - a, L.unten); r(8, 12, 2, 3 - (1 - a), L.unten); r(6 - a, 15 - a, 3, 1, "#2a2a2a"); r(8 + a, 15 - (1 - a), 3, 1, "#2a2a2a"); r(5, 7, 6, 5, L.oben); }
  else { r(5, 12, 2, 3 - a, L.unten); r(9, 12, 2, 3 - (1 - a), L.unten); r(5, 15 - a, 2, 1, "#2a2a2a"); r(9, 15 - (1 - a), 2, 1, "#2a2a2a"); r(4, 7, 8, 5, L.oben); }
  // Schattierung und Details
  const dunkel = mix(L.oben.startsWith("#") ? L.oben : "#888888", "#000000", .28), hell2 = mix(L.oben.startsWith("#") ? L.oben : "#888888", "#ffffff", .25);
  if (!m.includes("k")) { r(seite ? 5 : 4, 11, seite ? 6 : 8, 1, dunkel); if (!hinten && !seite) { r(7, 7, 2, 1, hell2); r(4, 10, 8, 1, mix(L.unten.startsWith("#") ? L.unten : "#555555", "#000000", .2)); } }
  else { r(4, 14, 8, 1, dunkel); r(seite ? 5 : 4, 8, 1, 6, hell2); }
  // Arme
  if (seite) { r(7, 8 + a, 2, 4, L.oben); r(7, 12 + a, 2, 1, L.haut); }
  else { r(3, 7, 1, 4, L.oben); r(12, 7, 1, 4, L.oben); r(3, 11, 1, 1, L.haut); r(12, 11, 1, 1, L.haut); }
  // Kopf
  r(5, 1, 6, 6, L.haut);
  if (L.haar !== L.haut) {
    r(5, 0, 6, 2, L.haar);
    if (hinten) r(5, 1, 6, 5, L.haar);
    else if (seite) { r(5, 1, 3, 4, L.haar); }
    else { r(4, 1, 1, 3, L.haar); r(11, 1, 1, 3, L.haar); }
    if (m.includes("l")) { r(4, 1, 1, 7, L.haar); r(11, 1, 1, 7, L.haar); if (hinten) r(5, 6, 6, 2, L.haar); }
    if (m.includes("d")) r(7, -2, 3, 3, L.haar);
  }
  if (!hinten) {
    if (seite) r(9, 3, 1, 1, "#17212e"); else { r(6, 3, 1, 1, "#17212e"); r(9, 3, 1, 1, "#17212e"); }
    if (m.includes("g")) { if (seite) r(8, 3, 3, 1, "#3a3a3a"); else r(5, 3, 6, 1, "#3a3a3a"); r(seite ? 9 : 6, 3, 1, 1, "#9fd0ff"); }
    if (m.includes("b")) { r(seite ? 7 : 5, 5, seite ? 4 : 6, 2, L.haar === L.haut ? "#7a5a3a" : L.haar); }
  }
  hut(r, L.hut, L.hf, seite, hinten);
}
function hut(r, t, f, seite, hinten) {
  switch (t) {
    case "tropen": r(4, -1, 8, 2, f); r(3, 1, 10, 1, f); r(4, 0, 8, 1, "#8a6a3a"); break;
    case "kappe": r(5, -1, 6, 2, f); if (!hinten) r(seite ? 9 : 5, 1, seite ? 4 : 6, 1, f); break;
    case "zylinder": r(5, -4, 6, 4, f); r(4, 0, 8, 1, f); break;
    case "melone": r(5, -2, 6, 3, f); r(4, 0, 8, 1, f); break;
    case "fedora": r(5, -2, 6, 3, f); r(3, 0, 10, 1, f); r(5, -1, 6, 1, "#1a1a1a"); break;
    case "kopftuch": r(4, -1, 8, 3, f); r(4, 2, 1, 4, f); r(11, 2, 1, 4, f); if (hinten) r(5, 2, 6, 4, f); break;
    case "kapuze": r(4, -1, 8, 3, f); r(4, 2, 1, 5, f); r(11, 2, 1, 5, f); if (hinten) r(5, 2, 6, 5, f); break;
    case "helm_rom": r(5, -1, 6, 3, f); r(5, 2, 1, 3, f); r(10, 2, 1, 3, f); r(4, 1, 8, 1, "#7a7f86"); break;
    case "helm_gr": r(5, -1, 6, 4, f); r(5, 3, 1, 3, f); r(10, 3, 1, 3, f); r(6, -4, 4, 3, "#c4322b"); break;
    case "helm_ritter": r(5, -1, 6, 7, f); if (!hinten) r(seite ? 8 : 6, 3, seite ? 3 : 4, 1, "#17212e"); r(7, -2, 2, 1, "#7a7f86"); break;
    case "krone": r(5, -1, 6, 2, "#e0b400"); r(5, -3, 1, 2, "#e0b400"); r(7, -3, 2, 2, "#e0b400"); r(10, -3, 1, 2, "#e0b400"); break;
    case "tonsur": r(6, 0, 4, 1, "#f2c9a0"); break;
    case "strohhut": r(4, -1, 8, 2, f); r(2, 1, 12, 1, f); break;
    case "barett": r(4, -1, 8, 2, f); r(3, 0, 3, 1, f); break;
    case "jakobiner": r(5, -1, 6, 2, f); r(seite ? 8 : 4, -3, 4, 2, f); if (!hinten) r(10, 0, 1, 1, "#2b4c9b"); break;
    case "tschako": r(5, -4, 6, 5, f); r(4, 0, 8, 1, "#1a1a1a"); r(7, -6, 2, 2, "#c4322b"); r(6, -2, 4, 1, "#e0b400"); break;
    case "pickel": r(5, -2, 6, 3, f); r(7, -4, 2, 2, "#e0b400"); r(4, 0, 8, 1, f); break;
    case "stahlhelm": r(4, -1, 8, 3, f); r(3, 2, 10, 1, f); break;
    case "glocke": r(4, -1, 8, 4, f); r(4, 3, 1, 1, f); r(11, 3, 1, 1, f); break;
    case "turban": r(4, -2, 8, 4, f); r(7, -1, 2, 1, "#c4322b"); break;
    case "haube": r(4, -1, 8, 3, f); r(4, 2, 1, 3, f); r(11, 2, 1, 3, f); break;
    case "landsknecht": r(3, -1, 10, 2, f); r(10, -4, 2, 4, "#ffffff"); break;
    case "peruecke": r(4, -1, 8, 3, "#eeeeee"); r(3, 1, 2, 6, "#eeeeee"); r(11, 1, 2, 6, "#eeeeee"); break;
    case "han": r(7, -3, 2, 3, "#1a1a1a"); r(6, -1, 4, 1, f); break;
    case "pilot": r(4, -1, 8, 3, f); r(4, 2, 1, 3, f); r(11, 2, 1, 3, f); if (!hinten) r(5, 1, 6, 1, "#9fd0ff"); break;
    case "muetze": r(4, -1, 8, 3, f); r(7, -2, 2, 1, "#ffffff"); break;
  }
}

/* ---------- Pixel-Kontur und Figuren-Sprites ---------- */
function kontur(cv, col) {
  const c = cv.getContext("2d"), W = cv.width, H = cv.height, d = c.getImageData(0, 0, W, H), a = d.data;
  const [cr, cg, cb] = hx(col || "#1a1424"), voll = i => a[i * 4 + 3] >= 128, raus = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (voll(i)) continue;
    if ((x > 0 && voll(i - 1)) || (x < W - 1 && voll(i + 1)) || (y > 0 && voll(i - W)) || (y < H - 1 && voll(i + W))) raus.push(i); }
  raus.forEach(i => { a[i * 4] = cr; a[i * 4 + 1] = cg; a[i * 4 + 2] = cb; a[i * 4 + 3] = 235; });
  c.putImageData(d, 0, 0); return cv;
}
/* ---------- 16-Bit-Stufe: doppelte Auflösung ----------
   Alles wird zuerst wie bisher gezeichnet, dann mit „Scale2x“ (rundet Treppenkanten ab)
   auf doppelte Größe gebracht und in der feinen Auflösung nachbearbeitet:
   dünne Konturen, Lichtkanten, Stoff- und Gesichtsdetails. */
function scale2x(src) {
  const W = src.width, H = src.height, s = src.getContext("2d").getImageData(0, 0, W, H), a = new Uint32Array(s.data.buffer);
  const out = document.createElement("canvas"); out.width = W * 2; out.height = H * 2;
  const oc = out.getContext("2d"), od = oc.createImageData(W * 2, H * 2), o = new Uint32Array(od.data.buffer), W2 = W * 2;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const E = a[y * W + x], B = y > 0 ? a[(y - 1) * W + x] : E, Hh = y < H - 1 ? a[(y + 1) * W + x] : E, D = x > 0 ? a[y * W + x - 1] : E, F = x < W - 1 ? a[y * W + x + 1] : E;
    let e0 = E, e1 = E, e2 = E, e3 = E;
    if (B !== Hh && D !== F) { if (D === B) e0 = D; if (B === F) e1 = F; if (D === Hh) e2 = D; if (Hh === F) e3 = F; }
    const i = y * 2 * W2 + x * 2; o[i] = e0; o[i + 1] = e1; o[i + W2] = e2; o[i + W2 + 1] = e3;
  }
  oc.putImageData(od, 0, 0); return out;
}
// Feine Grashalme, Steinchen und Licht auf dem Boden (nur in der doppelten Auflösung sichtbar)
function bodenDetail(cv, seed) {
  const c = cv.getContext("2d"), W = cv.width, H = cv.height, d = c.getImageData(0, 0, W, H), a = d.data;
  for (let y = 2; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, h = ((x * 374761393 + y * 668265263 + seed * 2246822519) >>> 0) % 1000;
    if (h > 70) continue;
    const r = a[i], g = a[i + 1], b = a[i + 2], gruen = g > r + 8 && g > b + 8, sand = r > 150 && g > 120 && b < r - 30;
    if (gruen) { const f = h < 35 ? .78 : 1.14; for (let k = 0; k < 3; k++) { a[i + k] = Math.min(255, a[i + k] * f); if (h < 20) a[i - W * 4 + k] = Math.min(255, a[i - W * 4 + k] * (f < 1 ? .86 : 1.08)); } }
    else if (sand && h < 30) for (let k = 0; k < 3; k++) a[i + k] = Math.min(255, a[i + k] * (h < 15 ? .85 : 1.1));
    else if (h < 18) for (let k = 0; k < 3; k++) a[i + k] = Math.min(255, a[i + k] * (h < 9 ? .9 : 1.07));
  }
  c.putImageData(d, 0, 0); return cv;
}
// Licht von oben links in feiner Auflösung: 1 Pixel helle Kante, dunkle Unterkante, leichte Struktur
function schattiere2(cv, material = true) {
  const c = cv.getContext("2d"), W = cv.width, H = cv.height, d = c.getImageData(0, 0, W, H), a = d.data, o = new Uint8ClampedArray(a);
  const voll = i => o[i * 4 + 3] >= 200;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x; if (!voll(i)) continue;
    let f = 0;
    // weiche Lichtkante oben/links und Schattenkante unten/rechts über drei Stufen
    const ob = k => y - k < 0 || !voll(i - k * W), li = k => x - k < 0 || !voll(i - k), un = k => y + k >= H || !voll(i + k * W), re = k => x + k >= W || !voll(i + k);
    if (ob(1) || li(1)) f = 28; else if (un(1)) f = -32; else if (re(1)) f = -18;
    else if (ob(2) || li(2)) f = 15; else if (un(2)) f = -19; else if (re(2)) f = -9;
    else if (ob(3) || li(3)) f = 6; else if (un(3)) f = -9;
    // Farbkanten innerhalb eines Objekts weich betonen (Ziegel, Fenster, Holz)
    const j = i * 4, ju = (i - W) * 4; if (!f && Math.abs(o[j] - o[ju]) + Math.abs(o[j + 1] - o[ju + 1]) + Math.abs(o[j + 2] - o[ju + 2]) > 60) f = 14;
    const hs = ((x * 73856093 ^ y * 19349663) >>> 0), r0 = o[j], g0 = o[j + 1], b0 = o[j + 2];
    f += hs % 7 - 3;
    // Materialstruktur: Laub in Büscheln, Holzmaserung, Steinsprenkel (nicht bei Figuren)
    if (!material) {}
    else if (g0 > r0 + 14 && g0 > b0 + 6) { // Laub: unregelmäßige Blätterbüschel (Zellmuster) mit Licht oben links
      const gx = (x / 5) | 0, gy = (y / 5) | 0; let d1 = 99, d2 = 99, cx = 0, cy = 0;
      for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { const hh = (((gx + u) * 2654435761 ^ (gy + v) * 40503) >>> 0), px = (gx + u) * 5 + (hh % 5), py = (gy + v) * 5 + ((hh >> 8) % 5), dd = (x - px) ** 2 + (y - py) ** 2;
        if (dd < d1) { d2 = d1; d1 = dd; cx = px; cy = py; } else if (dd < d2) d2 = dd; }
      const rand = Math.sqrt(d2) - Math.sqrt(d1);
      f += rand < .9 ? -26 : (x - cx) + (y - cy) < -1 ? 18 : (x - cx) + (y - cy) > 2 ? -8 : 0; }
    else if (r0 > g0 + 18 && g0 > b0 + 8 && r0 < 200) { if ((y + (hs % 3 === 0 ? 1 : 0)) % 3 === 0) f -= 12; }
    else if (r0 > 150 && g0 > 115 && r0 - b0 > 38 && r0 >= g0) { const zr = y >> 2, bx = (x + (zr & 1) * 6) % 12; if ((y & 3) === 3 || bx === 0) f -= 14; else if ((y & 3) === 0) f += 6; } // Sandstein-Quader
    else if (b0 > r0 + 50 && b0 > g0 + 10) { const w = (y + Math.sin(x * .22) * 1.8 + 80) % 8; f += w < 1 ? 26 : w < 2 ? 10 : (hs % 9 === 0 ? -8 : 0); } // Wasser: Wellen
    else if (r0 > 175 && g0 > 175 && b0 > 160) { const q = hs % 100; f += q < 7 ? -12 : q < 11 ? 8 : 0; } // Putz und Marmor
    else if (Math.max(r0, g0, b0) - Math.min(r0, g0, b0) < 38 && r0 > 70 && r0 < 205 && !(b0 > r0 + 20)) { // Fels und Stein: unregelmäßige Facetten
      const gx = (x / 9) | 0, gy = (y / 7) | 0; let d1 = 999, d2 = 999, cx = 0, cy = 0;
      for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { const hh = (((gx + u) * 2246822519 ^ (gy + v) * 3266489917) >>> 0), qx = (gx + u) * 9 + (hh % 9), qy = (gy + v) * 7 + ((hh >> 9) % 7), dd = (x - qx) ** 2 + (y - qy) ** 2;
        if (dd < d1) { d2 = d1; d1 = dd; cx = qx; cy = qy; } else if (dd < d2) d2 = dd; }
      f += Math.sqrt(d2) - Math.sqrt(d1) < .8 ? -16 : (x - cx) + (y - cy) < -2 ? 9 : (hs % 100 < 5 ? -10 : 0); }
    if (f) for (let k = 0; k < 3; k++) a[j + k] = Math.max(0, Math.min(255, o[j + k] + f));
  }
  c.putImageData(d, 0, 0); return cv;
}
/* ---------- Materialien in feiner Auflösung (Ziegel, Dachschindeln, Stroh, Glas, Holz) ---------- */
const FARB = new Map(), fcv = document.createElement("canvas").getContext("2d");
function rgb(s) { if (!s) return null; let v = FARB.get(s); if (v) return v; fcv.fillStyle = "#000"; fcv.fillStyle = s; const f = fcv.fillStyle;
  v = f[0] === "#" ? hx(f) : (f.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number); FARB.set(s, v); return v; }
function materialFein(cv, recs) {
  if (!recs || !recs.length) return cv;
  const c = cv.getContext("2d"), W = cv.width, H = cv.height, d = c.getImageData(0, 0, W, H), a = d.data;
  const gleich = (i, f) => f && Math.abs(a[i] - f[0]) + Math.abs(a[i + 1] - f[1]) + Math.abs(a[i + 2] - f[2]) < 14 && a[i + 3] > 200;
  const setz = (i, f, k) => { a[i] = Math.max(0, Math.min(255, f[0] * k)); a[i + 1] = Math.max(0, Math.min(255, f[1] * k)); a[i + 2] = Math.max(0, Math.min(255, f[2] * k)); };
  const h2 = (x, y) => ((x * 374761393 + y * 668265263) >>> 0) % 1000 / 1000;
  recs.forEach(r => {
    const col = rgb(r.col), dk = rgb(r.d); if (!col) return;
    const X0 = Math.max(0, Math.round(r.x * 2)), Y0 = Math.max(0, Math.round(r.y * 2)), X1 = Math.min(W, Math.round((r.x + r.w) * 2)), Y1 = Math.min(H, Math.round((r.y + r.h) * 2));
    for (let Y = Y0; Y < Y1; Y++) for (let X = X0; X < X1; X++) {
      const i = (Y * W + X) * 4, istC = gleich(i, col), istD = !istC && gleich(i, dk); if (!istC && !istD) continue;
      const lx = X - X0, ly = Y - Y0;
      if (r.typ === "mauer") { const zr = ly >> 2, ry = ly & 3, bx = (lx + (zr & 1) * 5) % 10, st = ((lx + (zr & 1) * 5) / 10) | 0;
        if (ry === 3 || bx === 0) setz(i, dk || col, .95); else setz(i, col, (.92 + h2(st, zr) * .16) * (ry === 0 ? 1.1 : 1)); }
      else if (r.typ === "dach") { const zr = (ly / 3) | 0, ry = ly % 3, cx = (lx + (zr & 1) * 3) % 6;
        if (ry === 2) setz(i, dk || col, .9); else if (cx === 0) setz(i, col, .8); else setz(i, col, ry === 0 ? 1.12 : 1 - h2(lx >> 1, zr) * .06); }
      else if (r.typ === "stroh") { const v = h2(lx, 7); setz(i, istD ? dk : col, (v < .3 ? .82 : v > .8 ? 1.15 : 1) * (ly % 6 === 5 ? .85 : 1)); }
      else if (r.typ === "fenster") { if (istC) { const sp = (lx - ly + 40) % 11; setz(i, col, sp < 2 ? 1.55 : sp === 2 ? 1.25 : ly < 2 ? .75 : 1); } else setz(i, dk, (lx === 0 || ly === 0) ? 1.12 : (lx === X1 - X0 - 1 || ly === Y1 - Y0 - 1) ? .82 : 1); }
      else if (r.typ === "tuer" && istC) { const pl = lx % 4; setz(i, col, pl === 3 ? .78 : (h2(lx, ly >> 2) < .15 ? .9 : pl === 0 ? 1.1 : 1)); }
      else if (r.typ === "bretter") { const pl = lx % 4; setz(i, istD ? dk : col, pl === 3 ? .8 : pl === 0 ? 1.1 : (h2(lx >> 2, ly >> 1) < .12 ? .88 : 1)); if (ly % 10 === 4 && pl === 1) setz(i, [70, 60, 50], 1); }
    }
  });
  c.putImageData(d, 0, 0); return cv;
}
function aufnahme(an) { if (an) { REC = []; return; } const r = REC; REC = null; return r; }

/* ---------- Boden in feiner Auflösung: Farbverläufe, Grashalme, Blumen, Kiesel, Pflaster, Wellen ----------
   info(lx, ly) -> { typ:"boden"|"weg"|"wasser"|"bruecke", art, b:[Farben], deko, nb:[o,r,u,l] } */
let NT = null;
function rauschTex() { if (NT) return NT; NT = new Float32Array(256 * 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) NT[y * 256 + x] = rauschen(x, y, 24) * .6 + rauschen(x + 500, y + 300, 7) * .4; return NT; }
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - .47);
function bodenFein(cv, ZWt, ZHt, info, seed, ox, oy) {
  const c = cv.getContext("2d"), W = cv.width, H = cv.height, d = c.getImageData(0, 0, W, H), a = d.data, nt = rauschTex();
  const IN = []; for (let ly = 0; ly < ZHt; ly++) for (let lx = 0; lx < ZWt; lx++) IN.push(info(lx, ly));
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const t = IN[(Y >> 5) * ZWt + (X >> 5)], i = (Y * W + X) * 4; if (!t) continue;
    const n = nt[((Y + oy) & 255) * 256 + ((X + ox) & 255)], b = BAYER[(Y & 3) * 4 + (X & 3)];
    let k = 1;
    if (t.typ === "boden") k = 1 + Math.round((n - .5) * 3 + b * .9) * .045;
    else if (t.typ === "weg") k = 1 + Math.round((n - .5) * 2 + b * .8) * .035;
    else if (t.typ === "wasser") { const w = (Y + Math.sin((X + ox) * .21) * 2.2 + Math.sin((X + ox) * .07) * 3) % 9; k = w < 1 ? 1.28 : w < 2 ? 1.1 : (n < .4 ? .93 : 1); }
    if (k !== 1) { a[i] = Math.min(255, a[i] * k); a[i + 1] = Math.min(255, a[i + 1] * k); a[i + 2] = Math.min(255, a[i + 2] * k); }
  }
  c.putImageData(d, 0, 0);
  // feine Zeichnungen
  let s = seed * 9301 + 49297; const zf = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const P = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  for (let ly = 0; ly < ZHt; ly++) for (let lx = 0; lx < ZWt; lx++) {
    const t = IN[ly * ZWt + lx]; if (!t) continue; const X = lx * 32, Y = ly * 32, b = t.b || ["#7aa35a", "#6a924c", "#8ab86a"];
    if (t.typ === "boden") {
      const gruen = (() => { const f = rgb(b[0]); return f[1] > f[0] + 10; })(), dun = mix(b[1], "#000000", .22), hel = mix(b[2], "#ffffff", .18);
      if (gruen && t.deko !== "kiesel") { const n = t.deko === "blumen" || t.deko === "gras" ? 16 : 8; for (let k = 0; k < n; k++) { const gx = X + (zf() * 31 | 0), gy = Y + 3 + (zf() * 28 | 0), hh = 2 + (zf() * 3 | 0); P(gx, gy - hh, 1, hh, dun); P(gx, gy - hh, 1, 1, hel); if (zf() < .4) P(gx + 1, gy - hh + 1, 1, hh - 1, dun); } }
      if (t.deko === "blumen" && zf() < .35) { const gx = X + 4 + (zf() * 24 | 0), gy = Y + 4 + (zf() * 24 | 0), f = ["#f2e14a", "#e86a8a", "#ffffff", "#8ab0ff", "#c070e0", "#f2a33a"][zf() * 6 | 0]; P(gx, gy + 2, 1, 3, dun); P(gx - 1, gy, 3, 1, f); P(gx, gy - 1, 1, 3, f); P(gx, gy, 1, 1, "#ffe27a"); }
      if ((t.deko === "kiesel" || !gruen) && zf() < .5) for (let k = 0; k < 3; k++) { const gx = X + (zf() * 29 | 0), gy = Y + (zf() * 29 | 0), st = mix(b[1], "#000000", .3); P(gx, gy, 3, 2, st); P(gx, gy, 2, 1, mix(b[2], "#ffffff", .35)); }
      if (t.deko === "schnee") for (let k = 0; k < 4; k++) P(X + (zf() * 32 | 0), Y + (zf() * 32 | 0), 1, 1, zf() < .5 ? "#ffffff" : "#a8bcd8");
      if (t.deko === "sterne" && zf() < .5) { const gx = X + (zf() * 30 | 0), gy = Y + (zf() * 30 | 0), f = zf() < .3 ? "#ffe27a" : "#ffffff"; P(gx, gy, 1, 1, f); if (zf() < .3) { P(gx - 1, gy, 3, 1, "rgba(255,255,255,.5)"); P(gx, gy - 1, 1, 3, "rgba(255,255,255,.5)"); } }
      // Gras wächst über den Wegrand
      if (gruen && t.nb) { const dun2 = mix(b[1], "#000000", .1); [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], q) => { if (!t.nb[q]) return; for (let k = 0; k < 32; k += 2) { if (zf() < .45) continue; const hh = 1 + (zf() * 3 | 0); if (dy) P(X + k, dy < 0 ? Y - hh : Y + 32, 1, hh, k % 4 ? b[0] : dun2); else P(dx < 0 ? X - hh : X + 32, Y + k, hh, 1, k % 4 ? b[0] : dun2); } }); }
    } else if (t.typ === "weg") {
      const w = WEG[t.art] || WEG.erde;
      if (t.art === "pflaster" || t.art === "roemerstrasse") { const sw = t.art === "pflaster" ? 7 : 13, sh = t.art === "pflaster" ? 6 : 10;
        for (let yy = 0; yy < 32; yy += sh) for (let xx = -((yy / sh) % 2) * (sw >> 1); xx < 32; xx += sw) { const x0 = Math.max(0, xx), x1 = Math.min(32, xx + sw - 1), v = zf(), f = v < .3 ? w[0] : v < .7 ? w[2] : mix(w[0], w[2], .5);
          P(X + x0, Y + yy, x1 - x0, sh - 1, f); P(X + x0, Y + yy, x1 - x0, 1, mix(f, "#ffffff", .22)); P(X + x0, Y + yy + sh - 2, x1 - x0, 1, mix(f, "#000000", .2)); P(X + x0, Y + yy + sh - 1, x1 - x0 + 1, 1, mix(w[1], "#000000", .35)); P(X + x1, Y + yy, 1, sh, mix(w[1], "#000000", .35)); } }
      else if (t.art === "erde" || t.art === "sand" || t.art === "kies" || t.art === "schnee") { const n = t.art === "kies" ? 14 : 5; for (let k = 0; k < n; k++) { const gx = X + (zf() * 30 | 0), gy = Y + (zf() * 30 | 0), st = t.art === "kies" ? (zf() < .5 ? w[1] : w[2]) : mix(w[1], "#000000", .25); P(gx, gy, 2, 1, st); if (t.art !== "kies") P(gx, gy - 1, 1, 1, mix(w[2], "#ffffff", .3)); } if (t.art === "erde" && zf() < .2) P(X + 6 + (zf() * 18 | 0), Y + 8 + (zf() * 16 | 0), 5, 1, mix(w[1], "#000000", .2)); }
      else if (t.art === "asphalt") for (let k = 0; k < 10; k++) P(X + (zf() * 32 | 0), Y + (zf() * 32 | 0), 1, 1, zf() < .5 ? w[2] : w[1]);
    } else if (t.typ === "wasser" && zf() < .25) { const gx = X + (zf() * 24 | 0), gy = Y + (zf() * 28 | 0); P(gx, gy, 6, 1, "rgba(255,255,255,.35)"); P(gx + 2, gy + 1, 3, 1, "rgba(255,255,255,.2)"); }
    else if (t.typ === "bruecke") for (let k = 0; k < 32; k += 4) { P(X, Y + k + 3, 32, 1, "rgba(0,0,0,.25)"); P(X + 3 + (k * 7) % 24, Y + k + 1, 1, 1, "#3a2414"); }
  }
  return cv;
}
// Kontaktschatten: alles wirft einen weichen Schatten nach rechts unten (Licht von oben links)
function kontaktSchatten(ziel, obj) {
  const s = document.createElement("canvas"); s.width = obj.width; s.height = obj.height; const sc = s.getContext("2d");
  sc.drawImage(obj, 0, 0); sc.globalCompositeOperation = "source-in"; sc.fillStyle = "#140f2a"; sc.fillRect(0, 0, s.width, s.height);
  const c = ziel.getContext("2d"); [[1, 2, .2], [3, 4, .11], [5, 7, .06], [8, 11, .035]].forEach(([dx, dy, a]) => { c.globalAlpha = a; c.drawImage(s, dx, dy); }); c.globalAlpha = 1;
}
function hochaufloesen(src, opt = {}) { const up = scale2x(src); if (opt.material) materialFein(up, opt.material); if (opt.licht !== false) schattiere2(up); if (opt.kontur !== false) kontur(up, opt.kontur || "#1a1424"); return up; }

const SPR = new Map();
/* ---------- Figuren, neu gezeichnet in feiner Auflösung (Leinwand 40 x 52, Füße auf Zeile 47) ----------
   5 Tonstufen je Farbe, eigener Hals, Schultern, Hände, Schuhe; 4 Laufphasen (0 Stand, 1 links, 2 Stand, 3 rechts). */
const TON = c => { const b = c && c[0] === "#" ? c : "#888888"; return [mix(b, "#000000", .42), mix(b, "#000000", .22), b, mix(b, "#ffffff", .2), mix(b, "#ffffff", .42)]; };
function hutFein(L, dir, dy) { // Hut wie bisher gezeichnet, verfeinert und mit Glanz
  if (!L.hut) return null;
  const b = document.createElement("canvas"); b.width = 20; b.height = 26;
  const c = b.getContext("2d"), sp = dir === "l", r = (x, y, w, h, col) => R(c, 2 + (sp ? 16 - x - w : x), 8 + y, w, h, col);
  hut(r, L.hut, L.hf, dir === "l" || dir === "r", dir === "u");
  const up = scale2x(b); schattiere2(up, false); return up;
}
function figur2(L, dir, ph) {
  const s = document.createElement("canvas"); s.width = 40; s.height = 52; const c = s.getContext("2d");
  const sp = dir === "l", seite = dir === "l" || dir === "r", hinten = dir === "u", m = L.m || "", robe = m.includes("k");
  const bob = ph === 1 || ph === 3 ? 1 : 0, P = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(sp ? 40 - x - w : x, y + (y < 40 ? bob : 0), w, h); };
  const H = TON(L.haut), O = TON(L.oben), U = TON(L.unten), HA = TON(L.haar !== L.haut ? L.haar : "#5a3a1a"), schuh = TON("#3a2e2a");
  // Bodenschatten
  c.fillStyle = "rgba(0,0,0,.22)"; c.beginPath(); c.ellipse(20, 47.5, 9, 2.2, 0, 0, 7); c.fill();
  // Beine und Schuhe
  if (!robe) {
    if (seite) { const a = ph === 1 ? 3 : ph === 3 ? -3 : 0;
      P(18 - a, 39, 4, 7, U[1]); P(18 - a, 46, 5, 2, schuh[1]); // hinteres Bein
      P(19 + a, 39, 4, 7, U[2]); P(19 + a, 39, 1, 7, U[3]); P(19 + a, 46, 6, 2, schuh[2]); P(20 + a, 46, 2, 1, schuh[4]); }
    else { const l = ph === 1 ? 2 : 0, rr = ph === 3 ? 2 : 0;
      P(15, 39, 4, 7 - l, U[2]); P(15, 39, 1, 7 - l, U[3]); P(18, 39, 1, 7 - l, U[1]); P(14, 46 - l, 6, 2, schuh[2]); P(15, 46 - l, 2, 1, schuh[4]);
      P(21, 39, 4, 7 - rr, U[2]); P(24, 39, 1, 7 - rr, U[1]); P(20, 46 - rr, 6, 2, schuh[2]); P(21, 46 - rr, 2, 1, schuh[4]); }
  }
  // Rumpf
  const tx = seite ? 15 : 13, tw = seite ? 10 : 14;
  if (robe) { for (let y = 29; y < 47; y++) { const w = tw + Math.round((y - 29) / 4) * 2, x = 20 - w / 2; P(x, y, w, 1, O[2]); P(x, y, 1, 1, O[3]); P(x + w - 2, y, 2, 1, O[1]); }
    P(14, 46, 12, 1, O[0]); const sw = ph === 1 ? 1 : ph === 3 ? -1 : 0; P(16 + sw, 47, 3, 1, schuh[2]); P(21 - sw, 47, 3, 1, schuh[2]);
    if (!hinten) for (let y = 33; y < 45; y += 4) P(20, y, 1, 2, O[1]); }
  else { P(tx, 29, tw, 11, O[2]); P(tx, 29, 2, 11, O[3]); P(tx + tw - 2, 29, 2, 11, O[1]); P(tx, 29, tw, 1, O[3]);
    P(tx, 37, tw, 2, U[1]); P(tx + 1, 37, 2, 1, U[3]); // Gürtel
    if (!hinten && !seite) { P(19, 30, 2, 7, O[1]); P(20, 31, 1, 1, O[4]); P(20, 34, 1, 1, O[4]); P(17, 29, 6, 1, H[2]); P(18, 30, 4, 1, H[1]); } }
  // Arme mit Händen (schwingen beim Laufen)
  const sw = ph === 1 ? 1 : ph === 3 ? -1 : 0;
  if (seite) { P(19 + sw * 2, 30, 4, 7, O[1]); P(19 + sw * 2, 30, 1, 7, O[2]); P(19 + sw * 3, 37, 3, 3, H[2]); P(19 + sw * 3, 37, 1, 1, H[3]); }
  else { P(10, 30 + sw, 3, 7, O[2]); P(10, 30 + sw, 1, 7, O[3]); P(27, 30 - sw, 3, 7, O[1]); P(10, 37 + sw, 3, 3, H[2]); P(10, 37 + sw, 1, 1, H[3]); P(27, 37 - sw, 3, 3, H[1]); }
  // Hals und Kopf
  P(18, 28, 4, 2, H[1]);
  const kx = seite ? 14 : 13, kw = seite ? 13 : 14;
  P(kx + 1, 15, kw - 2, 1, H[2]); P(kx, 16, kw, 11, H[2]); P(kx + 1, 27, kw - 2, 1, H[1]);
  P(kx, 16, 1, 11, H[3]); P(kx + kw - 1, 17, 1, 10, H[1]); P(kx + 1, 26, kw - 2, 1, H[1]);
  if (!seite && !hinten) { P(12, 20, 1, 3, H[1]); P(27, 20, 1, 3, H[1]); }
  if (seite && !hinten) { P(26, 21, 2, 2, H[2]); P(27, 22, 1, 1, H[1]); } // Nase im Profil
  // Haare
  const haare = L.haar !== L.haut;
  if (haare) {
    P(kx, 13, kw, 4, HA[2]); P(kx + 1, 12, kw - 2, 1, HA[2]); P(kx + 2, 13, 4, 1, HA[4]); P(kx + 1, 14, 3, 1, HA[3]); P(kx, 16, kw, 1, HA[1]);
    if (hinten) { P(kx, 16, kw, 10, HA[2]); P(kx, 16, 2, 10, HA[3]); P(kx + kw - 2, 16, 2, 10, HA[1]); P(kx + 4, 18, 1, 5, HA[1]); P(kx + 9, 19, 1, 5, HA[1]); P(kx + 6, 17, 2, 1, HA[3]); }
    else if (seite) { P(kx, 16, 6, 6, HA[2]); P(kx, 16, 2, 6, HA[3]); P(kx + 5, 17, 1, 3, HA[1]); }
    else { P(kx, 16, 2, 5, HA[2]); P(kx + kw - 2, 16, 2, 5, HA[1]); P(kx + 4, 16, 3, 1, HA[2]); }
    if (m.includes("l")) { P(kx - 1, 16, 2, 14, HA[2]); P(kx + kw - 1, 16, 2, 14, HA[1]); if (hinten) P(kx, 25, kw, 5, HA[2]); }
    if (m.includes("d")) { P(18, 9, 5, 4, HA[2]); P(19, 9, 2, 1, HA[4]); }
  }
  // Gesicht
  if (!hinten && L.hut !== "helm_ritter") {
    const auge = (x) => { P(x, 21, 2, 3, "#17212e"); P(x, 21, 1, 1, "#ffffff"); };
    if (seite) { auge(23); P(22, 19, 3, 1, HA[1]); P(23, 25, 3, 1, mix(L.haut, "#7a2a2a", .5)); P(20, 24, 2, 1, mix(L.haut, "#e86a6a", .4)); }
    else { auge(16); auge(22); P(15, 19, 3, 1, HA[1]); P(22, 19, 3, 1, HA[1]); P(19, 25, 2, 1, mix(L.haut, "#7a2a2a", .5)); P(15, 24, 2, 1, mix(L.haut, "#e86a6a", .4)); P(23, 24, 2, 1, mix(L.haut, "#e86a6a", .4)); }
    if (m.includes("g")) { const gl = (x) => { P(x - 1, 20, 4, 1, "#2a2a2a"); P(x - 1, 24, 4, 1, "#2a2a2a"); P(x - 1, 20, 1, 5, "#2a2a2a"); P(x + 2, 20, 1, 5, "#2a2a2a"); P(x, 21, 1, 1, "#cfe6ff"); };
      if (seite) gl(23); else { gl(16); gl(22); P(19, 21, 2, 1, "#2a2a2a"); } }
    if (m.includes("b")) { const bt = TON(haare ? L.haar : "#7a5a3a"); if (seite) { P(19, 24, 8, 4, bt[2]); P(20, 27, 6, 1, bt[1]); P(23, 25, 3, 1, bt[0]); } else { P(14, 24, 12, 4, bt[2]); P(15, 28, 10, 1, bt[1]); P(16, 24, 2, 1, bt[3]); P(19, 25, 2, 1, bt[0]); } }
  }
  // Hut
  const hf = hutFein(L, dir); if (hf) c.drawImage(hf, 0, bob - 3);
  kontur(s, "#1a1424"); return s;
}
function sprite(k, dir, frame) {
  const L = look(k), ph = frame | 0, key = L.haut + L.haar + L.oben + L.unten + L.hut + L.hf + L.m + dir + ph;
  let s = SPR.get(key);
  if (!s) { s = figur2(L, dir, ph); SPR.set(key, s); }
  return s;
}

/* ---------- Licht und Schatten für alle Objekte (Licht von oben links) ---------- */
function schattiere(cv) {
  const c = cv.getContext("2d"), W = cv.width, H = cv.height, d = c.getImageData(0, 0, W, H), a = d.data, o = new Uint8ClampedArray(a);
  const voll = i => o[i * 4 + 3] >= 200;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x; if (!voll(i)) continue;
    let f = 0;
    if (!voll(i - W) || !voll(i - 1)) f = 22; else if (!voll(i + W) || !voll(i + 1)) f = -26;
    const n = ((x * 73856093 ^ y * 19349663) >>> 0) % 9 - 4; f += n;
    if (f) for (let k = 0; k < 3; k++) a[i * 4 + k] = Math.max(0, Math.min(255, o[i * 4 + k] + f));
  }
  c.putImageData(d, 0, 0); return cv;
}

/* ---------- Pixelschrift 3x5 ---------- */
const FONT = { A:"010101111101101",B:"110101110101110",C:"011100100100011",D:"110101101101110",E:"111100110100111",F:"111100110100100",G:"011100101101011",H:"101101111101101",I:"111010010010111",J:"001001001101010",K:"101101110101101",L:"100100100100111",M:"101111111101101",N:"110101101101101",O:"010101101101010",P:"110101110100100",Q:"010101101110011",R:"110101110101101",S:"011100010001110",T:"111010010010010",U:"101101101101111",V:"101101101101010",W:"101101111111101",X:"101101010101101",Y:"101101010010010",Z:"111001010100111","Ä":"101010101111101","Ö":"101010101101010","Ü":"101000101101111","ß":"110101110101110","-":"000000111000000",".":"000000000000010","!":"010010010000010","?":"110001010000010",",":"000000000010100"," ":"000000000000000","0":"111101101101111","1":"010110010010111","2":"111001111100111","3":"111001111001111","4":"101101111001001","5":"111100111001111","6":"111100111101111","7":"111001010010010","8":"111101111101111","9":"111101111001111" };
const textBreite = s => String(s).length * 4 - 1;
function text(c, x, y, s, col) { String(s).toUpperCase().split("").forEach((ch, k) => { const g = FONT[ch] || FONT["?"]; for (let i = 0; i < 15; i++) if (g[i] === "1") R(c, x + k * 4 + i % 3, y + (i / 3 | 0), 1, 1, col); }); }

return { RAND, kontaktSchatten, scale2x, hochaufloesen, bodenDetail, bodenFein, aufnahme, materialFein, schattiere2, T, R, ell, kontur, schattiere, text, textBreite, fenster, sprite, mix, rauschen, tri, zahl, WELT, boden, weg, wasser, bruecke, P, HAUS, LM, FIG, figur, look, dach };
})();
