import { useState } from "react";
import { JoinScreen } from "../components/controller/JoinScreen";
import { MotionPermissionScreen } from "../components/controller/MotionPermissionScreen";
import { CalibrateScreen } from "../components/controller/CalibrateScreen";
import { RotateOverlay } from "../components/controller/RotateOverlay";
import { LobbyWaitScreen } from "../components/controller/LobbyWaitScreen";
import { PlayScreen } from "../components/controller/PlayScreen";
import { SettingsScreen } from "../components/controller/SettingsScreen";
import { StatusScreen } from "../components/controller/StatusScreen";
import {
  DEFAULT_CONTROLLER_SETTINGS,
  type ControllerSettingsValues,
} from "../components/controller/controllerUtils";

type DevState =
  | "join"
  | "permission-not-asked"
  | "permission-granted"
  | "permission-denied"
  | "permission-unsupported"
  | "permission-unavailable"
  | "calibrate-waiting"
  | "calibrate-success"
  | "rotate"
  | "lobby-wait"
  | "play"
  | "settings"
  | "status-disconnected"
  | "status-reconnecting"
  | "status-kicked";

const STATES: { id: DevState; label: string }[] = [
  { id: "join", label: "Join" },
  { id: "permission-not-asked", label: "Perm: Ask" },
  { id: "permission-granted", label: "Perm: Granted" },
  { id: "permission-denied", label: "Perm: Denied" },
  { id: "permission-unsupported", label: "Perm: Unsup" },
  { id: "permission-unavailable", label: "Perm: Unavail" },
  { id: "calibrate-waiting", label: "Cal: Wait" },
  { id: "calibrate-success", label: "Cal: OK" },
  { id: "rotate", label: "Rotate" },
  { id: "lobby-wait", label: "Lobby" },
  { id: "play", label: "Play" },
  { id: "settings", label: "Settings" },
  { id: "status-disconnected", label: "St: Lost" },
  { id: "status-reconnecting", label: "St: Retry" },
  { id: "status-kicked", label: "St: Kicked" },
];

const VALID_STATE_IDS = new Set<DevState>(STATES.map((s) => s.id));

function getInitialDevState(): DevState {
  if (typeof window === "undefined") return "join";
  const param = new URLSearchParams(window.location.search).get("state");
  if (param && VALID_STATE_IDS.has(param as DevState)) {
    return param as DevState;
  }
  return "join";
}

function shouldHideDevBar(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("hideBar") === "1";
}

