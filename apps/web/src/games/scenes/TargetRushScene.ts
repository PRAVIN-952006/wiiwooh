import { GameScene } from "./GameScene";

export class TargetRushScene extends GameScene {
  constructor() {
    super("TargetRush");
  }

  create() {
    const { width: W, height: H } = this.scale;
    this.add
      .text(W / 2, H / 2, "Target Rush\n(stub: replace me)", { color: "#ffffff", fontSize: "32px", align: "center" })
      .setOrigin(0.5);

    // Stub: ends after durationMs with zero scores, so the host contract can be tested
    this.time.delayedCall(this.durationMs, () =>
      this.endRound(this.players.map((p) => ({ playerId: p.id, score: 0 }))),
    );
  }
}