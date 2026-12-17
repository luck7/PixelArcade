import { describe, it, expect } from "vitest";
import { GameRegistry } from "../../src/core/registry";
import { GAME_ENTRIES, registerGames } from "../../src/games/entries";

describe("game catalogue (entries)", () => {
  it("所有条目能通过注册表校验", () => {
    const registry = new GameRegistry();
    registerGames(registry);
    expect(registry.size).toBe(GAME_ENTRIES.length);
    expect(registry.size).toBeGreaterThan(0);
  });

  it("M2 占位游戏在目录中且字段完整", () => {
    const demo = GAME_ENTRIES.find((entry) => entry.id === "demo");
    expect(demo).toEqual({ id: "demo", title: "得分挑战", sceneKey: "demo" });
  });

  it("id 与 sceneKey 唯一", () => {
    const ids = GAME_ENTRIES.map((entry) => entry.id);
    const sceneKeys = GAME_ENTRIES.map((entry) => entry.sceneKey);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(sceneKeys).size).toBe(sceneKeys.length);
  });
});
