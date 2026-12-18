import Phaser from "phaser";
import { BASE_HEIGHT, BASE_WIDTH } from "../core/display";
import { gameRegistry } from "../games/index";
import { playSfx } from "../services/audio";
import { InputService } from "../services/input";

const ITEM_SPACING = 22;
const FIRST_ITEM_Y = 76;

/**
 * Arcade lobby: lists registered games, keyboard/tap to start (DESIGN.md §4).
 * Adding a game never touches this scene — it iterates the registry.
 */
export class MenuScene extends Phaser.Scene {
  private inputService!: InputService;
  private items: Phaser.GameObjects.Text[] = [];
  private selected = 0;

  constructor() {
    super("Menu");
  }

  create(): void {
    this.items = [];
    this.selected = 0;

    this.add
      .text(BASE_WIDTH / 2, 32, "PixelArcade", {
        fontFamily: "monospace",
        fontSize: "20px",
        color: "#ffffff",
      })
      .setOrigin(0.5);
    this.add
      .text(BASE_WIDTH / 2, 52, "像素街机 · 选择游戏", {
        fontFamily: "monospace",
        fontSize: "8px",
        color: "#8888aa",
      })
      .setOrigin(0.5);

    const entries = gameRegistry.list();
    if (entries.length === 0) {
      this.add
        .text(BASE_WIDTH / 2, FIRST_ITEM_Y + 40, "暂无游戏，请先注册", {
          fontFamily: "monospace",
          fontSize: "10px",
          color: "#666688",
        })
        .setOrigin(0.5);
    }

    entries.forEach((entry, index) => {
      const item = this.add
        .text(BASE_WIDTH / 2, FIRST_ITEM_Y + index * ITEM_SPACING, entry.title, {
          fontFamily: "monospace",
          fontSize: "12px",
          color: "#aaaaaa",
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });
      item.on(Phaser.Input.Events.POINTER_DOWN, () => {
        this.selected = index;
        this.refreshHighlight();
        this.startSelected();
      });
      this.items.push(item);
    });
    this.refreshHighlight();

    this.add
      .text(
        BASE_WIDTH / 2,
        BASE_HEIGHT - 26,
        entries.length > 0 ? "↑↓ 选择 · Enter 开始 · 触屏可点按" : "",
        { fontFamily: "monospace", fontSize: "8px", color: "#555577" },
      )
      .setOrigin(0.5);

    this.inputService = new InputService(this);
    this.inputService.onPress("up", () => this.moveSelection(-1));
    this.inputService.onPress("down", () => this.moveSelection(1));
    this.inputService.onPress("confirm", () => this.startSelected());

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.inputService.destroy();
    });
  }

  private moveSelection(delta: number): void {
    if (this.items.length === 0) return;
    this.selected = (this.selected + delta + this.items.length) % this.items.length;
    this.refreshHighlight();
  }

  private refreshHighlight(): void {
    this.items.forEach((item, index) => {
      item.setColor(index === this.selected ? "#ffd93d" : "#aaaaaa");
    });
  }

  private startSelected(): void {
    const entry = gameRegistry.list()[this.selected];
    if (!entry) return;
    playSfx(this, "select");
    this.scene.start(entry.sceneKey);
  }
}
