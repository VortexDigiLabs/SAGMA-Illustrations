import {SpriteConfig} from './utils/helper';

/**
 * SAGMA Industrial Brand Palette & Typography Theme
 */
export const THEME = {
  forestGreen: '#00382B',
  forestDark: '#00241C',
  forestEmerald: '#10B981',
  academyGold: '#FDB813',
  academyGoldSoft: '#FDE68A',
  cleanroomWhite: '#FFFFFF',
  cleanroomMist: '#F1F5F9',
  bootCharcoal: '#222831',
  panelDark: '#141920',
  panelSurface: '#1B232D',
  steelLight: '#94A3B8',
  steelMid: '#475569',
  steelDark: '#334155',
  alertAmber: '#F59E0B',
  criticalRed: '#EF4444',
  wheatPrimary: '#E3C17A',
  wheatHighlight: '#F4DFB0',
  wheatShadow: '#B98C42',
  // Strictly bright white maize — zero yellow tint
  maizePrimary: '#FFFFFF',
  maizeHighlight: '#F8FAFC',
  maizeShadow: '#CBD5E1',
  fontDisplay: "'Chakra Petch', 'Rajdhani', system-ui, sans-serif",
  fontMono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
} as const;

/**
 * Configuration for SAGMA Bucket Elevator Shift Challenge.
 */
