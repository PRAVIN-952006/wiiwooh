export type ScenePlayer = { id: string; name: string; color: string };
export type SceneKey = "Placeholder" | "FruitSlash" | "TargetRush";

/** Integer between -100000 and 100000 (matches the shared GameResult schema). */
export type SceneScore = { playerId: string; score: number };

export type RoundConfig = {
  durationMs: number;
  onRoundEnd?: (scores: SceneScore[]) => void;
};