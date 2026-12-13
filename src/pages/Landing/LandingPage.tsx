import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Smartphone,
  Cloud,
  ChevronDown,
  ChevronUp,
  Check,
  Radio,
  ShieldAlert,
  Lock,
} from 'lucide-react';
import { Esp32Device } from '../../components/device/Esp32Device';

const LIFECYCLE_EXPLANATIONS = [
  {
    id: 'foreground',
    title: 'Foreground',
    summary: 'App is active on screen. CoreBluetooth and network sockets operate normally.',
    detail:
      'Commands from the iPhone reach the ESP32-C3 immediately, and physical button notifications update the UI in real time.',
  },
  {
    id: 'background',
    title: 'Background',
    summary: 'App is in background with bluetooth-central mode enabled.',
    detail:
      'CoreBluetooth can maintain or restore connections, while remote push/background delivery is subject to iOS scheduling.',
  },
  {
    id: 'suspended',
    title: 'Suspended',
    summary: 'iOS suspends execution to preserve battery; app is not continuously running.',
    detail:
      'Delivery depends on iOS wake opportunities, CoreBluetooth state restoration, and best-effort silent push behavior.',
  },
  {
    id: 'force_quit',
    title: 'Force-quit',
    summary: 'User explicitly terminated the app from the iOS app switcher.',
    detail:
      'Explicit platform limitation: iOS will not automatically relaunch a force-quit app for background BLE or silent push.',
  },
];

