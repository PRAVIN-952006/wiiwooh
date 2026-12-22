import Phaser from "phaser";
import type { RoundConfig, ScenePlayer, SceneScore } from "../types";

/** Games extend this. Read inputAdapter for input; call endRound() once when the timer ends. */
export abstract class GameScene extends Phaser.Scene {
  private roundEnded = false;

  init() {
    this.roundEnded = false; // if a game overrides init(), call super.init()
  }

  private get round(): RoundConfig | undefined {
    return this.registry.get("round") as RoundConfig | undefined;
  }

  protected get players(): ScenePlayer[] {
    return (this.registry.get("players") ?? []) as ScenePlayer[];
  }

  protected get durationMs(): number {
    return this.round?.durationMs ?? 60_000;
  }

  /** Safe to call more than once; only the first call reaches the host. */
  protected endRound(scores: SceneScore[]): void {
    if (this.roundEnded) return;
    this.roundEnded = true;
    this.round?.onRoundEnd?.(scores);
  }
}