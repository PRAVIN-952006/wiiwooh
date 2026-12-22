import Phaser from "phaser";
import { inputAdapter } from "../systems/InputAdapter";

import type { ScenePlayer } from "../types";
export type { ScenePlayer };
type Flash = { x: number; y: number; color: number; until: number; angle?: number };

export class PlaceholderScene extends Phaser.Scene {
  private g!: Phaser.GameObjects.Graphics;
  private flashes: Flash[] = [];

  constructor() {
    super("Placeholder");
  }

  create() {
    this.g = this.add.graphics();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => (this.flashes = []));
  }

  update(time: number) {
    const { width: W, height: H } = this.scale;
    const players = (this.registry.get("players") ?? []) as ScenePlayer[];
    const toScreen = (x: number, y: number) => ({ x: ((x + 1) / 2) * W, y: ((y + 1) / 2) * H });
    const colorOf = (hex: string) => Phaser.Display.Color.HexStringToColor(hex).color;

    // 1. Handle discrete actions once each
    for (const a of inputAdapter.drainActions()) {
      const p = players.find((pl) => pl.id === a.playerId);
      if (!p) continue;
      if (a.kind === "fire") {
        this.flashes.push({ ...toScreen(a.x, a.y), color: colorOf(p.color), until: time + 250 });
      } else {
        const ptr = inputAdapter.getPointer(a.playerId) ?? { x: 0, y: 0 };
        this.flashes.push({ ...toScreen(ptr.x, ptr.y), color: colorOf(p.color), until: time + 300, angle: a.angle });
      }
    }

    // 2. Redraw everything
    this.g.clear();
    this.flashes = this.flashes.filter((f) => f.until > time);
    for (const f of this.flashes) {
      this.g.lineStyle(4, f.color, 1);
      if (f.angle === undefined) {
        this.g.strokeCircle(f.x, f.y, 30); // fire = ring
      } else {
        const dx = Math.cos(f.angle) * 90, dy = Math.sin(f.angle) * 90;
        this.g.lineBetween(f.x - dx, f.y - dy, f.x + dx, f.y + dy); // swing = slash line
      }
    }

    // 3. One crosshair per player (dimmed when stale)
    for (const p of players) {
      const ptr = inputAdapter.getPointer(p.id);
      if (!ptr) continue;
      const { x, y } = toScreen(ptr.x, ptr.y);
      this.g.lineStyle(3, colorOf(p.color), inputAdapter.isStale(p.id) ? 0.3 : 1);
      this.g.strokeCircle(x, y, 16);
      this.g.lineBetween(x - 24, y, x - 8, y);
      this.g.lineBetween(x + 8, y, x + 24, y);
      this.g.lineBetween(x, y - 24, x, y - 8);
      this.g.lineBetween(x, y + 8, x, y + 24);
    }
  }
}
