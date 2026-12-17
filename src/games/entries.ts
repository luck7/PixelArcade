/**
 * Pure game catalogue — no Phaser imports (unit-testable in node).
 * games/index.ts wires these entries into the runtime registry.
 */
import type { GameEntry } from "../core/registry";
import type { GameRegistry } from "../core/registry";

export const GAME_ENTRIES: readonly GameEntry[] = [
  { id: "demo", title: "得分挑战", sceneKey: "demo" },
];

/** Register every catalogue entry into `registry` (validates ids/titles). */
export function registerGames(registry: GameRegistry): void {
  for (const entry of GAME_ENTRIES) {
    registry.register(entry);
  }
}
