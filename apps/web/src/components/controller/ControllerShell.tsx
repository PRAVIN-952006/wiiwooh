import type { ReactNode } from "react";

export interface ControllerShellProps {
  title: string;
  stepLabel: string;
  tagline?: boolean;
  children: ReactNode;
}

export function WiiwoohLogoMark() {
  return (
    <span
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 ring-1 ring-accent/60"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect
          x="7.5"
          y="3.5"
          width="9"
          height="17"
          rx="2.5"
          transform="rotate(14 12 12)"
          stroke="#f2f4f8"
          strokeWidth="1.8"
          fill="#121624"
        />
        <circle cx="12" cy="14.5" r="1.4" fill="#14d9b5" />
        <path
          d="M5 7.5C3.5 9.5 3.5 12.5 5 14.5"
          stroke="#7c8cff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M19 9.5C20.5 11.5 20.5 14.5 19 16.5"
          stroke="#14d9b5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function GripRail() {
  return (
    <div
      className="hidden sm:flex w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-recess/80 py-3"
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
  tagline = false,
  children,
}: ControllerShellProps) {
  return (
    <div className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-bg p-2 sm:p-3 text-ink select-none">
      <div className="flex h-full max-h-[374px] w-full max-w-[828px] flex-col rounded-2xl border border-white/10 bg-surface/90 px-3 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.55)]">
        <header className="mb-2 flex shrink-0 items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <WiiwoohLogoMark />
              <span className="font-sans text-sm font-bold tracking-tight text-ink">
                wiiwooh
              </span>
            </div>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <h1 className="truncate font-sans text-sm sm:text-base font-bold uppercase tracking-wide text-ink">
              {title}
            </h1>
            {tagline && (
              <span className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-muted">
                <span>Swing</span>
                <span className="text-accent">.</span>
                <span>Tilt</span>
                <span className="text-[#14d9b5]">.</span>
                <span>Play</span>
                <span className="text-accent">.</span>
              </span>
            )}
          </div>
          <span className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
            {stepLabel}
          </span>
        </header>

        <div className="flex min-h-0 flex-1 items-stretch gap-2">
          <GripRail />
          <main className="flex min-h-0 flex-1 flex-col rounded-xl border border-white/10 bg-recess/90 px-3.5 py-3 sm:px-5 sm:py-3.5">
            {children}
          </main>
          <GripRail />
        </div>
      </div>
    </div>
  );
}
