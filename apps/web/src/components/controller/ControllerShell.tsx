import type { ReactNode } from "react";
import wiiwoohIconUrl from "../../../../../design/logo/prakhar81980/icon-circle.svg";

export interface ControllerShellProps {
  title: string;
  stepLabel: string;
  tagline?: boolean;
  children: ReactNode;
}

export function WiiwoohLogoMark({ size = "sm" }: { size?: "sm" | "md" }) {
  const dim = size === "md" ? "h-8 w-8" : "h-6 w-6";
  return (
    <img
      src={wiiwoohIconUrl}
      alt="wiiwooh"
      className={`${dim} shrink-0 rounded-full`}
      draggable={false}
    />
  );
}

export function WiiwoohTagline({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-sans text-xs sm:text-[13px] font-semibold tracking-wide text-[#7D859E] ${className}`}
    >
      <span>
        Swing<span className="text-[#10CCA9]">.</span>
      </span>
      <span>
        Tilt<span className="text-[#10CCA9]">.</span>
      </span>
      <span>
        Play<span className="text-[#10CCA9]">.</span>
      </span>
    </span>
  );
}

function GripRail() {
  return (
    <div
      className="hidden sm:flex w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-[#0D1117]/80 py-3"
      aria-hidden="true"
    >
      {Array.from({ length: 10 }).map((_, idx) => (
        <span key={idx} className="h-0.5 w-2 rounded-full bg-white/15" />
      ))}
    </div>
  );
}

export function ControllerShell({
  title,
  stepLabel,
  tagline = true,
  children,
}: ControllerShellProps) {
  return (
    <div className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#0D1117] p-2 sm:p-3 text-ink select-none">
      <div className="flex h-full max-h-[374px] w-full max-w-[828px] flex-col rounded-2xl border border-[#232842] bg-[#121526] px-3.5 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
        <header className="mb-2.5 flex shrink-0 items-center justify-between gap-3 px-2">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <div className="flex shrink-0 items-center gap-2">
              <WiiwoohLogoMark />
              <span className="font-sans text-sm sm:text-base font-bold tracking-tight text-ink">
                wiiwooh
              </span>
            </div>
            <h1 className="truncate font-sans text-sm sm:text-base font-bold uppercase tracking-wide text-ink">
              {title}
            </h1>
            {tagline && <WiiwoohTagline className="hidden sm:inline-flex shrink-0" />}
          </div>
          <span className="shrink-0 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#7D859E]">
            {stepLabel}
          </span>
        </header>

        <div className="flex min-h-0 flex-1 items-stretch gap-2">
          <GripRail />
          <main className="flex min-h-0 flex-1 flex-col rounded-xl border border-[#232842] bg-[#0D1117]/90 px-3.5 py-3 sm:px-5 sm:py-3.5">
            {children}
          </main>
          <GripRail />
        </div>
      </div>
    </div>
  );
}
