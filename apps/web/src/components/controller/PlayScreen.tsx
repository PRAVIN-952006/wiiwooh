import { ControllerShell } from "./ControllerShell";
import type { PlayerColor } from "./joinUtils";
import { getPlayerSlot } from "./controllerUtils";
import { PlayerDotBar, SettingsGearButton } from "./controllerShared";

export type PlayScreenProps = {
  playerName: string;
  playerColor: PlayerColor;
  onFire: () => void;
  onRecenter: () => void;
  onOpenSettings?: () => void;
  disabled?: boolean;
};

export function PlayScreen({
  playerName,
  playerColor,
  onFire,
  onRecenter,
  onOpenSettings,
  disabled = false,
}: PlayScreenProps) {
  const slot = getPlayerSlot(playerColor);
  const displayName = playerName.trim() || "Player";

  return (
    <ControllerShell
      hideBrand
      showTagline={false}
      headerCenter={
        <div className="inline-flex max-w-full items-center gap-3 rounded-xl border border-[#232842] bg-[#161B2B] px-2.5 py-1 pr-4">
          <PlayerDotBar activeColor={playerColor} className="px-2.5 py-1" />
          <span
            className="truncate text-sm font-bold text-white sm:text-base"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {displayName}
          </span>
        </div>
      }
      headerRight={
        onOpenSettings ? (
          <SettingsGearButton onClick={onOpenSettings} />
        ) : undefined
      }
      mainClassName="flex min-h-0 flex-1 items-stretch rounded-[16px] border border-[#232842] bg-[#0D1117] p-2 sm:p-2.5"
    >
      <div className="grid h-full w-full grid-cols-[minmax(0,1fr)_52px_minmax(0,1.25fr)] items-stretch gap-2.5 sm:grid-cols-[minmax(0,1fr)_76px_minmax(0,1.2fr)] sm:gap-3.5">
        {/* Left Thumb Bay: Recenter */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-[#232842] bg-[#121526] px-3 py-2.5">
          <div
            aria-hidden="true"
            className="flex w-full max-w-[172px] flex-col gap-1.5 opacity-45"
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <span
                key={idx}
                className="h-0.5 w-full rounded-full bg-[#232842]"
              />
            ))}
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={onRecenter}
            className="flex min-h-14 min-w-[136px] cursor-pointer touch-manipulation select-none items-center justify-center rounded-full border-2 border-[#14D9B5] bg-[#0D1117] px-5 py-2.5 text-sm font-bold tracking-wider text-[#14D9B5] uppercase shadow-[0_0_20px_rgba(20,217,181,0.22)] transition-transform hover:bg-[#14D9B5]/10 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-16 sm:min-w-[152px]"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            Recenter
          </button>

          <div
            aria-hidden="true"
            className="grid grid-cols-6 gap-1.5 opacity-60"
          >
            {Array.from({ length: 18 }).map((_, idx) => (
              <span
                key={idx}
                className="size-1 rounded-full border border-[#2E3554]"
              />
            ))}
          </div>
        </div>

        {/* Center Molded Grip Divider (prevents accidental cross-thumb taps) */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#232842] bg-[#121526] px-2 py-3"
        >
          {Array.from({ length: 10 }).map((_, idx) => (
            <span
              key={idx}
              className="h-0.5 w-full max-w-[34px] rounded-full bg-[#232842]"
            />
          ))}
        </div>

        {/* Right Thumb Bay: Oversized Eyes-Free FIRE Pad */}
        <div className="flex items-center justify-center rounded-2xl border border-[#232842] bg-[#121526] p-2">
          <div className="relative flex size-[180px] items-center justify-center rounded-full border-2 border-[#14D9B5]/80 bg-[#0D1117] p-2 shadow-[0_0_28px_rgba(20,217,181,0.28)] sm:size-[200px]">
            <button
              type="button"
              disabled={disabled}
              onClick={onFire}
              aria-label="Fire"
              style={{
                backgroundColor: slot.hex,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
              }}
              className="flex size-full min-h-12 min-w-12 cursor-pointer touch-manipulation select-none flex-col items-center justify-center gap-1.5 rounded-full border-[3px] border-[#0D1117]/80 text-2xl font-bold tracking-wider text-[#0D1117] uppercase shadow-inner transition-transform hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 sm:text-3xl"
            >
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-[#0D1117]"
              />
              <span>Fire</span>
            </button>
          </div>
        </div>
      </div>
    </ControllerShell>
  );
}
