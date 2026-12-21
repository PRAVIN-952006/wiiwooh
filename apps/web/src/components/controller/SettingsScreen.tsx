import { useId } from "react";
import { ControllerShell } from "./ControllerShell";
import type { PlayerColor } from "./joinUtils";
import {
  clampDeadZone,
  clampSensitivity,
  DEAD_ZONE_MAX,
  DEAD_ZONE_MIN,
  DEAD_ZONE_STEP,
  formatDeadZone,
  formatSensitivity,
  getPlayerSlot,
  SENSITIVITY_MAX,
  SENSITIVITY_MIN,
  SENSITIVITY_STEP,
} from "./controllerUtils";

export type SettingsScreenProps = {
  playerName: string;
  playerColor?: PlayerColor;
  sensitivity: number;
  deadZone?: number;
  invertX?: boolean;
  invertY?: boolean;
  onSensitivityChange: (value: number) => void;
  onDeadZoneChange?: (value: number) => void;
  onInvertXChange?: (value: boolean) => void;
  onInvertYChange?: (value: boolean) => void;
  onReset?: () => void;
  onDone?: () => void;
};

type SliderRowProps = {
  id: string;
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
};

function TactileSlider({
  id,
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  onChange,
  disabled = false,
}: SliderRowProps) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-xs font-bold tracking-wider text-white uppercase"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
        >
          {label}
        </label>
        <span
          className="text-sm font-bold text-[#14D9B5]"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {valueLabel}
        </span>
      </div>

      <div className="relative flex h-12 items-center">
        {/* Recessed track frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full border border-[#232842] bg-[#121526] px-2"
        >
          <div className="relative top-1/2 h-1 w-full -translate-y-1/2 overflow-hidden rounded-full bg-[#232842]">
            <div
              className="h-full rounded-full bg-[#14D9B5]"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          className="wiiwooh-slider relative z-10 disabled:cursor-not-allowed disabled:opacity-50"
        />

        {/* Tick scale beneath track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2.5 bottom-0.5 flex justify-between"
        >
          {Array.from({ length: 11 }).map((_, idx) => (
            <span key={idx} className="h-1 w-0.5 rounded-full bg-[#7D859E]/55" />
          ))}
        </div>
      </div>
    </div>
  );
}

function AxisToggleRow({
  label,
  checked,
  onToggle,
  disabled = false,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-[#232842] bg-[#121526] px-3 py-1">
      <span
        className="text-xs font-bold tracking-wider text-white uppercase"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        {label}
      </span>

      <div className="flex items-center gap-2.5">
        <span
          className={`w-7 text-right text-[11px] font-bold uppercase ${
            checked ? "text-[#14D9B5]" : "text-[#7D859E]"
          }`}
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {checked ? "ON" : "OFF"}
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={label}
          disabled={disabled}
          onClick={onToggle}
          className="relative flex min-h-12 min-w-[66px] cursor-pointer touch-manipulation items-center rounded-xl border border-[#232842] bg-[#0D1117] px-1.5 transition-colors hover:border-[#14D9B5]/60 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span
            aria-hidden="true"
            className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold tracking-tighter text-[#0D1117] transition-transform ${
              checked
                ? "translate-x-6 bg-[#14D9B5] shadow-[0_0_10px_rgba(20,217,181,0.45)]"
                : "translate-x-0 bg-[#7D859E]"
            }`}
            style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
          >
            |||
          </span>
        </button>
      </div>
    </div>
  );
}

export function SettingsScreen({
  playerName,
  playerColor = "sky",
  sensitivity,
  deadZone = 8,
  invertX = false,
  invertY = false,
  onSensitivityChange,
  onDeadZoneChange,
  onInvertXChange,
  onInvertYChange,
  onReset,
  onDone,
}: SettingsScreenProps) {
  const sensId = useId();
  const deadZoneId = useId();
  const slot = getPlayerSlot(playerColor);
  const safeSensitivity = clampSensitivity(sensitivity);
  const safeDeadZone = clampDeadZone(deadZone);
  const displayName = (playerName.trim() || "Player").toUpperCase();

  return (
    <ControllerShell
      title="CONTROLLER SETTINGS"
      showTagline={false}
      headerRight={
        <span
          className="text-[11px] font-bold tracking-widest text-[#7D859E]"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {slot.code} / {displayName}
        </span>
      }
    >
      <div className="flex h-full w-full flex-col justify-between gap-2">
        {/* Top 2-column control area */}
        <div className="grid min-h-0 flex-1 grid-cols-2 items-center gap-4 sm:gap-5">
          {/* Left: Sensitivity & Dead Zone sliders */}
          <div className="flex flex-col justify-center gap-2 border-r border-[#232842] pr-4 sm:pr-5">
            <TactileSlider
              id={sensId}
              label="Sensitivity"
              valueLabel={formatSensitivity(safeSensitivity)}
              min={SENSITIVITY_MIN}
              max={SENSITIVITY_MAX}
              step={SENSITIVITY_STEP}
              value={safeSensitivity}
              onChange={(val) => onSensitivityChange(clampSensitivity(val))}
            />

            <TactileSlider
              id={deadZoneId}
              label="Dead Zone"
              valueLabel={formatDeadZone(safeDeadZone)}
              min={DEAD_ZONE_MIN}
              max={DEAD_ZONE_MAX}
              step={DEAD_ZONE_STEP}
              value={safeDeadZone}
              disabled={!onDeadZoneChange}
              onChange={(val) => onDeadZoneChange?.(clampDeadZone(val))}
            />
          </div>

          {/* Right: Axis Direction switches */}
          <div className="flex flex-col justify-center gap-2">
            <span
              className="text-[11px] font-bold tracking-widest text-[#7D859E] uppercase"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              Axis Direction
            </span>

            <AxisToggleRow
              label="Invert X"
              checked={invertX}
              disabled={!onInvertXChange}
              onToggle={() => onInvertXChange?.(!invertX)}
            />

            <AxisToggleRow
              label="Invert Y"
              checked={invertY}
              disabled={!onInvertYChange}
              onToggle={() => onInvertYChange?.(!invertY)}
            />
          </div>
        </div>

        {/* Bottom Action Row */}
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#232842] pt-2.5 sm:gap-4">
          <button
            type="button"
            disabled={!onReset}
            onClick={onReset}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="min-h-12 w-full cursor-pointer touch-manipulation rounded-xl border border-[#232842] bg-[#121526] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-[#7D859E]/70 hover:bg-[#161B2B] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            Reset Defaults
          </button>

          <button
            type="button"
            disabled={!onDone}
            onClick={onDone}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="min-h-12 w-full cursor-pointer touch-manipulation rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition-opacity hover:opacity-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            Done
          </button>
        </div>
      </div>
    </ControllerShell>
  );
}
