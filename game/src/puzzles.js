// The chain: drawer → UV torch → poster code → safe → canister → enlarger
// print → symbol dials → brass key → final keypad (the safe code, backwards).
const HOTSPOTS = [
  { id: "drawer", x: 210, y: 458, w: 152, h: 88 },
  { id: "dial", x: 232, y: 312, w: 120, h: 140 },
  { id: "enlarger", x: 80, y: 232, w: 160, h: 224 },
  { id: "poster", x: 350, y: 232, w: 240, h: 176 },
  { id: "tray", x: 408, y: 414, w: 404, h: 96 },
  { id: "safe", x: 790, y: 306, w: 188, h: 252 },
  { id: "padlock", x: 1052, y: 252, w: 136, h: 96 },
  { id: "dials", x: 1040, y: 356, w: 160, h: 76 },
  { id: "doorkeypad", x: 1056, y: 448, w: 128, h: 92 },
  { id: "photos", x: 150, y: 96, w: 850, h: 128 },
  { id: "door", x: 1006, y: 144, w: 228, h: 414 }
];
function hotspotAt(px, py) {
  for (const h of HOTSPOTS) if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h.id;
  return null;
}
function deny(text) { say(text); sfx.denied(); state.shake = 5; }
function openLock(name, text) {
  if (state.locks[name]) return;
  state.locks[name] = true; progress(); sfx.lockThunk();
  say(text + "  (" + locksOpenCount() + " of 3 locks open)");
  if (locksOpenCount() === 3) escapeRoom();
}
function escapeRoom() {
  state.escaped = true; state.escapeTime = state.elapsed;
  sfx.doorCreak(); setTimeout(() => sfx.dawn(), 500);
  say("All three locks. The door swings into morning.");
}
function clickDrawer() {
  if (!state.drawerOpen) {
    state.drawerOpen = true; sfx.drawer(); progress();
    say("The drawer gives. A UV torch, still warm, and a note: “red hides violet.”");
    return;
  }
  if (!hasItem("uv")) {
    giveItem("uv", "UV torch", "🔦"); progress();
    say("UV torch in hand. Select it below, then look at what red light hides.");
  } else say("Dust, a bent paperclip, nothing else.");
}
function clickPoster() {
  if (state.posterRevealed) { say("Violet numbers: 4 · 1 · 7 · 9. The safe is listening."); return; }
  if (state.selected === "uv" || state.uvOn) {
    state.uvOn = true; state.posterRevealed = true; progress(); sfx.develop();
    say("Under UV the chart confesses: 4 · 1 · 7 · 9 — hidden in plain sight all along.");
  } else deny("A chemistry chart. Red ink on red light — it says nothing. Yet.");
}
function clickSafe() {
  if (state.safeOpen) {
    if (!hasItem("brass")) {
      giveItem("brass", "brass key", "key"); progress();
      say("Brass key taken. The canister reads EXPOSE 8 — the enlarger dial remembers numbers.");
    } else say("The safe holds only the canister now: EXPOSE 8.");
    return;
  }
  state.keypadFocus = "safe"; state.keypadEntry = ""; sfx.click();
  say(state.posterRevealed ? "Four numbers. The poster already told you." : "A keypad safe. Four digits, no mercy for guessing.");
}
function submitKeypad() {
  const code = state.keypadEntry, where = state.keypadFocus;
  if (where === "safe" && code === SAFE_CODE) {
    state.safeOpen = true; state.keypadFocus = null; progress(); sfx.safeOpen();
    say("The safe sighs open: a brass key and a film canister marked EXPOSE 8. Click to take the key.");
  } else if (where === "door" && code === SAFE_CODE.split("").reverse().join("")) {
    state.keypadFocus = null;
    openLock("final", "Backwards, like a negative. Lock 3 clicks open.");
  } else {
    deny(where === "door" ? "The final keypad refuses. Think negative: read the first code backwards."
      : "Wrong code. The safe stays smug.");
    state.keypadEntry = "";
  }
}
function keypadPress(k) {
  sfx.keypad();
  if (k === "C") state.keypadEntry = "";
  else if (k === "⌫") state.keypadEntry = state.keypadEntry.slice(0, -1);
  else if (state.keypadEntry.length < 4) state.keypadEntry += k;
  if (state.keypadEntry.length === 4) setTimeout(submitKeypad, 220);
}
function clickDial() {
  state.exposure = (state.exposure + 1) % 11; sfx.dialTick();
  say("Exposure dial clicks to " + state.exposure + (state.safeOpen ? ". The canister said 8." : "."));
}
function clickTray() {
  if (!state.safeOpen) { deny("Developer, stop, fixer — patient chemicals, waiting for a print worth making."); return; }
  if (state.printDeveloped) { say("Your print: moon · wave · star. The door dials want exactly that."); return; }
  if (state.exposure !== EXPOSURE_TARGET) {
    deny("The print comes up blank — exposure " + state.exposure + " is not what the canister asked for.");
    return;
  }
  state.printProgress = 0.001; sfx.develop();
  say("The enlarger burns the negative into paper… watch the tray.");
}
function clickDoorDial(px) {
  const idx = clamp(Math.floor((px - 1040) / 54), 0, 2);
  state.dials[idx] = (state.dials[idx] + 1) % SYMBOLS.length;
  sfx.dialTick();
  const now = state.dials.map(d => SYMBOLS[d]).join(" · ");
  if (state.dials.every((d, i) => SYMBOLS[d] === SYMBOL_ORDER[i])) {
    openLock("symbols", "Moon, wave, star — the print was a key. Lock 2 opens.");
  } else say("Dials read " + now + (state.printDeveloped ? ". Your print said moon · wave · star." : ". No print, no order — yet."));
}
function clickPadlock() {
  if (state.locks.brass) { say("Lock 1 hangs open, brass key still warm."); return; }
  if (hasItem("brass") && state.selected === "brass") {
    openLock("brass", "The brass key turns like it was cut for this minute. Lock 1 opens.");
  } else if (hasItem("brass")) deny("Select the brass key in your inventory, then use it here.");
  else deny("A heavy brass padlock. Its key is somewhere in this room.");
}
function clickDoorKeypad() {
  if (state.locks.final) { say("Lock 3 is open. Two more, or none."); return; }
  state.keypadFocus = "door"; state.keypadEntry = ""; sfx.click();
  say("The final keypad. It wants the first code — read like a negative, backwards.");
}
function handleRoomClick(id, px, py) {
  if (state.escaped) return;
  switch (id) {
    case "drawer": clickDrawer(); break;
    case "poster": clickPoster(); break;
    case "safe": clickSafe(); break;
    case "dial": clickDial(); break;
    case "enlarger": say("The enlarger waits. Its dial sets the exposure; the tray does the rest."); sfx.click(); break;
    case "tray": clickTray(); break;
    case "padlock": clickPadlock(); break;
    case "dials": clickDoorDial(px); break;
    case "doorkeypad": clickDoorKeypad(); break;
    case "photos": say("Seven prints drying: harbour, low tide, roof, gate, chapel, watcher… again."); sfx.click(); break;
    case "door": say("Three locks: brass key, symbol dials, final keypad. Dawn leaks round the frame."); sfx.click(); break;
    default: sfx.click();
  }
}
function tickPuzzles(dt) {
  if (state.printProgress > 0 && !state.printDeveloped) {
    state.printProgress = Math.min(1, state.printProgress + dt / 2.4);
    if (state.printProgress >= 1) {
      state.printDeveloped = true; progress(); sfx.pickup();
      giveItem("print", "the print", "🖼");
      say("The print clears: moon · wave · star — and underneath, this door, open.");
    }
  }
  if (state.escaped && state.doorSwing < 1) state.doorSwing = Math.min(1, state.doorSwing + dt / 1.6);
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 14);
  // a hint only once the room has stalled
  if (!state.escaped && Date.now() - state.lastProgressAt > 75000 && Date.now() - state.messageAt > 20000) {
    say("Hint: " + hintText()); state.lastProgressAt = Date.now();
  }
}
