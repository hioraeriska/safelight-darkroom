// Game state: inventory, the three locks, and how far the chain has run.
const state = {
  startedAt: Date.now(), elapsed: 0, escaped: false, escapeTime: 0,
  inventory: [], selected: null,
  drawerOpen: false, uvOn: false, posterRevealed: false,
  safeOpen: false, keypadEntry: "", keypadFocus: null, // "safe" | "door"
  exposure: 3, printDeveloped: false, printProgress: 0,
  dials: [0, 0, 0], // indexes into SYMBOLS
  locks: { brass: false, symbols: false, final: false },
  message: "The safelight hums. The door has three locks. Dawn is coming.",
  messageAt: Date.now(), hintsUsed: 0, clicks: 0, lastProgressAt: Date.now(),
  hover: null, shake: 0, doorSwing: 0, filmNote: false
};
function hasItem(id) { return state.inventory.some(i => i.id === id); }
function giveItem(id, label, icon) {
  if (!hasItem(id)) state.inventory.push({ id, label, icon });
  sfx.pickup();
}
function say(text) { state.message = text; state.messageAt = Date.now(); }
function progress() { state.lastProgressAt = Date.now(); }
function objectiveIndex() {
  if (state.escaped) return 6;
  if (state.printDeveloped) return state.locks.symbols ? 5 : 4;
  if (state.safeOpen) return 3;
  if (state.posterRevealed) return 2;
  if (hasItem("uv")) return 1;
  return 0;
}
function locksOpenCount() { return (state.locks.brass ? 1 : 0) + (state.locks.symbols ? 1 : 0) + (state.locks.final ? 1 : 0); }
function hintText() {
  const hints = [
    "The desk drawer on the left sticks — pull it twice. Something violet glints inside.",
    "Select the UV torch in your inventory, then click the big poster. Red ink hides violet ink.",
    "The poster numbers, left to right, are the safe code. Click the safe keypad.",
    "The canister says EXPOSE 8. Click the enlarger dial until it reads 8, then the tray.",
    "Your print shows three symbols. Click each door dial to turn it to match.",
    "Use the brass key on the padlock, then the door keypad takes the safe code backwards.",
    "Walk out."
  ];
  return hints[objectiveIndex()];
}