export const CONFIG = {
  playerSprite: {
    value: undefined as SpriteConfig | undefined,
    type: 'sprite',
    label: 'Player Sprite',
    group: 'Visuals',
  },
  title: {
    value: 'SAGMA Bucket Elevator Shift Challenge',
    type: 'string',
    label: 'Game Title',
    group: 'GAME',
  },
  baseCanvasWidth: {
    value: 1376,
    type: 'number',
    label: 'Base Canvas Width',
    group: 'GAME',
  },
  baseCanvasHeight: {
    value: 768,
    type: 'number',
    label: 'Base Canvas Height',
    group: 'GAME',
  },
  targetFPS: {
    value: 60,
    type: 'number',
    label: 'Target FPS',
    group: 'SYSTEM',
  },
  stepMs: {
    value: 1000 / 60,
    type: 'number',
    label: 'Step MS',
    group: 'SYSTEM',
  },
  maxSubSteps: {
    value: 5,
    type: 'number',
    label: 'Max Sub Steps',
    group: 'SYSTEM',
  },
  backgroundColor: {
    value: '#141920',
    type: 'color',
    label: 'Background Color',
    group: 'THEME',
  },
  primaryColor: {
    value: '#00382B',
    type: 'color',
    label: 'Primary Color',
    group: 'THEME',
  },
  fontFamily: {
    value: "'Chakra Petch', system-ui, sans-serif",
    type: 'string',
    label: 'Font Family',
    group: 'THEME',
  },

  // --- Rules & Shift Balancing ---
  shiftDurationSeconds: {
    value: 180,
    type: 'number',
    label: 'Shift Duration (sec)',
    group: 'Rules',
  },
  maxThermalTrips: {
    value: 3,
    type: 'number',
    label: 'Max Boot Stall Strikes',
    group: 'Rules',
  },
  diagnosticBonusPoints: {
    value: 500,
    type: 'number',
    label: 'Diagnostic Bonus Points',
    group: 'Rules',
  },
  enableDiagnostics: {
    value: true,
    type: 'boolean',
    label: 'Enable Diagnostic Checks',
    group: 'Rules',
  },

  // --- Elevator Milling Physics ---
  chokeBuildupMultiplier: {
    value: 1.0,
    type: 'number',
    label: 'Boot Choke Buildup Rate',
    group: 'Physics',
  },
  surgeFrequencyMultiplier: {
    value: 1.0,
    type: 'number',
    label: 'Inlet Surge Frequency',
    group: 'Physics',
  },
  reliefCooldownSeconds: {
    value: 6.5,
    type: 'number',
    label: 'Boot Relief Cooldown (s)',
    group: 'Physics',
  },
  reliefDurationSeconds: {
    value: 2.2,
    type: 'number',
    label: 'Boot Relief Duration (s)',
    group: 'Physics',
  },
  reliefDrainPerSecond: {
    value: 34,
    type: 'number',
    label: 'Boot Relief Drain (%/s)',
    group: 'Physics',
  },
  stallRecoverySeconds: {
    value: 2.8,
    type: 'number',
    label: 'Stall Recovery Time (s)',
    group: 'Physics',
  },
  surgeTelegraphSeconds: {
    value: 2.5,
    type: 'number',
    label: 'Surge Telegraph Lead (s)',
    group: 'Physics',
  },
  minBeltSpeedMs: {
    value: 1.0,
    type: 'number',
    label: 'Min Belt Speed (m/s)',
    group: 'Physics',
  },
  maxBeltSpeedMs: {
    value: 5.0,
    type: 'number',
    label: 'Max Belt Speed (m/s)',
    group: 'Physics',
  },
  rpmPerMs: {
    value: 58,
    type: 'number',
    label: 'Head Pulley RPM per m/s',
    group: 'Physics',
  },
  bucketCount: {
    value: 16,
    type: 'number',
    label: 'Elevator Bucket Count',
    group: 'Physics',
  },

  // --- Controls & Ergonomics ---
  keyFeedAdjustRate: {
    value: 0.48,
    type: 'number',
    label: 'Keyboard Feed Rate Speed',
    group: 'CONTROLS',
  },
  keyBeltAdjustRate: {
    value: 1.85,
    type: 'number',
    label: 'Keyboard Belt Speed Rate',
    group: 'CONTROLS',
  },
  sliderSmoothRate: {
    value: 14,
    type: 'number',
    label: 'Slider Smoothing Rate',
    group: 'CONTROLS',
  },
  touchSnapMagnetMs: {
    value: 0.14,
    type: 'number',
    label: 'Touch Target-Band Snap',
    group: 'CONTROLS',
  },

  // --- Audio ---
  defaultMusicVolume: {
    value: 0.18,
    type: 'number',
    label: 'Default Music Volume',
    group: 'AUDIO',
  },
  defaultSfxVolume: {
    value: 0.65,
    type: 'number',
    label: 'Default SFX Volume',
    group: 'AUDIO',
  },

  // --- Assets (exact proportions from read_assets_metadata) ---
  assetMillBayAspectRatio: {
    value: 1376 / 768,
    type: 'number',
    label: 'Mill Bay BG Aspect Ratio',
    group: 'ASSETS',
  },
  assetMillBayWidth: {
    value: 1376,
    type: 'number',
    label: 'Mill Bay BG Width',
    group: 'ASSETS',
  },
  assetMillBayHeight: {
    value: 768,
    type: 'number',
    label: 'Mill Bay BG Height',
    group: 'ASSETS',
  },
  assetSagmaEmblemAspectRatio: {
    value: 652 / 630,
    type: 'number',
    label: 'SAGMA Emblem Aspect Ratio',
    group: 'ASSETS',
  },
  assetSagmaEmblemWidth: {
    value: 652,
    type: 'number',
    label: 'SAGMA Emblem Width',
    group: 'ASSETS',
  },
  assetSagmaEmblemHeight: {
    value: 630,
    type: 'number',
    label: 'SAGMA Emblem Height',
    group: 'ASSETS',
  },
  assetWheatIconAspectRatio: {
    value: 498 / 458,
    type: 'number',
    label: 'Wheat Icon Aspect Ratio',
    group: 'ASSETS',
  },
  assetWheatIconWidth: {
    value: 498,
    type: 'number',
    label: 'Wheat Icon Width',
    group: 'ASSETS',
  },
  assetWheatIconHeight: {
    value: 458,
    type: 'number',
    label: 'Wheat Icon Height',
    group: 'ASSETS',
  },
  assetWhiteMaizeIconAspectRatio: {
    value: 590 / 554,
    type: 'number',
    label: 'White Maize Icon Aspect Ratio',
    group: 'ASSETS',
  },
  assetWhiteMaizeIconWidth: {
    value: 590,
    type: 'number',
    label: 'White Maize Icon Width',
    group: 'ASSETS',
  },
  assetWhiteMaizeIconHeight: {
    value: 554,
    type: 'number',
    label: 'White Maize Icon Height',
    group: 'ASSETS',
  },
  assetConsoleAspectRatio: {
    value: 417 / 625,
    type: 'number',
    label: 'Control Console Aspect Ratio',
    group: 'ASSETS',
  },
  assetConsoleWidth: {
    value: 112,
    type: 'number',
    label: 'Control Console Draw Width',
    group: 'ASSETS',
  },
  assetConsoleHeight: {
    value: 168,
    type: 'number',
    label: 'Control Console Draw Height',
    group: 'ASSETS',
  },
  assetOperatorFrameWidth: {
    value: 512,
    type: 'number',
    label: 'Operator Sheet Frame Width',
    group: 'ASSETS',
  },
  assetOperatorFrameHeight: {
    value: 512,
    type: 'number',
    label: 'Operator Sheet Frame Height',
    group: 'ASSETS',
  },
  assetOperatorDrawSize: {
    value: 186,
    type: 'number',
    label: 'Operator Canvas Draw Size',
    group: 'ASSETS',
  },
  assetHeadRefAspectRatio: {
    value: 1.0,
    type: 'number',
    label: 'Elevator Head Ref Aspect Ratio',
    group: 'ASSETS',
  },
  assetElevatorRefAspectRatio: {
    value: 1.0,
    type: 'number',
    label: 'Elevator Full Ref Aspect Ratio',
    group: 'ASSETS',
  },
};

