import { PLAYER_COLORS } from "@wiiwooh/shared";
import type { PlayerColor } from "./joinUtils";

export type PlayerSlotMeta = {
  color: PlayerColor;
  index: number;
  code: string;
  shortLabel: string;
  hex: string;
  shape: "circle" | "triangle" | "diamond" | "square";
};

export const PLAYER_SLOT_META: Record<PlayerColor, PlayerSlotMeta> = {
  sky: {
    color: "sky",
    index: 0,
    code: "PLAYER 01",
    shortLabel: "P1",
    hex: "#38BDF8",
    shape: "circle",
  },
  orange: {
    color: "orange",
    index: 1,
    code: "PLAYER 02",
    shortLabel: "P2",
    hex: "#FB923C",
    shape: "triangle",
  },
  green: {
    color: "green",
    index: 2,
    code: "PLAYER 03",
    shortLabel: "P3",
    hex: "#4ADE80",
    shape: "diamond",
  },
  pink: {
    color: "pink",
    index: 3,
    code: "PLAYER 04",
    shortLabel: "P4",
    hex: "#F472B6",
    shape: "square",
  },
};

export const ORDERED_PLAYER_COLORS: readonly PlayerColor[] = (
  ["sky", "orange", "green", "pink"] as const
).filter((c): c is PlayerColor =>
  (PLAYER_COLORS as readonly string[]).includes(c),
);

export const SENSITIVITY_MIN = 0.5;
export const SENSITIVITY_MAX = 2.0;
export const SENSITIVITY_STEP = 0.1;

export const DEAD_ZONE_MIN = 0;
export const DEAD_ZONE_MAX = 20;
export const DEAD_ZONE_STEP = 1;

export type ControllerSettingsValues = {
  sensitivity: number;
  deadZone: number;
  invertX: boolean;
  invertY: boolean;
};

export const DEFAULT_CONTROLLER_SETTINGS: ControllerSettingsValues = {
  sensitivity: 1.0,
  deadZone: 8,
  invertX: false,
  invertY: false,
};

export function getPlayerSlot(color: PlayerColor): PlayerSlotMeta {
  return PLAYER_SLOT_META[color] ?? PLAYER_SLOT_META.sky;
}

export function getPlayerInitial(name: string): string {
  const trimmed = name.trim();
  return trimmed ? trimmed[0].toUpperCase() : "P";
}

export function clampSensitivity(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_CONTROLLER_SETTINGS.sensitivity;
  const clamped = Math.min(SENSITIVITY_MAX, Math.max(SENSITIVITY_MIN, value));
  return Math.round(clamped * 10) / 10;
}

export function clampDeadZone(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_CONTROLLER_SETTINGS.deadZone;
  return Math.round(Math.min(DEAD_ZONE_MAX, Math.max(DEAD_ZONE_MIN, value)));
}

export function formatSensitivity(value: number): string {
  return `${clampSensitivity(value).toFixed(1)}×`;
}

export function formatDeadZone(value: number): string {
  return `${clampDeadZone(value)}°`;
}

export function formatRoomCodeSpaced(roomCode: string): string {
  const clean = roomCode.trim().toUpperCase().replace(/\s+/g, "");
  return clean ? clean.split("").join(" ") : "— — — —";
}

export function formatRetryBadge(attempt: number, maxAttempts: number): string {
  const safeMax = Math.max(1, Math.floor(Number.isFinite(maxAttempts) ? maxAttempts : 5));
  const safeAttempt = Math.min(
    safeMax,
    Math.max(1, Math.floor(Number.isFinite(attempt) ? attempt : 1)),
  );
  return `RETRY ${String(safeAttempt).padStart(2, "0")} / ${String(safeMax).padStart(2, "0")}`;
}
