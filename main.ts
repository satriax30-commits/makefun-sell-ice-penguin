// Sell Ice to a Penguin in One Line — make.fun entry.
// Deterministic: writes one fixed line to /output/entry.txt.
// No clock, no randomness, no network, stdlib only (Node 22).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Pip, this isn't the ice under your feet — it's batch 47 of mango-chilli glacier cubes, pressed at dawn on the Ross Shelf, and since you ate the free sample, your krill tab is 12 fish already.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