// Merge customized config values if present (injected by Playground)
const {playgroundConfig} = globalThis as {
  playgroundConfig?: Record<string, unknown>;
};
if (playgroundConfig) {
  for (const [key, value] of Object.entries(playgroundConfig)) {
    if (key in CONFIG) {
      Object.assign(CONFIG[key as keyof typeof CONFIG], {value});
    }
  }
}

/**
 * Type helper for reading values in game code
 */
export type ConfigKey = keyof typeof CONFIG;

/**
 * Gets a configuration value by key.
 */
export function getConfig<K extends ConfigKey>(
  key: K,
): (typeof CONFIG)[K]['value'] {
  return CONFIG[key].value;
}

export const PRESETS = {};

// ============================================================================
// GAME-SPECIFIC DOMAIN DATA (SAGMA Operators, Grain Modes, Diagnostic Checks)
// ============================================================================

export type OperatorId = 'aisha' | 'caleb' | 'thabo' | 'priya';

export interface OperatorProfile {
  id: OperatorId;
  name: string;
  role: string;
  badgeCode: string;
  assetKey: string;
  tagline: string;
}

export const OPERATORS: readonly OperatorProfile[] = [
  {
    id: 'aisha',
    name: 'Aisha Wheatley',
    role: 'QA Specialist',
    badgeCode: 'SAGMA-TECH-002',
    assetKey: 'operator_aisha',
    tagline: 'Precision discharge & cleanroom quality lead',
  },
  {
    id: 'caleb',
    name: 'Caleb Millstone',
    role: 'Milling Engineer',
    badgeCode: 'SAGMA-ENG-003',
    assetKey: 'operator_caleb',
    tagline: 'Head pulley kinematics & belt speed specialist',
  },
  {
    id: 'thabo',
    name: 'Thabo Grainwell',
    role: 'Head Miller',
    badgeCode: 'SAGMA-OPS-001',
    assetKey: 'operator_thabo',
    tagline: 'Senior shift commander & surge control veteran',
  },
  {
    id: 'priya',
    name: 'Priya Sifter',
    role: 'Process Technician',
    badgeCode: 'SAGMA-OPS-004',
    assetKey: 'operator_priya',
    tagline: 'High-throughput intake & boot relief specialist',
  },
] as const;

export type GrainModeId = 'standard' | 'expert';

export interface GrainModeSpec {
  id: GrainModeId;
  label: string;
  shortLabel: string;
  grainName: string;
  difficultyTag: string;
  assetKey: string;
  densityKgM3: number;
  baseOptimalSpeedMs: number;
  feedSpeedSlopeMs: number;
  optimalHalfBandMs: number;
  maxThroughputTph: number;
  chokeRateMultiplier: number;
  surgeStrength: number;
  surgeIntervalMin: number;
  surgeIntervalMax: number;
  slipChance: number;
  scoreMultiplier: number;
  kernelColors: readonly [string, string, string];
  summary: string;
}

