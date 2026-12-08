// BTC Tomorrow: Sharpest Price Call Wins
// Writes a one-sentence BTC call for tomorrow to /output/entry.txt.
// The call is built from the live market picture as of 8 Dec 2026, ~21:15 WIB:
// BTC ~$47,650, up ~2% on the day, rebounding off the 5 Dec low near $40,833,
// today's range $46,067-$48,267. No network, no secrets, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Tomorrow BTC pushes to $49,500 as dip-buyers chase the rebound off the December 5 low near $40,833 and a daily close above today's $48,267 high triggers momentum follow-through; the call is dead on an hourly close below $46,500.";

if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(`entry length ${CALL.length} outside the 1-400 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
console.log(`wrote ${CALL.length} chars to /output/entry.txt`);
