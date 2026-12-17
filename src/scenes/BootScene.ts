import Phaser from "phaser";

/**
 * Loads shared resources and hands over to the menu.
 * M1: no assets yet — real preloading lands in M2 (ROADMAP).
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super("Boot");
  }

  create(): void {
    this.scene.start("Menu");
  }
}
