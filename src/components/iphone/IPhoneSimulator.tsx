import React from 'react';
import { Lock, Unlock, Lightbulb, Smartphone, Wifi, WifiOff, RefreshCw, Bell } from 'lucide-react';
import type { SimulationState } from '../../simulation/types';

interface IPhoneSimulatorProps {
  state: SimulationState;
  onToggleLed: (active: boolean) => void;
  onVibrate: () => void;
  onConnect: () => void;
  onDisconnect: () => void;
  onReconnect: () => void;
  onToggleLock: () => void;
}

export const IPhoneSimulator: React.FC<IPhoneSimulatorProps> = ({
  state,
  onToggleLed,
  onVibrate,
  onConnect,
  onDisconnect,
  onReconnect,
  onToggleLock,
}) => {
  const bleStatusLabel = !state.devicePowered
    ? 'DEVICE OFF'
    : state.bleReconnecting
    ? 'RECONNECTING'
    : state.bleConnecting
    ? 'CONNECTING'
    : state.bleConnected
    ? 'CONNECTED'
    : 'DISCONNECTED';

  const bleStatusColor = !state.devicePowered || !state.bleConnected
    ? 'text-[#BD7470]'
    : state.bleConnecting || state.bleReconnecting
    ? 'text-[#C89B55]'
    : 'text-[#6E987B]';

  const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="mx-auto w-full max-w-[300px] select-none">
      {/* Physical iPhone Frame */}
      <div className="relative rounded-[40px] border-[6px] border-[#222925] bg-[#161A18] p-2.5 shadow-[0_24px_55px_-12px_rgba(34,41,37,0.38)]">
        {/* Screen */}
        <div
          className={`relative flex h-[520px] flex-col justify-between overflow-hidden rounded-[30px] transition-colors duration-300 ${
            state.phoneLocked ? 'bg-[#1A1F1C] text-[#F5F5F2]' : 'bg-[#F5F5F2] text-[#202521]'
          }`}
        >
          {/* Dynamic Island & Status Bar */}
          <div className="flex items-center justify-between px-5 pt-3 pb-1">
            <span className="font-mono text-[10px] font-semibold">{nowTime}</span>
            <div className="h-4 w-20 rounded-full bg-[#111412]" />
            <div className="flex items-center gap-1">
              {state.bleConnected && state.devicePowered ? (
                <Wifi className="h-3 w-3 text-[#6E987B]" />
              ) : (
                <WifiOff className="h-3 w-3 text-[#BD7470]" />
              )}
            </div>
          </div>

          {/* Lock Screen vs Active Swift App */}
          {state.phoneLocked ? (
            <div className="flex flex-1 flex-col items-center justify-between px-5 py-8 text-center">
              <div>
                <Lock className="mx-auto h-5 w-5 text-[#9A9F99]" />
                <div className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F2]">
                  {nowTime}
                </div>
                <p className="mt-1 font-mono text-[10px] tracking-wider text-[#9A9F99]">
                  iOS LIFECYCLE: {state.iosLifecycleState.toUpperCase()}
                </p>
              </div>

              {/* Pending / Lock Screen Notification */}
              <div className="w-full space-y-2">
                {state.pendingEvents.length > 0 ? (
                  <div className="rounded-xl border border-[#3B443E] bg-[#252D28]/90 p-3 text-left">
                    <div className="flex items-center gap-2">
                      <Bell className="h-3.5 w-3.5 text-[#D9A44F]" />
                      <span className="font-mono text-[10px] font-semibold text-[#D9A44F]">
                        LINKSTATE ({state.pendingEvents.length} PENDING)
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#ECEDE8]">
                      {state.pendingEvents[0].detail}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#323A35] bg-[#222925]/70 p-3 text-left">
                    <p className="font-mono text-[10px] text-[#9A9F99]">
                      Screen locked. BLE state: {bleStatusLabel}
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onToggleLock}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5F5F2] px-4 py-2.5 text-xs font-semibold text-[#202521] transition-transform active:scale-[0.98]"
              >
                <Unlock className="h-3.5 w-3.5" />
                UNLOCK PHONE
              </button>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between px-4 py-3">
              {/* App Header */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E2E5DF] pb-2.5">
                  <div>
                    <p className="font-mono text-[9px] tracking-wider text-[#737A75]">
                      NATIVE SWIFT iOS (SIM)
                    </p>
                    <h3 className="font-display text-sm font-bold text-[#202521]">
                      LINKSTATE DEVICE
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleLock}
                    className="inline-flex items-center gap-1 rounded-md border border-[#E2E5DF] bg-[#FFFFFF] px-2 py-1 font-mono text-[10px] font-medium text-[#202521] hover:bg-[#ECEDE8]"
                    title="Lock simulated iPhone"
                  >
                    <Lock className="h-3 w-3" />
                    LOCK
                  </button>
                </div>

                {/* Device Status Card */}
                <div className="mt-3 rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-[#202521]">
                      XIAO-ESP32C3-PROTO
                    </span>
                    <span className={`font-mono text-[10px] font-semibold ${bleStatusColor}`}>
                      {bleStatusLabel}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#737A75]">
                    <span>Power (Simulated)</span>
                    <span className="font-mono">{state.devicePowered ? 'USB 5.0V' : 'OFF'}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[#737A75]">
                    <span>Last Comm</span>
                    <span className="font-mono">{state.lastCommunicationAt ?? '—'}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="mt-3 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleLed(true)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all active:scale-[0.98] ${
                        state.ledActive && state.devicePowered
                          ? 'border-[#D9A44F] bg-[#D9A44F] text-[#202521]'
                          : 'border-[#E2E5DF] bg-[#FFFFFF] text-[#202521] hover:bg-[#ECEDE8]'
                      }`}
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      LED ON
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLed(false)}
                      className="flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E5DF] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#202521] transition-all hover:bg-[#ECEDE8] active:scale-[0.98]"
                    >
                      LED OFF
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onVibrate}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E5DF] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#202521] transition-all hover:bg-[#ECEDE8] active:scale-[0.98]"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-[#D9A44F]" />
                    VIBRATE
                  </button>
                </div>

                {/* Button Event Status */}
                <div className="mt-3 rounded-xl border border-[#E2E5DF] bg-[#ECEDE8]/70 p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#737A75]">
                      Hardware Button Events
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#202521]">
                      {state.buttonPressCount}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-[#737A75]">
                    {state.lastButtonEventAt
                      ? `Last press: ${state.lastButtonEventAt}`
                      : 'Waiting for physical button press...'}
                  </p>
                </div>
              </div>

              {/* BLE Connection Controls */}
              <div className="grid grid-cols-2 gap-2 border-t border-[#E2E5DF] pt-2.5">
                {state.bleConnected ? (
                  <button
                    type="button"
                    onClick={onDisconnect}
                    className="col-span-2 rounded-lg border border-[#BD7470]/40 bg-[#BD7470]/10 py-2 font-mono text-[11px] font-semibold text-[#9B504C] transition-colors hover:bg-[#BD7470]/20"
                  >
                    DISCONNECT BLE
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onConnect}
                      className="rounded-lg bg-[#222925] py-2 font-mono text-[11px] font-semibold text-[#F5F5F2] transition-colors hover:bg-[#323C36]"
                    >
                      CONNECT
                    </button>
                    <button
                      type="button"
                      onClick={onReconnect}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E2E5DF] bg-[#FFFFFF] py-2 font-mono text-[11px] font-semibold text-[#202521] hover:bg-[#ECEDE8]"
                    >
                      <RefreshCw className="h-3 w-3" />
                      RECONNECT
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Home Indicator */}
          <div className="flex justify-center pb-2 pt-1">
            <div className="h-1 w-24 rounded-full bg-[#9A9F99]/50" />
          </div>
        </div>
      </div>
    </div>
  );
};
