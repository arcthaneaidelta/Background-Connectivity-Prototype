import React, { useState } from 'react';
import { Pause, Play, Trash2, Copy, Check } from 'lucide-react';
import type { SimulationEvent, EventSource } from '../../simulation/types';

interface EventTimelineProps {
  events: SimulationEvent[];
  paused: boolean;
  onTogglePause: () => void;
  onClear: () => void;
}

export const EventTimeline: React.FC<EventTimelineProps> = ({
  events,
  paused,
  onTogglePause,
  onClear,
}) => {
  const [filter, setFilter] = useState<'ALL' | EventSource>('ALL');
  const [copied, setCopied] = useState(false);

  const filtered = filter === 'ALL' ? events : events.filter((e) => e.source === filter);

  const handleCopy = async () => {
    const text = filtered
      .map((e) => `[${e.timestamp}] ${e.type} | ${e.source} -> ${e.destination} | ${e.result} | ${e.detail}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF]">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E2E5DF] px-4 py-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-sm font-bold text-[#202521]">Event Activity Timeline</h3>
            <span className="rounded bg-[#ECEDE8] px-2 py-0.5 font-mono text-[10px] text-[#737A75]">
              {filtered.length}
            </span>
          </div>
          <p className="mt-0.5 font-mono text-[10px] text-[#9A9F99]">
            Simulated local event stream — not physical BLE telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'ALL' | EventSource)}
            className="rounded-md border border-[#E2E5DF] bg-[#F5F5F2] px-2.5 py-1.5 font-mono text-[11px] text-[#202521]"
            aria-label="Filter events by source"
          >
            <option value="ALL">All Sources</option>
            <option value="ESP32-C3">ESP32-C3</option>
            <option value="iPhone App">iPhone App</option>
            <option value="Remote Backend">Remote Backend</option>
            <option value="System">System</option>
          </select>

          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex items-center gap-1 rounded-md border border-[#E2E5DF] bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-[11px] text-[#202521] hover:bg-[#ECEDE8]"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? 'Resume' : 'Pause'}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-[#E2E5DF] bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-[11px] text-[#202521] hover:bg-[#ECEDE8]"
          >
            {copied ? <Check className="h-3 w-3 text-[#6E987B]" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>

          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-md border border-[#E2E5DF] bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-[11px] text-[#737A75] hover:bg-[#ECEDE8] hover:text-[#BD7470]"
          >
            <Trash2 className="h-3 w-3" />
            Clear
          </button>
        </div>
      </div>

      <div className="max-h-72 overflow-y-auto divide-y divide-[#E2E5DF]/70">
        {filtered.length === 0 ? (
          <div className="px-4 py-8 text-center font-mono text-xs text-[#9A9F99]">
            No events recorded. Interact with the hardware, iPhone, or backend above.
          </div>
        ) : (
          filtered.map((ev) => {
            const badgeColor =
              ev.result === 'SUCCESS'
                ? 'bg-[#6E987B]/15 text-[#4E755A]'
                : ev.result === 'FAILED' || ev.result === 'BLOCKED'
                ? 'bg-[#BD7470]/15 text-[#9B504C]'
                : 'bg-[#C89B55]/15 text-[#9A7130]';

            return (
              <div
                key={ev.id}
                className="flex flex-col gap-1 px-4 py-2.5 font-mono text-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-[#9A9F99]">{ev.timestamp}</span>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${badgeColor}`}>
                    {ev.result}
                  </span>
                  <span className="font-semibold text-[#202521]">{ev.type}</span>
                  <span className="text-[11px] text-[#737A75]">
                    {ev.source} → {ev.destination}
                  </span>
                </div>
                <span className="text-[11px] text-[#737A75]">{ev.detail}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
