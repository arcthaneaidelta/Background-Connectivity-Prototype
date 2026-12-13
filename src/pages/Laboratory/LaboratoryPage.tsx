import React from 'react';
import { Play, Trash2, AlertTriangle, CheckCircle2, Clock, XCircle, ArrowDown } from 'lucide-react';
import { useSimulation } from '../../simulation/engine/simulationContext';
import type {
  LifecycleState,
  CommunicationDirection,
  ExtendedIdleScenario,
  ReconnectScenario,
} from '../../simulation/types';

const LIFECYCLE_OPTIONS: { id: LifecycleState; label: string; note: string }[] = [
  {
    id: 'foreground',
    label: 'FOREGROUND',
    note: 'App active. BLE connection and backend events operate normally.',
  },
  {
    id: 'background',
    label: 'BACKGROUND',
    note: 'Background Bluetooth behavior requires appropriate iOS background modes and CoreBluetooth implementation. Remote event processing is subject to iOS scheduling and delivery limitations.',
  },
  {
    id: 'suspended',
    label: 'SUSPENDED',
    note: 'Delivery depends on iOS lifecycle handling and available wake opportunities.',
  },
  {
    id: 'force_quit',
    label: 'FORCE-QUIT',
    note: 'Force-quit behavior is an explicit platform limitation. Reliable automatic background recovery must not be promised.',
  },
  {
    id: 'extended_idle',
    label: 'EXTENDED IDLE',
    note: 'Phone locked for extended period. Illustrative test scenario for normal, delayed, or missed delivery.',
  },
  {
    id: 'ble_reconnection',
    label: 'BLUETOOTH RECONNECTION',
    note: 'Simulates temporary BLE link loss and CoreBluetooth reconnection behavior.',
  },
];

const DIRECTIONS: { id: CommunicationDirection; label: string }[] = [
  { id: 'backend_to_hardware', label: 'Backend → iPhone → Hardware' },
  { id: 'hardware_to_backend', label: 'Hardware → iPhone → Backend' },
  { id: 'iphone_to_hardware', label: 'iPhone → Hardware' },
  { id: 'hardware_to_iphone', label: 'Hardware → iPhone' },
];

