import React from 'react';
import { RotateCcw, Cloud, CloudOff, Lightbulb, Smartphone, Radio } from 'lucide-react';
import { useSimulation } from '../../simulation/engine/simulationContext';
import { Esp32Device } from '../../components/device/Esp32Device';
import { IPhoneSimulator } from '../../components/iphone/IPhoneSimulator';
import { SignalPathVisualizer } from '../../components/communication/SignalPathVisualizer';
import { EventTimeline } from '../../components/events/EventTimeline';

export const ExperiencePage: React.FC = () => {
  const {
    state,
    toggleDevicePower,
    setLed,
    triggerHaptic,
    pressHardwareButton,
    connectBle,
    disconnectBle,
    reconnectBle,
    togglePhoneLock,
    toggleBackendOnline,
    sendRemoteTestEvent,
    clearEventLog,
    toggleEventLogPause,
    resetSimulation,
  } = useSimulation();

  const statusText = !state.devicePowered
    ? 'DISCONNECTED'
    : state.bleReconnecting
    ? 'RECONNECTING'
    : state.bleConnecting
    ? 'CONNECTING'
    : state.bleConnected
    ? 'CONNECTED'
    : 'DISCONNECTED';

  const statusColor =
    statusText === 'CONNECTED'
      ? 'bg-[#6E987B]/15 text-[#4E755A] border-[#6E987B]/40'
      : statusText === 'CONNECTING' || statusText === 'RECONNECTING'
      ? 'bg-[#C89B55]/15 text-[#9A7130] border-[#C89B55]/40'
      : 'bg-[#BD7470]/15 text-[#9B504C] border-[#BD7470]/40';

  return (
    <div className="min-h-screen bg-[#F5F5F2] pt-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E5DF] pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
              LINKSTATE / LIVE EXPERIENCE
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#202521] sm:text-3xl">
              Interactive Hardware &amp; iOS Prototype
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${statusColor}`}>
              BLE: {statusText}
            </span>
            <button
              type="button"
              onClick={() => resetSimulation(false)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E5DF] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-medium text-[#202521] transition-colors hover:bg-[#ECEDE8]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Experience
            </button>
          </div>
        </div>

        {/* Main 3-Column Interactive Environment */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Hardware Device */}
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#737A75]">
                01 / HARDWARE PROTOTYPE
              </span>
              <span className="font-mono text-[10px] text-[#9A9F99]">Click button or power</span>
            </div>
            <Esp32Device
              powered={state.devicePowered}
              ledActive={state.ledActive}
              motorActive={state.motorActive}
              bleConnected={state.bleConnected}
              onTogglePower={toggleDevicePower}
              onButtonPress={pressHardwareButton}
            />
          </div>

          {/* Center: Signal Path + Remote Backend Simulator */}
          <div className="space-y-6 lg:col-span-4">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#737A75]">
                  02 / COMMUNICATION PATH
                </span>
                <span className="font-mono text-[10px] text-[#9A9F99]">SIMULATED</span>
              </div>
              <SignalPathVisualizer state={state} />
            </div>

            {/* Remote Backend Simulator */}
            <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-5">
              <div className="flex items-center justify-between border-b border-[#E2E5DF] pb-3">
                <div className="flex items-center gap-2">
                  {state.backendOnline ? (
                    <Cloud className="h-4 w-4 text-[#6E987B]" />
                  ) : (
                    <CloudOff className="h-4 w-4 text-[#BD7470]" />
                  )}
                  <span className="font-display text-sm font-bold text-[#202521]">
                    REMOTE BACKEND
                  </span>
                </div>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    state.backendOnline
                      ? 'bg-[#6E987B]/15 text-[#4E755A]'
                      : 'bg-[#BD7470]/15 text-[#9B504C]'
                  }`}
                >
                  {state.backendOnline ? 'ONLINE · SIMULATED' : 'OFFLINE'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLed(true, 'backend')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E5DF] bg-[#F5F5F2] px-3 py-2 font-mono text-[11px] font-medium text-[#202521] hover:bg-[#ECEDE8]"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-[#D9A44F]" />
                  Remote LED ON
                </button>
                <button
                  type="button"
                  onClick={() => setLed(false, 'backend')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E5DF] bg-[#F5F5F2] px-3 py-2 font-mono text-[11px] font-medium text-[#202521] hover:bg-[#ECEDE8]"
                >
                  Remote LED OFF
                </button>
                <button
                  type="button"
                  onClick={() => triggerHaptic('backend')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E5DF] bg-[#F5F5F2] px-3 py-2 font-mono text-[11px] font-medium text-[#202521] hover:bg-[#ECEDE8]"
                >
                  <Smartphone className="h-3.5 w-3.5 text-[#D9A44F]" />
                  Remote Vibrate
                </button>
                <button
                  type="button"
                  onClick={sendRemoteTestEvent}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E5DF] bg-[#F5F5F2] px-3 py-2 font-mono text-[11px] font-medium text-[#202521] hover:bg-[#ECEDE8]"
                >
                  <Radio className="h-3.5 w-3.5 text-[#6E987B]" />
                  Send Test Event
                </button>
              </div>

              <button
                type="button"
                onClick={toggleBackendOnline}
                className={`mt-3 w-full rounded-lg border py-2 font-mono text-[11px] font-semibold transition-colors ${
                  state.backendOnline
                    ? 'border-[#BD7470]/40 bg-[#BD7470]/10 text-[#9B504C] hover:bg-[#BD7470]/20'
                    : 'border-[#6E987B]/40 bg-[#6E987B]/15 text-[#4E755A] hover:bg-[#6E987B]/25'
                }`}
              >
                {state.backendOnline ? 'Simulate Backend Offline' : 'Restore Backend Connection'}
              </button>
            </div>
          </div>

          {/* Right: iPhone Simulator */}
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#737A75]">
                03 / iPHONE SIMULATOR
              </span>
              <span className="font-mono text-[10px] text-[#9A9F99]">
                {state.phoneLocked ? 'Locked' : 'Active'}
              </span>
            </div>
            <IPhoneSimulator
              state={state}
              onToggleLed={(active) => setLed(active, 'iphone')}
              onVibrate={() => triggerHaptic('iphone')}
              onConnect={connectBle}
              onDisconnect={disconnectBle}
              onReconnect={reconnectBle}
              onToggleLock={togglePhoneLock}
            />
          </div>
        </div>

        {/* Event Activity Timeline */}
        <div className="mt-10">
          <EventTimeline
            events={state.eventHistory}
            paused={state.eventLogPaused}
            onTogglePause={toggleEventLogPause}
            onClear={clearEventLog}
          />
        </div>
      </div>
    </div>
  );
};