export default function DevControllerPage() {
  const [state, setState] = useState<DevState>(getInitialDevState);
  const [returnState, setReturnState] = useState<DevState>("play");
  const [lastEvent, setLastEvent] = useState<string>("none");
  const [fireCount, setFireCount] = useState<number>(0);
  const [settings, setSettings] = useState<ControllerSettingsValues>({
    sensitivity: 1.4,
    deadZone: 8,
    invertX: false,
    invertY: true,
  });

  const hideBar = shouldHideDevBar();
  const [barOpen, setBarOpen] = useState<boolean>(() => !hideBar);
  const activeLabel = STATES.find((item) => item.id === state)?.label ?? state;

  const openSettingsFrom = (source: DevState) => {
    setReturnState(source);
    setState("settings");
    setLastEvent("onOpenSettings()");
  };

  return (
    <div className="relative">
      {state === "join" && (
        <JoinScreen
          initialRoomCode="W7KP"
          takenColors={["orange"]}
          onJoin={(payload) =>
            setLastEvent(
              `onJoin(${payload.roomCode}, ${payload.name}, ${payload.color})`,
            )
          }
        />
      )}

      {state.startsWith("permission-") && (
        <MotionPermissionScreen
          status={
            state.replace("permission-", "") as
              | "not-asked"
              | "granted"
              | "denied"
              | "unsupported"
              | "unavailable"
          }
          onEnableMotion={() => setLastEvent("onEnableMotion()")}
          onRetry={() => setLastEvent("onRetry()")}
          onContinue={() => setLastEvent("onContinue()")}
        />
      )}

      {state === "calibrate-waiting" && (
        <CalibrateScreen
          status="waiting"
          onCalibrate={() => setLastEvent("onCalibrate()")}
        />
      )}

      {state === "calibrate-success" && (
        <CalibrateScreen
          status="success"
          onCalibrate={() => setLastEvent("onCalibrate()")}
          onContinue={() => setLastEvent("onContinue()")}
        />
      )}

      {state === "lobby-wait" && (
        <LobbyWaitScreen
          roomCode="W7KP"
          playerName="Maya"
          playerColor="sky"
          motionReady
          onOpenSettings={() => openSettingsFrom("lobby-wait")}
        />
      )}

      {state === "play" && (
        <PlayScreen
          playerName="Maya"
          playerColor="sky"
          onFire={() => {
            const next = fireCount + 1;
            setFireCount(next);
            setLastEvent(`onFire(#${next})`);
          }}
          onRecenter={() => setLastEvent("onRecenter()")}
          onOpenSettings={() => openSettingsFrom("play")}
        />
      )}

      {state === "settings" && (
        <SettingsScreen
          playerName="Maya"
          playerColor="sky"
          sensitivity={settings.sensitivity}
          deadZone={settings.deadZone}
          invertX={settings.invertX}
          invertY={settings.invertY}
          onSensitivityChange={(val) => {
            setSettings((prev) => ({ ...prev, sensitivity: val }));
            setLastEvent(`onSensitivityChange(${val.toFixed(1)})`);
          }}
          onDeadZoneChange={(val) => {
            setSettings((prev) => ({ ...prev, deadZone: val }));
            setLastEvent(`onDeadZoneChange(${val})`);
          }}
          onInvertXChange={(val) => {
            setSettings((prev) => ({ ...prev, invertX: val }));
            setLastEvent(`onInvertXChange(${String(val)})`);
          }}
          onInvertYChange={(val) => {
            setSettings((prev) => ({ ...prev, invertY: val }));
            setLastEvent(`onInvertYChange(${String(val)})`);
          }}
          onReset={() => {
            setSettings({ ...DEFAULT_CONTROLLER_SETTINGS });
            setLastEvent("onReset()");
          }}
          onDone={() => {
            setLastEvent("onDone()");
            setState(returnState);
          }}
        />
      )}

      {state === "status-disconnected" && (
        <StatusScreen
          status="disconnected"
          roomCode="W7KP"
          onReconnect={() => setLastEvent("onReconnect()")}
          onJoinAnotherRoom={() => setLastEvent("onJoinAnotherRoom()")}
        />
      )}

      {state === "status-reconnecting" && (
        <StatusScreen
          status="reconnecting"
          roomCode="W7KP"
          retryAttempt={2}
          maxRetries={5}
          onJoinAnotherRoom={() => setLastEvent("onJoinAnotherRoom()")}
        />
      )}

      {state === "status-kicked" && (
        <StatusScreen
          status="kicked"
          roomCode="W7KP"
          onJoinAnotherRoom={() => setLastEvent("onJoinAnotherRoom()")}
        />
      )}

      <RotateOverlay forceShow={state === "rotate"} />

      {/* Collapsible Dev State Switcher */}
      {!hideBar && (
        barOpen ? (
          <div className="fixed bottom-1.5 left-1/2 z-[60] flex max-w-[98vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-xl border border-[#232842] bg-[#0a0d14]/90 px-2 py-1 backdrop-blur">
            {STATES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setState(item.id)}
                className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                  state === item.id
                    ? "bg-accent text-white"
                    : "bg-recess text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
            <span className="ml-1 hidden font-mono text-[10px] text-[#14d9b5] md:inline">
              {lastEvent}
            </span>
            <button
              type="button"
              onClick={() => setBarOpen(false)}
              className="rounded-lg border border-[#232842] bg-bg px-2 py-1 font-mono text-[10px] font-bold text-muted transition-colors hover:text-ink"
            >
              Hide
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setBarOpen(true)}
            className="fixed right-2 bottom-1.5 z-[60] rounded-lg border border-[#232842] bg-[#0a0d14]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-ink backdrop-blur transition-colors hover:border-accent"
          >
            Dev: {activeLabel}
          </button>
        )
      )}
    </div>
  );
}
