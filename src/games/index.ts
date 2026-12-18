/**
 * Composition root for arcade games (DESIGN.md §4, §9):
 * registering a game = one entry in entries.ts + its scene module. The menu
 * and scene list pick everything up from these exports.
 */
import { GameRegistry } from "../core/registry";
import { registerGames } from "./entries";
import { BrickScene } from "./brick/BrickScene";
import { DodgeScene } from "./dodge/DodgeScene";
import { SnakeScene } from "./snake/SnakeScene";

export const gameRegistry = new GameRegistry();
registerGames(gameRegistry);

/** Phaser scenes of all registered games — spread into GameConfig.scene. */
export const gameScenes = [SnakeScene, BrickScene, DodgeScene];
