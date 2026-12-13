import React, { useState } from 'react';
import { Power } from 'lucide-react';

interface Esp32DeviceProps {
  powered: boolean;
  ledActive: boolean;
  motorActive: boolean;
  bleConnected: boolean;
  onTogglePower?: () => void;
  onButtonPress?: () => void;
  compact?: boolean;
}

export const Esp32Device: React.FC<Esp32DeviceProps> = ({
  powered,
  ledActive,
  motorActive,
  bleConnected,
  onTogglePower,
  onButtonPress,
  compact = false,
}) => {
  const [btnDepressed, setBtnDepressed] = useState(false);

  const handlePress = () => {
    setBtnDepressed(true);
    onButtonPress?.();
    setTimeout(() => setBtnDepressed(false), 180);
  };

  return (
    <div className={`relative select-none ${motorActive && powered ? 'animate-vibrate' : ''}`}>
      {/* Subtle ambient shadow */}
      <div className="mx-auto flex flex-col items-center">
        {/* Main PCB */}
        <div
          className={`relative rounded-xl border transition-all duration-300 ${
            powered
              ? 'border-[#3A443E] bg-[#222925] shadow-[0_20px_50px_-12px_rgba(34,41,37,0.35)]'
              : 'border-[#4B524D] bg-[#2B312D] opacity-85 shadow-md'
          } ${compact ? 'w-64 p-4' : 'w-full max-w-[320px] p-5'}`}
        >
          {/* Top bar: USB-C + Power */}
          <div className="flex items-center justify-between">
            {/* USB-C Port */}
            <div className="flex items-center gap-2">
              <div className="h-5 w-8 rounded-xs border border-[#5B645E] bg-[#3B423D] shadow-inner" />
              <span className="font-mono text-[9px] tracking-wider text-[#9A9F99]">USB-C 5V</span>
            </div>

            {/* Power switch */}
            {onTogglePower && (
              <button
                type="button"
                onClick={onTogglePower}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-medium transition-all ${
                  powered
                    ? 'border-[#6E987B]/50 bg-[#6E987B]/15 text-[#8FB99C] hover:bg-[#6E987B]/25'
                    : 'border-[#BD7470]/50 bg-[#BD7470]/15 text-[#D89490] hover:bg-[#BD7470]/25'
                }`}
                aria-label={powered ? 'Power off ESP32-C3' : 'Power on ESP32-C3'}
              >
                <Power className="h-3 w-3" />
                {powered ? 'PWR ON' : 'PWR OFF'}
              </button>
            )}
          </div>

          {/* Board silkscreen & pins */}
          <div className="mt-4 grid grid-cols-12 gap-3 rounded-lg border border-[#323B35] bg-[#1B211E] p-3.5">
            {/* Left GPIO pins */}
            <div className="col-span-2 flex flex-col justify-between py-1">
              {['D0', 'D1', 'D2', 'D3', 'SDA', 'SCL'].map((pin) => (
                <div key={pin} className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full border border-[#C89B55]/60 bg-[#2E3631]" />
                  <span className="font-mono text-[8px] text-[#737A75]">{pin}</span>
                </div>
              ))}
            </div>

            {/* Center: ESP32-C3 RF Shield + Amber LED */}
            <div className="col-span-8 flex flex-col items-center justify-between gap-3">
              {/* RF Shield */}
              <div className="relative flex h-20 w-full flex-col items-center justify-center rounded-md border border-[#47524B] bg-gradient-to-b from-[#2F3732] to-[#232A26] p-2">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#ECEDE8]">
                  XIAO ESP32-C3
                </span>
                <span className="mt-0.5 font-mono text-[8px] text-[#9A9F99]">
                  RISC-V · BLE 5.0
                </span>
                {/* Status dot */}
                <div className="mt-2 flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      !powered
                        ? 'bg-[#465049]'
                        : bleConnected
                        ? 'bg-[#6E987B] shadow-[0_0_6px_#6E987B]'
                        : 'bg-[#C89B55]'
                    }`}
                  />
                  <span className="font-mono text-[8px] text-[#9A9F99]">
                    {!powered ? 'OFFLINE' : bleConnected ? 'BLE LINK' : 'ADV'}
                  </span>
                </div>
              </div>

              {/* Amber LED + Momentary Push Button */}
              <div className="flex w-full items-center justify-around gap-2 rounded-md border border-[#2C342F] bg-[#222925] px-2 py-2.5">
                {/* Amber LED */}
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`h-5 w-5 rounded-full border transition-all duration-200 ${
                      powered && ledActive
                        ? 'border-[#F3C87A] bg-[#D9A44F] shadow-[0_0_22px_6px_rgba(217,164,79,0.7)]'
                        : 'border-[#4A534D] bg-[#313934]'
                    }`}
                  />
                  <span className="font-mono text-[8px] tracking-wider text-[#9A9F99]">
                    AMBER LED
                  </span>
                </div>

                {/* Physical Push Button */}
                <div className="flex flex-col items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePress}
                    className={`group relative flex h-8 w-8 items-center justify-center rounded-md border border-[#56605A] bg-[#2F3732] transition-transform focus:outline-none focus:ring-2 focus:ring-[#D9A44F]/60 ${
                      btnDepressed ? 'scale-90 bg-[#1B211E]' : 'hover:border-[#D9A44F]/70'
                    }`}
                    aria-label="Press physical hardware button"
                  >
                    <span
                      className={`h-4 w-4 rounded-full border border-[#737A75] transition-all ${
                        btnDepressed ? 'bg-[#D9A44F]' : 'bg-[#424B45] group-hover:bg-[#525D56]'
                      }`}
                    />
                  </button>
                  <span className="font-mono text-[8px] tracking-wider text-[#9A9F99]">
                    PUSH BTN
                  </span>
                </div>
              </div>
            </div>

            {/* Right GPIO pins */}
            <div className="col-span-2 flex flex-col justify-between py-1">
              {['5V', 'GND', '3V3', 'D10', 'D9', 'D8'].map((pin) => (
                <div key={pin} className="flex items-center justify-end gap-1">
                  <span className="font-mono text-[8px] text-[#737A75]">{pin}</span>
                  <span className="h-2 w-2 rounded-full border border-[#C89B55]/60 bg-[#2E3631]" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom: DRV2605L Haptic Driver + Coin Vibration Motor */}
          <div className="mt-3 flex items-center justify-between rounded-lg border border-[#323B35] bg-[#1E2420] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-xs border border-[#4D5750] bg-[#29302C]">
                <span className="font-mono text-[7px] text-[#9A9F99]">IC</span>
              </div>
              <div>
                <p className="font-mono text-[9px] font-medium text-[#ECEDE8]">DRV2605L</p>
                <p className="font-mono text-[8px] text-[#737A75]">I2C Haptic Driver</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
                  powered && motorActive
                    ? 'border-[#D9A44F] bg-[#D9A44F]/20 shadow-[0_0_12px_rgba(217,164,79,0.5)]'
                    : 'border-[#4D5750] bg-[#2B332E]'
                }`}
              >
                <div
                  className={`h-3 w-3 rounded-full ${
                    powered && motorActive ? 'bg-[#D9A44F]' : 'bg-[#5A655E]'
                  }`}
                />
              </div>
              <span className="font-mono text-[8px] text-[#9A9F99]">
                {powered && motorActive ? 'VIBRATING' : 'COIN MOTOR'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
