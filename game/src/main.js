// Boot, input and the render loop. Keyboard and mouse, no network, no files.
const canvas = document.getElementById("room");
const ctx = canvas.getContext("2d");
function canvasPoint(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * ROOM_W, y: (ev.clientY - r.top) / r.height * ROOM_H };
}
function inventorySlotAt(px, py) {
  if (py < 644 || py > 716) return -1;
  const i = Math.floor((px - 292) / 96);
  return (i >= 0 && i < 6 && px - 292 - i * 96 <= 88) ? i : -1;
}
function keypadKeyAt(px, py) {
  if (!state.keypadFocus) return null;
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];
  for (let i = 0; i < 12; i++) {
    const kx = 530 + (i % 3) * 76, ky = 316 + Math.floor(i / 3) * 56;
    if (px >= kx && px <= kx + 64 && py >= ky && py <= ky + 46) return keys[i];
  }
  return null;
}
canvas.addEventListener("pointermove", ev => {
  const p = canvasPoint(ev);
  state.hover = state.keypadFocus ? null : hotspotAt(p.x, p.y);
  canvas.style.cursor = (state.hover || inventorySlotAt(p.x, p.y) >= 0 || keypadKeyAt(p.x, p.y)) ? "pointer" : "default";
});
canvas.addEventListener("pointerdown", ev => {
  ensureAudio();
  const p = canvasPoint(ev);
  state.clicks++;
  if (state.escaped) {
    if (p.x >= 540 && p.x <= 740 && p.y >= 400 && p.y <= 442) location.reload();
    return;
  }
  if (state.keypadFocus) {
    const k = keypadKeyAt(p.x, p.y);
    if (k) keypadPress(k);
    else if (p.x < 490 || p.x > 790 || p.y < 168 || p.y > 560) state.keypadFocus = null;
    return;
  }
  const slot = inventorySlotAt(p.x, p.y);
  if (slot >= 0) {
    const item = state.inventory[slot];
    if (item) {
      state.selected = state.selected === item.id ? null : item.id;
      if (item.id === "uv") state.uvOn = state.selected === "uv";
      sfx.click();
      say(item.label + (state.selected ? " selected — now click where it belongs." : " put away."));
    }
    return;
  }
  handleRoomClick(hotspotAt(p.x, p.y), p.x, p.y);
});
window.addEventListener("keydown", ev => {
  ensureAudio();
  if (ev.key === "Escape") { state.keypadFocus = null; return; }
  if (state.keypadFocus && /^[0-9]$/.test(ev.key)) { keypadPress(ev.key); return; }
  if (state.keypadFocus && ev.key === "Backspace") { keypadPress("⌫"); return; }
  if (ev.key === "h" || ev.key === "H") {
    state.hintsUsed++; say("Hint: " + hintText()); sfx.click();
  }
  if (ev.key === "r" || ev.key === "R") location.reload();
  if (["1", "2", "3", "4", "5", "6"].includes(ev.key)) {
    const item = state.inventory[Number(ev.key) - 1];
    if (item) { state.selected = item.id; if (item.id === "uv") state.uvOn = true; sfx.click(); }
  }
});
const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) applyShot(clamp(parseInt(shotParam, 10) || 1, 1, 4));
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!state.escaped && !shotParam) state.elapsed += dt;
  tickPuzzles(dt);
  drawRoom(ctx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