const VALIDATION_OBJECTIVES = [
  { title: 'BLE connection and reconnection', tag: 'COREBLUETOOTH' },
  { title: 'Hardware-to-iPhone events', tag: 'GATT NOTIFY' },
  { title: 'iPhone-to-hardware commands', tag: 'GATT WRITE' },
  { title: 'Remote-to-device event delivery', tag: 'APNS / BACKEND' },
  { title: 'Locked-phone behavior', tag: 'LOCKED STATE' },
  { title: 'Extended idle and lifecycle reliability', tag: 'LONG-RUNNING' },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [heroLed, setHeroLed] = useState(false);
  const [heroMsg, setHeroMsg] = useState<string | null>(null);
  const [flowDirection, setFlowDirection] = useState<'phone_to_device' | 'device_to_phone'>('phone_to_device');
  const [selectedLifecycle, setSelectedLifecycle] = useState('foreground');
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(0);
  const [showInquiry, setShowInquiry] = useState(false);

  const handleHeroDeviceClick = () => {
    setHeroLed(true);
    setHeroMsg('Device interaction preview activated.');
    setTimeout(() => {
      setHeroLed(false);
    }, 1600);
  };

  const activeLifecycle =
    LIFECYCLE_EXPLANATIONS.find((l) => l.id === selectedLifecycle) ?? LIFECYCLE_EXPLANATIONS[0];

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[92vh] items-center pt-20 pb-16">
        {/* Subtle atmospheric background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 75% 35%, rgba(217, 164, 79, 0.08) 0%, rgba(245, 245, 242, 0) 55%)',
          }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#737A75]">
              CONNECTED HARDWARE / ENGINEERING PROTOTYPE
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#202521] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Communication that continues beyond the screen.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#737A75] sm:text-lg">
              A connected device. A native iPhone app. A remote backend. One communication system —
              designed to work through the realities of iOS background connectivity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 rounded-md bg-[#222925] px-6 py-3 text-sm font-medium text-[#F5F5F2] transition-all hover:bg-[#323C36] active:scale-[0.98]"
              >
                Explore the prototype
                <ArrowRight className="h-4 w-4 text-[#D9A44F]" />
              </Link>
              <Link
                to="/architecture"
                className="inline-flex items-center gap-2 rounded-md border border-[#E2E5DF] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#202521] transition-colors hover:bg-[#ECEDE8]"
              >
                Understand the architecture
              </Link>
            </div>

            {/* Technical identifiers */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#E2E5DF] pt-6">
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#202521]">ESP32-C3 / BLE 5.0</p>
                <p className="mt-0.5 text-xs text-[#9A9F99]">XIAO Prototype</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#202521]">NATIVE SWIFT / iOS</p>
                <p className="mt-0.5 text-xs text-[#9A9F99]">CoreBluetooth</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#202521]">REMOTE / BACKEND</p>
                <p className="mt-0.5 text-xs text-[#9A9F99]">Event Delivery</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Hardware Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-[#E2E5DF] bg-[#ECEDE8]/65 p-6 sm:p-10">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-[#737A75]">
                  INTERACTIVE HARDWARE PREVIEW (SIMULATED)
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6E987B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6E987B]" />
                  CLICK BUTTON TO TEST
                </span>
              </div>

              <div className="transition-transform duration-300 hover:-translate-y-1">
                <Esp32Device
                  powered={true}
                  ledActive={heroLed}
                  motorActive={false}
                  bleConnected={true}
                  onButtonPress={handleHeroDeviceClick}
                />
              </div>

              {heroMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex items-center justify-between rounded-lg border border-[#D9A44F]/40 bg-[#FFFFFF] px-4 py-2.5"
                >
                  <span className="font-mono text-xs text-[#202521]">{heroMsg}</span>
                  <Link
                    to="/experience"
                    className="font-mono text-[11px] font-semibold text-[#D9A44F] hover:underline"
                  >
                    Open Full Demo →
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8.1: THREE COMPONENTS */}
      <section className="border-t border-[#E2E5DF] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">SYSTEM OVERVIEW</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
              Three components. One connected experience.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                num: '01 — DEVICE',
                title: 'XIAO ESP32-C3',
                desc: 'Physical interaction, BLE communication, LED feedback and vibration.',
                detail: 'GATT peripheral · Momentary button · Amber LED · DRV2605L haptic driver',
                icon: Cpu,
              },
              {
                num: '02 — APPLICATION',
                title: 'Native Swift iOS',
                desc: 'Bluetooth communication, device management and event routing.',
                detail: 'CoreBluetooth central · State restoration · Background modes · APNs',
                icon: Smartphone,
              },
              {
                num: '03 — CLOUD',
                title: 'Remote backend',
                desc: 'Event delivery, remote commands and synchronization.',
                detail: 'Event ingestion · Push dispatch · Command queue · Audit log',
                icon: Cloud,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => navigate('/architecture')}
                  className="group flex flex-col justify-between border-t border-[#E2E5DF] pt-6 text-left transition-colors hover:border-[#D9A44F]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-wider text-[#737A75]">
                        {item.num}
                      </span>
                      <Icon className="h-4 w-4 text-[#737A75] transition-colors group-hover:text-[#D9A44F]" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#202521]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#737A75]">{item.desc}</p>
                  </div>
                  <p className="mt-6 font-mono text-[11px] text-[#9A9F99] transition-colors group-hover:text-[#202521]">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8.2: BIDIRECTIONAL COMMUNICATION */}
      <section className="border-t border-[#E2E5DF] bg-[#F5F5F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
                BIDIRECTIONAL BLE 5.0
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
                Communication works both ways.
              </h2>
            </div>

            <div className="inline-flex rounded-lg border border-[#E2E5DF] bg-[#FFFFFF] p-1">
              <button
                type="button"
                onClick={() => setFlowDirection('phone_to_device')}
                className={`rounded-md px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  flowDirection === 'phone_to_device'
                    ? 'bg-[#222925] text-[#F5F5F2]'
                    : 'text-[#737A75] hover:text-[#202521]'
                }`}
              >
                PHONE → DEVICE
              </button>
              <button
                type="button"
                onClick={() => setFlowDirection('device_to_phone')}
                className={`rounded-md px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  flowDirection === 'device_to_phone'
                    ? 'bg-[#222925] text-[#F5F5F2]'
                    : 'text-[#737A75] hover:text-[#202521]'
                }`}
              >
                DEVICE → PHONE
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div
              className={`rounded-xl border p-6 transition-all ${
                flowDirection === 'phone_to_device'
                  ? 'border-[#D9A44F] bg-[#FFFFFF]'
                  : 'border-[#E2E5DF] bg-[#ECEDE8]/60 opacity-75'
              }`}
            >
              <span className="font-mono text-[10px] tracking-wider text-[#737A75]">
                OUTBOUND COMMAND
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#202521]">
                PHONE TO DEVICE
              </h3>
              <p className="mt-2 text-sm text-[#737A75]">
                A user taps a control in the iPhone app. The command travels through BLE. The ESP32
                activates the amber LED and vibration motor.
              </p>
              <div className="mt-6 flex items-center justify-between rounded-lg bg-[#F5F5F2] px-4 py-2.5 font-mono text-xs">
                <span className="text-[#202521]">LED_ON_COMMAND</span>
                <span className="text-[#D9A44F]">SIMULATED · GATT WRITE</span>
              </div>
            </div>

            <div
              className={`rounded-xl border p-6 transition-all ${
                flowDirection === 'device_to_phone'
                  ? 'border-[#D9A44F] bg-[#FFFFFF]'
                  : 'border-[#E2E5DF] bg-[#ECEDE8]/60 opacity-75'
              }`}
            >
              <span className="font-mono text-[10px] tracking-wider text-[#737A75]">
                INBOUND EVENT
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#202521]">
                DEVICE TO PHONE
              </h3>
              <p className="mt-2 text-sm text-[#737A75]">
                A physical button is pressed. The ESP32 sends a BLE event. The iPhone receives the
                event and updates its interface.
              </p>
              <div className="mt-6 flex items-center justify-between rounded-lg bg-[#F5F5F2] px-4 py-2.5 font-mono text-xs">
                <span className="text-[#202521]">HARDWARE_BUTTON_PRESSED</span>
                <span className="text-[#6E987B]">SIMULATED · GATT NOTIFY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8.3: THE REAL CHALLENGE */}
      <section className="border-t border-[#E2E5DF] bg-[#222925] py-20 text-[#F5F5F2] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#D9A44F]">
                <Lock className="h-3.5 w-3.5" />
                iOS LIFECYCLE REALITIES
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                The real test begins when the screen goes dark.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9F99] sm:text-base">
                Foreground communication is only the beginning. The important engineering question is
                how the application behaves when iOS changes its execution state.
              </p>
              <Link
                to="/laboratory"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#D9A44F] px-5 py-2.5 text-sm font-semibold text-[#202521] transition-transform hover:bg-[#e3b162] active:scale-[0.98]"
              >
                Enter the connectivity laboratory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {LIFECYCLE_EXPLANATIONS.map((item) => {
                  const active = selectedLifecycle === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedLifecycle(item.id)}
                      className={`rounded-lg border px-3 py-3 text-left transition-all ${
                        active
                          ? 'border-[#D9A44F] bg-[#2D3631] text-[#F5F5F2]'
                          : 'border-[#354039] bg-[#1C221E] text-[#9A9F99] hover:border-[#4B5750]'
                      }`}
                    >
                      <p className="font-mono text-xs font-semibold">{item.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[#354039] bg-[#1B211E] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#D9A44F]">
                    STATE: {activeLifecycle.title.toUpperCase()}
                  </span>
                  {activeLifecycle.id === 'force_quit' && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#BD7470]">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      PLATFORM LIMITATION
                    </span>
                  )}
                </div>
                <p className="mt-3 text-base font-medium text-[#F5F5F2]">{activeLifecycle.summary}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#9A9F99]">{activeLifecycle.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8.4: VALIDATION OBJECTIVES */}
      <section className="border-t border-[#E2E5DF] bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">TEST SCOPE</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
              What we intend to validate.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E2E5DF] border-y border-[#E2E5DF]">
            {VALIDATION_OBJECTIVES.map((obj, idx) => (
              <div
                key={obj.title}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[#9A9F99]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base font-medium text-[#202521]">{obj.title}</span>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] text-[#737A75]">
                  <Radio className="h-3 w-3 text-[#D9A44F]" />
                  {obj.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8.5: TWO ENGINEERING MILESTONES */}
      <section className="border-t border-[#E2E5DF] bg-[#F5F5F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">DELIVERY PLAN</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#202521] sm:text-4xl">
              Two engineering milestones.
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {[
              {
                num: 'MILESTONE 01',
                title: 'Local Bluetooth proof',
                scope: 'Native Swift iOS app + XIAO ESP32-C3 firmware over BLE 5.0.',
                deliverables: [
                  'Swift source code & CoreBluetooth central manager',
                  'ESP32-C3 firmware with GATT service & characteristics',
                  'Wiring diagram & reproducible setup instructions',
                  'Demonstration video on physical hardware',
                ],
              },
              {
                num: 'MILESTONE 02',
                title: 'Locked-phone connectivity proof',
                scope: 'Remote backend integration, background lifecycle, and extended idle testing.',
                deliverables: [
                  'Backend-to-device & device-to-backend event forwarding',
                  'Suspended, locked, and force-quit behavior evaluation',
                  'Connectivity test results & technical limitations report',
                  'Reproducible test instructions',
                ],
              },
            ].map((m, idx) => {
              const open = expandedMilestone === idx;
              return (
                <div
                  key={m.num}
                  className="rounded-xl border border-[#E2E5DF] bg-[#FFFFFF] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedMilestone(open ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                  >
                    <div>
                      <span className="font-mono text-[11px] tracking-wider text-[#D9A44F]">
                        {m.num}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#202521]">
                        {m.title}
                      </h3>
                    </div>
                    {open ? (
                      <ChevronUp className="h-5 w-5 text-[#737A75]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#737A75]" />
                    )}
                  </button>

                  {open && (
                    <div className="border-t border-[#E2E5DF] px-6 py-5">
                      <p className="text-sm text-[#737A75]">{m.scope}</p>
                      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {m.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2 text-sm text-[#202521]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E987B]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 15: FINAL CTA */}
      <section className="border-t border-[#323A35] bg-[#222925] py-20 text-[#F5F5F2] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Let&apos;s take this from simulation to hardware.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9A9F99]">
                The next step is simple: validate the communication path on the actual ESP32-C3 and
                iPhone, then document what works, what needs adjustment and where iOS introduces
                limitations.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setShowInquiry((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#D9A44F] px-6 py-3 text-sm font-semibold text-[#202521] transition-transform hover:bg-[#e3b162] active:scale-[0.98]"
                >
                  Discuss the prototype
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <Link
                  to="/laboratory"
                  className="inline-flex items-center gap-2 rounded-md border border-[#3B443E] bg-[#2B332E] px-6 py-3 text-sm font-medium text-[#F5F5F2] transition-colors hover:bg-[#343E38]"
                >
                  Explore the test laboratory
                </Link>
              </div>

              {showInquiry && (
                <div className="mt-6 rounded-xl border border-[#3B443E] bg-[#1B211E] p-5">
                  <p className="font-mono text-xs font-semibold text-[#D9A44F]">
                    PROTOTYPE HANDOFF SUMMARY
                  </p>
                  <p className="mt-2 text-sm text-[#ECEDE8]">
                    This frontend prototype demonstrates the intended ESP32-C3, Swift iOS, and
                    remote backend architecture. Ready to proceed with Milestone 01 hardware
                    validation.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#354039] bg-[#1B211E] p-6 font-mono text-xs">
                <div className="flex justify-between border-b border-[#2C342F] py-2.5">
                  <span className="text-[#9A9F99]">Project</span>
                  <span className="text-[#F5F5F2]">LINKSTATE</span>
                </div>
                <div className="flex justify-between border-b border-[#2C342F] py-2.5">
                  <span className="text-[#9A9F99]">Scope</span>
                  <span className="text-[#F5F5F2]">ESP32-C3 / Swift / BLE</span>
                </div>
                <div className="flex justify-between border-b border-[#2C342F] py-2.5">
                  <span className="text-[#9A9F99]">Focus</span>
                  <span className="text-[#F5F5F2]">Background connectivity</span>
                </div>
                <div className="flex justify-between pt-2.5">
                  <span className="text-[#9A9F99]">Next step</span>
                  <span className="text-[#D9A44F]">Physical hardware validation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
