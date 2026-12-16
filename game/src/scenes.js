"use strict";
/* TWIN TILES levels. Each scene is drawn twice: the left tile with an empty
   "alt" set, the right tile with every difference id switched on. A difference
   is therefore exactly one conditional in the drawing code, and its click
   circle sits on the thing that changed. */
const A = (alt, id, a, b) => (alt.has(id) ? b : a);

function butterfly(c, x, y, s, wing) {
  ell(c, x - 13 * s, y - 6 * s, 14 * s, 9 * s, wing);
  ell(c, x + 13 * s, y - 6 * s, 14 * s, 9 * s, wing);
  ell(c, x - 11 * s, y + 8 * s, 11 * s, 7 * s, wing);
  ell(c, x + 11 * s, y + 8 * s, 11 * s, 7 * s, wing);
  circ(c, x - 14 * s, y - 7 * s, 3.4 * s, "#fff");
  circ(c, x + 14 * s, y - 7 * s, 3.4 * s, "#fff");
  ell(c, x, y, 4 * s, 13 * s, "#33324e");
  line(c, x, y - 12 * s, x - 9 * s, y - 22 * s, "#33324e", 2.2 * s);
  line(c, x, y - 12 * s, x + 9 * s, y - 22 * s, "#33324e", 2.2 * s);
}
function basket(c, x, y, s, lidColor) {
  poly(c, [[x - 30 * s, y], [x + 30 * s, y], [x + 24 * s, y + 34 * s], [x - 24 * s, y + 34 * s]], "#c98d54");
  line(c, x - 28 * s, y + 12 * s, x + 28 * s, y + 12 * s, "rgba(90,55,20,.5)", 3.4 * s);
  line(c, x - 26 * s, y + 24 * s, x + 26 * s, y + 24 * s, "rgba(90,55,20,.5)", 3.4 * s);
  rr(c, x - 33 * s, y - 13 * s, 66 * s, 15 * s, 7 * s); c.fillStyle = lidColor; c.fill();
  c.beginPath(); c.arc(x, y - 12 * s, 24 * s, Math.PI, 0);
  c.strokeStyle = "#8a5a33"; c.lineWidth = 5 * s; c.stroke();
  circ(c, x, y - 5 * s, 4.4 * s, "#fff");
}
function jug(c, x, y, s, liquid) {
  poly(c, [[x - 15 * s, y - 30 * s], [x + 15 * s, y - 30 * s], [x + 19 * s, y + 16 * s], [x - 19 * s, y + 16 * s]], "rgba(255,255,255,.75)");
  poly(c, [[x - 16.4 * s, y - 12 * s], [x + 16.4 * s, y - 12 * s], [x + 19 * s, y + 16 * s], [x - 19 * s, y + 16 * s]], liquid);
  c.beginPath(); c.arc(x + 21 * s, y - 8 * s, 11 * s, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = "rgba(120,160,190,.9)"; c.lineWidth = 4.4 * s; c.stroke();
  circ(c, x - 5 * s, y - 20 * s, 7 * s, "#ffd93d");
  circ(c, x - 5 * s, y - 20 * s, 4.6 * s, "#fff3b0");
  line(c, x + 4 * s, y - 16 * s, x + 14 * s, y - 40 * s, "#ff5964", 4.4 * s);
}
function plateFood(c, x, y, s) {
  ell(c, x, y, 26 * s, 10 * s, "#ffffff");
  ell(c, x, y - 1 * s, 19 * s, 7 * s, "#eaf6fb");
  poly(c, [[x - 13 * s, y - 4 * s], [x + 2 * s, y - 17 * s], [x + 13 * s, y - 4 * s]], "#f2c879");
  line(c, x - 11 * s, y - 5 * s, x + 11 * s, y - 5 * s, "#57cc5e", 3.4 * s);
  circ(c, x + 15 * s, y - 7 * s, 5.4 * s, "#ff5964");
}
function ball(c, x, y, r) {
  circ(c, x, y, r, "#ffffff");
  c.save();
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  c.fillStyle = "#ff5964"; c.fillRect(x - r, y - r, r * 0.72, r * 2);
  c.fillStyle = "#2ec4b6"; c.fillRect(x + r * 0.28, y - r, r * 0.72, r * 2);
  c.fillStyle = "#ffd93d"; c.fillRect(x - r * 0.28, y - r, r * 0.56, r * 2);
  c.restore();
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = "rgba(70,70,110,.35)"; c.lineWidth = 2.4; c.stroke();
}

/* ---------------- Level 1 · Kite Meadow Picnic ---------------- */
function drawMeadow(c, alt, t) {
  skyGrad(c, "#8ed8f8", "#dff6ff", 300);
  sun(c, 522, 68, 34, alt.has("sunShades"));
  cloud(c, 92, 56, 1); cloud(c, 300, 96, 0.72); cloud(c, 428, 42, 0.8);
  bird(c, 248, 56, 1); bird(c, 294, 42, 0.85); bird(c, 340, 62, 0.95);
  if (alt.has("birdCount")) bird(c, 384, 44, 0.9, "#d6336c");
  // rolling hills
  ell(c, 110, 330, 260, 95, "#9be15d");
  ell(c, 500, 338, 280, 105, "#7ed957");
  ell(c, 300, 520, 430, 190, "#5ecb4e");
  // distant cottage + mini trees on the left hill
  rr(c, 36, 196, 62, 46, 4); c.fillStyle = "#fff3d6"; c.fill();
  poly(c, [[28, 198], [67, 168], [106, 198]], "#e63950");
  rr(c, 56, 214, 20, 28, 3); c.fillStyle = "#8a5a33"; c.fill();
  rr(c, 40, 206, 13, 13, 2); c.fillStyle = "#a8dadc"; c.fill();
  rr(c, 82, 206, 13, 13, 2); c.fillStyle = "#a8dadc"; c.fill();
  tree(c, 150, 262, 0.52, "#3fae5a", null, 0);
  tree(c, 428, 252, 0.46, "#57cc5e", null, 0);
  fence(c, -6, 272, 196, "#f7e3b8");
  // kites (gentle bob, identical on both tiles)
  const bob = Math.sin(t / 700) * 4;
  kite(c, 140, 95 + bob, 1.08, A(alt, "kiteColor", "#ff5964", "#8b5cf6"), "#ffd93d", 3);
  kite(c, 362, 122 - bob, 0.8, "#2ec4b6", "#ff8fab", A(alt, "kiteBows", 4, 2));
  kite(c, 458, 128 + bob * 0.6, 0.52, "#ff8fab", "#6a4c93", 2);
  butterfly(c, 88, 318, 0.85, "#ffb703");
  butterfly(c, 262, 300, 0.7, "#6a4c93");
  // apple tree, right
  tree(c, 494, 348, 1.05, "#3fae5a", "#ff3b30", A(alt, "apples", 5, 3));
  ell(c, 494, 352, 62, 13, "rgba(30,110,50,.28)");
  // checkered picnic blanket
  c.save();
  poly(c, [[138, 372], [392, 372], [424, 450], [106, 450]], "#ffffff");
  c.clip();
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) {
    if ((i + j) % 2 === 0) { c.fillStyle = "#ff8fab"; c.fillRect(100 + i * 38, 368 + j * 29, 38, 29); }
  }
  c.restore();
  poly(c, [[138, 372], [392, 372], [424, 450], [106, 450]], null);
  c.strokeStyle = "#d6336c"; c.lineWidth = 3; c.setLineDash([8, 6]); c.stroke(); c.setLineDash([]);
  basket(c, 330, 392, 1, "#ff5964");
  jug(c, 238, 392, 1, A(alt, "lemonade", "#ffd93d", "#eef3f0"));
  plateFood(c, 182, 424, 1);
  plateFood(c, 292, 432, 0.9);
  ell(c, 150, 392, 24, 8, "#ffd93d"); // sun hat on the blanket
  c.beginPath(); c.arc(150, 390, 13, Math.PI, 0); c.fillStyle = "#ffd93d"; c.fill();
  line(c, 137, 389, 163, 389, "#ff5964", 4);
  ball(c, 66, 402, 24);
  dog(c, 452, 414, 0.95, !alt.has("dogSpot"));
  // tulip row, bottom left
  const tulipCols = ["#ff5964", "#ffb703", "#ff8fab", "#ff5964", "#ffb703"];
  tulipCols.forEach((col, i) => {
    const x = 34 + i * 42;
    tulip(c, x, 452, 1, i === 2 ? A(alt, "tulip", "#ff8fab", "#ffd93d") : col);
  });
  flower(c, 548, 438, 1, "#ff8fab"); flower(c, 572, 420, 0.85, "#ffb703");
  flower(c, 520, 452, 0.9, "#c77dff"); flower(c, 96, 352, 0.9, "#ffffff");
  flower(c, 210, 340, 0.8, "#ffb703");
  grassTufts(c, 12345, 330);
}

