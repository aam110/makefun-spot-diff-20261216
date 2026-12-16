"use strict";
/* TWIN TILES — Pattern Parade: game state, input, HUD, overlays.
   Click a difference on either tile. Find fast for combo bonuses;
   wrong clicks cost points and seconds; hints ring one hiding spot. */
const $ = (id) => document.getElementById(id);
const canvasL = $("panelL"), canvasR = $("panelR");
const ctxL = canvasL.getContext("2d"), ctxR = canvasR.getContext("2d");

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  mistakes: 0,
  combo: 1,
  lastFindAt: 0,
  hints: 3,
  hintUntil: 0,
  hintDiff: null,
  hintReadyAt: 0,
  timeLeft: LEVELS[0].time,
  timeTotal: LEVELS[0].time,
  playing: false,
  paused: false,
  finished: new Set(),
  totalTime: 0,
  wrongMarks: [], // {x, y, side, until}
  toastTimer: 0,
  shotMode: false,
};

function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }

function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}

function buildChips() {
  const box = $("levelChips");
  box.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (i === state.level ? " active" : "") +
      (state.finished.has(i) ? " done" : "");
    b.textContent = state.finished.has(i) ? "✓" : String(i + 1);
    b.title = "Level " + (i + 1) + ": " + lv.name + " (" + lv.diffs.length + " differences)";
    b.addEventListener("click", () => { Sound.unlock(); Sound.click(); startLevel(i, true); });
    box.appendChild(b);
  });
}

function buildChecklist() {
  const box = $("checklist");
  box.innerHTML = "";
  level().diffs.forEach((d, i) => {
    const chip = document.createElement("span");
    const found = state.found.has(d.id);
    chip.className = "findChip" + (found ? " found" : "");
    chip.textContent = found ? "✓ " + d.label : "? " + (i + 1);
    box.appendChild(chip);
  });
  const pips = $("pips");
  pips.innerHTML = "";
  level().diffs.forEach((d) => {
    const pip = document.createElement("span");
    pip.className = "pip" + (state.found.has(d.id) ? " found" : "");
    pip.textContent = "✓";
    pips.appendChild(pip);
  });
}

function refreshHud() {
  $("levelName").textContent = "Level " + (state.level + 1) + " · " + level().name;
  $("counterNum").textContent = String(remaining());
  $("score").textContent = String(state.score);
  $("mistakes").textContent = String(state.mistakes);
  $("combo").textContent = "×" + state.combo;
  $("hintsLeft").textContent = String(state.hints);
  $("hintBtn").disabled = state.hints <= 0 || !state.playing;
  const tt = $("timerText");
  tt.textContent = fmtTime(state.timeLeft);
  const low = state.timeLeft <= 20 && state.playing;
  tt.className = low ? "low" : "";
  const bar = $("timerBar");
  bar.style.width = Math.max(0, (state.timeLeft / state.timeTotal) * 100) + "%";
  bar.className = low ? "low" : "";
  buildChips();
  buildChecklist();
}

function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(state.toastTimer);
  if (!state.shotMode) {
    state.toastTimer = setTimeout(() => el.classList.remove("show"), 2100);
  }
}

function startLevel(i, resetScore) {
  state.level = i;
  state.found = new Set();
  state.mistakes = 0;
  state.combo = 1;
  state.hints = 3;
  state.hintDiff = null;
  state.hintUntil = 0;
  state.hintReadyAt = 0;
  state.timeTotal = level().time;
  state.timeLeft = level().time;
  state.playing = true;
  state.paused = false;
  state.wrongMarks = [];
  if (resetScore) { state.score = 0; state.totalTime = 0; }
  hideOverlay();
  refreshHud();
  toast("Level " + (i + 1) + ": find " + level().diffs.length + " differences!");
}

function starsFor() {
  let stars = 3;
  if (state.mistakes >= 3 || state.hints === 0) stars = 2;
  if (state.mistakes >= 7) stars = 1;
  return stars;
}