export const GRAIN_MODES: Record<GrainModeId, GrainModeSpec> = {
  standard: {
    id: 'standard',
    label: 'STANDARD MODE',
    shortLabel: 'WHEAT',
    grainName: 'Light Natural Wheat',
    difficultyTag: 'Forgiving Flow',
    assetKey: 'wheat_grain_icon',
    densityKgM3: 780,
    baseOptimalSpeedMs: 2.35,
    feedSpeedSlopeMs: 0.95,
    optimalHalfBandMs: 0.56,
    maxThroughputTph: 120,
    chokeRateMultiplier: 1.0,
    surgeStrength: 0.24,
    surgeIntervalMin: 18,
    surgeIntervalMax: 25,
    slipChance: 0.25,
    scoreMultiplier: 1.0,
    kernelColors: [
      THEME.wheatPrimary,
      THEME.wheatHighlight,
      THEME.wheatShadow,
    ],
    summary:
      'Golden-tan wheat kernels, smooth scoop dynamics, and a wider centrifugal speed band.',
  },
  expert: {
    id: 'expert',
    label: 'EXPERT MODE',
    shortLabel: 'WHITE MAIZE',
    grainName: 'Bright White Maize',
    difficultyTag: 'High Density',
    assetKey: 'white_maize_icon',
    densityKgM3: 940,
    baseOptimalSpeedMs: 2.8,
    feedSpeedSlopeMs: 1.05,
    optimalHalfBandMs: 0.35,
    maxThroughputTph: 155,
    chokeRateMultiplier: 1.42,
    surgeStrength: 0.32,
    surgeIntervalMin: 13,
    surgeIntervalMax: 19,
    slipChance: 0.45,
    scoreMultiplier: 1.35,
    // Strictly pure white maize kernels — never yellow!
    kernelColors: [
      THEME.maizePrimary,
      THEME.maizeHighlight,
      THEME.maizeShadow,
    ],
    summary:
      'Pure white maize kernels with higher bulk density, heavier boot load, and a tighter centrifugal band.',
  },
};