/* ---------------- Level 2 · Harbor Flag Morning ---------------- */
function house(c, x, y, w, h, wall, roof, litWindow) {
  rr(c, x, y, w, h, 3); c.fillStyle = wall; c.fill();
  poly(c, [[x - 6, y + 2], [x + w / 2, y - h * 0.52], [x + w + 6, y + 2]], roof);
  rr(c, x + w * 0.38, y + h * 0.48, w * 0.24, h * 0.52, 3); c.fillStyle = "#6b4226"; c.fill();
  rr(c, x + w * 0.1, y + h * 0.2, w * 0.22, h * 0.26, 2);
  c.fillStyle = litWindow ? "#ffd93d" : "#33526b"; c.fill();
  rr(c, x + w * 0.68, y + h * 0.2, w * 0.22, h * 0.26, 2);
  c.fillStyle = "#a8dadc"; c.fill();
}
function sailboat(c, x, y, s, hull, stripe) {
  line(c, x, y - 168 * s, x, y, "#8a5a33", 6 * s);
  poly(c, [[x - 6 * s, y - 160 * s], [x - 6 * s, y - 14 * s], [x - 82 * s, y - 14 * s]], "#ffffff");
  if (stripe) {
    c.save();
    poly(c, [[x - 6 * s, y - 160 * s], [x - 6 * s, y - 14 * s], [x - 82 * s, y - 14 * s]], null);
    c.clip();
    c.fillStyle = "#ff5964"; c.fillRect(x - 84 * s, y - 92 * s, 82 * s, 20 * s);
    c.restore();
  }
  poly(c, [[x + 8 * s, y - 138 * s], [x + 8 * s, y - 14 * s], [x + 72 * s, y - 14 * s]], "#ffe8ec");
  poly(c, [[x - 92 * s, y], [x + 92 * s, y], [x + 66 * s, y + 34 * s], [x - 66 * s, y + 34 * s]], hull);
  line(c, x - 92 * s, y + 2 * s, x + 92 * s, y + 2 * s, "#ffd93d", 6 * s);
  circ(c, x - 34 * s, y + 17 * s, 7 * s, "#fff");
  circ(c, x, y + 17 * s, 7 * s, "#fff");
  circ(c, x + 34 * s, y + 17 * s, 7 * s, "#fff");
}
function drawHarbor(c, alt, t) {
  skyGrad(c, "#7fd4f7", "#e3f7ff", 260);
  sun(c, 68, 60, 30, false);
  cloud(c, 180, 52, 0.9); cloud(c, 420, 44, 0.75); cloud(c, 540, 96, 0.65);
  bird(c, 148, 96, 0.9); bird(c, 196, 82, 0.8); bird(c, 244, 100, 0.85);
  if (!alt.has("gullCount")) bird(c, 300, 84, 0.8, "#d6336c");
  ell(c, 60, 268, 220, 42, "#8fd694");
  ell(c, 560, 272, 200, 40, "#7ccb82");
  // harbor houses on the shore
  house(c, 238, 206, 58, 48, "#ffe5ec", "#e63950", true);
  house(c, 306, 198, 64, 56, "#fff3d6", "#457b9d", !alt.has("window"));
  house(c, 380, 208, 54, 46, "#dcf7e3", "#e07b00", true);
  // sea
  const g = c.createLinearGradient(0, 252, 0, PH);
  g.addColorStop(0, "#35b6d9"); g.addColorStop(1, "#1479b8");
  c.fillStyle = g; c.fillRect(0, 252, PW, PH - 252);
  c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 3; c.lineCap = "round";
  let seed = 777;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 30; i++) {
    const x = 14 + rnd() * 560, y = 268 + rnd() * 176, w = 16 + rnd() * 26;
    c.beginPath(); c.arc(x, y, w / 2, Math.PI * 1.08, Math.PI * 1.72); c.stroke();
  }
  // bunting from a harbor pole to the lighthouse
  line(c, 44, 118, 44, 262, "#8a5a33", 6);
  circ(c, 44, 112, 7, "#ffd93d");
  bunting(c, 46, 118, 486, 104, 30, ["#ff5964", "#ffb703", "#2ec4b6", "#6a4c93"],
    alt.has("bunting") ? 4 : -1, "#ffffff");
  // big sailboat
  const bob = Math.sin(t / 800) * 3;
  sailboat(c, 198, 306 + bob, 1, "#e63950", !alt.has("sailStripe"));
  poly(c, [[198, 132 + bob], [228, 140 + bob], [198, 150 + bob]],
    A(alt, "mastFlag", "#ff8c00", "#2a9d5c"));
  ell(c, 198, 348, 86, 9, "rgba(255,255,255,.35)");
  // small boat
  sailboat(c, 398, 362 - bob * 0.7, 0.58, A(alt, "hullColor", "#457b9d", "#e63950"), true);
  ell(c, 398, 390, 54, 7, "rgba(255,255,255,.35)");
  // buoy
  const buoyCol = A(alt, "buoy", "#ff3b30", "#2a9d5c");
  poly(c, [[318, 398], [342, 398], [336, 368], [324, 368]], buoyCol);
  c.fillStyle = "#fff"; c.fillRect(321, 380, 18, 8);
  circ(c, 330, 362, 6, "#ffd93d");
  ell(c, 330, 402, 26, 6, "rgba(255,255,255,.5)");
  // lighthouse on rocks
  ell(c, 522, 438, 86, 30, "#8d99ae");
  ell(c, 486, 424, 44, 20, "#a8b6c4"); ell(c, 556, 420, 40, 18, "#a8b6c4");
  const stripeCol = A(alt, "lighthouse", "#ff5964", "#2ec4b6");
  for (let i = 0; i < 4; i++) {
    const yTop = 150 + i * 62, wTop = 30 - i * 2.4, wBot = 30 - (i + 1) * 2.4;
    poly(c, [[522 - wTop, yTop], [522 + wTop, yTop], [522 + wBot, yTop + 62], [522 - wBot, yTop + 62]],
      i % 2 === 0 ? stripeCol : "#ffffff");
  }
  rr(c, 512, 238, 20, 34, 8); c.fillStyle = "#355070"; c.fill();
  rr(c, 488, 128, 68, 24, 5); c.fillStyle = "#355070"; c.fill();
  rr(c, 502, 100, 40, 30, 4); c.fillStyle = "#ffd93d"; c.fill();
  line(c, 515, 100, 515, 130, "#355070", 4); line(c, 529, 100, 529, 130, "#355070", 4);
  poly(c, [[496, 100], [522, 72], [548, 100]], "#e63950");
  circ(c, 522, 68, 6, "#ffd93d");
  // anchor sign on a post by the rocks
  line(c, 452, 448, 452, 384, "#8a5a33", 7);
  rr(c, 420, 356, 64, 42, 8); c.fillStyle = "#fff3d6"; c.fill();
  c.strokeStyle = "#8a5a33"; c.lineWidth = 3.4; c.stroke();
  if (!alt.has("anchorSign")) {
    circ(c, 452, 368, 6, null);
    c.strokeStyle = "#355070"; c.lineWidth = 4; c.stroke();
    line(c, 452, 374, 452, 392, "#355070", 4.4);
    line(c, 440, 380, 464, 380, "#355070", 4);
    c.beginPath(); c.arc(452, 384, 13, Math.PI * 0.12, Math.PI * 0.88); c.stroke();
    poly(c, [[439, 384], [433, 394], [446, 392]], "#355070");
    poly(c, [[465, 384], [471, 394], [458, 392]], "#355070");
  } else {
    circ(c, 452, 377, 11, "#ffd93d");
    circ(c, 452, 377, 6, "#ffb703");
  }
  // dock, bottom left
  c.fillStyle = "#a9743f"; c.fillRect(0, 416, 308, 44);
  for (let x = 6; x < 308; x += 34) line(c, x, 416, x, 460, "rgba(80,48,16,.55)", 3.4);
  line(c, 0, 418, 308, 418, "#7c5226", 5);
  for (const px of [26, 150, 282]) { rr(c, px, 398, 13, 24, 4); c.fillStyle = "#7c5226"; c.fill(); }
  barrel(c, 92, 418, 1, "#b07d4f");
  barrel(c, 140, 422, 0.85, "#2ec4b6");
  crate(c, 176, 380, 56, 38);
  crate(c, 186, 344, 48, 36);
  for (let i = 0; i < 3; i++) { // fish in the top crate
    ell(c, 196 + i * 14, 342, 10, 5, "#a8dadc");
    poly(c, [[188 + i * 14, 342], [181 + i * 14, 336], [181 + i * 14, 348]], "#457b9d");
  }
  // gull on a post + lamp
  ell(c, 282, 392, 15, 10, "#ffffff");
  circ(c, 295, 384, 8, "#ffffff");
  poly(c, [[302, 384], [313, 387], [302, 390]], "#ff8c00");
  circ(c, 297, 382, 2.2, "#33324e");
  line(c, 30, 416, 30, 352, "#355070", 5);
  circ(c, 30, 344, 11, "#fff3b0");
  c.beginPath(); c.arc(30, 344, 11, 0, Math.PI * 2);
  c.strokeStyle = "#355070"; c.lineWidth = 3.4; c.stroke();
  poly(c, [[16, 336], [30, 324], [44, 336]], "#355070");
}