function showOverlay(kind) {
  const ov = $("overlay");
  const last = state.level === LEVELS.length - 1;
  if (kind === "pause") {
    $("cardStars").textContent = "❚❚";
    $("cardTitle").textContent = "Paused";
    $("cardBody").textContent = "The tiles wait for you. " + remaining() + " still hiding.";
    $("cardPrimary").textContent = "▶ Keep looking";
    $("cardSecondary").textContent = "↻ Restart level";
  } else if (kind === "fail") {
    $("cardStars").textContent = "☆☆☆";
    $("cardTitle").textContent = "Time's up!";
    $("cardBody").textContent = remaining() + " difference" + (remaining() === 1 ? "" : "s") +
      " stayed hidden in " + level().name + ".";
    $("cardPrimary").textContent = "↻ Try again";
    $("cardSecondary").textContent = "Level 1";
  } else if (kind === "victory") {
    $("cardStars").textContent = "★★★";
    $("cardTitle").textContent = "Pattern Parade Champion!";
    $("cardBody").textContent = "Every tile matched — all " +
      LEVELS.reduce((n, l) => n + l.diffs.length, 0) + " differences found!";
    $("cardPrimary").textContent = "↻ Play again";
    $("cardSecondary").textContent = "Replay level 4";
  } else {
    const s = starsFor();
    $("cardStars").textContent = "★".repeat(s) + "☆".repeat(3 - s);
    $("cardTitle").textContent = level().name + " complete!";
    $("cardBody").textContent = last
      ? "That was the final tile pair!"
      : "Next tile pair: " + LEVELS[state.level + 1].name;
    $("cardPrimary").textContent = last ? "🏆 Finish parade" : "Next level →";
    $("cardSecondary").textContent = "↻ Replay level";
  }
  $("cardStats").innerHTML =
    '<span class="pill">★ score ' + state.score + "</span>" +
    '<span class="pill">⏱ ' + fmtTime(state.timeLeft) + " left</span>" +
    '<span class="pill">✗ mistakes ' + state.mistakes + "</span>" +
    '<span class="pill">💡 hints left ' + state.hints + "</span>";
  ov.classList.remove("hidden");
  state.overlayKind = kind;
}
function hideOverlay() { $("overlay").classList.add("hidden"); state.overlayKind = null; }

function completeLevel() {
  state.playing = false;
  state.finished.add(state.level);
  const bonus = Math.round(state.timeLeft) * 5;
  state.score += bonus;
  Sound.win();
  refreshHud();
  toast("All found! Time bonus +" + bonus);
  setTimeout(() => {
    if (state.level === LEVELS.length - 1 && state.finished.size === LEVELS.length) {
      showOverlay("victory");
    } else {
      showOverlay("win");
    }
  }, state.shotMode ? 0 : 650);
}

function failLevel() {
  state.playing = false;
  state.timeLeft = 0;
  Sound.lose();
  refreshHud();
  showOverlay("fail");
}

function clickPanel(side, px, py) {
  if (!state.playing || state.paused) return;
  Sound.unlock();
  const now = performance.now();
  // Clicking a spot you already found is never a mistake.
  for (const d of level().diffs) {
    if (state.found.has(d.id) && Math.hypot(px - d.x, py - d.y) <= d.r) {
      toast("✓ Already found: " + d.label);
      return;
    }
  }
  let best = null, bestDist = Infinity;
  for (const d of level().diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    const fast = now - state.lastFindAt < 4500 && state.lastFindAt > 0;
    state.combo = fast ? Math.min(state.combo + 1, 6) : 1;
    state.lastFindAt = now;
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    if (state.hintDiff && state.hintDiff.id === best.id) state.hintUntil = 0;
    Sound.find(state.combo);
    toast("✓ " + best.label + "  +" + gained +
      (state.combo > 1 ? "  (combo ×" + state.combo + ")" : "") +
      "  ·  " + remaining() + " left");
    refreshHud();
    if (remaining() === 0) completeLevel();
  } else {
    state.mistakes += 1;
    state.combo = 1;
    state.score = Math.max(0, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x: px, y: py, side, until: now + 650 });
    Sound.wrong();
    const wrap = side === "L" ? $("wrapL") : $("wrapR");
    wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake");
    toast("✗ Not a difference — −25 pts, −5s");
    refreshHud();
    if (state.timeLeft <= 0) failLevel();
  }
}

function panelPoint(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * PW,
    y: ((ev.clientY - rect.top) / rect.height) * PH,
  };
}
canvasL.addEventListener("click", (ev) => { const p = panelPoint(canvasL, ev); clickPanel("L", p.x, p.y); });
canvasR.addEventListener("click", (ev) => { const p = panelPoint(canvasR, ev); clickPanel("R", p.x, p.y); });

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const now = performance.now();
  if (now < state.hintReadyAt) { toast("Hint recharging…"); return; }
  const hiding = level().diffs.filter((d) => !state.found.has(d.id));
  if (!hiding.length) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintDiff = hiding[Math.floor(Math.random() * hiding.length)];
  state.hintUntil = now + 2600;
  state.hintReadyAt = now + 8000;
  Sound.unlock(); Sound.hint();
  toast("💡 Look inside the golden ring! −50 pts");
  refreshHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  if (state.paused) showOverlay("pause"); else hideOverlay();
  $("pauseBtn").textContent = state.paused ? "▶ Resume" : "⏸ Pause";
}
function nextLevel() {
  if (state.level < LEVELS.length - 1) startLevel(state.level + 1, false);
  else toast("That was the last tile pair — press R to replay!");
}

