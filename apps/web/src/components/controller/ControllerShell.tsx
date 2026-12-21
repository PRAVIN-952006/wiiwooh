import type { ReactNode } from "react";
import "./controller.css";
import { WiiwoohLogoMark } from "./WiiwoohBrand";

export type ControllerShellProps = {
  title?: string;
  step?: string;
  showTagline?: boolean;
  hideBrand?: boolean;
  headerCenter?: ReactNode;
  headerRight?: ReactNode;
  mainClassName?: string;
  children: ReactNode;
};

export function ControllerShell({
  title,
  step,
  showTagline = true,
  hideBrand = false,
  headerCenter,
  headerRight,
  mainClassName,
  children,
}: ControllerShellProps) {
  return (
    <div
      className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-[#0D1117] p-2 sm:p-2.5"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >
      <div className="relative flex h-full max-h-[364px] w-full max-w-[828px] flex-col rounded-[22px] border border-[#232842] bg-[#121526] p-2.5 shadow-2xl sm:p-3">
        {/* Top Hardware Header */}
        <header className="mb-2 flex min-h-9 shrink-0 items-center justify-between gap-2 px-1.5">
          {hideBrand ? (
            <div className="w-12 shrink-0" aria-hidden="true" />
          ) : (
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex shrink-0 items-center gap-2">
                <WiiwoohLogoMark className="size-6 shrink-0" />
                <span
                  className="text-sm font-bold tracking-tight text-white"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  wiiwooh
                </span>
              </div>
              {title && (
                <span
                  className="truncate text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  {title}
                </span>
              )}
              {showTagline && (
                <span className="hidden text-xs font-medium text-[#7D859E] sm:inline">
                  Swing<span className="text-[#14D9B5]">.</span> Tilt
                  <span className="text-[#14D9B5]">.</span> Play
                  <span className="text-[#14D9B5]">.</span>
                </span>
              )}
            </div>
          )}

          {headerCenter && (
            <div className="flex min-w-0 flex-1 items-center justify-center">
              {headerCenter}
            </div>
          )}

          {headerRight ? (
            <div className="flex shrink-0 items-center">{headerRight}</div>
          ) : step ? (
            <span
              className="shrink-0 text-[11px] font-bold tracking-widest text-[#7D859E]"
              style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
            >
              PLAYER LINK / {step}
            </span>
          ) : (
            <div className="w-12 shrink-0" aria-hidden="true" />
          )}
        </header>

        {/* Main Body with Left/Right Grip Rails */}
        <div className="flex min-h-0 flex-1 items-stretch gap-2">
          <div
            aria-hidden="true"
            className="hidden w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-[#0D1117] py-3 sm:flex"
          >
            {Array.from({ length: 10 }).map((_, idx) => (
              <span key={idx} className="h-0.5 w-2 rounded-full bg-[#232842]" />
            ))}
          </div>

          <main
            className={
              mainClassName ??
              "flex min-h-0 flex-1 items-center rounded-[16px] border border-[#232842] bg-[#0D1117] px-3 py-2.5 sm:px-4 sm:py-3"
            }
          >
            {children}
          </main>

          <div
            aria-hidden="true"
            className="hidden w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-[#0D1117] py-3 sm:flex"
          >
            {Array.from({ length: 10 }).map((_, idx) => (
              <span key={idx} className="h-0.5 w-2 rounded-full bg-[#232842]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