/* ---------------- Level 3 · Garden Tea Party ---------------- */
function sunflower(c, x, y, s, petal) {
  line(c, x, y, x, y - 88 * s, "#2a9d5c", 5 * s);
  ell(c, x - 15 * s, y - 34 * s, 16 * s, 7 * s, "#57cc5e");
  ell(c, x + 15 * s, y - 52 * s, 16 * s, 7 * s, "#57cc5e");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ell(c, x + Math.cos(a) * 21 * s, y - 104 * s + Math.sin(a) * 21 * s, 12 * s, 8 * s, petal);
  }
  circ(c, x, y - 104 * s, 16 * s, "#7c4a16");
  circ(c, x - 5 * s, y - 108 * s, 2.6 * s, "#a9743f");
  circ(c, x + 6 * s, y - 100 * s, 2.6 * s, "#a9743f");
  circ(c, x + 1 * s, y - 96 * s, 2.6 * s, "#a9743f");
}
function teapot(c, x, y, s, body) {
  ell(c, x, y, 30 * s, 23 * s, body);
  poly(c, [[x - 26 * s, y - 8 * s], [x - 46 * s, y - 24 * s], [x - 38 * s, y + 4 * s]], body);
  c.beginPath(); c.arc(x + 32 * s, y - 4 * s, 14 * s, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = body; c.lineWidth = 7 * s; c.stroke();
  ell(c, x, y - 21 * s, 15 * s, 6 * s, "rgba(255,255,255,.55)");
  circ(c, x, y - 27 * s, 6 * s, "#ffd93d");
  circ(c, x - 9 * s, y + 2 * s, 5 * s, "rgba(255,255,255,.8)");
  circ(c, x + 10 * s, y + 8 * s, 4 * s, "rgba(255,255,255,.8)");
  circ(c, x + 4 * s, y - 9 * s, 3.6 * s, "rgba(255,255,255,.8)");
}
function teacup(c, x, y, s, color) {
  poly(c, [[x - 15 * s, y - 10 * s], [x + 15 * s, y - 10 * s], [x + 11 * s, y + 7 * s], [x - 11 * s, y + 7 * s]], color);
  ell(c, x, y - 10 * s, 15 * s, 4.4 * s, "#b5651d");
  c.beginPath(); c.arc(x + 17 * s, y - 3 * s, 7 * s, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = color; c.lineWidth = 3.6 * s; c.stroke();
  ell(c, x, y + 11 * s, 18 * s, 4.6 * s, "#ffffff");
}
function cakeStand(c, x, y, s, cherries) {
  line(c, x, y, x, y - 26 * s, "#b8b09a", 5 * s);
  ell(c, x, y + 2 * s, 24 * s, 6 * s, "#d8d2c0");
  ell(c, x, y - 27 * s, 38 * s, 9 * s, "#ffffff");
  rr(c, x - 30 * s, y - 52 * s, 60 * s, 26 * s, 6 * s); c.fillStyle = "#fff0f5"; c.fill();
  c.fillStyle = "#ff8fab"; c.fillRect(x - 30 * s, y - 52 * s, 60 * s, 10 * s);
  for (let i = 0; i < 5; i++) circ(c, x - 24 * s + i * 12 * s, y - 40 * s, 5.4 * s, "#ff8fab");
  for (let i = 0; i < cherries; i++) {
    const cx = x + (i - (cherries - 1) / 2) * 20 * s;
    circ(c, cx, y - 60 * s, 7.4 * s, "#d90429");
    ell(c, cx - 2.4 * s, y - 63 * s, 2.6 * s, 1.8 * s, "rgba(255,255,255,.8)");
    line(c, cx, y - 66 * s, cx + 5 * s, y - 74 * s, "#2a9d5c", 2.4 * s);
  }
}
function drawGarden(c, alt, t) {
  skyGrad(c, "#9fe3ff", "#eafbff", 280);
  sun(c, 548, 56, 29, false);
  cloud(c, 96, 50, 0.9); cloud(c, 430, 66, 0.7);
  bird(c, 196, 64, 0.85); bird(c, 240, 50, 0.75);
  // back hedge with flower dots
  rr(c, -8, 196, PW + 16, 78, 26); c.fillStyle = "#3fae5a"; c.fill();
  let seed = 4242;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 42; i++) {
    circ(c, 10 + rnd() * 580, 206 + rnd() * 56, 4.6,
      ["#ff8fab", "#ffd93d", "#ffffff", "#c77dff"][i % 4]);
  }
  fence(c, -4, 168, 150, "#ffffff");
  fence(c, 456, 168, 150, "#ffffff");
  // lawn
  ell(c, 300, 540, 440, 210, "#63d65a");
  c.fillStyle = "#63d65a"; c.fillRect(0, 268, PW, 60);
  // stepping-stone path
  for (let i = 0; i < 4; i++) ell(c, 300 + (i % 2 ? 16 : -16), 402 + i * 17, 34 - i * 3, 10, "#e8e0cc");
  // rose trellis arch
  c.strokeStyle = "#ffffff"; c.lineWidth = 9; c.lineCap = "round";
  c.beginPath(); c.moveTo(208, 330); c.lineTo(208, 190);
  c.quadraticCurveTo(208, 92, 300, 88);
  c.quadraticCurveTo(392, 92, 392, 190); c.lineTo(392, 330); c.stroke();
  c.lineWidth = 4.4;
  for (const yy of [140, 190, 240, 290]) { line(c, 208, yy, 392, yy - 26, "rgba(255,255,255,.75)", 4); }
  const roses = [[208, 300], [206, 238], [214, 172], [242, 118], [300, 90], [358, 118], [386, 172], [394, 238], [392, 300]];
  roses.forEach(([x, y], i) => {
    const col = i === 4 ? A(alt, "rose", "#ff5d8f", "#ffffff") : (i % 2 ? "#ff8fab" : "#ff5d8f");
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circ(c, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 7.4, col);
    }
    circ(c, x, y, 5.4, "#ffd93d");
    ell(c, x + 15, y + 9, 9, 4.4, "#2a9d5c");
  });
  bunting(c, 208, 150, 30, 118, 24, ["#ff8fab", "#ffd93d", "#2ec4b6", "#c77dff"], -1, "#fff");
  bunting(c, 392, 150, 572, 118, 24, ["#2ec4b6", "#ff8fab", "#ffd93d", "#c77dff"], -1, "#fff");
  // sunflowers, left
  sunflower(c, 52, 356, 0.95, "#ffd93d");
  sunflower(c, 98, 366, 1.12, A(alt, "sunflower", "#ffd93d", "#ff8c42"));
  sunflower(c, 146, 352, 0.88, "#ffd93d");
  // beehive + gnome, left foreground
  for (let i = 0; i < 4; i++) {
    rr(c, 34 + i * 3, 392 - i * 17, 58 - i * 6, 19, 9);
    c.fillStyle = i % 2 ? "#ffb703" : "#ffd93d"; c.fill();
  }
  ell(c, 63, 404, 9, 7, "#7c4a16");
  circ(c, 150, 424, 13, "#ffd9b3"); // gnome
  poly(c, [[136, 418], [150, 384], [164, 418]], "#e63950");
  ell(c, 150, 438, 14, 12, "#ffffff");
  rr(c, 138, 442, 24, 16, 6); c.fillStyle = "#457b9d"; c.fill();
  // watering can
  const canCol = A(alt, "wateringCan", "#2ec4b6", "#ff5964");
  rr(c, 196, 414, 40, 32, 8); c.fillStyle = canCol; c.fill();
  poly(c, [[198, 420], [172, 402], [166, 412], [196, 434]], canCol);
  circ(c, 168, 406, 8, canCol);
  c.beginPath(); c.arc(238, 428, 12, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = canCol; c.lineWidth = 6; c.stroke();
  line(c, 200, 414, 232, 414, "rgba(255,255,255,.6)", 5);
  // parasol, right
  line(c, 452, 356, 452, 196, "#8a5a33", 6);
  c.save();
  c.beginPath(); c.arc(452, 202, 86, Math.PI, 0); c.closePath(); c.clip();
  const stripeB = A(alt, "parasol", "#ffffff", "#7fe3c3");
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? stripeB : "#ff7b8a";
    c.fillRect(366 + i * 22, 110, 22, 96);
  }
  c.restore();
  c.beginPath(); c.arc(452, 202, 86, Math.PI, 0);
  c.strokeStyle = "#d6336c"; c.lineWidth = 3.4; c.stroke();
  for (let i = 0; i <= 8; i++) circ(c, 366 + i * 21.5, 202, 4.6, "#ffd93d");
  circ(c, 452, 110, 7, "#ffd93d");
  // topiary in a pot, right
  poly(c, [[500, 330], [552, 330], [544, 372], [508, 372]], "#e07b5f");
  rr(c, 496, 318, 60, 15, 5); c.fillStyle = "#c95f43"; c.fill();
  line(c, 526, 320, 526, 288, "#8a5a33", 8);
  if (alt.has("topiary")) {
    poly(c, [[526, 196], [562, 292], [490, 292]], "#2a9d5c");
    poly(c, [[526, 196], [544, 292], [526, 292]], "#3fae5a");
  } else {
    circ(c, 526, 248, 46, "#2a9d5c");
    circ(c, 508, 230, 26, "#3fae5a");
    circ(c, 546, 266, 24, "#3fae5a");
  }
  flower(c, 500, 252, 0.8, "#ff8fab"); flower(c, 550, 236, 0.75, "#ffd93d");
  // chairs + tea table
  for (const cx of [196, 404]) {
    rr(c, cx - 24, 330, 48, 52, 10); c.fillStyle = "#c98d54"; c.fill();
    rr(c, cx - 17, 338, 34, 36, 8); c.fillStyle = "#ff8fab"; c.fill();
    rr(c, cx - 26, 380, 52, 12, 5); c.fillStyle = "#a9743f"; c.fill();
    line(c, cx - 20, 392, cx - 20, 424, "#8a5a33", 6);
    line(c, cx + 20, 392, cx + 20, 424, "#8a5a33", 6);
  }
  poly(c, [[214, 352], [386, 352], [368, 414], [232, 414]], "#ffffff");
  for (let i = 0; i < 7; i++) circ(c, 228 + i * 24, 414, 12, "#ffffff");
  ell(c, 300, 352, 92, 24, "#fff7fa");
  ell(c, 300, 350, 92, 24, null);
  c.strokeStyle = "#ffb3c6"; c.lineWidth = 3; c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]);
  teapot(c, 262, 330, 0.92, A(alt, "teapot", "#ff8fab", "#63d6be"));
  cakeStand(c, 348, 344, 0.92, A(alt, "cherries", 3, 1));
  teacup(c, 228, 362, 0.95, "#6a4c93");
  if (!alt.has("teacup")) teacup(c, 300, 372, 0.95, "#ff5964");
  teacup(c, 372, 362, 0.95, "#2ec4b6");
  butterfly(c, 152, 148, 1, A(alt, "butterfly", "#9b5de5", "#ff8c42"));
  butterfly(c, 478, 150, 0.75, "#00bbf9");
  cat(c, 462, 428, 0.95, "#f2a65a", A(alt, "catBow", "#e63950", "#457b9d"), false);
  // flower beds + foreground blooms
  const bedCols = ["#ff5964", "#ffb703", "#c77dff", "#ff8fab", "#ffffff"];
  for (let i = 0; i < 7; i++) flower(c, 24 + i * 26, 452, 0.95, bedCols[i % 5]);
  for (let i = 0; i < 5; i++) flower(c, 512 + i * 20, 452, 0.9, bedCols[(i + 2) % 5]);
  flower(c, 420, 440, 0.9, "#ffb703"); flower(c, 180, 318, 0.85, "#ff8fab");
  grassTufts(c, 999, 330, "#3fae5a");
}

