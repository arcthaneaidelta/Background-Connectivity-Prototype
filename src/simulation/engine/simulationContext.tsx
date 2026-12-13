import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import type {
  SimulationState,
  SimulationEvent,
  LifecycleState,
  ExtendedIdleScenario,
  ReconnectScenario,
  CommunicationDirection,
  TestResult,
  TestStage,
  TestStatus,
  ToastMessage,
  EventType,
  EventSource,
  EventResult,
  SignalPulse,
} from '../types';

const TEST_HISTORY_STORAGE_KEY = 'linkstate_test_history_v1';

const formatTime = () => {
  const now = new Date();
  return now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
};

const makeId = () => Math.random().toString(36).substring(2, 9);

const loadStoredTestHistory = (): TestResult[] => {
  try {
    const raw = localStorage.getItem(TEST_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const initialState: SimulationState = {
  devicePowered: true,
  ledActive: false,
  motorActive: false,
  bleConnected: true,
  bleConnecting: false,
  bleReconnecting: false,
  phoneLocked: false,
  iosLifecycleState: 'foreground',
  extendedIdleScenario: 'normal',
  reconnectScenario: 'immediate',
  backendOnline: true,
  pendingEvents: [],
  receivedEvents: [],
  eventHistory: [
    {
      id: 'init-1',
      timestamp: formatTime(),
      type: 'BLE_CONNECTED',
      source: 'iPhone App',
      destination: 'ESP32-C3',
      direction: 'outbound',
      result: 'SUCCESS',
      detail: 'Simulated BLE 5.0 GATT session initialized (XIAO-ESP32C3-PROTO).',
    },
  ],
  eventLogPaused: false,
  lastCommunicationAt: formatTime(),
  lastButtonEventAt: null,
  buttonPressCount: 0,
  currentTest: null,
  isRunningTest: false,
  testHistory: loadStoredTestHistory(),
  selectedCommunicationDirection: 'backend_to_hardware',
  activeSignals: [],
  toasts: [],
};

interface SimulationContextValue {
  state: SimulationState;
  toggleDevicePower: () => void;
  setLed: (active: boolean, origin?: 'iphone' | 'backend') => void;
  triggerHaptic: (origin?: 'iphone' | 'backend') => void;
  pressHardwareButton: () => void;
  disconnectBle: () => void;
  connectBle: () => void;
  reconnectBle: () => void;
  togglePhoneLock: () => void;
  setLifecycleState: (lifecycle: LifecycleState) => void;
  setExtendedIdleScenario: (scenario: ExtendedIdleScenario) => void;
  setReconnectScenario: (scenario: ReconnectScenario) => void;
  toggleBackendOnline: () => void;
  sendRemoteTestEvent: () => void;
  setCommunicationDirection: (dir: CommunicationDirection) => void;
  clearEventLog: () => void;
  toggleEventLogPause: () => void;
  runConnectivityTest: () => void;
  selectHistoricalTest: (test: TestResult) => void;
  clearTestHistory: () => void;
  resetSimulation: (clearTests?: boolean) => void;
  dismissToast: (id: string) => void;
}

const SimulationContext = createContext<SimulationContextValue | null>(null);

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SimulationState>(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    try {
      localStorage.setItem(TEST_HISTORY_STORAGE_KEY, JSON.stringify(state.testHistory));
    } catch {
      // ignore storage quota errors
    }
  }, [state.testHistory]);

  const addToast = useCallback(
    (title: string, variant: ToastMessage['variant'] = 'info', description?: string) => {
      const id = makeId();
      setState((prev) => ({
        ...prev,
        toasts: [...prev.toasts.slice(-3), { id, title, description, variant }],
      }));
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          toasts: prev.toasts.filter((t) => t.id !== id),
        }));
      }, 3600);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      toasts: prev.toasts.filter((t) => t.id !== id),
    }));
  }, []);

  const pushEvent = useCallback(
    (
      type: EventType,
      source: EventSource,
      destination: EventSource,
      direction: SimulationEvent['direction'],
      result: EventResult,
      detail: string
    ) => {
      const ev: SimulationEvent = {
        id: makeId(),
        timestamp: formatTime(),
        type,
        source,
        destination,
        direction,
        result,
        detail,
      };
      setState((prev) => {
        if (prev.eventLogPaused) return prev;
        return {
          ...prev,
          eventHistory: [ev, ...prev.eventHistory].slice(0, 120),
          lastCommunicationAt: result === 'SUCCESS' ? ev.timestamp : prev.lastCommunicationAt,
        };
      });
      return ev;
    },
    []
  );

  const emitSignal = useCallback(
    (from: SignalPulse['from'], to: SignalPulse['to'], label: string, status: SignalPulse['status'] = 'active') => {
      const id = makeId();
      const pulse: SignalPulse = { id, from, to, label, status, createdAt: Date.now() };
      setState((prev) => ({
        ...prev,
        activeSignals: [...prev.activeSignals, pulse],
      }));
      setTimeout(() => {
        setState((prev) => ({
          ...prev,
          activeSignals: prev.activeSignals.filter((s) => s.id !== id),
        }));
      }, 850);
    },
    []
  );

  const toggleDevicePower = useCallback(() => {
    const cur = stateRef.current;
    if (cur.devicePowered) {
      setState((prev) => ({
        ...prev,
        devicePowered: false,
        ledActive: false,
        motorActive: false,
        bleConnected: false,
        bleConnecting: false,
        bleReconnecting: false,
      }));
      pushEvent('POWER_OFF', 'ESP32-C3', 'System', 'internal', 'SUCCESS', 'ESP32-C3 powered off. BLE link dropped.');
      pushEvent('BLE_DISCONNECTED', 'ESP32-C3', 'iPhone App', 'inbound', 'FAILED', 'Connection lost: peripheral powered down.');
      addToast('ESP32-C3 Powered Off', 'warning', 'BLE connection dropped and actuators disabled.');
    } else {
      setState((prev) => ({
        ...prev,
        devicePowered: true,
      }));
      pushEvent('POWER_ON', 'ESP32-C3', 'System', 'internal', 'SUCCESS', 'ESP32-C3 booted. Advertising BLE GATT service.');
      addToast('ESP32-C3 Powered On', 'info', 'Ready for BLE connection.');
    }
  }, [addToast, pushEvent]);

  const connectBle = useCallback(() => {
    const cur = stateRef.current;
    if (!cur.devicePowered) {
      pushEvent('BLE_DISCONNECTED', 'iPhone App', 'ESP32-C3', 'outbound', 'FAILED', 'Cannot connect: ESP32-C3 is powered off.');
      addToast('Connection Failed', 'error', 'ESP32-C3 is powered off.');
      return;
    }
    if (cur.bleConnected || cur.bleConnecting) return;

    setState((prev) => ({ ...prev, bleConnecting: true }));
    emitSignal('iphone', 'esp32', 'BLE_CONNECT', 'active');

    setTimeout(() => {
      if (!stateRef.current.devicePowered) {
        setState((prev) => ({ ...prev, bleConnecting: false, bleConnected: false }));
        return;
      }
      setState((prev) => ({
        ...prev,
        bleConnecting: false,
        bleConnected: true,
        bleReconnecting: false,
      }));
      pushEvent('BLE_CONNECTED', 'iPhone App', 'ESP32-C3', 'outbound', 'SUCCESS', 'BLE 5.0 GATT connection established.');
      addToast('BLE Connected', 'success', 'XIAO-ESP32C3-PROTO linked.');
    }, 650);
  }, [addToast, emitSignal, pushEvent]);

  const disconnectBle = useCallback(() => {
    const cur = stateRef.current;
    if (!cur.bleConnected) return;
    setState((prev) => ({
      ...prev,
      bleConnected: false,
      bleConnecting: false,
      bleReconnecting: false,
    }));
    pushEvent('BLE_DISCONNECTED', 'iPhone App', 'ESP32-C3', 'outbound', 'SUCCESS', 'BLE session disconnected by user.');
    addToast('BLE Disconnected', 'warning', 'Local wireless link closed.');
  }, [addToast, pushEvent]);

  const reconnectBle = useCallback(() => {
    const cur = stateRef.current;
    if (!cur.devicePowered) {
      pushEvent('BLE_RECONNECT_ATTEMPT', 'iPhone App', 'ESP32-C3', 'outbound', 'FAILED', 'Reconnect failed: ESP32-C3 powered off.');
      addToast('Reconnect Failed', 'error', 'Hardware is powered off.');
      return;
    }
    setState((prev) => ({ ...prev, bleReconnecting: true }));
    pushEvent('BLE_RECONNECT_ATTEMPT', 'iPhone App', 'ESP32-C3', 'outbound', 'PENDING', 'Attempting CoreBluetooth reconnection...');
    addToast('Reconnecting BLE...', 'info');
    emitSignal('iphone', 'esp32', 'RECONNECT', 'active');

    const delay = cur.reconnectScenario === 'delayed' ? 1600 : 750;
    setTimeout(() => {
      const latest = stateRef.current;
      if (!latest.devicePowered || latest.reconnectScenario === 'failure') {
        setState((prev) => ({ ...prev, bleReconnecting: false, bleConnected: false }));
        pushEvent('BLE_RECONNECT_ATTEMPT', 'iPhone App', 'ESP32-C3', 'outbound', 'FAILED', 'Simulated reconnection timed out.');
        addToast('Reconnection Failed', 'error', 'Peripheral unreachable in simulated scenario.');
        return;
      }
      setState((prev) => ({
        ...prev,
        bleReconnecting: false,
        bleConnected: true,
      }));
      pushEvent('BLE_CONNECTED', 'iPhone App', 'ESP32-C3', 'outbound', 'SUCCESS', 'BLE connection restored.');
      addToast('BLE Reconnected', 'success', 'Communication path restored.');
    }, delay);
  }, [addToast, emitSignal, pushEvent]);

  const setLed = useCallback(
    (active: boolean, origin: 'iphone' | 'backend' = 'iphone') => {
      const cur = stateRef.current;
      const cmdType: EventType = active ? 'LED_ON_COMMAND' : 'LED_OFF_COMMAND';

      if (origin === 'backend') {
        if (!cur.backendOnline) {
          pushEvent(cmdType, 'Remote Backend', 'iPhone App', 'outbound', 'FAILED', 'Backend is offline. Command not dispatched.');
          addToast('Backend Offline', 'error', 'Cannot dispatch remote LED command.');
          return;
        }
        emitSignal('backend', 'iphone', active ? 'REMOTE_LED_ON' : 'REMOTE_LED_OFF', 'active');
        pushEvent('REMOTE_EVENT_RECEIVED', 'Remote Backend', 'iPhone App', 'outbound', 'PENDING', `Remote ${active ? 'LED_ON' : 'LED_OFF'} dispatched.`);

        if (cur.iosLifecycleState === 'force_quit') {
          setTimeout(() => {
            emitSignal('backend', 'iphone', 'BLOCKED', 'blocked');
            pushEvent('DELIVERY_BLOCKED', 'Remote Backend', 'iPhone App', 'outbound', 'BLOCKED', 'App is Force-Quit. iOS will not auto-relaunch for background BLE.');
            addToast('Blocked by iOS Force-Quit', 'error', 'App terminated; remote command cannot reach BLE.');
          }, 500);
          return;
        }

        if (cur.iosLifecycleState === 'suspended' || (cur.iosLifecycleState === 'extended_idle' && cur.extendedIdleScenario === 'missed')) {
          setTimeout(() => {
            pushEvent('DELIVERY_BLOCKED', 'iPhone App', 'ESP32-C3', 'outbound', 'BLOCKED', `Lifecycle (${cur.iosLifecycleState}) prevented immediate execution.`);
            addToast('Delivery Blocked / Missed', 'warning', `iOS ${cur.iosLifecycleState} prevented execution.`);
          }, 550);
          return;
        }

        if (cur.phoneLocked && (cur.iosLifecycleState === 'extended_idle' && cur.extendedIdleScenario === 'delayed')) {
          setTimeout(() => {
            pushEvent('DELIVERY_DELAYED', 'iPhone App', 'ESP32-C3', 'outbound', 'DELAYED', 'Phone locked in extended idle; command queued.');
            addToast('Command Delayed', 'warning', 'Queued while phone is locked.');
          }, 600);
        }
      }

      const dispatchDelay = origin === 'backend' ? 550 : 0;
      setTimeout(() => {
        const latest = stateRef.current;
        if (!latest.devicePowered || !latest.bleConnected) {
          pushEvent(
            cmdType,
            'iPhone App',
            'ESP32-C3',
            'outbound',
            'FAILED',
            !latest.devicePowered ? 'Failed: ESP32-C3 powered off.' : 'Failed: BLE disconnected.'
          );
          addToast('LED Command Failed', 'error', !latest.devicePowered ? 'Device powered off.' : 'BLE disconnected.');
          return;
        }

        emitSignal('iphone', 'esp32', active ? 'LED_ON' : 'LED_OFF', 'active');
        setTimeout(() => {
          setState((prev) => ({ ...prev, ledActive: active }));
          pushEvent(cmdType, 'iPhone App', 'ESP32-C3', 'outbound', 'SUCCESS', `Amber LED ${active ? 'illuminated' : 'turned off'}.`);
          addToast(active ? 'LED Activated' : 'LED Deactivated', 'success');
        }, 320);
      }, dispatchDelay);
    },
    [addToast, emitSignal, pushEvent]
  );

  const triggerHaptic = useCallback(
    (origin: 'iphone' | 'backend' = 'iphone') => {
      const cur = stateRef.current;

      if (origin === 'backend') {
        if (!cur.backendOnline) {
          pushEvent('HAPTIC_TRIGGER', 'Remote Backend', 'iPhone App', 'outbound', 'FAILED', 'Backend offline. Haptic command failed.');
          addToast('Backend Offline', 'error');
          return;
        }
        emitSignal('backend', 'iphone', 'REMOTE_HAPTIC', 'active');
        if (cur.iosLifecycleState === 'force_quit') {
          setTimeout(() => {
            pushEvent('DELIVERY_BLOCKED', 'Remote Backend', 'iPhone App', 'outbound', 'BLOCKED', 'App Force-Quit: cannot forward haptic command.');
            addToast('Blocked by Force-Quit', 'error');
          }, 450);
          return;
        }
      }

      const delay = origin === 'backend' ? 500 : 0;
      setTimeout(() => {
        const latest = stateRef.current;
        if (!latest.devicePowered || !latest.bleConnected) {
          pushEvent('HAPTIC_TRIGGER', 'iPhone App', 'ESP32-C3', 'outbound', 'FAILED', 'Haptic failed: device unavailable.');
          addToast('Haptic Failed', 'error', 'Check device power and BLE connection.');
          return;
        }

        emitSignal('iphone', 'esp32', 'DRV2605L_BUZZ', 'active');
        setTimeout(() => {
          setState((prev) => ({ ...prev, motorActive: true }));
          pushEvent('HAPTIC_TRIGGER', 'iPhone App', 'ESP32-C3', 'outbound', 'SUCCESS', 'DRV2605L coin motor pulsed (simulated 400ms).');
          addToast('Haptic Command Triggered', 'success');
          setTimeout(() => {
            setState((prev) => ({ ...prev, motorActive: false }));
          }, 550);
        }, 300);
      }, delay);
    },
    [addToast, emitSignal, pushEvent]
  );

  const pressHardwareButton = useCallback(() => {
    const cur = stateRef.current;
    if (!cur.devicePowered) {
      pushEvent('HARDWARE_BUTTON_PRESSED', 'ESP32-C3', 'iPhone App', 'inbound', 'FAILED', 'Button ignored: ESP32-C3 is powered off.');
      addToast('Device Powered Off', 'warning', 'Power on the ESP32-C3 to send button events.');
      return;
    }

    pushEvent('HARDWARE_BUTTON_PRESSED', 'ESP32-C3', 'iPhone App', 'inbound', cur.bleConnected ? 'PENDING' : 'FAILED', 'Physical tactile switch pressed on ESP32-C3.');

    if (!cur.bleConnected) {
      addToast('Button Event Not Delivered', 'error', 'BLE is disconnected.');
      return;
    }

    emitSignal('esp32', 'iphone', 'BTN_NOTIFY', 'active');
    setTimeout(() => {
      const latest = stateRef.current;
      if (latest.iosLifecycleState === 'force_quit') {
        pushEvent('DELIVERY_BLOCKED', 'ESP32-C3', 'iPhone App', 'inbound', 'BLOCKED', 'App is Force-Quit. BLE notification cannot wake terminated app.');
        addToast('App Force-Quit', 'error', 'Hardware event could not be processed by iOS.');
        return;
      }

      const now = formatTime();
      const ev = pushEvent('DEVICE_EVENT_RECEIVED', 'ESP32-C3', 'iPhone App', 'inbound', 'SUCCESS', 'iPhone received BLE button notification.');
      setState((prev) => ({
        ...prev,
        buttonPressCount: prev.buttonPressCount + 1,
        lastButtonEventAt: now,
        receivedEvents: [ev, ...prev.receivedEvents].slice(0, 20),
        pendingEvents: prev.phoneLocked ? [ev, ...prev.pendingEvents].slice(0, 10) : prev.pendingEvents,
      }));
      addToast('Hardware Button Event Received', 'success', latest.phoneLocked ? 'Queued on locked iPhone.' : 'Displayed in iPhone app.');

      if (latest.backendOnline) {
        setTimeout(() => {
          emitSignal('iphone', 'backend', 'FWD_EVENT', 'active');
          pushEvent('REMOTE_EVENT_RECEIVED', 'iPhone App', 'Remote Backend', 'outbound', 'SUCCESS', 'Button event forwarded to remote backend.');
        }, 350);
      }
    }, 450);
  }, [addToast, emitSignal, pushEvent]);

  const togglePhoneLock = useCallback(() => {
    const cur = stateRef.current;
    if (cur.phoneLocked) {
      setState((prev) => ({ ...prev, phoneLocked: false, pendingEvents: [] }));
      pushEvent('PHONE_UNLOCKED', 'iPhone App', 'System', 'internal', 'SUCCESS', 'iPhone unlocked. Active UI restored.');
      addToast('iPhone Unlocked', 'info');
    } else {
      setState((prev) => ({ ...prev, phoneLocked: true }));
      pushEvent('PHONE_LOCKED', 'iPhone App', 'System', 'internal', 'SUCCESS', 'iPhone locked. Screen dimmed; BLE state preserved.');
      addToast('iPhone Locked', 'info', 'BLE remains independently tracked.');
    }
  }, [addToast, pushEvent]);

  const setLifecycleState = useCallback(
    (lifecycle: LifecycleState) => {
      setState((prev) => ({
        ...prev,
        iosLifecycleState: lifecycle,
        phoneLocked: lifecycle === 'extended_idle' ? true : prev.phoneLocked,
      }));
      pushEvent('LIFECYCLE_CHANGED', 'System', 'iPhone App', 'internal', 'SUCCESS', `iOS lifecycle set to ${lifecycle.toUpperCase()}.`);
      addToast(`Lifecycle: ${lifecycle.replace('_', ' ').toUpperCase()}`, 'info');
    },
    [addToast, pushEvent]
  );

  const setExtendedIdleScenario = useCallback((scenario: ExtendedIdleScenario) => {
    setState((prev) => ({ ...prev, extendedIdleScenario: scenario }));
  }, []);

  const setReconnectScenario = useCallback((scenario: ReconnectScenario) => {
    setState((prev) => ({ ...prev, reconnectScenario: scenario }));
  }, []);

  const toggleBackendOnline = useCallback(() => {
    const cur = stateRef.current;
    const next = !cur.backendOnline;
    setState((prev) => ({ ...prev, backendOnline: next }));
    pushEvent(
      next ? 'BACKEND_ONLINE' : 'BACKEND_OFFLINE',
      'Remote Backend',
      'System',
      'internal',
      'SUCCESS',
      next ? 'Simulated remote backend restored.' : 'Simulated remote backend set offline.'
    );
    addToast(next ? 'Backend Online' : 'Backend Offline', next ? 'success' : 'warning');
  }, [addToast, pushEvent]);

  const sendRemoteTestEvent = useCallback(() => {
    const cur = stateRef.current;
    if (!cur.backendOnline) {
      pushEvent('REMOTE_EVENT_RECEIVED', 'Remote Backend', 'iPhone App', 'outbound', 'FAILED', 'Test event failed: backend offline.');
      addToast('Backend Offline', 'error');
      return;
    }
    emitSignal('backend', 'iphone', 'TEST_PING', 'active');
    if (cur.iosLifecycleState === 'force_quit') {
      setTimeout(() => {
        pushEvent('DELIVERY_BLOCKED', 'Remote Backend', 'iPhone App', 'outbound', 'BLOCKED', 'Test event blocked: iOS app is Force-Quit.');
        addToast('Blocked by Force-Quit', 'error');
      }, 450);
      return;
    }
    setTimeout(() => {
      pushEvent('REMOTE_EVENT_RECEIVED', 'Remote Backend', 'iPhone App', 'outbound', 'SUCCESS', 'Simulated remote test event delivered to iPhone.');
      addToast('Remote Test Event Delivered', 'success');
    }, 450);
  }, [addToast, emitSignal, pushEvent]);

  const setCommunicationDirection = useCallback((dir: CommunicationDirection) => {
    setState((prev) => ({ ...prev, selectedCommunicationDirection: dir }));
  }, []);

  const clearEventLog = useCallback(() => {
    setState((prev) => ({ ...prev, eventHistory: [] }));
  }, []);

  const toggleEventLogPause = useCallback(() => {
    setState((prev) => ({ ...prev, eventLogPaused: !prev.eventLogPaused }));
  }, []);

  const runConnectivityTest = useCallback(() => {
    const cur = stateRef.current;
    if (cur.isRunningTest) return;

    setState((prev) => ({ ...prev, isRunningTest: true }));

    const dir = cur.selectedCommunicationDirection;
    const lc = cur.iosLifecycleState;

    const stageNames: Record<CommunicationDirection, string[]> = {
      backend_to_hardware: ['Remote Backend', 'Push / Event Delivery', 'iOS Application', 'CoreBluetooth', 'ESP32-C3', 'LED / Haptic Response'],
      hardware_to_backend: ['Physical Button', 'ESP32-C3', 'BLE Notification', 'iOS Application', 'Backend Event'],
      iphone_to_hardware: ['iOS Application', 'CoreBluetooth', 'ESP32-C3', 'LED / Haptic Response'],
      hardware_to_iphone: ['Physical Button', 'ESP32-C3', 'BLE Notification', 'iOS Application'],
    };

    const names = stageNames[dir];
    let status: TestStatus = 'COMPLETED';
    let failIdx = -1;
    let explanation = 'All simulated stages completed normally.';

    if (!cur.backendOnline && (dir === 'backend_to_hardware' || dir === 'hardware_to_backend')) {
      status = 'FAILED';
      failIdx = dir === 'backend_to_hardware' ? 0 : names.length - 1;
      explanation = 'Simulated remote backend is offline. Remote delivery cannot complete.';
    } else if (lc === 'force_quit' && (dir === 'backend_to_hardware' || dir === 'hardware_to_backend' || dir === 'hardware_to_iphone')) {
      status = 'BLOCKED BY LIFECYCLE';
      failIdx = dir === 'backend_to_hardware' ? 2 : names.length - 1;
      explanation = 'Force-quit termination prevents reliable automatic relaunch or background BLE event handling.';
    } else if (!cur.devicePowered || !cur.bleConnected) {
      status = 'FAILED';
      failIdx = dir.startsWith('hardware') ? 1 : names.indexOf('CoreBluetooth');
      if (failIdx < 0) failIdx = 1;
      explanation = !cur.devicePowered
        ? 'ESP32-C3 is powered off. Hardware stage unreachable.'
        : 'BLE is disconnected. CoreBluetooth link unavailable.';
    } else if (lc === 'suspended') {
      status = 'DELAYED';
      failIdx = names.indexOf('iOS Application');
      explanation = 'App is suspended. Delivery depends on iOS wake opportunities and CoreBluetooth restoration.';
    } else if (lc === 'extended_idle' && cur.extendedIdleScenario !== 'normal') {
      status = cur.extendedIdleScenario === 'delayed' ? 'DELAYED' : 'FAILED';
      failIdx = names.indexOf('iOS Application');
      explanation =
        cur.extendedIdleScenario === 'delayed'
          ? 'Extended idle scenario: iOS deferred background execution.'
          : 'Extended idle scenario: event missed during deep sleep.';
    } else if (lc === 'ble_reconnection' && cur.reconnectScenario === 'failure') {
      status = 'WAITING FOR RECONNECTION';
      failIdx = names.indexOf('CoreBluetooth') >= 0 ? names.indexOf('CoreBluetooth') : 1;
      explanation = 'Simulated BLE reconnection failed; waiting for peripheral recovery.';
    }

    const stages: TestStage[] = names.map((name, idx) => {
      if (failIdx === -1) {
        return { name, status: 'completed', detail: 'Simulated stage passed.' };
      }
      if (idx < failIdx) {
        return { name, status: 'completed', detail: 'Simulated stage passed.' };
      }
      if (idx === failIdx) {
        return {
          name,
          status: status === 'DELAYED' ? 'delayed' : status === 'BLOCKED BY LIFECYCLE' ? 'blocked' : 'failed',
          detail: explanation,
        };
      }
      return { name, status: 'pending', detail: 'Not reached.' };
    });

    const stagesCompleted = failIdx === -1 ? names.length : failIdx;
    const simulatedElapsedMs = 180 + stagesCompleted * 145;

    const result: TestResult = {
      id: `TST-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: formatTime(),
      lifecycleState: lc,
      direction: dir,
      status,
      stagesCompleted,
      totalStages: names.length,
      simulatedElapsedMs,
      failurePoint: failIdx >= 0 ? names[failIdx] : undefined,
      explanation,
      stages,
    };

    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        isRunningTest: false,
        currentTest: result,
        testHistory: [result, ...prev.testHistory].slice(0, 30),
      }));
      pushEvent('TEST_EXECUTED', 'System', 'iPhone App', 'internal', status === 'COMPLETED' ? 'SUCCESS' : 'FAILED', `Lab test ${result.id}: ${status} (${lc})`);
      addToast(`Test ${result.id}: ${status}`, status === 'COMPLETED' ? 'success' : 'warning');
    }, 900);
  }, [addToast, pushEvent]);

  const selectHistoricalTest = useCallback((test: TestResult) => {
    setState((prev) => ({ ...prev, currentTest: test }));
  }, []);

  const clearTestHistory = useCallback(() => {
    setState((prev) => ({ ...prev, testHistory: [], currentTest: null }));
    localStorage.removeItem(TEST_HISTORY_STORAGE_KEY);
    addToast('Test History Cleared', 'info');
  }, [addToast]);

  const resetSimulation = useCallback(
    (clearTests = false) => {
      setState((prev) => ({
        ...initialState,
        testHistory: clearTests ? [] : prev.testHistory,
        eventHistory: [
          {
            id: makeId(),
            timestamp: formatTime(),
            type: 'BLE_CONNECTED',
            source: 'System',
            destination: 'ESP32-C3',
            direction: 'internal',
            result: 'SUCCESS',
            detail: 'Simulation environment reset to default connected state.',
          },
        ],
      }));
      if (clearTests) {
        localStorage.removeItem(TEST_HISTORY_STORAGE_KEY);
      }
      addToast('Simulation Reset', 'info', 'All states restored to default.');
    },
    [addToast]
  );

  return (
    <SimulationContext.Provider
      value={{
        state,
        toggleDevicePower,
        setLed,
        triggerHaptic,
        pressHardwareButton,
        disconnectBle,
        connectBle,
        reconnectBle,
        togglePhoneLock,
        setLifecycleState,
        setExtendedIdleScenario,
        setReconnectScenario,
        toggleBackendOnline,
        sendRemoteTestEvent,
        setCommunicationDirection,
        clearEventLog,
        toggleEventLogPause,
        runConnectivityTest,
        selectHistoricalTest,
        clearTestHistory,
        resetSimulation,
        dismissToast,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const ctx = useContext(SimulationContext);
  if (!ctx) throw new Error('useSimulation must be used within SimulationProvider');
  return ctx;
};