$("hintBtn").addEventListener("click", useHint);
$("pauseBtn").addEventListener("click", () => { Sound.unlock(); togglePause(); });
$("restartBtn").addEventListener("click", () => { Sound.unlock(); Sound.click(); startLevel(state.level, false); });
$("muteBtn").addEventListener("click", () => {
  const m = Sound.toggleMute();
  $("muteBtn").textContent = m ? "🔇 Muted" : "🔊 Sound";
});
$("cardPrimary").addEventListener("click", () => {
  Sound.unlock(); Sound.click();
  const kind = state.overlayKind;
  if (kind === "pause") togglePause();
  else if (kind === "fail") startLevel(state.level, false);
  else if (kind === "victory") { state.finished.clear(); startLevel(0, true); }
  else if (state.level === LEVELS.length - 1) showOverlay("victory");
  else startLevel(state.level + 1, false);
});
$("cardSecondary").addEventListener("click", () => {
  Sound.unlock(); Sound.click();
  if (state.overlayKind === "fail") startLevel(0, true);
  else startLevel(state.level, false);
});

document.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "h") useHint();
  else if (k === "r") startLevel(state.level, false);
  else if (k === "n") nextLevel();
  else if (k === "p" || k === "escape") togglePause();
  else if (k === "m") $("muteBtn").click();
  else if (k >= "1" && k <= "4") startLevel(Number(k) - 1, true);
});

/* ---------- drawing ---------- */
function drawPanel(ctx, altSet, side, now) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, PW, PH);
  level().draw(ctx, altSet, now);
  // found markers: pulsing stitched ring + check, on both tiles
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(now / 260) * 0.07;
    const r = Math.max(24, d.r * 0.78) * pulse;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(87,204,94,.18)"; ctx.fill();
    ctx.strokeStyle = "#1e9e4a"; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
    const bx = d.x + r * 0.72, by = d.y - r * 0.72;
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#1e9e4a"; ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.6, by + 4.6); ctx.lineTo(bx + 6.4, by - 4.6);
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.stroke();
  }
  // hint ring
  if (state.hintDiff && now < state.hintUntil && !state.found.has(state.hintDiff.id)) {
    const d = state.hintDiff;
    const r = 40 + Math.sin(now / 150) * 7;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#ffb703"; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = "#fff3d6"; ctx.lineWidth = 2.4;
    ctx.setLineDash([9, 7]); ctx.stroke(); ctx.setLineDash([]);
  }
  // wrong-click X marks
  for (const m of state.wrongMarks) {
    if (m.side !== side || now > m.until) continue;
    ctx.strokeStyle = "#d90429"; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(m.x - 13, m.y - 13); ctx.lineTo(m.x + 13, m.y + 13);
    ctx.moveTo(m.x + 13, m.y - 13); ctx.lineTo(m.x - 13, m.y + 13);
    ctx.stroke();
  }
  if (state.paused) {
    ctx.fillStyle = "rgba(51,50,78,.45)";
    ctx.fillRect(0, 0, PW, PH);
  }
}

const ALT_ALL = () => new Set(level().diffs.map((d) => d.id));
let lastTick = performance.now();
let lastWholeSec = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.playing && !state.paused && !state.shotMode) {
    state.timeLeft -= dt;
    state.totalTime += dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSec) {
      lastWholeSec = whole;
      if (whole <= 10 && whole > 0) Sound.tick();
      refreshHud();
    }
    if (state.timeLeft <= 0) failLevel();
  }
  drawPanel(ctxL, new Set(), "L", now);
  drawPanel(ctxR, ALT_ALL(), "R", now);
  requestAnimationFrame(frame);
}

/* ---------- screenshot staging: ?shot=cover|start|level3|win ---------- */
function stageShot(kind) {
  state.shotMode = true;
  const plan = {
    cover: { level: 0, found: 3, score: 350, time: 94, mistakes: 1, hints: 3 },
    start: { level: 1, found: 2, score: 225, time: 112, mistakes: 0, hints: 3 },
    level3: { level: 2, found: 4, score: 475, time: 101, mistakes: 2, hints: 2, hint: true },
    win: { level: 3, found: 12, score: 1875, time: 68, mistakes: 1, hints: 2, win: true },
  }[kind];
  if (!plan) return false;
  startLevel(plan.level, true);
  state.shotMode = true;
  level().diffs.slice(0, plan.found).forEach((d) => state.found.add(d.id));
  state.score = plan.score;
  state.timeLeft = plan.time;
  state.mistakes = plan.mistakes;
  state.hints = plan.hints;
  state.combo = 2;
  if (plan.hint) {
    state.hintDiff = level().diffs[plan.found];
    state.hintUntil = performance.now() + 60000;
  }
  if (plan.win) {
    state.finished = new Set([0, 1, 2, 3]);
    state.playing = false;
    refreshHud();
    showOverlay("victory");
  } else {
    refreshHud();
    toast("✓ " + level().diffs[plan.found - 1].label + "  ·  " + remaining() + " left");
  }
  return true;
}

const shot = new URLSearchParams(location.search).get("shot");
if (!stageShot(shot)) startLevel(0, true);
window.__game = state; // harmless handle for automated play-testing
requestAnimationFrame(frame);