/* ---------------- Level 4 · Lantern Market Noon ---------------- */
function building(c, x, y, w, h, wall, roof, shutterCol, swapShutter) {
  rr(c, x, y, w, h, 4); c.fillStyle = wall; c.fill();
  poly(c, [[x - 7, y + 4], [x + w / 2, y - 34], [x + w + 7, y + 4]], roof);
  for (let r = 0; r < 2; r++) for (let col = 0; col < 2; col++) {
    const wx = x + 18 + col * (w - 58), wy = y + 26 + r * 62;
    const sc = swapShutter && r === 0 && col === 0 ? swapShutter : shutterCol;
    rr(c, wx - 13, wy, 11, 36, 3); c.fillStyle = sc; c.fill();
    rr(c, wx + 24, wy, 11, 36, 3); c.fill();
    rr(c, wx, wy, 22, 36, 3); c.fillStyle = "#bde7f5"; c.fill();
    line(c, wx + 11, wy, wx + 11, wy + 36, "#ffffff", 3);
    rr(c, wx - 3, wy + 36, 28, 8, 3); c.fillStyle = "#c95f43"; c.fill();
    circ(c, wx + 4, wy + 36, 4.6, "#ff5d8f"); circ(c, wx + 13, wy + 34, 4.6, "#ffd93d");
    circ(c, wx + 20, wy + 36, 4.6, "#ff8fab");
  }
}
function awning(c, x, y, w, colA, colB) {
  c.save();
  poly(c, [[x, y], [x + w, y], [x + w + 14, y + 40], [x - 14, y + 40]], colA);
  c.clip();
  for (let i = 0; i < 10; i++) {
    if (i % 2) { c.fillStyle = colB; c.fillRect(x - 14 + i * ((w + 28) / 10), y - 4, (w + 28) / 10, 50); }
  }
  c.restore();
  for (let i = 0; i <= 9; i++) circ(c, x - 8 + i * ((w + 16) / 9), y + 41, 8.6, i % 2 ? colB : colA);
  line(c, x + 6, y + 40, x + 6, y + 128, "#8a5a33", 6);
  line(c, x + w - 6, y + 40, x + w - 6, y + 128, "#8a5a33", 6);
}
function fruitPile(c, x, y, color, leafCol) {
  const rows = [[0, 0, 5], [-1, -15, 4], [0, -29, 3]];
  for (const [off, dy, n] of rows) {
    for (let i = 0; i < n; i++) {
      const fx = x + (i - (n - 1) / 2) * 25 + off * 6;
      circ(c, fx, y + dy, 13.4, color);
      ell(c, fx - 4, y + dy - 5, 4.6, 3, "rgba(255,255,255,.55)");
      ell(c, fx + 6, y + dy - 12, 6.4, 3.4, leafCol);
    }
  }
}
function jar(c, x, y, s, color) {
  rr(c, x - 15 * s, y - 34 * s, 30 * s, 38 * s, 9 * s); c.fillStyle = color; c.fill();
  rr(c, x - 16 * s, y - 42 * s, 32 * s, 10 * s, 4 * s); c.fillStyle = "#8a5a33"; c.fill();
  ell(c, x - 6 * s, y - 18 * s, 4.6 * s, 11 * s, "rgba(255,255,255,.5)");
  circ(c, x + 5 * s, y - 12 * s, 5 * s, "rgba(255,255,255,.75)");
}
function drawMarket(c, alt, t) {
  skyGrad(c, "#8ed8f8", "#e8fbff", 150);
  sun(c, 36, 40, 24, false);
  cloud(c, 300, 34, 0.62);
  // buildings
  building(c, 14, 96, 150, 190, "#ffe3c2", "#e63950", "#2ec4b6",
    alt.has("shutter") ? "#8b5cf6" : null);
  building(c, 182, 82, 150, 204, "#d9f2e2", "#457b9d", "#ff8fab", null);
  building(c, 344, 98, 118, 188, "#fff3b0", "#e07b00", "#457b9d", null);
  building(c, 516, 104, 84, 182, "#e7defa", "#6a4c93", "#ffb703", null);
  // clock tower
  rr(c, 462, 66, 56, 220, 5); c.fillStyle = "#ffd9b3"; c.fill();
  poly(c, [[454, 70], [490, 26], [526, 70]], "#355070");
  circ(c, 490, 22, 6, "#ffd93d");
  circ(c, 490, 104, 25, "#ffffff");
  c.beginPath(); c.arc(490, 104, 25, 0, Math.PI * 2);
  c.strokeStyle = "#355070"; c.lineWidth = 4.4; c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 490 + Math.cos(a) * 19, 104 + Math.sin(a) * 19, 2.2, "#355070");
  }
  if (alt.has("clock")) {
    line(c, 490, 104, 490, 88, "#d90429", 4.6);
    line(c, 490, 104, 504, 112, "#355070", 4);
  } else {
    line(c, 490, 104, 479, 92, "#d90429", 4.6);
    line(c, 490, 104, 490, 84, "#355070", 4);
  }
  circ(c, 490, 104, 3.6, "#355070");
  rr(c, 478, 150, 24, 40, 11); c.fillStyle = "#bde7f5"; c.fill();
  // bunting across the very top (one flag may change)
  bunting(c, -6, 26, 606, 18, 20, ["#ff5964", "#ffb703", "#2ec4b6", "#c77dff"],
    alt.has("banner") ? 5 : -1, "#ffffff");
  // lantern strings
  const sway = Math.sin(t / 900) * 2;
  line(c, 8, 58, 236, 74, "rgba(70,70,110,.55)", 2.2);
  lantern(c, 62, 92 + sway, 0.92, "#ffb703");
  lantern(c, 124, 98 - sway, 0.92, A(alt, "lanternColor", "#ff5964", "#4d96ff"));
  lantern(c, 186, 96 + sway, 0.92, "#2ec4b6");
  line(c, 352, 66, 600, 54, "rgba(70,70,110,.55)", 2.2);
  lantern(c, 398, 92 - sway, 0.88, "#c77dff");
  if (!alt.has("lanternCount")) lantern(c, 456, 90 + sway, 0.88, "#ff8fab");
  lantern(c, 566, 84 - sway, 0.88, "#ffb703");
  // cobbled ground
  c.fillStyle = "#f2ddba"; c.fillRect(0, 398, PW, 62);
  c.strokeStyle = "rgba(170,130,80,.5)"; c.lineWidth = 2.6;
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 12; i++) {
      c.beginPath();
      c.arc(26 + i * 52 + (r % 2) * 24, 414 + r * 20, 24, Math.PI * 1.05, Math.PI * 1.95);
      c.stroke();
    }
  }
  // ---- left stall: fruit ----
  awning(c, 26, 196, 176, "#ff5964", A(alt, "awning", "#ffffff", "#ffd93d"));
  rr(c, 22, 322, 186, 82, 6); c.fillStyle = "#a9743f"; c.fill();
  for (let x = 40; x < 204; x += 30) line(c, x, 326, x, 400, "rgba(80,48,16,.4)", 3);
  rr(c, 16, 310, 198, 16, 6); c.fillStyle = "#c98d54"; c.fill();
  fruitPile(c, 84, 306, A(alt, "fruit", "#ff8c42", "#8fd14f"), "#2a9d5c");
  fruitPile(c, 168, 308, "#e63950", "#2a9d5c");
  crate(c, 30, 356, 52, 40); crate(c, 140, 360, 56, 38);
  for (let i = 0; i < 4; i++) circ(c, 42 + i * 12, 354, 8, "#ffd93d");
  // ---- center stall: jars + hanging sign ----
  line(c, 312, 196, 312, 168, "#8a5a33", 4);
  rr(c, 276, 128, 72, 44, 10); c.fillStyle = "#355070"; c.fill();
  c.strokeStyle = "#ffd93d"; c.lineWidth = 3.4; c.stroke();
  if (alt.has("sign")) {
    c.beginPath(); c.arc(312, 150, 14, Math.PI * 0.32, Math.PI * 1.68);
    c.arc(320, 150, 11.4, Math.PI * 1.6, Math.PI * 0.4, true);
    c.closePath(); c.fillStyle = "#ffd93d"; c.fill();
  } else {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const rad = i % 2 ? 7.6 : 17;
      const px = 312 + Math.cos(a) * rad, py = 150 + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = "#ffd93d"; c.fill();
  }
  awning(c, 230, 208, 172, "#2ec4b6", "#ffffff");
  rr(c, 226, 330, 182, 74, 6); c.fillStyle = "#a9743f"; c.fill();
  for (let x = 244; x < 404; x += 30) line(c, x, 334, x, 400, "rgba(80,48,16,.4)", 3);
  rr(c, 220, 318, 194, 16, 6); c.fillStyle = "#c98d54"; c.fill();
  jar(c, 254, 318, 1, "#ff8fab");
  jar(c, 296, 318, 1.08, "#ffb703");
  if (!alt.has("jarCount")) jar(c, 338, 318, 1, "#c77dff");
  jar(c, 380, 318, 0.94, "#63d6be");
  barrel(c, 246, 404, 0.9, "#2ec4b6");
  // ---- right stall: bread + flowers ----
  awning(c, 428, 222, 158, "#ffb703", "#ffffff");
  rr(c, 424, 338, 168, 66, 6); c.fillStyle = "#a9743f"; c.fill();
  rr(c, 418, 326, 180, 16, 6); c.fillStyle = "#c98d54"; c.fill();
  for (let i = 0; i < 3; i++) {
    ell(c, 452 + i * 38, 318, 19, 11, "#e8b26a");
    line(c, 444 + i * 38, 312, 452 + i * 38, 318, "#c98d54", 3);
    line(c, 456 + i * 38, 311, 464 + i * 38, 317, "#c98d54", 3);
  }
  for (let i = 0; i < 4; i++) flower(c, 548 + (i % 2) * 24, 330, 0.95,
    ["#ff5d8f", "#c77dff", "#ffb703", "#ff8fab"][i]);
  poly(c, [[538, 330], [584, 330], [578, 362], [544, 362]], "#457b9d");
  crate(c, 512, 368, 62, 40);
  cat(c, 548, 360, 0.82, "#8d99ae", null, !alt.has("catTail"));
  // bicycle, bottom left
  c.strokeStyle = "#355070"; c.lineWidth = 4.4;
  circ(c, 52, 432, 21, null); c.stroke();
  circ(c, 124, 432, 21, null); c.stroke();
  line(c, 52, 432, 84, 404, "#e63950", 5);
  line(c, 84, 404, 118, 408, "#e63950", 5);
  line(c, 118, 408, 124, 432, "#e63950", 5);
  line(c, 84, 404, 88, 432, "#e63950", 5);
  line(c, 88, 432, 52, 432, "#e63950", 4);
  line(c, 84, 404, 80, 394, "#355070", 4.4);
  ell(c, 78, 392, 12, 5, "#6b4226");
  line(c, 118, 408, 124, 392, "#355070", 4.4);
  line(c, 114, 390, 134, 390, "#355070", 4.4);
  poly(c, [[126, 396], [152, 396], [147, 418], [130, 418]], "#c98d54");
  if (!alt.has("bikeBasket")) {
    flower(c, 134, 398, 0.72, "#ff5d8f");
    flower(c, 146, 398, 0.66, "#ffd93d");
  }
  // shoppers
  person(c, 196, 420, 0.98, "#ffd9b3", "#c77dff", "sun", "#ffd93d");
  person(c, 312, 428, 1.02, "#c68642", "#2ec4b6", "cap",
    A(alt, "shopperHat", "#ff5964", "#ffd93d"));
  person(c, 438, 424, 0.96, "#ffcf9f", "#ff8fab", "bun", "#5b3a29");
  // pigeons + potted plants
  for (const [px, py] of [[252, 448], [366, 452]]) {
    ell(c, px, py, 13, 9, "#a8b6c4");
    circ(c, px + 12, py - 7, 6.4, "#8d99ae");
    poly(c, [[px + 17, py - 7], [px + 25, py - 5], [px + 17, py - 3]], "#ff8c00");
    poly(c, [[px - 12, py - 2], [px - 24, py - 8], [px - 13, py + 4]], "#8d99ae");
  }
  poly(c, [[216, 428], [244, 428], [238, 454], [222, 454]], "#e07b5f");
  circ(c, 230, 416, 17, "#3fae5a"); circ(c, 218, 424, 12, "#57cc5e"); circ(c, 242, 424, 12, "#57cc5e");
}

