import Phaser from "phaser";
import { useEffect, useRef } from "react";
import { FruitSlashScene } from "./scenes/FruitSlashScene";
import { PlaceholderScene } from "./scenes/PlaceholderScene";
import { TargetRushScene } from "./scenes/TargetRushScene";
import type { SceneKey, ScenePlayer, SceneScore } from "./types";

const SCENES = { Placeholder: PlaceholderScene, FruitSlash: FruitSlashScene, TargetRush: TargetRushScene };

type Props = {
  players: ScenePlayer[];
  scene?: SceneKey;
  durationMs?: number;
  onRoundEnd?: (scores: SceneScore[]) => void;
};

export default function PhaserGame({ players, scene = "Placeholder", durationMs = 60_000, onRoundEnd }: Props) {
  const parent = useRef<HTMLDivElement>(null);
  const game = useRef<Phaser.Game | null>(null);

  // The first scene in the list is the one that starts. Changing `scene` rebuilds the game.
  useEffect(() => {
    const first = SCENES[scene];
    game.current = new Phaser.Game({
      type: Phaser.AUTO,
      parent: parent.current!,
      backgroundColor: "#0E111B",
      scale: { mode: Phaser.Scale.RESIZE, width: "100%", height: "100%" },
      scene: [first, ...Object.values(SCENES).filter((s) => s !== first)],
    });
    return () => {
      game.current?.destroy(true); // StrictMode-safe: no duplicate canvases
      game.current = null;
    };
  }, [scene]);

  // React → Phaser: share data through the registry (set before the scene's first frame)
  useEffect(() => {
    game.current?.registry.set("players", players);
    game.current?.registry.set("round", { durationMs, onRoundEnd });
  }, [players, durationMs, onRoundEnd, scene]);

  return <div ref={parent} className="h-full w-full" />;
}