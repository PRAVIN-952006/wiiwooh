import { useEffect, useRef, useState, useCallback } from "react";
import PhaserGame from "../games/PhaserGame";
import type { SceneKey, ScenePlayer, SceneScore } from "../games/types";
import { inputAdapter } from "../games/systems/InputAdapter";

const PLAYERS: ScenePlayer[] = [
  { id: "p1", name: "P1", color: "#7C8CFF" },
  { id: "p2", name: "P2", color: "#F2A65A" },
  { id: "p3", name: "P3", color: "#5AD1A8" },
  { id: "p4", name: "P4", color: "#E86A8E" },
];

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

const SCENE_KEYS: Record<string, SceneKey> = { p: "Placeholder", f: "FruitSlash", t: "TargetRush" };

export default function DevMockPage() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const ptr = useRef({ x: 0, y: 0 });
  const swingAngle = useRef(0);
  const seqs = useRef(new Map<string, number>());

  const activeId = () => PLAYERS[activeRef.current].id;
  const nextSeq = (id: string) => {
    const n = (seqs.current.get(id) ?? 0) + 1;
    seqs.current.set(id, n);
    return n;
  };
  const [scene, setScene] = useState<SceneKey>("Placeholder");
  const [result, setResult] = useState("");
  const onRoundEnd = useCallback((s: SceneScore[]) => setResult(JSON.stringify(s)), []);
  useEffect(() => {
    inputAdapter.reset();

    // Like a phone: send the pointer ~30 times a second, even when still
    const tick = setInterval(() => inputAdapter.pushPointer({ playerId: activeId(), ...ptr.current }), 33);

    const onKey = (e: KeyboardEvent) => {
      const next = SCENE_KEYS[e.key.toLowerCase()];
      if (next) {
      setScene(next);
      setResult("");
      } else if (e.key >= "1" && e.key <= "4") {
      
        activeRef.current = Number(e.key) - 1;
        setActive(activeRef.current);
      } else if (e.code === "Space") {
        e.preventDefault();
        const id = activeId();
        inputAdapter.pushAction({ playerId: id, kind: "swing", seq: nextSeq(id), angle: swingAngle.current, strength: 0.8 });
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      clearInterval(tick);
      removeEventListener("keydown", onKey);
    };
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    ptr.current = {
      x: clamp(((e.clientX - r.left) / r.width) * 2 - 1),
      y: clamp(((e.clientY - r.top) / r.height) * 2 - 1),
    };
    if (Math.hypot(e.movementX, e.movementY) > 2) swingAngle.current = Math.atan2(e.movementY, e.movementX);
  };

  const onFire = () => {
    const id = activeId();
    inputAdapter.pushAction({ playerId: id, kind: "fire", seq: nextSeq(id), ...ptr.current });
  };

  return (
    <div className="relative h-screen w-screen cursor-none" onPointerMove={onMove} onPointerDown={onFire}>
      <PhaserGame players={PLAYERS} scene= {scene} durationMs= {10_000} onRoundEnd= {onRoundEnd} />
      <div className="pointer-events-none absolute left-6 top-6 rounded-xl bg-surface/90 px-4 py-3 text-sm text-muted">
        <span className="font-pixel text-xs text-ink">MOCK</span> · controlling{" "}
        <div className="mt-1">P / F / T = Placeholder / Fruit Slash / Target Rush · scene: {scene}</div>
        {result && <div className="mt-1">round ended: {result}</div>}
        <b style={{ color: PLAYERS[active].color }}>{PLAYERS[active].name}</b>
        <div className="mt-1">mouse = aim · click = fire · space = swing · 1–4 = switch player</div>
      </div>
    </div>
  );
}
