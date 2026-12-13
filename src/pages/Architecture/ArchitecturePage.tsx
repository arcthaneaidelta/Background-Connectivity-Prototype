import React from 'react';
import { Cpu, Smartphone, Cloud, AlertCircle } from 'lucide-react';

const GATT_CHARACTERISTICS = [
  {
    name: 'LED CONTROL',
    uuid: '0x0001 (Proposed Placeholder)',
    props: 'Write / Write Without Response',
    desc: 'Controls the amber indicator LED on the ESP32-C3.',
  },
  {
    name: 'HAPTIC CONTROL',
    uuid: '0x0002 (Proposed Placeholder)',
    props: 'Write',
    desc: 'Triggers DRV2605L I2C haptic driver waveform on the coin motor.',
  },
  {
    name: 'BUTTON EVENTS',
    uuid: '0x0003 (Proposed Placeholder)',
    props: 'Notify',
    desc: 'Emits physical momentary push button press events to iOS.',
  },
  {
    name: 'DEVICE STATUS',
    uuid: '0x0004 (Proposed Placeholder)',
    props: 'Read / Notify',
    desc: 'Reports simulated power, firmware state, and actuator status.',
  },
  {
    name: 'CONNECTION STATE',
    uuid: '0x0005 (Proposed Placeholder)',
    props: 'Read / Notify',
    desc: 'Tracks active BLE session and reconnection state.',
  },
];

export const ArchitecturePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F2] pt-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E2E5DF] pb-6">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
            TECHNICAL ARCHITECTURE
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
            Designed around the communication path.
          </h1>
        </div>

        {/* 3-Layer System Overview */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Cpu,
              layer: 'DEVICE LAYER',
              title: 'Seeed Studio XIAO ESP32-C3',
              items: [
                'BLE 5.0 GATT peripheral',
                'Momentary push button input',
                'Amber LED output',
                'DRV2605L I2C haptic driver',
                'Coin vibration motor activation',
              ],
            },
            {
              icon: Smartphone,
              layer: 'APPLICATION LAYER',
              title: 'Native Swift iOS',
              items: [
                'CoreBluetooth central manager',
                'GATT service & characteristic discovery',
                'Button event notification handling',
                'Background modes & state restoration',
                'APNs & remote backend integration',
              ],
            },
            {
              icon: Cloud,
              layer: 'BACKEND LAYER',
              title: 'Remote Event Infrastructure',
              items: [
                'Remote command generation',
                'Device event ingestion',
                'APNs push delivery coordination',
                'Delivery status & event logging',
              ],
            },
          ].map((col) => {
            const Icon = col.icon;
            return (
              <div key={col.layer} className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-wider text-[#D9A44F]">
                    {col.layer}
                  </span>
                  <Icon className="h-4 w-4 text-[#737A75]" />
                </div>
                <h2 className="mt-3 font-display text-lg font-bold text-[#202521]">{col.title}</h2>
                <ul className="mt-4 space-y-2 text-sm text-[#737A75]">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7E9886]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Proposed BLE GATT Structure */}
        <div className="mt-12 rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-6">
          <div className="flex flex-col justify-between gap-2 border-b border-[#E2E5DF] pb-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] tracking-wider text-[#737A75]">
                PROPOSED GATT PROFILE
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-[#202521]">
                LINKSTATE DEVICE SERVICE
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#9A9F99]">
              Illustrative placeholder UUIDs
            </span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E5DF] font-mono text-[11px] text-[#737A75]">
                  <th className="py-3 pr-4">Characteristic</th>
                  <th className="py-3 pr-4">UUID</th>
                  <th className="py-3 pr-4">Properties</th>
                  <th className="py-3">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5DF]/70">
                {GATT_CHARACTERISTICS.map((c) => (
                  <tr key={c.name}>
                    <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#202521]">
                      {c.name}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#737A75]">{c.uuid}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#D9A44F]">{c.props}</td>
                    <td className="py-3 text-xs text-[#737A75]">{c.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Technical Note */}
        <div className="mt-8 rounded-xl border border-[#C89B55]/40 bg-[#C89B55]/10 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B55]" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#202521]">
                APNs &amp; iOS Background Execution Note
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#737A75]">
                APNs delivery and iOS background execution are not equivalent to a permanently
                running application. Silent notifications are best-effort and may be delayed or
                suppressed. BLE background handling must be designed and tested independently on
                physical iPhones and target iOS versions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