/* ---------------- level registry ---------------- */
const LEVELS = [
  {
    name: "Kite Meadow Picnic", time: 120, draw: drawMeadow,
    diffs: [
      { id: "kiteColor", x: 140, y: 95, r: 44, label: "The big kite changed color" },
      { id: "sunShades", x: 522, y: 68, r: 46, label: "The sun put on sunglasses" },
      { id: "birdCount", x: 384, y: 44, r: 32, label: "An extra bird joined the sky" },
      { id: "kiteBows", x: 372, y: 196, r: 42, label: "The teal kite lost two tail bows" },
      { id: "apples", x: 494, y: 218, r: 50, label: "Two apples vanished from the tree" },
      { id: "lemonade", x: 238, y: 384, r: 34, label: "The lemonade jug is empty" },
      { id: "dogSpot", x: 442, y: 410, r: 40, label: "The dog lost its brown spot" },
      { id: "tulip", x: 118, y: 420, r: 34, label: "One tulip turned yellow" },
    ],
  },
  {
    name: "Harbor Flag Morning", time: 135, draw: drawHarbor,
    diffs: [
      { id: "gullCount", x: 300, y: 84, r: 32, label: "One gull flew away" },
      { id: "bunting", x: 266, y: 136, r: 34, label: "A bunting flag turned white" },
      { id: "mastFlag", x: 214, y: 140, r: 32, label: "The mast flag changed color" },
      { id: "sailStripe", x: 162, y: 224, r: 42, label: "The big sail lost its red stripe" },
      { id: "window", x: 320, y: 224, r: 30, label: "A harbor window went dark" },
      { id: "lighthouse", x: 522, y: 212, r: 46, label: "Lighthouse stripes changed color" },
      { id: "hullColor", x: 398, y: 372, r: 40, label: "The small boat changed hull color" },
      { id: "buoy", x: 330, y: 382, r: 34, label: "The buoy turned green" },
      { id: "anchorSign", x: 452, y: 377, r: 36, label: "The anchor sign became a sun" },
    ],
  },
  {
    name: "Garden Tea Party", time: 150, draw: drawGarden,
    diffs: [
      { id: "rose", x: 300, y: 90, r: 34, label: "The top rose turned white" },
      { id: "butterfly", x: 152, y: 148, r: 34, label: "The butterfly changed wing color" },
      { id: "sunflower", x: 98, y: 250, r: 40, label: "A sunflower turned orange" },
      { id: "parasol", x: 452, y: 168, r: 48, label: "Parasol stripes turned mint" },
      { id: "topiary", x: 526, y: 248, r: 48, label: "The topiary became a cone" },
      { id: "teapot", x: 262, y: 328, r: 38, label: "The teapot changed color" },
      { id: "cherries", x: 348, y: 288, r: 36, label: "Two cherries are missing" },
      { id: "teacup", x: 300, y: 368, r: 32, label: "A teacup disappeared" },
      { id: "wateringCan", x: 210, y: 424, r: 40, label: "The watering can turned red" },
      { id: "catBow", x: 478, y: 424, r: 36, label: "The cat's bow changed color" },
    ],
  },
  {
    name: "Lantern Market Noon", time: 180, draw: drawMarket,
    diffs: [
      { id: "banner", x: 333, y: 48, r: 32, label: "A top banner flag turned white" },
      { id: "lanternColor", x: 124, y: 98, r: 34, label: "A lantern changed color" },
      { id: "lanternCount", x: 456, y: 90, r: 34, label: "A lantern is missing" },
      { id: "clock", x: 490, y: 104, r: 34, label: "The clock shows a different time" },
      { id: "shutter", x: 38, y: 140, r: 34, label: "Window shutters turned purple" },
      { id: "sign", x: 312, y: 150, r: 38, label: "The stall sign became a moon" },
      { id: "awning", x: 114, y: 218, r: 46, label: "Awning stripes turned yellow" },
      { id: "fruit", x: 84, y: 292, r: 42, label: "Oranges became green apples" },
      { id: "jarCount", x: 338, y: 300, r: 36, label: "A jam jar disappeared" },
      { id: "bikeBasket", x: 139, y: 402, r: 34, label: "Basket flowers are gone" },
      { id: "shopperHat", x: 312, y: 352, r: 32, label: "The shopper's cap changed color" },
      { id: "catTail", x: 518, y: 348, r: 36, label: "The cat lost its tail stripes" },
    ],
  },
];
