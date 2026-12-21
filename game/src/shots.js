// Screenshot states (?shot=1..4): the same room at four beats of the chain,
// so each frame shows the locks, the clue, the keypad/dial and the inventory.
function applyShot(n) {
  state.elapsed = 137; state.startedAt = Date.now() - 137000;
  if (n >= 1) {
    state.drawerOpen = true;
    state.inventory = [
      { id: "uv", label: "UV torch", icon: "🔦" },
      { id: "brass", label: "brass key", icon: "key" },
      { id: "print", label: "the print", icon: "🖼" }
    ];
    state.selected = "uv";
    say("Three locks on the door. The poster knows more than it says.");
  }
  if (n === 2) {
    state.uvOn = true; state.posterRevealed = true;
    state.inventory = [{ id: "uv", label: "UV torch", icon: "🔦" }];
    state.selected = "uv"; state.keypadFocus = null; state.keypadEntry = "";
    say("Under UV the chart confesses: 4 · 1 · 7 · 9.");
  }
  if (n === 3) {
    state.uvOn = true; state.posterRevealed = true; state.safeOpen = true;
    state.exposure = 8; state.printDeveloped = true; state.printProgress = 1;
    state.locks.brass = true;
    state.dials = [0, 2, 1]; // moon, wave, star
    say("The print clears: moon · wave · star. Lock 1 is open.");
  }
  if (n === 4) {
    state.uvOn = true; state.posterRevealed = true; state.safeOpen = true;
    state.exposure = 8; state.printDeveloped = true; state.printProgress = 1;
    state.locks = { brass: true, symbols: true, final: true };
    state.dials = [0, 2, 1];
    state.escaped = true; state.escapeTime = 342; state.elapsed = 342;
    state.doorSwing = 1; state.clicks = 41; state.hintsUsed = 1;
    say("All three locks. The door swings into morning.");
  }
}
