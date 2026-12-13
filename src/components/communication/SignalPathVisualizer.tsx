import React from 'react';
import { motion } from 'framer-motion';
import type { SimulationState } from '../../simulation/types';

interface SignalPathVisualizerProps {
  state: SimulationState;
}

export const SignalPathVisualizer: React.FC<SignalPathVisualizerProps> = ({ state }) => {
  const bleActive = state.devicePowered && state.bleConnected;
  const blePulses = state.activeSignals.filter(
    (s) => (s.from === 'iphone' && s.to === 'esp32') || (s.from === 'esp32' && s.to === 'iphone')
  );
  const cloudPulses = state.activeSignals.filter(
    (s) => (s.from === 'backend' && s.to === 'iphone') || (s.from === 'iphone' && s.to === 'backend')
  );

  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-5">
      {/* BLE Link */}
      <div className="w-full">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-wider">
          <span className="text-[#737A75]">ESP32-C3 ↔ iPHONE (BLE 5.0)</span>
          <span
            className={
              !state.devicePowered
                ? 'text-[#BD7470]'
                : state.bleReconnecting
                ? 'text-[#C89B55]'
                : bleActive
                ? 'text-[#6E987B]'
                : 'text-[#BD7470]'
            }
          >
            {!state.devicePowered
              ? 'DEVICE OFF'
              : state.bleReconnecting
              ? 'RECONNECTING...'
              : state.bleConnecting
              ? 'CONNECTING...'
              : bleActive
              ? 'ACTIVE LINK'
              : 'DISCONNECTED'}
          </span>
        </div>

        <div className="relative flex h-8 items-center">
          <div
            className={`h-[2px] w-full transition-colors ${
              bleActive
                ? 'bg-[#6E987B]/50'
                : state.bleReconnecting || state.bleConnecting
                ? 'bg-[#C89B55]/50'
                : 'bg-[#E2E5DF]'
            }`}
          />
          {blePulses.map((p) => {
            const toRight = p.from === 'esp32';
            return (
              <motion.div
                key={p.id}
                initial={{ left: toRight ? '0%' : '100%', opacity: 0 }}
                animate={{ left: toRight ? '100%' : '0%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="absolute flex -translate-x-1/2 flex-col items-center"
              >
                <span
                  className={`h-3 w-3 rounded-full ${
                    p.status === 'blocked'
                      ? 'bg-[#BD7470] shadow-[0_0_10px_#BD7470]'
                      : 'bg-[#D9A44F] shadow-[0_0_12px_#D9A44F]'
                  }`}
                />
                <span className="mt-1 whitespace-nowrap rounded bg-[#222925] px-1.5 py-0.5 font-mono text-[9px] text-[#F5F5F2]">
                  {p.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cloud Link */}
      <div className="w-full border-t border-[#E2E5DF] pt-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-wider">
          <span className="text-[#737A75]">iPHONE ↔ REMOTE BACKEND</span>
          <span className={state.backendOnline ? 'text-[#6E987B]' : 'text-[#BD7470]'}>
            {state.backendOnline ? 'ONLINE (SIMULATED)' : 'OFFLINE'}
          </span>
        </div>

        <div className="relative flex h-8 items-center">
          <div
            className={`h-[2px] w-full transition-colors ${
              state.backendOnline ? 'bg-[#7E9886]/40' : 'bg-[#BD7470]/30'
            }`}
          />
          {cloudPulses.map((p) => {
            const toRight = p.from === 'iphone';
            return (
              <motion.div
                key={p.id}
                initial={{ left: toRight ? '0%' : '100%', opacity: 0 }}
                animate={{ left: toRight ? '100%' : '0%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="absolute flex -translate-x-1/2 flex-col items-center"
              >
                <span
                  className={`h-3 w-3 rounded-full ${
                    p.status === 'blocked'
                      ? 'bg-[#BD7470] shadow-[0_0_10px_#BD7470]'
                      : 'bg-[#D9A44F] shadow-[0_0_12px_#D9A44F]'
                  }`}
                />
                <span className="mt-1 whitespace-nowrap rounded bg-[#222925] px-1.5 py-0.5 font-mono text-[9px] text-[#F5F5F2]">
                  {p.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lifecycle summary */}
      <div className="w-full rounded-lg bg-[#F5F5F2] px-3 py-2.5 font-mono text-[10px] text-[#737A75]">
        <div className="flex justify-between">
          <span>iOS LIFECYCLE</span>
          <span className="font-semibold text-[#202521]">
            {state.iosLifecycleState.toUpperCase()}
          </span>
        </div>
        <div className="mt-1 flex justify-between">
          <span>PHONE SCREEN</span>
          <span className="font-semibold text-[#202521]">
            {state.phoneLocked ? 'LOCKED' : 'UNLOCKED'}
          </span>
        </div>
      </div>
    </div>
  );
};
