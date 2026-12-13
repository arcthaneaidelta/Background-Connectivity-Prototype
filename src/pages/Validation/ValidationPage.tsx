import React from 'react';
import { Download } from 'lucide-react';
import { useSimulation } from '../../simulation/engine/simulationContext';

const TEST_MATRIX = [
  { scenario: 'Foreground BLE control', expected: 'Commands reach device', status: 'Proposed' },
  { scenario: 'Foreground button event', expected: 'Event reaches app', status: 'Proposed' },
  { scenario: 'Background BLE event', expected: 'Evaluate supported handling', status: 'Requires device test' },
  { scenario: 'Locked-phone remote event', expected: 'Evaluate delivery chain', status: 'Requires device test' },
  { scenario: 'Suspended app event', expected: 'Evaluate lifecycle behavior', status: 'Requires device test' },
  { scenario: 'Force-quit', expected: 'Document platform restriction', status: 'Platform limitation' },
  { scenario: 'Extended idle', expected: 'Measure delivery reliability', status: 'Requires device test' },
  { scenario: 'BLE disconnect', expected: 'Detect connection loss', status: 'Proposed' },
  { scenario: 'BLE reconnect', expected: 'Evaluate recovery', status: 'Requires device test' },
  { scenario: 'Backend offline', expected: 'Handle unavailable service', status: 'Proposed' },
];

export const ValidationPage: React.FC = () => {
  const { state } = useSimulation();

  const handleDownloadReport = () => {
    const lines = [
      'LINKSTATE — INTERACTIVE DEMONSTRATION TEST REPORT',
      '===================================================',
      'NOTICE: INTERACTIVE DEMONSTRATION — NOT A PHYSICAL HARDWARE TEST REPORT.',
      '',
      `Generated: ${new Date().toISOString()}`,
      'Project: LINKSTATE (ESP32-C3 + Native Swift iOS + Remote Backend)',
      'Scope: Frontend-only connectivity & lifecycle simulation',
      '',
      '--- TEST MATRIX ---',
      ...TEST_MATRIX.map((r) => `- ${r.scenario}: ${r.expected} [${r.status}]`),
      '',
      '--- SIMULATED LAB TEST HISTORY ---',
      ...(state.testHistory.length > 0
        ? state.testHistory.map(
            (t) =>
              `- ${t.id} | ${t.timestamp} | ${t.lifecycleState.toUpperCase()} | ${t.direction} | ${t.status} (${t.stagesCompleted}/${t.totalStages} stages)`
          )
        : ['No laboratory tests executed in this session yet.']),
      '',
      '--- KNOWN LIMITATIONS ---',
      '- Force-quit iOS apps cannot be reliably relaunched by silent push or BLE.',
      '- Physical latency, RF interference, and iOS battery throttling require real hardware.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'linkstate-demo-validation-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F2] pt-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E5DF] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
              VALIDATION REPORT
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
              Evidence before assumptions.
            </h1>
          </div>

          <button
            type="button"
            onClick={handleDownloadReport}
            className="inline-flex items-center gap-2 rounded-md bg-[#222925] px-5 py-2.5 font-mono text-xs font-semibold text-[#F5F5F2] transition-colors hover:bg-[#323C36]"
          >
            <Download className="h-4 w-4 text-[#D9A44F]" />
            DOWNLOAD DEMO TEST REPORT
          </button>
        </div>

        {/* Test Matrix */}
        <div className="mt-8 rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#202521]">Proposed Test Matrix</h2>
            <span className="font-mono text-[10px] text-[#9A9F99]">
              NO FABRICATED HARDWARE RESULTS
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E5DF] font-mono text-[11px] text-[#737A75]">
                  <th className="py-3 pr-4">Test scenario</th>
                  <th className="py-3 pr-4">Expected behavior</th>
                  <th className="py-3">Validation status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5DF]/70">
                {TEST_MATRIX.map((row) => (
                  <tr key={row.scenario}>
                    <td className="py-3 pr-4 font-medium text-[#202521]">{row.scenario}</td>
                    <td className="py-3 pr-4 text-[#737A75]">{row.expected}</td>
                    <td className="py-3">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                          row.status === 'Platform limitation'
                            ? 'bg-[#BD7470]/15 text-[#9B504C]'
                            : row.status === 'Requires device test'
                            ? 'bg-[#C89B55]/15 text-[#9A7130]'
                            : 'bg-[#ECEDE8] text-[#737A75]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reliability Report Sections */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: 'Test environment', value: 'Browser simulation (pending physical bench)' },
            { label: 'Hardware configuration', value: 'Seeed Studio XIAO ESP32-C3 + DRV2605L' },
            { label: 'iPhone / iOS version', value: 'Pending physical iPhone validation' },
            { label: 'BLE connection behavior', value: 'Simulated GATT 5.0' },
            { label: 'Delivery latency', value: 'Not measured (UI animation timing only)' },
            { label: 'Known limitations', value: 'iOS Force-Quit & best-effort silent push' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#737A75]">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#202521]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
