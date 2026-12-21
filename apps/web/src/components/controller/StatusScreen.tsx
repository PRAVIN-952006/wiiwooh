import { ControllerShell } from "./ControllerShell";
import { formatRetryBadge } from "./controllerUtils";

export type ConnectionStatusVariant = "disconnected" | "reconnecting" | "kicked";

export type StatusScreenProps = {
  status: ConnectionStatusVariant;
  roomCode: string;
  retryAttempt?: number;
  maxRetries?: number;
  onReconnect?: () => void;
  onJoinAnotherRoom: () => void;
};

function StatusIcon({ status }: { status: ConnectionStatusVariant }) {
  if (status === "disconnected") {
    return (
      <div className="flex size-24 items-center justify-center rounded-full border-[3px] border-[#EF4444] bg-[#0D1117] text-[#EF4444] shadow-[0_0_24px_rgba(239,68,68,0.22)] sm:size-28">
        <svg
          viewBox="0 0 24 24"
          className="size-11 sm:size-12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2 2l20 20" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
          <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
          <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
          <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
          <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
        </svg>
      </div>
    );
  }

  if (status === "reconnecting") {
    return (
      <div className="flex size-24 items-center justify-center rounded-full border-[3px] border-[#5B4BFF] bg-[#0D1117] text-[#5B4BFF] shadow-[0_0_24px_rgba(91,75,255,0.28)] sm:size-28">
        <svg
          viewBox="0 0 24 24"
          className="size-11 motion-safe:animate-spin sm:size-12"
          style={{ animationDuration: "2.4s" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex size-24 items-center justify-center rounded-full border-[3px] border-[#EF4444] bg-[#0D1117] text-[#EF4444] shadow-[0_0_24px_rgba(239,68,68,0.22)] sm:size-28">
      <svg
        viewBox="0 0 24 24"
        className="size-11 sm:size-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
      </svg>
    </div>
  );
}

export function StatusScreen({
  status,
  roomCode,
  retryAttempt = 2,
  maxRetries = 5,
  onReconnect,
  onJoinAnotherRoom,
}: StatusScreenProps) {
  const cleanRoom = roomCode.trim().toUpperCase() || "----";

  const copy =
    status === "disconnected"
      ? {
          badge: "ROOM LINK OFF",
          dotClass: "bg-[#EF4444]",
          heading: "CONNECTION LOST",
          description: `Room ${cleanRoom} stopped responding. Check your Wi-Fi before reconnecting.`,
        }
      : status === "reconnecting"
        ? {
            badge: formatRetryBadge(retryAttempt, maxRetries),
            dotClass: "bg-[#7D859E]",
            heading: "RECONNECTING...",
            description: `Keep this screen open while your controller reconnects to ${cleanRoom}.`,
          }
        : {
            badge: "REMOVED BY HOST",
            dotClass: "bg-[#EF4444]",
            heading: "YOU WERE REMOVED",
            description: `The host removed you from ${cleanRoom}. Use a different room code to play again.`,
          };

  return (
    <ControllerShell
      title="CONNECTION STATUS"
      showTagline={false}
      headerRight={
        <span
          className="text-xs font-bold tracking-widest text-white"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          ROOM {cleanRoom}
        </span>
      }
    >
      <div className="grid h-full w-full grid-cols-[minmax(148px,0.34fr)_minmax(0,1fr)] items-stretch gap-4 sm:gap-5">
        {/* Left Icon Bay */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#232842] bg-[#121526] p-3">
          <div className="flex items-center justify-center rounded-full border border-[#232842] bg-[#161B2B] p-2">
            <StatusIcon status={status} />
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-5 gap-1.5 opacity-60"
          >
            {Array.from({ length: 15 }).map((_, idx) => (
              <span
                key={idx}
                className="size-1 rounded-full border border-[#2E3554]"
              />
            ))}
          </div>
        </div>

        {/* Right Details & Actions */}
        <div className="flex min-w-0 flex-col justify-center gap-2.5">
          <span
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#232842] bg-[#121526] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase"
            style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
          >
            <span className={`size-2 rounded-full ${copy.dotClass}`} />
            {copy.badge}
          </span>

          <h1
            className="text-2xl font-bold leading-tight tracking-tight text-white uppercase sm:text-3xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {copy.heading}
          </h1>

          <p className="max-w-lg text-sm leading-snug text-[#7D859E]">
            {copy.description}
          </p>

          <div className="mt-1 flex items-center gap-2.5 sm:gap-3">
            {status === "disconnected" ? (
              <>
                <button
                  type="button"
                  onClick={onReconnect}
                  disabled={!onReconnect}
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                  className="min-h-12 flex-1 cursor-pointer touch-manipulation rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition-opacity hover:opacity-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
                >
                  Reconnect
                </button>
                <button
                  type="button"
                  onClick={onJoinAnotherRoom}
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                  className="min-h-12 flex-1 cursor-pointer touch-manipulation rounded-xl border border-[#232842] bg-[#121526] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-[#7D859E]/70 hover:bg-[#161B2B] active:scale-[0.99] sm:text-sm"
                >
                  Join Another Room
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onJoinAnotherRoom}
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="min-h-12 w-full cursor-pointer touch-manipulation rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition-opacity hover:opacity-95 active:scale-[0.99] sm:text-sm"
              >
                Join Another Room
              </button>
            )}
          </div>
        </div>
      </div>
    </ControllerShell>
  );
}
