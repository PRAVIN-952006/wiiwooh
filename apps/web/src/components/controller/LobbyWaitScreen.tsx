import { ControllerShell } from "./ControllerShell";
import type { PlayerColor } from "./joinUtils";
import {
  formatRoomCodeSpaced,
  getPlayerInitial,
  getPlayerSlot,
} from "./controllerUtils";
import { PlayerDotBar, SettingsGearButton } from "./controllerShared";

export type LobbyWaitScreenProps = {
  roomCode: string;
  playerName: string;
  playerColor: PlayerColor;
  motionReady?: boolean;
  onOpenSettings?: () => void;
};

export function LobbyWaitScreen({
  roomCode,
  playerName,
  playerColor,
  motionReady = true,
  onOpenSettings,
}: LobbyWaitScreenProps) {
  const slot = getPlayerSlot(playerColor);
  const displayName = playerName.trim() || "Player";
  const initial = getPlayerInitial(displayName);
  const spacedRoom = formatRoomCodeSpaced(roomCode);

  return (
    <ControllerShell
      title="ROOM LINKED"
      showTagline={false}
      headerRight={
        onOpenSettings ? (
          <SettingsGearButton onClick={onOpenSettings} />
        ) : undefined
      }
    >
      <div className="grid h-full w-full grid-cols-[minmax(160px,0.38fr)_minmax(0,1fr)] items-stretch gap-3.5 sm:gap-5">
        {/* Left Player Identity Card */}
        <div className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#232842] bg-[#121526] px-3 py-3">
          <div className="flex size-20 items-center justify-center rounded-2xl border border-[#232842] bg-[#0D1117] sm:size-24">
            <div
              className="flex size-16 items-center justify-center rounded-full text-2xl font-bold text-[#0D1117] shadow-inner sm:size-[74px] sm:text-3xl"
              style={{
                backgroundColor: slot.hex,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
              }}
              aria-hidden="true"
            >
              {initial}
            </div>
          </div>

          <PlayerDotBar activeColor={playerColor} />

          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{
              color: slot.hex,
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            }}
          >
            {slot.code}
          </span>
        </div>

        {/* Right Room & Waiting Status */}
        <div className="flex min-w-0 flex-col justify-center gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-3 rounded-xl border border-[#232842] bg-[#121526] px-3 py-1.5">
              <span className="text-[11px] font-semibold tracking-widest text-[#7D859E] uppercase">
                Room
              </span>
              <span
                className="text-sm font-bold tracking-widest text-white sm:text-base"
                style={{
                  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                }}
              >
                {spacedRoom}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-[#232842] bg-[#121526] px-3 py-1.5">
              <span
                className={`size-2.5 rounded-full ${
                  motionReady
                    ? "bg-[#14D9B5] shadow-[0_0_8px_rgba(20,217,181,0.7)]"
                    : "bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                }`}
              />
              <span className="text-xs font-bold tracking-wider text-white uppercase">
                {motionReady ? "Motion Ready" : "Motion Standby"}
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <h1
              className="truncate text-3xl font-bold leading-none tracking-tight text-white uppercase sm:text-4xl"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              {displayName}
            </h1>
            <p
              className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-white uppercase sm:text-[22px]"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              You&apos;re in —
              <br />
              Waiting for host
            </p>
          </div>
        </div>
      </div>
    </ControllerShell>
  );
}
