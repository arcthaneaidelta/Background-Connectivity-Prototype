import React from 'react';
import { Check } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F2] pt-20 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#E2E5DF] pb-6">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
            ENGINEERING APPROACH
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
            Small prototype. Important engineering questions.
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-6">
            <span className="font-mono text-[11px] font-semibold text-[#D9A44F]">MILESTONE 01</span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#202521]">
              Local Bluetooth proof
            </h2>
            <p className="mt-2 text-sm text-[#737A75]">
              Establish reliable bidirectional BLE 5.0 communication between the XIAO ESP32-C3 and
              native Swift iOS application.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#202521]">
              {[
                'Native Swift application & CoreBluetooth manager',
                'ESP32-C3 firmware & BLE GATT service',
                'LED control & DRV2605L haptic motor control',
                'Physical button event reception',
                'Wiring diagram, setup instructions & demo video',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E987B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] p-6">
            <span className="font-mono text-[11px] font-semibold text-[#D9A44F]">MILESTONE 02</span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#202521]">
              Locked-phone connectivity proof
            </h2>
            <p className="mt-2 text-sm text-[#737A75]">
              Validate remote backend event delivery, background lifecycle behavior, and
              reconnection reliability on physical iOS devices.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#202521]">
              {[
                'Remote backend-to-device event delivery',
                'Device-to-backend event forwarding',
                'Background, suspended & force-quit evaluation',
                'Extended idle & Bluetooth reconnection testing',
                'Connectivity test results & limitations report',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E987B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-[#E2E5DF] bg-[#ECEDE8] p-5 text-sm text-[#737A75]">
          Note: Milestone estimates, schedules, and fixed prices are agreed separately and are not
          fabricated in this interactive demonstration.
        </div>
      </div>
    </div>
  );
};
