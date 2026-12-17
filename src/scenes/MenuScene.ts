import Phaser from "phaser";
import { BASE_HEIGHT, BASE_WIDTH } from "../config";

const PATTERN_COLORS = [
  0xff4d4d, 0xffd93d, 0x6bcb77, 0x4d96ff,
  0xff9f43, 0x9b59b6, 0x1dd1a1, 0xf368e0,
];

/**
 * M1 placeholder menu: renders a pixel test pattern to verify the
 * pixelArt pipeline (nearest-neighbour scaling + integer zoom).
 */
export class MenuScene extends Phaser.Scene {
  constructor() {
    super("Menu");
  }

  create(): void {
    // Color test blocks (8 × 16px squares) — confirms crisp pixel edges.
    const blockSize = 16;
    const gap = 4;
    const totalWidth = PATTERN_COLORS.length * blockSize + (PATTERN_COLORS.length - 1) * gap;
    const startX = Math.floor((BASE_WIDTH - totalWidth) / 2);

    PATTERN_COLORS.forEach((color, i) => {
      this.add.rectangle(
        startX + i * (blockSize + gap),
        52,
        blockSize,
        blockSize,
        color,
      );
    });

    this.add
      .text(BASE_WIDTH / 2, 92, "PixelArcade", {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    this.add
      .text(BASE_WIDTH / 2, 114, "像素街机 · M1 scaffold OK", {
        fontFamily: "monospace",
        fontSize: "8px",
        color: "#8888aa",
      })
      .setOrigin(0.5);

    this.add
      .text(BASE_WIDTH / 2, BASE_HEIGHT - 16, "v0.1.0-dev", {
        fontFamily: "monospace",
        fontSize: "8px",
        color: "#555577",
      })
      .setOrigin(0.5);
  }
}
