import Phaser from "phaser";
import { BASE_HEIGHT, BASE_WIDTH } from "../../core/display";
import { scoreService } from "../../services";
import { InputService } from "../../services/input";
import { createTouchControls, type TouchControls } from "../../ui/touchControls";

const GAME_ID = "demo";
const DURATION_MS = 15_000;

/**
 * M2 placeholder game: tap/space for +1 point within 15 seconds.
 * Exists to exercise the full pipeline — scene flow, InputService,
 * touch controls and score persistence — until M3 ships real games.
 */
export class DemoGameScene extends Phaser.Scene {
  private inputService!: InputService;
  private touchControls: TouchControls | null = null;
  private scoreText!: Phaser.GameObjects.Text;
  private timerText!: Phaser.GameObjects.Text;
  private timerBar!: Phaser.GameObjects.Rectangle;
  private score = 0;
  private timeLeft = DURATION_MS;
  private ended = false;

  constructor() {
    super(GAME_ID);
  }

  create(): void {
    this.ended = false;
    this.score = 0;
    this.timeLeft = DURATION_MS;

    // Simple starfield for pixel ambience.
    for (let i = 0; i < 40; i++) {
      this.add
        .rectangle(
          Phaser.Math.Between(0, BASE_WIDTH - 1),
          Phaser.Math.Between(40, BASE_HEIGHT - 1),
          1,
          1,
          0xffffff,
          Phaser.Math.FloatBetween(0.2, 0.9),
        );
    }

    this.scoreText = this.add.text(16, 10, "得分 0", {
      fontFamily: "monospace",
      fontSize: "12px",
      color: "#ffffff",
    });
    this.timerText = this.add.text(BASE_WIDTH - 16, 10, "15", {
      fontFamily: "monospace",
      fontSize: "12px",
      color: "#6bcb77",
    });
    this.timerText.setOrigin(1, 0);
    this.add.rectangle(16, 30, BASE_WIDTH - 32, 6, 0x333355).setOrigin(0);
    this.timerBar = this.add.rectangle(16, 30, BASE_WIDTH - 32, 6, 0x6bcb77).setOrigin(0);

    this.add
      .text(BASE_WIDTH / 2, BASE_HEIGHT - 96, "得分挑战", {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#8888aa",
      })
      .setOrigin(0.5);
    this.add
      .text(BASE_WIDTH / 2, BASE_HEIGHT - 80, "空格 / 点按 +1 · Esc 结束", {
        fontFamily: "monospace",
        fontSize: "8px",
        color: "#555577",
      })
      .setOrigin(0.5);

    this.inputService = new InputService(this);
    this.inputService.onPress("fire", () => this.addPoint());
    this.inputService.onPress("back", () => this.endGame());
    this.touchControls = createTouchControls(this, this.inputService, ["fire"]);

    // Tap empty space to score (game object taps are handled by controls).
    this.input.on(
      Phaser.Input.Events.POINTER_DOWN,
      (_pointer: Phaser.Input.Pointer, targets: Phaser.GameObjects.GameObject[]) => {
        if (targets.length > 0) return;
        this.addPoint();
      },
    );

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.cleanup());
  }

  update(_time: number, delta: number): void {
    if (this.ended) return;
    this.timeLeft = Math.max(0, this.timeLeft - delta);

    const ratio = this.timeLeft / DURATION_MS;
    this.timerBar.width = Math.round((BASE_WIDTH - 32) * ratio);
    this.timerText.setText(String(Math.ceil(this.timeLeft / 1000)));
    this.timerText.setColor(this.timeLeft <= 3_000 ? "#ff4d4d" : "#6bcb77");

    if (this.timeLeft <= 0) this.endGame();
  }

  private addPoint(): void {
    if (this.ended) return;
    this.score += 1;
    this.scoreText.setText(`得分 ${this.score}`);
    this.tweens.add({
      targets: this.scoreText,
      scale: { from: 1.25, to: 1 },
      duration: 80,
    });
  }

  private endGame(): void {
    if (this.ended) return;
    this.ended = true;
    const result = scoreService.addScore(GAME_ID, this.score);
    this.scene.start("GameOver", {
      sceneKey: GAME_ID,
      gameId: GAME_ID,
      title: "得分挑战",
      score: this.score,
      ...result,
    });
  }

  private cleanup(): void {
    this.inputService.destroy();
    this.touchControls?.destroy();
  }
}
