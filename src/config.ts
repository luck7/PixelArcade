import Phaser from "phaser";
import { BASE_HEIGHT, BASE_WIDTH } from "./core/display";
import { gameScenes } from "./games/index";
import { BootScene } from "./scenes/BootScene";
import { LeaderboardScene } from "./scenes/LeaderboardScene";
import { GameOverScene } from "./scenes/GameOverScene";
import { MenuScene } from "./scenes/MenuScene";
import { SettingsScene } from "./scenes/SettingsScene";

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game-container",
  backgroundColor: "#101018",
  pixelArt: true,
  scale: {
    // NONE: the canvas backing store stays at the native base resolution;
    // services/display.ts sizes its CSS box to an integer multiple.
    mode: Phaser.Scale.NONE,
    width: BASE_WIDTH,
    height: BASE_HEIGHT,
  },
  scene: [BootScene, MenuScene, LeaderboardScene, SettingsScene, GameOverScene, ...gameScenes],
};
