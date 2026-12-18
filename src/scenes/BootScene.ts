import Phaser from "phaser";
import { t } from "../services/i18n";
import { SOUNDS } from "../services/sounds";

/**
 * Loads shared resources (all SFX up front — they are tiny) and hands
 * over to the menu. Real sprite preloading lands with art assets (M5).
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super("Boot");
  }

  preload(): void {
    this.add
      .text(this.scale.width / 2, this.scale.height / 2, t("boot.loading"), {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#8888aa",
      })
      .setOrigin(0.5);

    for (const [key, url] of Object.entries(SOUNDS)) {
      this.load.audio(key, url);
    }
  }

  create(): void {
    this.scene.start("Menu");
  }
}
