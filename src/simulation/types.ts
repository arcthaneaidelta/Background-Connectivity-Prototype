export type LifecycleState =
  | 'foreground'
  | 'background'
  | 'suspended'
  | 'force_quit'
  | 'extended_idle'
  | 'ble_reconnection';

export type ExtendedIdleScenario = 'normal' | 'delayed' | 'missed';
export type ReconnectScenario = 'immediate' | 'delayed' | 'failure';

export type CommunicationDirection =
  | 'backend_to_hardware'
  | 'hardware_to_backend'
  | 'iphone_to_hardware'
  | 'hardware_to_iphone';

export type EventType =
  | 'BLE_CONNECTED'
  | 'BLE_DISCONNECTED'
  | 'BLE_RECONNECT_ATTEMPT'
  | 'LED_ON_COMMAND'
  | 'LED_OFF_COMMAND'
  | 'HAPTIC_TRIGGER'
  | 'HARDWARE_BUTTON_PRESSED'
  | 'DEVICE_EVENT_RECEIVED'
  | 'PHONE_LOCKED'
  | 'PHONE_UNLOCKED'
  | 'REMOTE_EVENT_RECEIVED'
  | 'BACKEND_OFFLINE'
  | 'BACKEND_ONLINE'
  | 'POWER_OFF'
  | 'POWER_ON'
  | 'LIFECYCLE_CHANGED'
  | 'DELIVERY_BLOCKED'
  | 'DELIVERY_DELAYED'
  | 'TEST_EXECUTED';

export type EventSource = 'ESP32-C3' | 'iPhone App' | 'Remote Backend' | 'System';

export type EventResult = 'SUCCESS' | 'FAILED' | 'PENDING' | 'DELAYED' | 'BLOCKED';

export interface SimulationEvent {
  id: string;
  timestamp: string;
  type: EventType;
  source: EventSource;
  destination: EventSource;
  direction: 'outbound' | 'inbound' | 'internal';
  result: EventResult;
  detail: string;
}

export interface SignalPulse {
  id: string;
  from: 'backend' | 'iphone' | 'esp32';
  to: 'backend' | 'iphone' | 'esp32';
  label: string;
  status: 'active' | 'blocked' | 'delayed';
  createdAt: number;
}

export type TestStatus =
  | 'COMPLETED'
  | 'DELAYED'
  | 'FAILED'
  | 'BLOCKED BY LIFECYCLE'
  | 'WAITING FOR RECONNECTION';

export interface TestStage {
  name: string;
  status: 'pending' | 'active' | 'completed' | 'failed' | 'blocked' | 'delayed';
  detail: string;
}

export interface TestResult {
  id: string;
  timestamp: string;
  lifecycleState: LifecycleState;
  direction: CommunicationDirection;
  status: TestStatus;
  stagesCompleted: number;
  totalStages: number;
  simulatedElapsedMs: number;
  failurePoint?: string;
  explanation: string;
  stages: TestStage[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'info' | 'success' | 'warning' | 'error';
}

export interface SimulationState {
  devicePowered: boolean;
  ledActive: boolean;
  motorActive: boolean;
  bleConnected: boolean;
  bleConnecting: boolean;
  bleReconnecting: boolean;
  phoneLocked: boolean;
  iosLifecycleState: LifecycleState;
  extendedIdleScenario: ExtendedIdleScenario;
  reconnectScenario: ReconnectScenario;
  backendOnline: boolean;
  pendingEvents: SimulationEvent[];
  receivedEvents: SimulationEvent[];
  eventHistory: SimulationEvent[];
  eventLogPaused: boolean;
  lastCommunicationAt: string | null;
  lastButtonEventAt: string | null;
  buttonPressCount: number;
  currentTest: TestResult | null;
  isRunningTest: boolean;
  testHistory: TestResult[];
  selectedCommunicationDirection: CommunicationDirection;
  activeSignals: SignalPulse[];
  toasts: ToastMessage[];
}