export interface DiagnosticQuestion {
  id: string;
  triggerTag: 'surge' | 'underspeed' | 'overspeed' | 'slip' | 'choke' | 'maize';
  alertTitle: string;
  symptom: string;
  options: readonly [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: readonly DiagnosticQuestion[] = [
  {
    id: 'diag_underspeed_backleg',
    triggerTag: 'underspeed',
    alertTitle: 'HEAD PULLEY UNDER-SPEED DETECTED',
    symptom:
      'Grain is dropping early out of ascending buckets and cascading down the return leg into the boot. What is the correct mechanical fix?',
    options: [
      'Increase Head Drive Belt Speed into the optimal centrifugal band so grain throws cleanly into the discharge chute.',
      'Open the Inlet Slide Gate to 100% to force more grain upward through the casing.',
      'Shut off the head drive motor completely until the down-leg stops rattling.',
    ],
    correctIndex: 0,
    explanation:
      'Too-low belt speed reduces centrifugal force at the head pulley, causing gravity drop (under-speed back-legging). Raising belt speed into the target band restores clean parabolic discharge.',
  },
  {
    id: 'diag_overspeed_backleg',
    triggerTag: 'overspeed',
    alertTitle: 'OVER-SPEED HOOD IMPACT ALARM',
    symptom:
      'Belt speed is above the centrifugal ceiling, flinging grain against the upper head hood where it rebounds down the return leg. How do you resolve this?',
    options: [
      'Reduce Belt Speed back into the glowing centrifugal target band to align the trajectory with the chute throat.',
      'Engage maximum RPM to blast kernels past the hood baffle.',
      'Close the discharge chute damper while keeping belt RPM maxed.',
    ],
    correctIndex: 0,
    explanation:
      'Excessive head pulley RPM throws kernels prematurely against the top casing hood, creating over-speed back-legging and grain breakage. Lowering speed restores clean chute entry.',
  },
  {
    id: 'diag_inlet_surge',
    triggerTag: 'surge',
    alertTitle: 'INLET HOPPER FEED SURGE',
    symptom:
      'An upstream silo valve surge just raised boot grain level past 70%. What is the safest immediate two-step response?',
    options: [
      'Throttle down the Inlet Slide Gate and match Belt Speed (or pulse Boot Relief if >80%) until boot load drops below 60%.',
      'Drop Belt Speed to minimum so buckets scoop more gently while keeping the slide gate fully open.',
      'Ignore the boot gauge until the motor thermal overload trips automatically.',
    ],
    correctIndex: 0,
    explanation:
      'Throttling the Inlet Slide Gate stops excess inflow immediately, while keeping Belt Speed inside the centrifugal window (and pulsing Boot Relief if critical) clears accumulated grain safely.',
  },
  {
    id: 'diag_belt_slip',
    triggerTag: 'slip',
    alertTitle: 'HEAD PULLEY BELT SLIP EVENT',
    symptom:
      'Drive motor current is rising while bucket velocity sags due to boot overload and belt slip on the head pulley. What should the operator do first?',
    options: [
      'Reduce feed rate and pulse Emergency Boot Relief / Jog Mode to relieve boot drag and restore belt traction.',
      'Push the Inlet Slide Gate higher to pack the boot tighter against the belt.',
      'Run continuously at 100% boot fill to let friction warm the head pulley.',
    ],
    correctIndex: 0,
    explanation:
      'Belt slip is commonly triggered by heavy boot resistance and creates dangerous frictional heat. Reducing feed and relieving the boot restores pulley grip and prevents thermal shutdown.',
  },
  {
    id: 'diag_boot_choke_risk',
    triggerTag: 'choke',
    alertTitle: 'CRITICAL BOOT LOAD (80%+ WARNING)',
    symptom:
      'The Boot Load Gauge is flashing crimson above 80% as grain packs tightly around the tail pulley. What action prevents a catastrophic stall?',
    options: [
      'Throttle back the Inlet Slide Gate and activate Emergency Boot Relief / Jog Mode to clear the packed boot.',
      'Reverse the feed slider up to 95% to push the blockage through the up-leg.',
      'Cut Belt Speed to 1.0 m/s while keeping full inlet flow.',
    ],
    correctIndex: 0,
    explanation:
      'Cutting inlet feed while pulsing Emergency Boot Relief clears packed grain around the tail pulley before torque spikes stall the elevator and trip the motor thermal breaker.',
  },
  {
    id: 'diag_white_maize_density',
    triggerTag: 'maize',
    alertTitle: 'GRAIN DENSITY & CENTRIFUGAL TUNING',
    symptom:
      'Heavier grain streams like bright White Maize exert higher load per bucket than Light Natural Wheat. How does that affect elevator control?',
    options: [
      'White Maize requires tighter centrifugal belt-speed precision and faster feed throttling during surges to avoid boot chokes.',
      'White Maize floats freely and needs half the belt speed of Light Natural Wheat.',
      'Grain bulk density has zero impact on boot load or centrifugal throw.',
    ],
    correctIndex: 0,
    explanation:
      'Higher bulk density increases bucket mass and boot drag, narrowing the clean centrifugal discharge window and accelerating boot fill whenever feed outpaces belt capacity.',
  },
  {
    id: 'diag_discharge_eff',
    triggerTag: 'underspeed',
    alertTitle: 'DISCHARGE EFFICIENCY DROP',
    symptom:
      'Throughput (t/h) has dropped even though buckets are full entering the up-leg. Which indicator best confirms back-legging?',
    options: [
      'Grain cascading down the right-hand return leg while Discharge Efficiency falls and Boot Load steadily climbs.',
      'A steady emerald Boot Load below 40% with clear down-leg casing.',
      'Smooth parabolic grain flow entering the discharge chute center.',
    ],
    correctIndex: 0,
    explanation:
      'When grain fails to clear the discharge throat, it recirculates down the return leg back into the boot—simultaneously cutting net t/h and inflating boot fill.',
  },
  {
    id: 'diag_preventive_balance',
    triggerTag: 'surge',
    alertTitle: 'SHIFT EFFICIENCY OPTIMIZATION',
    symptom:
      'You want maximum clean tonnes/hour without triggering a boot choke. What operating balance achieves peak SAGMA efficiency?',
    options: [
      'Hold Belt Speed centered inside the glowing target band and scale Inlet Feed Rate up only as fast as the boot stays emerald (<60%).',
      'Alternate rapidly between 0% and 100% belt speed every two seconds.',
      'Keep the Inlet Slide Gate locked at 100% regardless of incoming silo surges.',
    ],
    correctIndex: 0,
    explanation:
      'Matching a high, steady Inlet Feed Rate with centered centrifugal Belt Speed maximizes bucket fill and clean chute discharge while keeping safe headroom in the boot for surges.',
  },
];
