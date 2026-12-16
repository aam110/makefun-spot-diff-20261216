"use strict";
/* TWIN TILES sound: tiny WebAudio blips, no audio files. */
const Sound = (() => {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, at, dur, type, vol) {
    const ac = ensure();
    if (!ac || muted) return;
    const t0 = ac.currentTime + at;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  return {
    unlock() { ensure(); },
    get muted() { return muted; },
    toggleMute() { muted = !muted; return muted; },
    find(combo) {
      const base = 660 + Math.min(combo, 6) * 60;
      tone(base, 0, 0.14, "triangle", 0.2);
      tone(base * 1.25, 0.07, 0.14, "triangle", 0.2);
      tone(base * 1.5, 0.14, 0.22, "triangle", 0.22);
    },
    wrong() {
      tone(180, 0, 0.18, "sawtooth", 0.1);
      tone(140, 0.1, 0.22, "sawtooth", 0.1);
    },
    hint() {
      tone(1180, 0, 0.16, "sine", 0.16);
      tone(1560, 0.12, 0.24, "sine", 0.16);
    },
    tick() { tone(980, 0, 0.06, "square", 0.05); },
    win() {
      [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) =>
        tone(f, i * 0.13, 0.3, "triangle", 0.2));
    },
    lose() {
      [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.18, 0.3, "triangle", 0.16));
    },
    click() { tone(760, 0, 0.07, "triangle", 0.1); },
  };
})();
