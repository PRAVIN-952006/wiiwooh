import type { PlayerColor } from "./joinUtils";
import { getPlayerSlot, ORDERED_PLAYER_COLORS } from "./controllerUtils";

export function PlayerDotBar({
  activeColor,
  className = "",
}: {
  activeColor: PlayerColor;
  className?: string;
}) {
  const activeMeta = getPlayerSlot(activeColor);

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-lg border border-[#232842] bg-[#0D1117] px-3 py-1.5 ${className}`}
      aria-label={`${activeMeta.code} active`}
    >
      {ORDERED_PLAYER_COLORS.map((color) => {
        const isActive = color === activeColor;
        return (
          <span
            key={color}
            className="size-2.5 rounded-full border transition-colors"
            style={
              isActive
                ? {
                    backgroundColor: activeMeta.hex,
                    borderColor: activeMeta.hex,
                    boxShadow: `0 0 8px ${activeMeta.hex}80`,
                  }
                : {
                    backgroundColor: "transparent",
                    borderColor: "#2E3554",
                  }
            }
          />
        );
      })}
    </div>
  );
}

export function SettingsGearButton({
  onClick,
  disabled = false,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Open controller settings"
      className="flex min-h-12 min-w-12 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-[#232842] bg-[#161B2B] text-white shadow-sm transition-colors hover:border-[#7C8CFF] hover:bg-[#1B2236] active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
      </svg>
    </button>
  );
}
