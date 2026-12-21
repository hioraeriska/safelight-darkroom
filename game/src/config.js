// SAFELIGHT — one darkroom, three chained locks, one way out before dawn.
const ROOM_W = 1280, ROOM_H = 720;
const SAFE_CODE = "4179";            // hidden in plain sight on the poster, under UV
const EXPOSURE_TARGET = 8;           // printed on the film canister inside the safe
const SYMBOL_ORDER = ["moon", "wave", "star"]; // appears on the photo you develop
const SYMBOLS = ["moon", "star", "wave", "key", "bell", "eye"];
const DAWN_SECONDS = 600;            // ten minutes until the safelight dies
const PALETTE = {
  wallDark: "#2b1118", wallMid: "#431c26", wallLit: "#5d2733",
  floorDark: "#1c0a10", floorLit: "#38161f",
  red: "#ff3b30", redSoft: "#ff7a5c", amber: "#ffb347", cream: "#ffe8c9",
  paper: "#f4e3c2", ink: "#2a1218", brass: "#d9a441", steel: "#8d99ae",
  teal: "#39d0c4", violet: "#9b7bff", green: "#7ee08a"
};
const OBJECTIVES = [
  "Search the room. Something here sees what the red light hides.",
  "Shine the UV torch on the poster everyone walks past.",
  "Open the safe with the code the poster was hiding.",
  "Set the enlarger exposure from the canister, then develop the print.",
  "Turn the door dials to the symbols on your print.",
  "Brass key, symbol dials, final keypad — open all three locks.",
  "Dawn. You are out."
];
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
