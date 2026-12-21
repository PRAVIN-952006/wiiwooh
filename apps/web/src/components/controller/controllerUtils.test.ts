import { describe, expect, it } from "vitest";
import {
  clampDeadZone,
  clampSensitivity,
  DEFAULT_CONTROLLER_SETTINGS,
  formatDeadZone,
  formatRetryBadge,
  formatRoomCodeSpaced,
  formatSensitivity,
  getPlayerInitial,
  getPlayerSlot,
} from "./controllerUtils";

describe("controller screen utilities", () => {
  it("resolves player slot metadata for each player color", () => {
    expect(getPlayerSlot("sky")).toMatchObject({
      index: 0,
      code: "PLAYER 01",
      shortLabel: "P1",
      hex: "#38BDF8",
    });
    expect(getPlayerSlot("orange").code).toBe("PLAYER 02");
    expect(getPlayerSlot("green").code).toBe("PLAYER 03");
    expect(getPlayerSlot("pink").code).toBe("PLAYER 04");
  });

  it("extracts uppercase player initial with fallback", () => {
    expect(getPlayerInitial("Maya")).toBe("M");
    expect(getPlayerInitial("  alex ")).toBe("A");
    expect(getPlayerInitial("   ")).toBe("P");
  });

  it("clamps and formats sensitivity values", () => {
    expect(clampSensitivity(0.1)).toBe(0.5);
    expect(clampSensitivity(3.5)).toBe(2.0);
    expect(clampSensitivity(1.44)).toBe(1.4);
    expect(clampSensitivity(Number.NaN)).toBe(DEFAULT_CONTROLLER_SETTINGS.sensitivity);
    expect(formatSensitivity(1.4)).toBe("1.4×");
  });

  it("clamps and formats dead zone values", () => {
    expect(clampDeadZone(-5)).toBe(0);
    expect(clampDeadZone(99)).toBe(20);
    expect(clampDeadZone(7.6)).toBe(8);
    expect(clampDeadZone(Number.POSITIVE_INFINITY)).toBe(
      DEFAULT_CONTROLLER_SETTINGS.deadZone,
    );
    expect(formatDeadZone(8)).toBe("8°");
  });

  it("formats room codes with spaces and retry badges with zero padding", () => {
    expect(formatRoomCodeSpaced("w7kp")).toBe("W 7 K P");
    expect(formatRoomCodeSpaced("")).toBe("— — — —");
    expect(formatRetryBadge(2, 5)).toBe("RETRY 02 / 05");
    expect(formatRetryBadge(9, 5)).toBe("RETRY 05 / 05");
    expect(formatRetryBadge(0, 5)).toBe("RETRY 01 / 05");
  });
});
