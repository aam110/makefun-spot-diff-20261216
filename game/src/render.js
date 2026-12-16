"use strict";
/* TWIN TILES drawing primitives. Panel space is 600 x 460 logical units;
   the canvas backing store is 2x for crispness. All art is procedural. */
const PW = 600;
const PH = 460;

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function ell(c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, color, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = color; c.lineWidth = w || 3; c.lineCap = "round"; c.stroke();
}
function skyGrad(c, top, bottom, h) {
  const g = c.createLinearGradient(0, 0, 0, h || PH);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, PW, h || PH);
}
function sun(c, x, y, r, shades) {
  c.save();
  c.strokeStyle = "#ffb703"; c.lineWidth = 6; c.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.moveTo(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6));
    c.lineTo(x + Math.cos(a) * (r + 18), y + Math.sin(a) * (r + 18));
    c.stroke();
  }
  circ(c, x, y, r, "#ffd93d");
  circ(c, x, y, r, null);
  c.strokeStyle = "#f0a202"; c.lineWidth = 3; c.stroke();
  if (shades) {
    rr(c, x - r * 0.72, y - r * 0.34, r * 0.62, r * 0.44, 7); c.fillStyle = "#22223b"; c.fill();
    rr(c, x + r * 0.1, y - r * 0.34, r * 0.62, r * 0.44, 7); c.fill();
    line(c, x - r * 0.1, y - r * 0.16, x + r * 0.1, y - r * 0.16, "#22223b", 5);
  } else {
    circ(c, x - r * 0.34, y - r * 0.14, r * 0.1, "#7a4d00");
    circ(c, x + r * 0.34, y - r * 0.14, r * 0.1, "#7a4d00");
  }
  c.beginPath(); c.arc(x, y + r * 0.12, r * 0.42, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = "#7a4d00"; c.lineWidth = 4; c.stroke();
  ell(c, x - r * 0.55, y + r * 0.3, r * 0.18, r * 0.11, "rgba(255,120,140,.65)");
  ell(c, x + r * 0.55, y + r * 0.3, r * 0.18, r * 0.11, "rgba(255,120,140,.65)");
  c.restore();
}
function cloud(c, x, y, s, fill) {
  const col = fill || "rgba(255,255,255,.95)";
  ell(c, x, y, 34 * s, 17 * s, col);
  ell(c, x - 26 * s, y + 5 * s, 24 * s, 13 * s, col);
  ell(c, x + 27 * s, y + 5 * s, 25 * s, 14 * s, col);
  ell(c, x + 2 * s, y - 11 * s, 24 * s, 15 * s, col);
}
function bird(c, x, y, s, color) {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  c.strokeStyle = color || "#355070"; c.lineWidth = 3.2 * s; c.lineCap = "round"; c.stroke();
}
function tree(c, x, y, s, leaf, fruit, fruitCount) {
  c.fillStyle = "#8a5a33";
  rr(c, x - 9 * s, y - 74 * s, 18 * s, 78 * s, 7 * s); c.fill();
  line(c, x, y - 58 * s, x - 34 * s, y - 92 * s, "#8a5a33", 10 * s);
  line(c, x, y - 66 * s, x + 36 * s, y - 100 * s, "#8a5a33", 10 * s);
  const blobs = [[0, -128, 54], [-44, -100, 40], [44, -102, 42], [-16, -152, 40], [24, -148, 38]];
  for (const [dx, dy, r] of blobs) circ(c, x + dx * s, y + dy * s, r * s, leaf);
  circ(c, x - 14 * s, y - 138 * s, 30 * s, "rgba(255,255,255,.16)");
  if (fruit) {
    const spots = [[-38, -118], [30, -128], [-4, -162], [48, -92], [-56, -88], [8, -104]];
    for (let i = 0; i < Math.min(fruitCount, spots.length); i++) {
      const [dx, dy] = spots[i];
      circ(c, x + dx * s, y + dy * s, 8.5 * s, fruit);
      ell(c, x + dx * s + 6 * s, y + dy * s - 8 * s, 6 * s, 3.4 * s, "#2a9d5c");
    }
  }
}
function flower(c, x, y, s, petal, center) {
  line(c, x, y, x, y - 20 * s, "#2a9d5c", 3.4 * s);
  ell(c, x - 7 * s, y - 8 * s, 7 * s, 3.4 * s, "#57cc5e");
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, x + Math.cos(a) * 8 * s, y - 26 * s + Math.sin(a) * 8 * s, 6.4 * s, 6.4 * s, petal);
  }
  circ(c, x, y - 26 * s, 5.6 * s, center || "#ffd93d");
}
function tulip(c, x, y, s, color) {
  line(c, x, y, x, y - 24 * s, "#2a9d5c", 3.6 * s);
  ell(c, x - 8 * s, y - 7 * s, 8 * s, 3.6 * s, "#57cc5e");
  ell(c, x + 8 * s, y - 12 * s, 8 * s, 3.6 * s, "#57cc5e");
  poly(c, [[x - 9 * s, y - 42 * s], [x - 3 * s, y - 34 * s], [x, y - 44 * s],
           [x + 3 * s, y - 34 * s], [x + 9 * s, y - 42 * s], [x + 8 * s, y - 24 * s],
           [x - 8 * s, y - 24 * s]], color);
}
function grassTufts(c, seed, yBase, color) {
  let n = seed;
  const rnd = () => { n = (n * 1103515245 + 12345) % 2147483648; return n / 2147483648; };
  c.strokeStyle = color || "#3fae5a"; c.lineWidth = 2.6; c.lineCap = "round";
  for (let i = 0; i < 46; i++) {
    const x = 12 + rnd() * (PW - 24);
    const y = yBase + rnd() * (PH - yBase - 8);
    c.beginPath();
    c.moveTo(x, y); c.lineTo(x - 4, y - 11);
    c.moveTo(x + 4, y); c.lineTo(x + 5, y - 13);
    c.moveTo(x + 8, y); c.lineTo(x + 13, y - 10);
    c.stroke();
  }
}
function fence(c, x, y, w, color) {
  c.fillStyle = color;
  rr(c, x, y + 14, w, 7, 3); c.fill();
  rr(c, x, y + 38, w, 7, 3); c.fill();
  for (let px = x + 4; px < x + w - 8; px += 30) {
    poly(c, [[px, y + 8], [px + 7, y], [px + 14, y + 8], [px + 14, y + 56], [px, y + 56]], color);
  }
}
function kite(c, x, y, s, main, accent, bows) {
  line(c, x, y + 34 * s, x - 26 * s, y + 120 * s, "rgba(70,70,110,.55)", 1.8);
  c.beginPath();
  c.moveTo(x, y + 36 * s);
  c.quadraticCurveTo(x + 34 * s, y + 84 * s, x + 16 * s, y + 128 * s);
  c.strokeStyle = "rgba(70,70,110,.7)"; c.lineWidth = 2.2; c.stroke();
  for (let i = 0; i < bows; i++) {
    const t = i / Math.max(bows, 1);
    const bx = x + 26 * s * Math.sin(t * 2.2);
    const by = y + (52 + i * 24) * s;
    poly(c, [[bx, by], [bx - 11 * s, by - 6 * s], [bx - 11 * s, by + 6 * s]], accent);
    poly(c, [[bx, by], [bx + 11 * s, by - 6 * s], [bx + 11 * s, by + 6 * s]], accent);
    circ(c, bx, by, 3.4 * s, "#fff");
  }
  poly(c, [[x, y - 42 * s], [x + 34 * s, y], [x, y + 40 * s], [x - 34 * s, y]], main);
  poly(c, [[x, y - 42 * s], [x + 34 * s, y], [x, y]], accent);
  poly(c, [[x, y + 40 * s], [x - 34 * s, y], [x, y]], accent);
  line(c, x, y - 42 * s, x, y + 40 * s, "rgba(255,255,255,.85)", 2.6);
  line(c, x - 34 * s, y, x + 34 * s, y, "rgba(255,255,255,.85)", 2.6);
  circ(c, x, y, 5 * s, "#fff");
}
function dog(c, x, y, s, spot) {
  ell(c, x, y, 34 * s, 20 * s, "#f4e1c1");
  circ(c, x + 36 * s, y - 16 * s, 17 * s, "#f4e1c1");
  ell(c, x + 28 * s, y - 26 * s, 8 * s, 15 * s, "#b07d4f");
  circ(c, x + 42 * s, y - 19 * s, 3.4 * s, "#33324e");
  ell(c, x + 52 * s, y - 10 * s, 6 * s, 4.6 * s, "#33324e");
  if (spot) ell(c, x - 10 * s, y - 4 * s, 15 * s, 11 * s, "#b07d4f");
  c.beginPath(); c.arc(x - 36 * s, y - 14 * s, 15 * s, Math.PI * 0.9, Math.PI * 1.9);
  c.strokeStyle = "#e8cfa5"; c.lineWidth = 8 * s; c.lineCap = "round"; c.stroke();
  for (const dx of [-22, -6, 16, 28]) {
    rr(c, x + dx * s - 4 * s, y + 12 * s, 9 * s, 20 * s, 4 * s);
    c.fillStyle = "#e8cfa5"; c.fill();
  }
  line(c, x + 24 * s, y - 4 * s, x + 40 * s, y + 2 * s, "#ff5964", 6 * s);
}
function cat(c, x, y, s, body, bow, tailStripes) {
  ell(c, x, y, 26 * s, 17 * s, body);
  circ(c, x + 26 * s, y - 14 * s, 14 * s, body);
  poly(c, [[x + 15 * s, y - 24 * s], [x + 19 * s, y - 38 * s], [x + 26 * s, y - 26 * s]], body);
  poly(c, [[x + 28 * s, y - 27 * s], [x + 36 * s, y - 38 * s], [x + 38 * s, y - 23 * s]], body);
  circ(c, x + 30 * s, y - 15 * s, 2.8 * s, "#33324e");
  poly(c, [[x + 38 * s, y - 10 * s], [x + 43 * s, y - 8 * s], [x + 38 * s, y - 6 * s]], "#ff8fab");
  c.beginPath(); c.arc(x - 30 * s, y - 10 * s, 17 * s, Math.PI * 0.75, Math.PI * 1.85);
  c.strokeStyle = body; c.lineWidth = 8 * s; c.lineCap = "round"; c.stroke();
  if (tailStripes) {
    line(c, x - 43 * s, y - 20 * s, x - 37 * s, y - 14 * s, "#5b4a3f", 4 * s);
    line(c, x - 40 * s, y - 29 * s, x - 34 * s, y - 23 * s, "#5b4a3f", 4 * s);
  }
  for (const dx of [-16, 12]) {
    rr(c, x + dx * s - 4 * s, y + 10 * s, 8 * s, 15 * s, 4 * s);
    c.fillStyle = body; c.fill();
  }
  if (bow) {
    poly(c, [[x + 18 * s, y - 2 * s], [x + 6 * s, y - 9 * s], [x + 7 * s, y + 5 * s]], bow);
    poly(c, [[x + 18 * s, y - 2 * s], [x + 30 * s, y - 9 * s], [x + 29 * s, y + 5 * s]], bow);
    circ(c, x + 18 * s, y - 2 * s, 4 * s, "#fff");
  }
}
function person(c, x, y, s, skin, shirt, hat, hatColor) {
  rr(c, x - 15 * s, y - 52 * s, 30 * s, 46 * s, 12 * s); c.fillStyle = shirt; c.fill();
  rr(c, x - 14 * s, y - 10 * s, 11 * s, 30 * s, 5 * s); c.fillStyle = "#355070"; c.fill();
  rr(c, x + 3 * s, y - 10 * s, 11 * s, 30 * s, 5 * s); c.fill();
  line(c, x - 15 * s, y - 42 * s, x - 27 * s, y - 16 * s, shirt, 10 * s);
  line(c, x + 15 * s, y - 42 * s, x + 27 * s, y - 20 * s, shirt, 10 * s);
  circ(c, x, y - 68 * s, 16 * s, skin);
  circ(c, x - 5.5 * s, y - 70 * s, 2.2 * s, "#33324e");
  circ(c, x + 5.5 * s, y - 70 * s, 2.2 * s, "#33324e");
  c.beginPath(); c.arc(x, y - 62 * s, 7 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = "#33324e"; c.lineWidth = 2.4 * s; c.stroke();
  if (hat === "cap") {
    c.beginPath(); c.arc(x, y - 74 * s, 16 * s, Math.PI, 0); c.fillStyle = hatColor; c.fill();
    ell(c, x + 17 * s, y - 73 * s, 12 * s, 4 * s, hatColor);
  } else if (hat === "sun") {
    ell(c, x, y - 79 * s, 27 * s, 7 * s, hatColor);
    c.beginPath(); c.arc(x, y - 79 * s, 15 * s, Math.PI, 0); c.fillStyle = hatColor; c.fill();
    line(c, x - 15 * s, y - 80 * s, x + 15 * s, y - 80 * s, "#ff5964", 4.5 * s);
  } else if (hat === "bun") {
    circ(c, x, y - 86 * s, 8 * s, hatColor);
    c.beginPath(); c.arc(x, y - 72 * s, 16.5 * s, Math.PI * 0.95, Math.PI * 2.05);
    c.fillStyle = hatColor; c.fill();
  }
}
function lantern(c, x, y, s, color, rib) {
  line(c, x, y - 26 * s, x, y - 14 * s, "#5b4a3f", 2.4 * s);
  ell(c, x, y, 15 * s, 17 * s, color);
  c.strokeStyle = rib || "rgba(0,0,0,.18)"; c.lineWidth = 1.8 * s;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(15 * k) * s + 1.5, 17 * s, 0, 0, Math.PI * 2); c.stroke();
  }
  rr(c, x - 7 * s, y - 20 * s, 14 * s, 6 * s, 2 * s); c.fillStyle = "#e07b00"; c.fill();
  rr(c, x - 7 * s, y + 14 * s, 14 * s, 6 * s, 2 * s); c.fill();
  line(c, x, y + 20 * s, x, y + 30 * s, "#e07b00", 2.4 * s);
  circ(c, x, y + 33 * s, 3.6 * s, "#ffd93d");
}
function bunting(c, x1, y1, x2, y2, sag, colors, swapIndex, swapColor) {
  const midX = (x1 + x2) / 2, midY = Math.max(y1, y2) + sag;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo(midX, midY + sag * 0.6, x2, y2);
  c.strokeStyle = "rgba(70,70,110,.6)"; c.lineWidth = 2.2; c.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (midY + sag * 0.6) + t * t * y2;
    const col = i === swapIndex ? swapColor : colors[i % colors.length];
    poly(c, [[px - 11, py], [px + 11, py], [px, py + 24]], col);
  }
}
function crate(c, x, y, w, h, wood) {
  rr(c, x, y, w, h, 4); c.fillStyle = wood || "#c98d54"; c.fill();
  c.strokeStyle = "rgba(90,55,20,.55)"; c.lineWidth = 3; c.stroke();
  line(c, x + 3, y + h / 2, x + w - 3, y + h / 2, "rgba(90,55,20,.45)", 3);
  line(c, x + 4, y + 4, x + w - 4, y + h - 4, "rgba(90,55,20,.3)", 3);
  line(c, x + w - 4, y + 4, x + 4, y + h - 4, "rgba(90,55,20,.3)", 3);
}
function barrel(c, x, y, s, color) {
  rr(c, x - 17 * s, y - 42 * s, 34 * s, 44 * s, 9 * s); c.fillStyle = color; c.fill();
  ell(c, x, y - 42 * s, 17 * s, 6 * s, "rgba(255,255,255,.35)");
  line(c, x - 17 * s, y - 30 * s, x + 17 * s, y - 30 * s, "rgba(0,0,0,.28)", 4 * s);
  line(c, x - 17 * s, y - 10 * s, x + 17 * s, y - 10 * s, "rgba(0,0,0,.28)", 4 * s);
}