export const LaboratoryPage: React.FC = () => {
  const {
    state,
    setLifecycleState,
    setExtendedIdleScenario,
    setReconnectScenario,
    setCommunicationDirection,
    runConnectivityTest,
    selectHistoricalTest,
    clearTestHistory,
    toggleDevicePower,
    toggleBackendOnline,
    connectBle,
    disconnectBle,
  } = useSimulation();

  const activeLifecycleInfo =
    LIFECYCLE_OPTIONS.find((l) => l.id === state.iosLifecycleState) ?? LIFECYCLE_OPTIONS[0];

  return (
    <div className="min-h-screen bg-[#F5F5F2] pt-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#E2E5DF] pb-6">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
            CONNECTIVITY LABORATORY
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
            Every connection has a different story.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#737A75]">
            Explore how the communication system behaves across different iOS lifecycle conditions
            and connection states.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Controls */}
          <div className="space-y-6 lg:col-span-5">
            {/* Lifecycle Selector */}
            <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-5">
              <h2 className="font-display text-sm font-bold text-[#202521]">
                1. iOS Lifecycle State
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {LIFECYCLE_OPTIONS.map((opt) => {
                  const active = state.iosLifecycleState === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLifecycleState(opt.id)}
                      className={`rounded-lg border px-3 py-2.5 text-left font-mono text-[11px] font-semibold transition-all ${
                        active
                          ? 'border-[#D9A44F] bg-[#222925] text-[#F5F5F2]'
                          : 'border-[#E2E5DF] bg-[#F5F5F2] text-[#202521] hover:bg-[#ECEDE8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div
                className={`mt-4 rounded-lg border p-3 text-xs leading-relaxed ${
                  state.iosLifecycleState === 'force_quit'
                    ? 'border-[#BD7470]/40 bg-[#BD7470]/10 text-[#7A3835]'
                    : 'border-[#E2E5DF] bg-[#F5F5F2] text-[#737A75]'
                }`}
              >
                {state.iosLifecycleState === 'force_quit' && (
                  <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#BD7470]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    EXPLICIT PLATFORM LIMITATION
                  </div>
                )}
                {activeLifecycleInfo.note}
              </div>

              {/* Extended Idle sub-selector */}
              {state.iosLifecycleState === 'extended_idle' && (
                <div className="mt-4 border-t border-[#E2E5DF] pt-3">
                  <p className="font-mono text-[10px] text-[#737A75]">
                    EXTENDED IDLE SCENARIO (ILLUSTRATIVE)
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(['normal', 'delayed', 'missed'] as ExtendedIdleScenario[]).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setExtendedIdleScenario(sc)}
                        className={`rounded-md border py-1.5 font-mono text-[11px] capitalize ${
                          state.extendedIdleScenario === sc
                            ? 'border-[#D9A44F] bg-[#D9A44F]/20 font-semibold text-[#202521]'
                            : 'border-[#E2E5DF] bg-[#FFFFFF] text-[#737A75]'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Reconnect sub-selector */}
              {state.iosLifecycleState === 'ble_reconnection' && (
                <div className="mt-4 border-t border-[#E2E5DF] pt-3">
                  <p className="font-mono text-[10px] text-[#737A75]">
                    RECONNECTION SCENARIO (SIMULATED)
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(['immediate', 'delayed', 'failure'] as ReconnectScenario[]).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setReconnectScenario(sc)}
                        className={`rounded-md border py-1.5 font-mono text-[11px] capitalize ${
                          state.reconnectScenario === sc
                            ? 'border-[#D9A44F] bg-[#D9A44F]/20 font-semibold text-[#202521]'
                            : 'border-[#E2E5DF] bg-[#FFFFFF] text-[#737A75]'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Direction Selector */}
            <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-5">
              <h2 className="font-display text-sm font-bold text-[#202521]">
                2. Communication Direction
              </h2>
              <div className="mt-3 space-y-2">
                {DIRECTIONS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setCommunicationDirection(d.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 font-mono text-xs transition-all ${
                      state.selectedCommunicationDirection === d.id
                        ? 'border-[#D9A44F] bg-[#222925] text-[#F5F5F2]'
                        : 'border-[#E2E5DF] bg-[#F5F5F2] text-[#202521] hover:bg-[#ECEDE8]'
                    }`}
                  >
                    <span>{d.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Component Availability */}
            <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-5">
              <h2 className="font-display text-sm font-bold text-[#202521]">
                3. Simulated Component Availability
              </h2>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={toggleDevicePower}
                  className={`rounded-lg border py-2 font-mono text-[11px] font-semibold ${
                    state.devicePowered
                      ? 'border-[#6E987B]/40 bg-[#6E987B]/15 text-[#4E755A]'
                      : 'border-[#BD7470]/40 bg-[#BD7470]/15 text-[#9B504C]'
                  }`}
                >
                  ESP32: {state.devicePowered ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={state.bleConnected ? disconnectBle : connectBle}
                  className={`rounded-lg border py-2 font-mono text-[11px] font-semibold ${
                    state.bleConnected
                      ? 'border-[#6E987B]/40 bg-[#6E987B]/15 text-[#4E755A]'
                      : 'border-[#BD7470]/40 bg-[#BD7470]/15 text-[#9B504C]'
                  }`}
                >
                  BLE: {state.bleConnected ? 'LINKED' : 'LOST'}
                </button>
                <button
                  type="button"
                  onClick={toggleBackendOnline}
                  className={`rounded-lg border py-2 font-mono text-[11px] font-semibold ${
                    state.backendOnline
                      ? 'border-[#6E987B]/40 bg-[#6E987B]/15 text-[#4E755A]'
                      : 'border-[#BD7470]/40 bg-[#BD7470]/15 text-[#9B504C]'
                  }`}
                >
                  CLOUD: {state.backendOnline ? 'ON' : 'OFF'}
                </button>
              </div>

              <button
                type="button"
                onClick={runConnectivityTest}
                disabled={state.isRunningTest}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9A44F] py-3 font-mono text-xs font-bold tracking-wider text-[#202521] transition-all hover:bg-[#e3b162] active:scale-[0.98] disabled:opacity-60"
              >
                <Play className="h-4 w-4" />
                {state.isRunningTest ? 'EXECUTING TEST...' : 'RUN CONNECTIVITY TEST'}
              </button>
            </div>
          </div>

          {/* Right: Test Execution & Results */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between border-b border-[#E2E5DF] pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-wider text-[#D9A44F]">
                    SIMULATED RESULT
                  </span>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-[#202521]">
                    {state.currentTest
                      ? `Test ${state.currentTest.id} — ${state.currentTest.status}`
                      : 'Ready to execute connectivity test'}
                  </h2>
                </div>
                {state.currentTest && (
                  <span className="font-mono text-xs text-[#737A75]">
                    {state.currentTest.simulatedElapsedMs} ms (sim)
                  </span>
                )}
              </div>

              {state.currentTest ? (
                <div className="mt-5 space-y-5">
                  {/* Stages */}
                  <div className="space-y-2">
                    {state.currentTest.stages.map((stage, idx) => {
                      const Icon =
                        stage.status === 'completed'
                          ? CheckCircle2
                          : stage.status === 'delayed'
                          ? Clock
                          : stage.status === 'failed' || stage.status === 'blocked'
                          ? XCircle
                          : ArrowDown;
                      const color =
                        stage.status === 'completed'
                          ? 'text-[#6E987B]'
                          : stage.status === 'delayed'
                          ? 'text-[#C89B55]'
                          : stage.status === 'failed' || stage.status === 'blocked'
                          ? 'text-[#BD7470]'
                          : 'text-[#9A9F99]';

                      return (
                        <div
                          key={stage.name + idx}
                          className="flex items-center justify-between rounded-lg border border-[#E2E5DF] bg-[#F5F5F2] px-4 py-2.5"
                        >
                          <div className="flex items-center gap-3">
                            <Icon className={`h-4 w-4 ${color}`} />
                            <span className="font-mono text-xs font-semibold text-[#202521]">
                              {stage.name}
                            </span>
                          </div>
                          <span className={`font-mono text-[10px] uppercase ${color}`}>
                            {stage.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <div className="rounded-lg border border-[#E2E5DF] bg-[#ECEDE8]/60 p-4 text-xs leading-relaxed text-[#202521]">
                    <p className="font-mono text-[10px] font-semibold text-[#737A75]">
                      TECHNICAL EXPLANATION
                    </p>
                    <p className="mt-1">{state.currentTest.explanation}</p>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center font-mono text-xs text-[#9A9F99]">
                  Select an iOS lifecycle state and communication direction, then click RUN
                  CONNECTIVITY TEST.
                </div>
              )}
            </div>

            {/* Test History */}
            <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-5">
              <div className="flex items-center justify-between border-b border-[#E2E5DF] pb-3">
                <h3 className="font-display text-sm font-bold text-[#202521]">
                  Test History ({state.testHistory.length})
                </h3>
                {state.testHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={clearTestHistory}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#737A75] hover:text-[#BD7470]"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear History
                  </button>
                )}
              </div>

              <div className="mt-3 max-h-60 space-y-2 overflow-y-auto">
                {state.testHistory.length === 0 ? (
                  <p className="py-4 text-center font-mono text-xs text-[#9A9F99]">
                    No tests recorded yet.
                  </p>
                ) : (
                  state.testHistory.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => selectHistoricalTest(t)}
                      className="flex w-full items-center justify-between rounded-lg border border-[#E2E5DF] bg-[#F5F5F2] px-3.5 py-2.5 text-left font-mono text-xs transition-colors hover:bg-[#ECEDE8]"
                    >
                      <div>
                        <span className="font-semibold text-[#202521]">{t.id}</span>
                        <span className="ml-2 text-[#737A75]">{t.lifecycleState.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={
                            t.status === 'COMPLETED'
                              ? 'text-[#6E987B]'
                              : t.status === 'DELAYED'
                              ? 'text-[#C89B55]'
                              : 'text-[#BD7470]'
                          }
                        >
                          {t.status}
                        </span>
                        <span className="text-[10px] text-[#9A9F99]">{t.timestamp}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
