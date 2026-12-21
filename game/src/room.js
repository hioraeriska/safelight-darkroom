// The room itself: one frame, drawn dense — enlarger, poster, trays, safe, door.
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function label(c, text, x, y, size, color, align, weight) {
  c.fillStyle = color; c.font = (weight || 700) + " " + size + "px system-ui, sans-serif";
  c.textAlign = align || "center"; c.textBaseline = "middle"; c.fillText(text, x, y);
}
function shadowEllipse(c, x, y, rx, ry, alpha) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = "#000";
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.restore();
}
function drawSymbol(c, name, x, y, s, color) {
  c.save(); c.strokeStyle = color; c.fillStyle = color; c.lineWidth = Math.max(2, s / 7);
  c.lineCap = "round"; c.lineJoin = "round";
  if (name === "moon") {
    c.beginPath(); c.arc(x, y, s * 0.62, Math.PI * 0.35, Math.PI * 1.65); c.stroke();
    c.beginPath(); c.arc(x + s * 0.34, y, s * 0.5, Math.PI * 1.5, Math.PI * 0.5, true); c.stroke();
  } else if (name === "star") {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * 0.3 : s * 0.68;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  } else if (name === "wave") {
    for (let row = -1; row <= 1; row++) {
      c.beginPath();
      for (let i = 0; i <= 24; i++) {
        const px = x - s * 0.7 + (i / 24) * s * 1.4;
        const py = y + row * s * 0.34 + Math.sin(i / 24 * Math.PI * 2) * s * 0.14;
        i ? c.lineTo(px, py) : c.moveTo(px, py);
      }
      c.stroke();
    }
  } else if (name === "key") {
    c.beginPath(); c.arc(x - s * 0.35, y, s * 0.34, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x - s * 0.05, y); c.lineTo(x + s * 0.7, y);
    c.moveTo(x + s * 0.45, y); c.lineTo(x + s * 0.45, y + s * 0.34);
    c.moveTo(x + s * 0.7, y); c.lineTo(x + s * 0.7, y + s * 0.42); c.stroke();
  } else if (name === "bell") {
    c.beginPath(); c.arc(x, y - s * 0.1, s * 0.5, Math.PI, 0);
    c.lineTo(x + s * 0.62, y + s * 0.4); c.lineTo(x - s * 0.62, y + s * 0.4); c.closePath(); c.stroke();
    c.beginPath(); c.arc(x, y + s * 0.58, s * 0.14, 0, Math.PI * 2); c.fill();
  } else { // eye
    c.beginPath(); c.moveTo(x - s * 0.72, y);
    c.quadraticCurveTo(x, y - s * 0.72, x + s * 0.72, y);
    c.quadraticCurveTo(x, y + s * 0.72, x - s * 0.72, y); c.stroke();
    c.beginPath(); c.arc(x, y, s * 0.24, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
function drawWalls(c, t) {
  const g = c.createLinearGradient(0, 64, 0, 640);
  g.addColorStop(0, PALETTE.wallLit); g.addColorStop(0.55, PALETTE.wallMid); g.addColorStop(1, PALETTE.wallDark);
  c.fillStyle = g; c.fillRect(0, 64, ROOM_W, 576);
  c.strokeStyle = "rgba(0,0,0,0.22)"; c.lineWidth = 2;
  for (let y = 96; y < 540; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(ROOM_W, y); c.stroke(); }
  for (let row = 0; row < 14; row++) for (let x = (row % 2) * 55; x < ROOM_W; x += 110) {
    c.beginPath(); c.moveTo(x, 64 + row * 34); c.lineTo(x, 98 + row * 34); c.stroke();
  }
  // floor with perspective boards and a worn rug
  const fg = c.createLinearGradient(0, 520, 0, 640);
  fg.addColorStop(0, PALETTE.floorLit); fg.addColorStop(1, PALETTE.floorDark);
  c.fillStyle = fg; c.beginPath();
  c.moveTo(0, 540); c.lineTo(ROOM_W, 540); c.lineTo(ROOM_W, 640); c.lineTo(0, 640); c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.35)";
  for (let i = -6; i <= 12; i++) { c.beginPath(); c.moveTo(640 + i * 70, 540); c.lineTo(640 + i * 150, 640); c.stroke(); }
  c.save(); c.translate(600, 596); c.transform(1, 0, -0.18, 0.42, 0, 0);
  c.fillStyle = "#5e1f2b"; rr(c, -300, -70, 600, 140, 10); c.fill();
  c.strokeStyle = PALETTE.brass; c.lineWidth = 5; rr(c, -272, -48, 544, 96, 8); c.stroke();
  c.strokeStyle = "rgba(255,232,201,0.5)"; c.lineWidth = 3;
  for (let x = -240; x <= 240; x += 60) { c.beginPath(); c.moveTo(x, -34); c.lineTo(x + 24, 0); c.lineTo(x, 34); c.lineTo(x - 24, 0); c.closePath(); c.stroke(); }
  c.restore();
  // pipes and a dawn slit window, far left
  c.strokeStyle = "#1d0a10"; c.lineWidth = 16;
  c.beginPath(); c.moveTo(0, 86); c.lineTo(ROOM_W, 86); c.stroke();
  c.strokeStyle = "rgba(255,122,92,0.35)"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, 80); c.lineTo(ROOM_W, 80); c.stroke();
  const dawn = clamp(state.elapsed / DAWN_SECONDS, 0, 1);
  c.fillStyle = "#160a12"; rr(c, 26, 118, 92, 128, 8); c.fill();
  const wg = c.createLinearGradient(0, 118, 0, 246);
  wg.addColorStop(0, "#2b1a3e"); wg.addColorStop(1, dawn > 0.5 ? "#ff9a5c" : "#6e2b3a");
  c.fillStyle = wg; rr(c, 34, 126, 76, 112, 5); c.fill();
  c.fillStyle = "rgba(255,232,201,0.85)";
  [[52, 146], [82, 136], [66, 168], [94, 158]].forEach(p => { c.beginPath(); c.arc(p[0], p[1], 2, 0, 7); c.fill(); });
  c.strokeStyle = "#0f0509"; c.lineWidth = 6;
  c.beginPath(); c.moveTo(72, 126); c.lineTo(72, 238); c.moveTo(34, 182); c.lineTo(110, 182); c.stroke();
  label(c, "DAWN", 72, 262, 13, PALETTE.cream);
  // the safelight itself, breathing red over everything
  const pulse = 0.82 + Math.sin(t / 900) * 0.08;
  const rg = c.createRadialGradient(640, 96, 10, 640, 96, 760);
  rg.addColorStop(0, "rgba(255,59,48," + 0.34 * pulse + ")");
  rg.addColorStop(0.5, "rgba(255,59,48,0.10)"); rg.addColorStop(1, "rgba(255,59,48,0)");
  c.fillStyle = rg; c.fillRect(0, 64, ROOM_W, 576);
  c.strokeStyle = "#14060b"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(640, 64); c.lineTo(640, 92); c.stroke();
  c.fillStyle = "#1d0a10"; c.beginPath();
  c.moveTo(592, 124); c.lineTo(688, 124); c.lineTo(660, 90); c.lineTo(620, 90); c.closePath(); c.fill();
  c.fillStyle = PALETTE.red; c.beginPath(); c.ellipse(640, 126, 46, 10, 0, 0, 7); c.fill();
  c.fillStyle = "#ffd9c9"; c.beginPath(); c.ellipse(640, 124, 26, 6, 0, 0, 7); c.fill();
}
function drawPhotoStrip(c, t) {
  // clothesline of drying prints — the room's memory, swaying a degree
  c.strokeStyle = "rgba(255,232,201,0.65)"; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(150, 104);
  c.quadraticCurveTo(560, 142, 985, 100); c.stroke();
  const scenes = [
    ["#7a4a5e", "moon"], ["#4a5e7a", "wave"], ["#7a6a3a", "star"],
    ["#3f6a5a", "key"], ["#6a3f5e", "bell"], ["#54486e", "eye"], ["#7a4a3a", "moon"]
  ];
  scenes.forEach((sc, i) => {
    const x = 196 + i * 112, sway = Math.sin(t / 1400 + i * 1.3) * 2;
    const y = 112 + Math.sin(i / 6 * Math.PI) * 16;
    c.save(); c.translate(x, y); c.rotate(sway * Math.PI / 180);
    shadowEllipse(c, 4, 104, 44, 8, 0.25);
    c.fillStyle = PALETTE.paper; rr(c, -46, 0, 92, 104, 3); c.fill();
    c.fillStyle = sc[0]; c.fillRect(-38, 8, 76, 74);
    const sky = c.createLinearGradient(0, 8, 0, 82);
    sky.addColorStop(0, "rgba(255,255,255,0.28)"); sky.addColorStop(1, "rgba(0,0,0,0.35)");
    c.fillStyle = sky; c.fillRect(-38, 8, 76, 74);
    drawSymbol(c, sc[1], 0, 40, 26, "rgba(255,240,214,0.92)");
    c.fillStyle = "rgba(20,8,12,0.55)";
    c.beginPath(); c.moveTo(-38, 82); c.lineTo(-10, 58); c.lineTo(14, 74); c.lineTo(38, 60); c.lineTo(38, 82); c.closePath(); c.fill();
    label(c, ["harbour", "low tide", "roof", "gate", "chapel", "watcher", "again"][i], 0, 94, 11, PALETTE.ink, "center", 600);
    c.fillStyle = PALETTE.brass; c.fillRect(-4, -8, 8, 14);
    c.restore();
  });
}
function drawPoster(c) {
  // the clue in plain sight: a chemistry chart nobody reads twice
  shadowEllipse(c, 470, 404, 118, 12, 0.3);
  c.fillStyle = "#e8d5ae"; rr(c, 356, 238, 228, 164, 4); c.fill();
  c.strokeStyle = "#8a6a3a"; c.lineWidth = 3; rr(c, 356, 238, 228, 164, 4); c.stroke();
  label(c, "DEVELOP  ·  STOP  ·  FIX", 470, 260, 17, "#5e1f2b");
  label(c, "mind the order, mind the minutes", 470, 282, 12.5, "#7a5a44", "center", 600);
  const rows = [["DEV", "3 min", "#b03a2e"], ["STOP", "1 min", "#b07a2e"], ["FIX", "5 min", "#3a6a8a"], ["WASH", "9 min", "#3a8a5e"]];
  rows.forEach((r, i) => {
    const y = 306 + i * 23;
    c.fillStyle = r[2]; c.beginPath(); c.arc(392, y, 8, 0, 7); c.fill();
    label(c, r[0], 412, y, 14, PALETTE.ink, "left");
    label(c, r[1], 548, y, 14, PALETTE.ink, "right");
  });
  if (state.posterRevealed) {
    // violet ink wakes under UV: four numbers, huge
    c.save();
    c.shadowColor = PALETTE.violet; c.shadowBlur = 18;
    label(c, "4   1   7   9", 470, 352, 44, "#c9b3ff");
    c.restore();
    label(c, "written in violet, hiding in red", 470, 388, 12, PALETTE.violet, "center", 600);
  } else {
    label(c, "red on red — nothing to see here", 470, 388, 11.5, "rgba(122,58,58,0.75)", "center", 600);
  }
  if (state.uvOn && !state.posterRevealed) {
    const g = c.createRadialGradient(470, 320, 8, 470, 320, 190);
    g.addColorStop(0, "rgba(155,123,255,0.30)"); g.addColorStop(1, "rgba(155,123,255,0)");
    c.fillStyle = g; c.fillRect(300, 200, 340, 240);
  }
}
function drawEnlargerBench(c, t) {
  shadowEllipse(c, 205, 560, 175, 16, 0.35);
  c.fillStyle = "#33141e"; rr(c, 36, 452, 338, 22, 4); c.fill();
  c.fillStyle = "#241017"; c.fillRect(52, 474, 18, 78); c.fillRect(338, 474, 18, 78);
  // enlarger column, head and glowing lens
  c.fillStyle = "#1a0d13"; rr(c, 96, 452, 150, 16, 4); c.fill();
  c.fillStyle = "#3d3d4a"; c.fillRect(128, 268, 16, 186);
  c.fillStyle = "#55556a"; rr(c, 96, 252, 128, 62, 10); c.fill();
  c.fillStyle = "#2c2c38"; rr(c, 110, 266, 100, 16, 6); c.fill();
  const beam = state.printDeveloped ? 0.10 : 0.30 + Math.sin(t / 700) * 0.04;
  const bg = c.createLinearGradient(0, 314, 0, 452);
  bg.addColorStop(0, "rgba(255,200,130," + beam + ")"); bg.addColorStop(1, "rgba(255,200,130,0.02)");
  c.fillStyle = bg; c.beginPath();
  c.moveTo(138, 316); c.lineTo(182, 316); c.lineTo(238, 452); c.lineTo(82, 452); c.closePath(); c.fill();
  c.fillStyle = "#ffd9a0"; c.beginPath(); c.ellipse(160, 316, 24, 7, 0, 0, 7); c.fill();
  label(c, "ENLARGER", 160, 240, 13, PALETTE.cream);
  // exposure dial — big, brass, readable from across the room
  c.fillStyle = "#1a0d13"; c.beginPath(); c.arc(292, 372, 52, 0, 7); c.fill();
  c.strokeStyle = PALETTE.brass; c.lineWidth = 5;
  c.beginPath(); c.arc(292, 372, 46, 0, 7); c.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.75 + i / 10 * Math.PI * 1.5;
    label(c, String(i), 292 + Math.cos(a) * 34, 372 + Math.sin(a) * 34, 13,
      i === state.exposure ? PALETTE.amber : "rgba(255,232,201,0.75)");
  }
  const na = Math.PI * 0.75 + state.exposure / 10 * Math.PI * 1.5;
  c.strokeStyle = PALETTE.red; c.lineWidth = 5; c.lineCap = "round";
  c.beginPath(); c.moveTo(292, 372); c.lineTo(292 + Math.cos(na) * 30, 372 + Math.sin(na) * 30); c.stroke();
  c.fillStyle = PALETTE.brass; c.beginPath(); c.arc(292, 372, 8, 0, 7); c.fill();
  label(c, "EXPOSURE " + state.exposure, 292, 442, 15, PALETTE.amber);
  // chemical bottles on the bench
  [["DEV", "#b03a2e"], ["STOP", "#b07a2e"], ["FIX", "#3a6a8a"]].forEach((b, i) => {
    const x = 52 + i * 44;
    c.fillStyle = "#241a20"; rr(c, x, 398, 34, 54, 6); c.fill();
    c.fillStyle = b[1]; rr(c, x + 4, 416, 26, 26, 3); c.fill();
    label(c, b[0], x + 17, 429, 10, "#fff");
    c.fillStyle = "#0f0a0e"; c.fillRect(x + 11, 388, 12, 12);
  });
  // the sticking drawer — where the UV torch sleeps
  const open = state.drawerOpen;
  c.fillStyle = "#2c121c"; rr(c, 216, 478, 140, 62, 5); c.fill();
  c.strokeStyle = "rgba(255,179,71,0.5)"; c.lineWidth = 2; rr(c, 216, 478, 140, 62, 5); c.stroke();
  if (open) {
    c.fillStyle = "#12060c"; rr(c, 224, 486, 124, 34, 4); c.fill();
    if (!hasItem("uv")) {
      c.save(); c.shadowColor = PALETTE.violet; c.shadowBlur = 16;
      c.fillStyle = PALETTE.violet; rr(c, 258, 496, 56, 14, 7); c.fill(); c.restore();
      label(c, "UV", 286, 503, 11, "#fff");
    } else label(c, "empty but for dust", 286, 503, 11, "rgba(255,232,201,0.6)", "center", 600);
  }
  c.fillStyle = PALETTE.brass; rr(c, 262, 524, 48, 9, 4); c.fill();
  label(c, open ? "DRAWER — OPEN" : "DRAWER", 286, 466, 12, PALETTE.cream);
  // film strips pinned by the bench
  for (let s = 0; s < 2; s++) {
    const x = 318 + s * 30;
    c.fillStyle = "#140a10"; c.fillRect(x, 268, 22, 118);
    for (let i = 0; i < 5; i++) {
      c.fillStyle = ["#6e3a4a", "#3a4a6e", "#6e5e3a", "#3a6e5a", "#5e3a6e"][(i + s) % 5];
      c.fillRect(x + 3, 274 + i * 22, 16, 17);
    }
  }
}
function drawTrays(c, t) {
  shadowEllipse(c, 600, 566, 215, 15, 0.35);
  c.fillStyle = "#33141e"; rr(c, 398, 500, 404, 20, 4); c.fill();
  c.fillStyle = "#241017"; c.fillRect(418, 520, 16, 42); c.fillRect(766, 520, 16, 42);
  const trays = [["DEVELOPER", "#7a2e22"], ["STOP BATH", "#7a5a22"], ["FIXER", "#224a6e"]];
  trays.forEach((tr, i) => {
    const x = 414 + i * 132;
    c.fillStyle = "#1c1c26"; rr(c, x, 448, 122, 54, 8); c.fill();
    const lg = c.createLinearGradient(0, 448, 0, 502);
    lg.addColorStop(0, tr[1]); lg.addColorStop(1, "#160a10");
    c.fillStyle = lg; rr(c, x + 6, 454, 110, 42, 6); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.28)"; c.lineWidth = 2;
    for (let r = 0; r < 3; r++) {
      c.beginPath();
      c.ellipse(x + 61, 470 + r * 9, 34 + Math.sin(t / 600 + i + r) * 5, 5, 0, 0, 7); c.stroke();
    }
    label(c, tr[0], x + 61, 516, 12.5, PALETTE.cream);
  });
  // the print, developing in the first tray — symbols surface as it clears
  if (state.safeOpen) {
    const p = state.printDeveloped ? 1 : state.printProgress;
    c.save(); c.translate(475, 452); c.rotate(-0.04);
    c.fillStyle = PALETTE.paper; rr(c, -52, -34, 104, 68, 3); c.fill();
    c.globalAlpha = 0.15 + p * 0.85;
    c.fillStyle = "#241428"; c.fillRect(-45, -27, 90, 44);
    SYMBOL_ORDER.forEach((s, i) => drawSymbol(c, s, -28 + i * 28, -5, 15, "#ffe8c9"));
    c.globalAlpha = 1;
    label(c, state.printDeveloped ? "moon · wave · star" : "developing…", 0, 26, 11, PALETTE.ink, "center", 600);
    c.restore();
  }
  // tongs, gloves, thermometer — bench dressing
  c.strokeStyle = PALETTE.steel; c.lineWidth = 4; c.lineCap = "round";
  c.beginPath(); c.moveTo(700, 438); c.lineTo(748, 462); c.moveTo(706, 430); c.lineTo(752, 450); c.stroke();
  c.fillStyle = "#c9b3ff"; c.beginPath(); c.ellipse(430, 436, 20, 10, 0.4, 0, 7); c.fill();
  label(c, "18°C", 770, 436, 13, PALETTE.teal);
}
function drawSafe(c) {
  shadowEllipse(c, 884, 560, 105, 14, 0.4);
  c.fillStyle = "#23232f"; rr(c, 796, 330, 176, 222, 12); c.fill();
  c.strokeStyle = "#4a4a5e"; c.lineWidth = 4; rr(c, 796, 330, 176, 222, 12); c.stroke();
  if (state.safeOpen) {
    c.fillStyle = "#0d0d14"; rr(c, 812, 346, 144, 190, 8); c.fill();
    c.fillStyle = "#3a3a4a"; rr(c, 812, 346, 30, 190, 8); c.fill(); // swung door edge
    // film canister + brass key glinting inside
    c.fillStyle = "#8d99ae"; rr(c, 862, 392, 52, 66, 8); c.fill();
    c.fillStyle = "#5e6a7e"; c.fillRect(862, 392, 52, 14);
    label(c, "FILM", 888, 420, 13, "#fff"); label(c, "EXPOSE 8", 888, 440, 12, PALETTE.amber);
    if (!hasItem("brass")) drawSymbol(c, "key", 888, 496, 24, PALETTE.brass);
    label(c, "SAFE — OPEN", 884, 316, 14, PALETTE.green);
  } else {
    c.fillStyle = "#2c2c3a"; rr(c, 812, 346, 144, 190, 8); c.fill();
    // combination wheel
    c.strokeStyle = PALETTE.brass; c.lineWidth = 6;
    c.beginPath(); c.arc(884, 408, 40, 0, 7); c.stroke();
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI * 2 / 3 + 0.5;
      c.beginPath(); c.moveTo(884, 408);
      c.lineTo(884 + Math.cos(a) * 40, 408 + Math.sin(a) * 40); c.stroke();
    }
    c.fillStyle = PALETTE.brass; c.beginPath(); c.arc(884, 408, 10, 0, 7); c.fill();
    // keypad face
    c.fillStyle = "#14141e"; rr(c, 838, 462, 92, 62, 7); c.fill();
    label(c, state.keypadFocus === "safe" ? (state.keypadEntry.padEnd(4, "·")) : "····", 884, 482, 22, PALETTE.teal);
    label(c, "KEYPAD", 884, 508, 11, "rgba(255,232,201,0.8)");
    label(c, "SAFE", 884, 316, 14, PALETTE.cream);
  }
}
function drawDoor(c, t) {
  const x = 1012, y = 150, w = 216, h = 402;
  shadowEllipse(c, x + w / 2, 562, 125, 14, 0.45);
  // dawn light leaking round the frame, brighter as time runs
  const dawn = clamp(state.elapsed / DAWN_SECONDS, 0, 1);
  c.save(); c.shadowColor = "rgba(255,154,92," + (0.35 + dawn * 0.6) + ")"; c.shadowBlur = 26;
  c.strokeStyle = "rgba(255,179,113," + (0.4 + dawn * 0.55) + ")"; c.lineWidth = 5;
  rr(c, x - 6, y - 6, w + 12, h + 12, 10); c.stroke(); c.restore();
  const swing = state.doorSwing; // 0 shut, 1 open
  if (swing > 0.02) {
    const g = c.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, "#ffe3b3"); g.addColorStop(0.6, "#ffb37a"); g.addColorStop(1, "#ff8a5c");
    c.fillStyle = g; rr(c, x, y, w, h, 8); c.fill();
    c.fillStyle = "#fff3d9"; c.beginPath(); c.arc(x + w / 2, y + h * 0.72, 44, 0, 7); c.fill();
    c.fillStyle = "rgba(90,40,60,0.75)";
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x + 60, y + h - 90); c.lineTo(x + 130, y + h - 40);
    c.lineTo(x + w, y + h - 110); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  }
  c.save();
  c.translate(x, y); c.transform(1 - swing * 0.82, 0, -swing * 0.10, 1, 0, 0);
  const dg = c.createLinearGradient(0, 0, w, 0);
  dg.addColorStop(0, "#4a2430"); dg.addColorStop(0.5, "#5e2f3a"); dg.addColorStop(1, "#3d1e28");
  c.fillStyle = dg; rr(c, 0, 0, w, h, 8); c.fill();
  c.strokeStyle = "rgba(0,0,0,0.4)"; c.lineWidth = 3;
  [26, 150, 274].forEach(py => { rr(c, 22, py, w - 44, 104, 6); c.stroke(); });
  label(c, "OUT", w / 2, 52, 30, "rgba(255,232,201,0.9)");
  label(c, "three locks · one dawn", w / 2, 80, 12.5, "rgba(255,232,201,0.75)", "center", 600);
  // LOCK 1 — brass padlock
  const l1 = state.locks.brass;
  c.strokeStyle = l1 ? PALETTE.green : PALETTE.brass; c.lineWidth = 7;
  c.beginPath(); c.arc(w / 2, 128, 20, Math.PI, l1 ? Math.PI * 0.25 : 0); c.stroke();
  c.fillStyle = l1 ? "#2e5e3a" : "#8a6420"; rr(c, w / 2 - 30, 126, 60, 48, 8); c.fill();
  c.fillStyle = "#160a10"; c.beginPath(); c.arc(w / 2, 146, 7, 0, 7); c.fill();
  c.fillRect(w / 2 - 3, 146, 6, 14);
  label(c, l1 ? "LOCK 1 · OPEN" : "LOCK 1 · BRASS KEY", w / 2, 188, 13, l1 ? PALETTE.green : PALETTE.amber);
  // LOCK 2 — three symbol dials
  const l2 = state.locks.symbols;
  state.dials.forEach((d, i) => {
    const cx = w / 2 + (i - 1) * 62, cy = 238;
    c.fillStyle = "#1a0d13"; c.beginPath(); c.arc(cx, cy, 28, 0, 7); c.fill();
    c.strokeStyle = l2 ? PALETTE.green : PALETTE.brass; c.lineWidth = 4;
    c.beginPath(); c.arc(cx, cy, 28, 0, 7); c.stroke();
    drawSymbol(c, SYMBOLS[d], cx, cy, 17, l2 ? PALETTE.green : PALETTE.cream);
    label(c, "▲", cx, cy - 38, 11, "rgba(255,232,201,0.7)");
  });
  label(c, l2 ? "LOCK 2 · OPEN" : "LOCK 2 · SYMBOL DIALS", w / 2, 284, 13, l2 ? PALETTE.green : PALETTE.amber);
  // LOCK 3 — final keypad
  const l3 = state.locks.final;
  c.fillStyle = "#14141e"; rr(c, w / 2 - 58, 306, 116, 66, 8); c.fill();
  c.strokeStyle = l3 ? PALETTE.green : "rgba(255,179,71,0.65)"; c.lineWidth = 3;
  rr(c, w / 2 - 58, 306, 116, 66, 8); c.stroke();
  label(c, l3 ? "OPEN" : (state.keypadFocus === "door" ? state.keypadEntry.padEnd(4, "·") : "····"),
    w / 2, 330, 24, l3 ? PALETTE.green : PALETTE.teal);
  label(c, l3 ? "LOCK 3 · OPEN" : "LOCK 3 · FINAL KEYPAD", w / 2, 358, 12.5, l3 ? PALETTE.green : PALETTE.amber);
  c.restore();
  if (swing <= 0.02) label(c, "THE DOOR", x + w / 2, y - 24, 15, PALETTE.cream);
}
function drawHud(c) {
  c.fillStyle = "rgba(14,5,9,0.94)"; c.fillRect(0, 0, ROOM_W, 64);
  c.fillStyle = PALETTE.red; c.fillRect(0, 62, ROOM_W, 2);
  label(c, "SAFELIGHT", 24, 32, 27, PALETTE.cream, "left");
  label(c, "the darkroom escape", 176, 34, 14, "rgba(255,232,201,0.7)", "left", 600);
  // locks pips
  for (let i = 0; i < 3; i++) {
    const open = [state.locks.brass, state.locks.symbols, state.locks.final][i];
    const x = 470 + i * 118;
    c.fillStyle = open ? "#1e4630" : "#3a1620"; rr(c, x, 14, 104, 36, 18); c.fill();
    c.strokeStyle = open ? PALETTE.green : "rgba(255,179,71,0.7)"; c.lineWidth = 2;
    rr(c, x, 14, 104, 36, 18); c.stroke();
    label(c, (open ? "✓ " : "🔒 ") + "LOCK " + (i + 1), x + 52, 33, 15, open ? PALETTE.green : PALETTE.amber);
  }
  const left = Math.max(0, DAWN_SECONDS - state.elapsed);
  const mm = Math.floor(left / 60), ss = String(Math.floor(left % 60)).padStart(2, "0");
  label(c, "☀ DAWN IN " + mm + ":" + ss, 1256, 24, 19, left < 120 ? PALETTE.redSoft : PALETTE.amber, "right");
  c.fillStyle = "#2c121c"; rr(c, 1056, 40, 200, 9, 4); c.fill();
  c.fillStyle = PALETTE.amber; rr(c, 1056, 40, 200 * clamp(left / DAWN_SECONDS, 0, 1), 9, 4); c.fill();
  label(c, OBJECTIVES[objectiveIndex()], 640, 32 - 0, 0.1, "rgba(0,0,0,0)"); // objective lives in the message bar
}
function drawInventory(c) {
  c.fillStyle = "rgba(14,5,9,0.96)"; c.fillRect(0, 640, ROOM_W, 80);
  c.fillStyle = PALETTE.red; c.fillRect(0, 640, ROOM_W, 2);
  label(c, "INVENTORY", 24, 662, 14, "rgba(255,232,201,0.85)", "left");
  label(c, "click an item, then click where it belongs · H = hint · R = restart", 24, 690, 12, "rgba(255,232,201,0.55)", "left", 600);
  const slots = 6;
  for (let i = 0; i < slots; i++) {
    const x = 292 + i * 96, item = state.inventory[i];
    const sel = item && state.selected === item.id;
    c.fillStyle = sel ? "#4a2b52" : "#22101a"; rr(c, x, 650, 88, 60, 10); c.fill();
    c.strokeStyle = sel ? PALETTE.violet : "rgba(255,232,201,0.28)"; c.lineWidth = sel ? 3.5 : 2;
    rr(c, x, 650, 88, 60, 10); c.stroke();
    if (item) {
      if (item.id === "brass") drawSymbol(c, "key", x + 44, 672, 17, PALETTE.brass);
      else label(c, item.icon, x + 44, 672, 24, PALETTE.cream);
      label(c, item.label, x + 44, 698, 11.5, sel ? "#e3d4ff" : PALETTE.cream);
    } else label(c, "·", x + 44, 680, 20, "rgba(255,232,201,0.3)");
  }
  // message / objective bar, right side
  const obj = OBJECTIVES[objectiveIndex()];
  label(c, "▸ " + (obj.length > 44 ? obj.slice(0, 43) + "…" : obj), 1256, 660, 13, PALETTE.amber, "right", 600);
  const msg = state.message.length > 46 ? state.message.slice(0, 45) + "…" : state.message;
  label(c, msg, 1256, 690, 13, "rgba(255,232,201,0.9)", "right", 600);
}
function drawKeypadOverlay(c) {
  if (!state.keypadFocus) return;
  c.fillStyle = "rgba(8,2,6,0.62)"; c.fillRect(0, 64, ROOM_W, 576);
  const x = 490, y = 168, w = 300, h = 392;
  shadowEllipse(c, 640, y + h + 16, 170, 14, 0.5);
  c.fillStyle = "#1c1c28"; rr(c, x, y, w, h, 16); c.fill();
  c.strokeStyle = PALETTE.brass; c.lineWidth = 3; rr(c, x, y, w, h, 16); c.stroke();
  label(c, state.keypadFocus === "safe" ? "SAFE KEYPAD" : "FINAL KEYPAD", 640, y + 34, 20, PALETTE.cream);
  label(c, state.keypadFocus === "safe" ? "the poster knew the numbers" : "the safe code, backwards", 640, y + 60, 13, "rgba(255,232,201,0.7)", "center", 600);
  c.fillStyle = "#0a1418"; rr(c, x + 40, y + 78, w - 80, 54, 8); c.fill();
  label(c, state.keypadEntry.padEnd(4, "·").split("").join(" "), 640, y + 106, 34, PALETTE.teal);
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];
  keys.forEach((k, i) => {
    const kx = x + 40 + (i % 3) * 76, ky = y + 148 + Math.floor(i / 3) * 56;
    c.fillStyle = "#2c2c3e"; rr(c, kx, ky, 64, 46, 9); c.fill();
    c.strokeStyle = "rgba(255,232,201,0.25)"; c.lineWidth = 2; rr(c, kx, ky, 64, 46, 9); c.stroke();
    label(c, k, kx + 32, ky + 24, 22, PALETTE.cream);
  });
  label(c, "type digits or click · Esc closes", 640, y + h - 16, 12, "rgba(255,232,201,0.6)", "center", 600);
}
function drawEscapeOverlay(c) {
  if (!state.escaped) return;
  c.fillStyle = "rgba(20,8,16,0.35)"; c.fillRect(0, 64, ROOM_W, 576);
  const x = 330, y = 210, w = 620, h = 250;
  c.fillStyle = "rgba(24,10,18,0.92)"; rr(c, x, y, w, h, 18); c.fill();
  c.strokeStyle = PALETTE.amber; c.lineWidth = 3; rr(c, x, y, w, h, 18); c.stroke();
  label(c, "☀  DAWN — YOU ARE OUT", 640, y + 52, 36, PALETTE.cream);
  const mm = Math.floor(state.escapeTime / 60), ss = String(Math.floor(state.escapeTime % 60)).padStart(2, "0");
  label(c, "escaped in " + mm + ":" + ss + " · " + state.clicks + " clicks · " + state.hintsUsed + " hints", 640, y + 102, 19, PALETTE.amber);
  label(c, "The print in the tray was of this door, open.", 640, y + 140, 16, "rgba(255,232,201,0.85)", "center", 600);
  label(c, "Someone developed your escape before you lived it.", 640, y + 166, 16, "rgba(255,232,201,0.85)", "center", 600);
  c.fillStyle = "#5e1f2b"; rr(c, 540, y + 190, 200, 42, 21); c.fill();
  label(c, "↻  PLAY AGAIN (R)", 640, y + 212, 16, PALETTE.cream);
}
function drawHoverHint(c) {
  if (!state.hover || state.keypadFocus || state.escaped) return;
  const names = {
    drawer: "desk drawer", poster: "chemistry poster", enlarger: "enlarger",
    dial: "exposure dial — click to turn", tray: "developer tray", safe: "safe",
    padlock: "lock 1 · brass padlock", dials: "lock 2 · symbol dials",
    doorkeypad: "lock 3 · final keypad", photos: "drying prints", door: "the door"
  };
  const text = names[state.hover]; if (!text) return;
  c.font = "600 14px system-ui, sans-serif";
  const w = c.measureText(text).width + 28;
  c.fillStyle = "rgba(14,5,9,0.88)"; rr(c, 640 - w / 2, 600, w, 30, 15); c.fill();
  label(c, text, 640, 616, 14, PALETTE.cream, "center", 600);
}
function drawRoom(c, t) {
  c.save();
  if (state.shake > 0) c.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
  drawWalls(c, t);
  drawPhotoStrip(c, t);
  drawPoster(c);
  drawEnlargerBench(c, t);
  drawTrays(c, t);
  drawSafe(c);
  drawDoor(c, t);
  // vignette
  const vg = c.createRadialGradient(640, 360, 320, 640, 360, 820);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.5)");
  c.fillStyle = vg; c.fillRect(0, 64, ROOM_W, 576);
  c.restore();
  drawHud(c);
  drawInventory(c);
  drawHoverHint(c);
  drawKeypadOverlay(c);
  drawEscapeOverlay(c);
}
