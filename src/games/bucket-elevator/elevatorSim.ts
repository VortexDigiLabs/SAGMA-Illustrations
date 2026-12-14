import {
  DIAGNOSTIC_QUESTIONS,
  DiagnosticQuestion,
  GRAIN_MODES,
  GrainModeId,
  OPERATORS,
  OperatorId,
  THEME,
  getConfig,
} from './constants';
import {SpriteAnimationState, SpriteRenderer} from './SpriteRenderer';
import {clamp, drawAsset, drawBackground, gameAudio} from './utils/helper';

// ============================================================================
// LAYOUT GEOMETRY (SINGLE SOURCE OF TRUTH FOR RENDERING + POINTER HIT-TESTING)
// ============================================================================

export const CANVAS_W = 1376;
export const CANVAS_H = 768;

export const UI_ZONES = {
  // Left Panel: Inlet Slide Gate Vertical Fader
  feedSliderHit: {x: 34, y: 266, w: 152, h: 468},
  feedTrack: {x: 108, top: 326, bottom: 676},

  // Left Panel: Clickable Mini-Map Nodes
  miniMapNodes: {
    head: {x: 194, y: 294, w: 142, h: 90},
    belt: {x: 194, y: 392, w: 142, h: 90},
    boot: {x: 194, y: 490, w: 142, h: 90},
  },

  // Right Panel: Head Drive Belt Speed Vertical Fader
  speedSliderHit: {x: 1034, y: 148, w: 306, h: 416},
  speedTrack: {x: 1186, top: 184, bottom: 522},

  // Right Panel: Emergency Boot Relief / Jog Lever
  reliefButtonHit: {x: 1044, y: 582, w: 286, h: 148},
} as const;

export const ELEVATOR_GEOM = {
  centerX: 774,
  headY: 136,
  bootY: 616,
  pulleyRadius: 60,
  legWidth: 72,
  upLegCenterX: 774 - 60,
  downLegCenterX: 774 + 60,
  floorY: 590,
} as const;

export type MiniMapZoneId = 'head' | 'belt' | 'boot';
export type DischargeRegime = 'optimal' | 'underspeed' | 'overspeed' | 'slip' | 'stalled';

export interface BucketUnit {
  /** Normalized progress around the closed belt loop [0, 1). */
  t: number;
  /** Grain fill fraction [0, 1]. */
  fill: number;
  /** Whether this bucket already discharged on the current head pass. */
  discharged: boolean;
}

export interface GrainParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  colorIndex: 0 | 1 | 2;
  kind: 'inlet' | 'discharge' | 'backleg' | 'relief_air' | 'spark';
  life: number;
  maxLife: number;
}

export interface FloatingPopup {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface ActiveDiagnosticPrompt {
  question: DiagnosticQuestion;
  /** Shuffled display indices mapping displayIndex -> originalOptionIndex. */
  optionOrder: number[];
  selectedDisplayIndex: number | null;
  wasCorrect: boolean | null;
}

export interface TelemetrySnapshot {
  timeRemaining: number;
  score: number;
  totalTonnes: number;
  throughputTph: number;
  bootFill: number;
  dischargeEfficiency: number;
  beltSpeedMs: number;
  rpm: number;
  feedRatePct: number;
  stalls: number;
  maxStalls: number;
  regime: DischargeRegime;
  diagnosticsAnswered: number;
  diagnosticsCorrect: number;
  chokePreventionRating: number;
  launchCountdown: number;
  activeAlertText: string | null;
}

export interface ElevatorSimState {
  grainMode: GrainModeId;
  operatorId: OperatorId;

  // Core shift clock & scoring
  shiftDuration: number;
  elapsed: number;
  timeRemaining: number;
  launchCountdown: number;
  score: number;
  totalTonnes: number;
  throughputTph: number;
  optimalStreakTime: number;
  chokeSafeSeconds: number;
  activeSeconds: number;
  lastTonneMilestone: number;

  // Player controls (target vs actual)
  feedTarget: number; // 0..1
  feedRate: number; // 0..1 smoothed
  speedTargetMs: number; // 1.0..5.0 m/s
  beltSpeedMs: number; // commanded smoothed m/s
  actualBeltSpeedMs: number; // real belt speed (affected by slip/stall/jog)

  // Elevator physics state
  bootFill: number; // 0..100
  dischargeEfficiency: number; // 0..100
  backLegRate: number; // 0..1
  regime: DischargeRegime;
  beltPhase: number; // 0..1
  headAngle: number; // radians
  tailAngle: number; // radians
  motorTempC: number; // 42..115 C

  // Hazards & surges
  surgeTelegraphTimer: number;
  surgeActiveTimer: number;
  surgeStrength: number;
  nextHazardTimer: number;
  beltSlipTimer: number;

  // Stall & thermal trips
  stalls: number;
  stallRecoveryTimer: number;
  stallGraceTimer: number;

  // Emergency Boot Relief / Jog Mode
  reliefActiveTimer: number;
  reliefCooldown: number;

  // Diagnostics scheduling
  diagnosticTriggerTimes: number[];
  nextDiagnosticIndex: number;
  usedDiagnosticIds: string[];
  diagnosticsAnswered: number;
  diagnosticsCorrect: number;

  // Visuals, feedback & inspection
  selectedMiniMapZone: MiniMapZoneId;
  shakeIntensity: number;
  alarmFlashPhase: number;
  buzzerCooldown: number;
  grainFlowAudioTick: number;
  operatorMoodTimer: number;
  operatorMood: 'idle' | 'alert' | 'celebrate';
  operatorCallout: string | null;
  operatorCalloutTimer: number;
  operatorAnim: SpriteAnimationState;
  buckets: BucketUnit[];
  particles: GrainParticle[];
  popups: FloatingPopup[];
}

export interface StepResult {
  triggerDiagnostic: ActiveDiagnosticPrompt | null;
  shiftVictory: boolean;
  thermalTripGameOver: boolean;
}

// ============================================================================
// HELPER MATH
// ============================================================================

export function getOptimalSpeedMs(
  grainMode: GrainModeId,
  feedRate: number,
): number {
  const spec = GRAIN_MODES[grainMode];
  return spec.baseOptimalSpeedMs + clamp(feedRate, 0, 1) * spec.feedSpeedSlopeMs;
}

export function getOptimalHalfBandMs(
  grainMode: GrainModeId,
  assistOn: boolean,
): number {
  const base = GRAIN_MODES[grainMode].optimalHalfBandMs;
  return assistOn ? base * 1.25 : base;
}

function approach(current: number, target: number, rate: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

export function createInitialSimState(
  grainMode: GrainModeId,
  operatorId: OperatorId,
): ElevatorSimState {
  const shiftDuration = Math.max(30, getConfig('shiftDurationSeconds'));
  const initialFeed = 0.52;
  const initialSpeed = getOptimalSpeedMs(grainMode, initialFeed);
  const bucketCount = Math.max(8, Math.round(getConfig('bucketCount')));

  const buckets: BucketUnit[] = [];
  for (let i = 0; i < bucketCount; i++) {
    const t = i / bucketCount;
    buckets.push({
      t,
      fill: t < 0.42 ? 0.55 : 0,
      discharged: t >= 0.42,
    });
  }

  // Schedule 4 diagnostic checkpoints spaced cleanly across the shift
  const diagnosticTriggerTimes = [
    shiftDuration * 0.22,
    shiftDuration * 0.46,
    shiftDuration * 0.69,
    shiftDuration * 0.87,
  ];

  return {
    grainMode,
    operatorId,
    shiftDuration,
    elapsed: 0,
    timeRemaining: shiftDuration,
    launchCountdown: 1.5,
    score: 0,
    totalTonnes: 0,
    throughputTph: 0,
    optimalStreakTime: 0,
    chokeSafeSeconds: 0,
    activeSeconds: 0,
    lastTonneMilestone: 0,

    feedTarget: initialFeed,
    feedRate: initialFeed,
    speedTargetMs: initialSpeed,
    beltSpeedMs: initialSpeed,
    actualBeltSpeedMs: initialSpeed,

    bootFill: 26,
    dischargeEfficiency: 96,
    backLegRate: 0,
    regime: 'optimal',
    beltPhase: 0,
    headAngle: 0,
    tailAngle: 0,
    motorTempC: 48,

    surgeTelegraphTimer: 0,
    surgeActiveTimer: 0,
    surgeStrength: 0,
    nextHazardTimer: 11,
    beltSlipTimer: 0,

    stalls: 0,
    stallRecoveryTimer: 0,
    stallGraceTimer: 0,

    reliefActiveTimer: 0,
    reliefCooldown: 0,

    diagnosticTriggerTimes,
    nextDiagnosticIndex: 0,
    usedDiagnosticIds: [],
    diagnosticsAnswered: 0,
    diagnosticsCorrect: 0,

    selectedMiniMapZone: 'boot',
    shakeIntensity: 0,
    alarmFlashPhase: 0,
    buzzerCooldown: 0,
    grainFlowAudioTick: 0,
    operatorMoodTimer: 0,
    operatorMood: 'idle',
    operatorCallout: 'SHIFT READY — BALANCE FEED & SPEED',
    operatorCalloutTimer: 3.5,
    operatorAnim: {currentAction: 'IDLE', currentFrame: 0, timer: 0},
    buckets,
    particles: [],
    popups: [],
  };
}

export function triggerEmergencyBootRelief(
  sim: ElevatorSimState,
  assistOn: boolean,
): boolean {
  if (sim.reliefCooldown > 0 && sim.stallRecoveryTimer <= 0) {
    gameAudio.playCrispClick();
    return false;
  }
  const baseCooldown = getConfig('reliefCooldownSeconds');
  sim.reliefActiveTimer = getConfig('reliefDurationSeconds');
  sim.reliefCooldown = assistOn ? baseCooldown * 0.8 : baseCooldown;
  sim.beltSlipTimer = 0;

  if (sim.stallRecoveryTimer > 0) {
    sim.stallRecoveryTimer = 0;
    sim.bootFill = Math.min(sim.bootFill, 52);
    sim.stallGraceTimer = 2.0;
    sim.popups.push({
      x: ELEVATOR_GEOM.centerX,
      y: ELEVATOR_GEOM.bootY - 50,
      text: 'STALL CLEARED — JOG RELIEF!',
      color: THEME.academyGold,
      life: 0,
      maxLife: 1.5,
    });
  } else {
    sim.popups.push({
      x: ELEVATOR_GEOM.centerX + 40,
      y: ELEVATOR_GEOM.bootY - 30,
      text: 'BOOT RELIEF & JOG ACTIVE',
      color: THEME.forestEmerald,
      life: 0,
      maxLife: 1.3,
    });
  }

  sim.shakeIntensity = Math.max(sim.shakeIntensity, 7);
  sim.operatorCallout = 'BOOT RELIEF BYPASS ENGAGED!';
  sim.operatorCalloutTimer = 2.2;
  gameAudio.playShieldBlock();
  gameAudio.playJumpLandingThud();

  // Pneumatic relief burst particles
  for (let i = 0; i < 16; i++) {
    sim.particles.push({
      x: ELEVATOR_GEOM.centerX + 108,
      y: ELEVATOR_GEOM.bootY + 24 + (Math.random() - 0.5) * 44,
      vx: 110 + Math.random() * 140,
      vy: (Math.random() - 0.5) * 70,
      size: 4 + Math.random() * 6,
      colorIndex: 1,
      kind: 'relief_air',
      life: 0,
      maxLife: 0.45 + Math.random() * 0.35,
    });
  }
  return true;
}

function buildDiagnosticPrompt(sim: ElevatorSimState): ActiveDiagnosticPrompt {
  // Prefer a question matching the current operational condition
  let preferredTag: DiagnosticQuestion['triggerTag'] = 'surge';
  if (sim.beltSlipTimer > 0) {
    preferredTag = 'slip';
  } else if (sim.bootFill >= 70) {
    preferredTag = 'choke';
  } else if (sim.regime === 'underspeed') {
    preferredTag = 'underspeed';
  } else if (sim.regime === 'overspeed') {
    preferredTag = 'overspeed';
  } else if (sim.grainMode === 'expert' && !sim.usedDiagnosticIds.includes('diag_white_maize_density')) {
    preferredTag = 'maize';
  }

  const unused = DIAGNOSTIC_QUESTIONS.filter(
    (q) => !sim.usedDiagnosticIds.includes(q.id),
  );
  const pool = unused.length > 0 ? unused : [...DIAGNOSTIC_QUESTIONS];
  const chosen =
    pool.find((q) => q.triggerTag === preferredTag) ??
    pool[Math.floor(Math.random() * pool.length)];

  sim.usedDiagnosticIds.push(chosen.id);

  // Shuffle option presentation deterministically-randomly
  const order = [0, 1, 2];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  return {
    question: chosen,
    optionOrder: order,
    selectedDisplayIndex: null,
    wasCorrect: null,
  };
}

export function resolveDiagnosticAnswer(
  sim: ElevatorSimState,
  wasCorrect: boolean,
): number {
  sim.diagnosticsAnswered += 1;
  if (wasCorrect) {
    sim.diagnosticsCorrect += 1;
    const bonus = Math.round(getConfig('diagnosticBonusPoints'));
    sim.score += bonus;
    // Clear active surge/slip and ease boot load as mechanical reward
    sim.surgeActiveTimer = 0;
    sim.surgeTelegraphTimer = 0;
    sim.surgeStrength = 0;
    sim.beltSlipTimer = 0;
    sim.bootFill = Math.max(15, sim.bootFill - 28);
    sim.stallGraceTimer = 2.0;
    sim.operatorMood = 'celebrate';
    sim.operatorMoodTimer = 2.6;
    sim.operatorCallout = `EXCELLENT FIX! +${bonus} SAFETY BONUS`;
    sim.operatorCalloutTimer = 3.0;
    sim.popups.push({
      x: ELEVATOR_GEOM.centerX,
      y: 260,
      text: `+${bonus} DIAGNOSTIC BONUS`,
      color: THEME.academyGold,
      life: 0,
      maxLife: 1.9,
    });
    gameAudio.playPowerupChime();
    return bonus;
  } else {
    // Still clear extreme spike slightly so player isn't trapped on resume
    sim.surgeActiveTimer = Math.min(sim.surgeActiveTimer, 2.5);
    sim.bootFill = Math.min(sim.bootFill, 78);
    sim.operatorMood = 'alert';
    sim.operatorMoodTimer = 1.8;
    sim.operatorCallout = 'CHECK MECHANICAL FIX & STABILIZE!';
    sim.operatorCalloutTimer = 2.6;
    gameAudio.playErrorBuzz();
    return 0;
  }
}

export function getTelemetrySnapshot(sim: ElevatorSimState): TelemetrySnapshot {
  const maxStalls = Math.max(1, Math.round(getConfig('maxThermalTrips')));
  const chokePreventionRating =
    sim.activeSeconds > 0.5
      ? clamp(
          Math.round(
            (sim.chokeSafeSeconds / sim.activeSeconds) * 100 - sim.stalls * 12,
          ),
          0,
          100,
        )
      : 100;

  let activeAlertText: string | null = null;
  if (sim.stallRecoveryTimer > 0) {
    activeAlertText = 'BOOT CHOKE STALL! ENGAGE RELIEF';
  } else if (sim.bootFill >= 80) {
    activeAlertText = 'CRITICAL BOOT LOAD! THROTTLE GATE / RELIEF';
  } else if (sim.beltSlipTimer > 0) {
    activeAlertText = 'BELT DRIVE SLIP DETECTED!';
  } else if (sim.surgeTelegraphTimer > 0) {
    activeAlertText = `INLET SURGE IN ${sim.surgeTelegraphTimer.toFixed(1)}s`;
  } else if (sim.surgeActiveTimer > 0) {
    activeAlertText = 'INLET FEED SURGE ACTIVE!';
  } else if (sim.regime === 'underspeed') {
    activeAlertText = 'UNDER-SPEED BACK-LEGGING — RAISE RPM';
  } else if (sim.regime === 'overspeed') {
    activeAlertText = 'OVER-SPEED HOOD IMPACT — LOWER RPM';
  }

  return {
    timeRemaining: sim.timeRemaining,
    score: Math.round(sim.score),
    totalTonnes: sim.totalTonnes,
    throughputTph: sim.throughputTph,
    bootFill: sim.bootFill,
    dischargeEfficiency: sim.dischargeEfficiency,
    beltSpeedMs: sim.actualBeltSpeedMs,
    rpm: Math.round(sim.actualBeltSpeedMs * getConfig('rpmPerMs')),
    feedRatePct: Math.round(sim.feedRate * 100),
    stalls: sim.stalls,
    maxStalls,
    regime: sim.regime,
    diagnosticsAnswered: sim.diagnosticsAnswered,
    diagnosticsCorrect: sim.diagnosticsCorrect,
    chokePreventionRating,
    launchCountdown: sim.launchCountdown,
    activeAlertText,
  };
}

// ============================================================================
// PER-FRAME SIMULATION STEP
// ============================================================================

export function stepElevatorSimulation(
  sim: ElevatorSimState,
  dt: number,
  controls: {
    feedDeltaKey: number; // -1, 0, +1
    speedDeltaKey: number; // -1, 0, +1
    reliefPressedEdge: boolean;
    assistOn: boolean;
  },
  operatorRenderer: SpriteRenderer | null,
): StepResult {
  const spec = GRAIN_MODES[sim.grainMode];
  const minSpeed = getConfig('minBeltSpeedMs');
  const maxSpeed = getConfig('maxBeltSpeedMs');
  const smoothRate = getConfig('sliderSmoothRate');

  sim.alarmFlashPhase += dt * 7.5;
  sim.shakeIntensity = Math.max(0, sim.shakeIntensity - dt * 22);
  if (sim.operatorCalloutTimer > 0) {
    sim.operatorCalloutTimer = Math.max(0, sim.operatorCalloutTimer - dt);
    if (sim.operatorCalloutTimer <= 0) sim.operatorCallout = null;
  }

  // Update operator sprite animation every frame
  let desiredAction: 'IDLE' | 'HURT' | 'JUMP' = 'IDLE';
  if (sim.operatorMood === 'celebrate' && sim.operatorMoodTimer > 0) {
    desiredAction = 'JUMP';
  } else if (
    sim.stallRecoveryTimer > 0 ||
    sim.bootFill >= 78 ||
    sim.beltSlipTimer > 0 ||
    (sim.operatorMood === 'alert' && sim.operatorMoodTimer > 0)
  ) {
    desiredAction = 'HURT';
  }
  if (sim.operatorMoodTimer > 0) {
    sim.operatorMoodTimer = Math.max(0, sim.operatorMoodTimer - dt);
    if (sim.operatorMoodTimer <= 0) sim.operatorMood = 'idle';
  }
  if (sim.operatorAnim.currentAction !== desiredAction) {
    sim.operatorAnim = {currentAction: desiredAction, currentFrame: 0, timer: 0};
  }
  if (operatorRenderer) {
    sim.operatorAnim = operatorRenderer.getNextState(sim.operatorAnim, dt);
  }

  // Keyboard continuous adjustments (active even during launch countdown)
  if (controls.feedDeltaKey !== 0) {
    sim.feedTarget = clamp(
      sim.feedTarget + controls.feedDeltaKey * getConfig('keyFeedAdjustRate') * dt,
      0,
      1,
    );
  }
  if (controls.speedDeltaKey !== 0) {
    sim.speedTargetMs = clamp(
      sim.speedTargetMs +
        controls.speedDeltaKey * getConfig('keyBeltAdjustRate') * dt,
      minSpeed,
      maxSpeed,
    );
  }

  // Smooth commanded sliders
  sim.feedRate = approach(sim.feedRate, sim.feedTarget, smoothRate, dt);
  sim.beltSpeedMs = approach(sim.beltSpeedMs, sim.speedTargetMs, smoothRate, dt);

  // Post-start launch beat (freezes timer & hazards briefly until thumbs reach controls)
  if (sim.launchCountdown > 0) {
    const manualAdjustment =
      controls.feedDeltaKey !== 0 || controls.speedDeltaKey !== 0;
    if (manualAdjustment && sim.launchCountdown < 1.1) {
      sim.launchCountdown = 0;
    } else {
      sim.launchCountdown = Math.max(0, sim.launchCountdown - dt);
    }
    // Keep belt circulating smoothly visually during launch beat
    const loopSpeed = sim.beltSpeedMs * 0.14;
    sim.beltPhase = (sim.beltPhase + loopSpeed * dt) % 1;
    sim.headAngle += sim.beltSpeedMs * 2.2 * dt;
    sim.tailAngle += sim.beltSpeedMs * 2.2 * dt;
    updateBucketsAndParticles(sim, dt, 0.96, 0, false);
    return {
      triggerDiagnostic: null,
      shiftVictory: false,
      thermalTripGameOver: false,
    };
  }

  // Handle Emergency Boot Relief press
  if (controls.reliefPressedEdge) {
    triggerEmergencyBootRelief(sim, controls.assistOn);
  }

  // Advance shift timer
  sim.elapsed += dt;
  sim.timeRemaining = Math.max(0, sim.shiftDuration - sim.elapsed);
  sim.activeSeconds += dt;

  // Cooldowns
  if (sim.reliefCooldown > 0) {
    sim.reliefCooldown = Math.max(0, sim.reliefCooldown - dt);
  }
  if (sim.reliefActiveTimer > 0) {
    sim.reliefActiveTimer = Math.max(0, sim.reliefActiveTimer - dt);
  }
  if (sim.stallGraceTimer > 0) {
    sim.stallGraceTimer = Math.max(0, sim.stallGraceTimer - dt);
  }
  if (sim.buzzerCooldown > 0) {
    sim.buzzerCooldown = Math.max(0, sim.buzzerCooldown - dt);
  }

  // Diagnostic Check trigger check (3 to 4 checkpoints per shift)
  if (
    getConfig('enableDiagnostics') &&
    sim.nextDiagnosticIndex < sim.diagnosticTriggerTimes.length &&
    sim.elapsed >= sim.diagnosticTriggerTimes[sim.nextDiagnosticIndex] &&
    sim.stallRecoveryTimer <= 0
  ) {
    sim.nextDiagnosticIndex += 1;
    gameAudio.playConfirmSelect();
    return {
      triggerDiagnostic: buildDiagnosticPrompt(sim),
      shiftVictory: false,
      thermalTripGameOver: false,
    };
  }

  // Escalation factor across the 3-minute shift (1.0 -> 1.45)
  const shiftProgress = clamp(sim.elapsed / sim.shiftDuration, 0, 1);
  const escalation = 1 + shiftProgress * 0.42;

  // Hazard Scheduler (Inlet Feed Surges & Belt Drive Slip Events)
  if (
    sim.surgeTelegraphTimer <= 0 &&
    sim.surgeActiveTimer <= 0 &&
    sim.beltSlipTimer <= 0 &&
    sim.stallRecoveryTimer <= 0
  ) {
    sim.nextHazardTimer -= dt * getConfig('surgeFrequencyMultiplier') * escalation;
    if (sim.nextHazardTimer <= 0) {
      const doSlip =
        sim.elapsed > 32 && Math.random() < spec.slipChance && sim.bootFill > 22;
      if (doSlip) {
        sim.beltSlipTimer = 4.6 + Math.random() * 2.2;
        sim.operatorCallout = 'BELT DRIVE SLIP — RELIEVE LOAD!';
        sim.operatorCalloutTimer = 3.0;
        sim.selectedMiniMapZone = 'belt';
        gameAudio.playErrorBuzz();
      } else {
        sim.surgeTelegraphTimer = getConfig('surgeTelegraphSeconds');
        sim.surgeStrength =
          spec.surgeStrength * (0.9 + shiftProgress * 0.35);
        sim.operatorCallout = 'SURGE INCOMING! PREPARE INLET GATE';
        sim.operatorCalloutTimer = 2.8;
        sim.selectedMiniMapZone = 'boot';
        gameAudio.playConfirmSelect();
      }
      sim.nextHazardTimer =
        spec.surgeIntervalMin +
        Math.random() * (spec.surgeIntervalMax - spec.surgeIntervalMin);
    }
  }

  // Surge telegraph -> active surge transition
  if (sim.surgeTelegraphTimer > 0) {
    sim.surgeTelegraphTimer -= dt;
    if (sim.surgeTelegraphTimer <= 0) {
      sim.surgeTelegraphTimer = 0;
      sim.surgeActiveTimer = 5.5 + Math.random() * 2.5;
      sim.operatorCallout = 'INLET FEED SURGE! THROTTLE GATE!';
      sim.operatorCalloutTimer = 2.6;
      gameAudio.playErrorBuzz();
    }
  } else if (sim.surgeActiveTimer > 0) {
    sim.surgeActiveTimer = Math.max(0, sim.surgeActiveTimer - dt);
    if (sim.surgeActiveTimer <= 0) {
      sim.surgeStrength = 0;
    }
  }

  if (sim.beltSlipTimer > 0) {
    sim.beltSlipTimer = Math.max(0, sim.beltSlipTimer - dt);
  }

  // Handle active Boot Choke Stall recovery
  if (sim.stallRecoveryTimer > 0) {
    sim.stallRecoveryTimer -= dt;
    sim.actualBeltSpeedMs = approach(sim.actualBeltSpeedMs, 0, 10, dt);
    sim.throughputTph = 0;
    sim.dischargeEfficiency = 0;
    sim.regime = 'stalled';
    sim.motorTempC = approach(sim.motorTempC, 106, 2.5, dt);
    if (sim.stallRecoveryTimer <= 0) {
      sim.stallRecoveryTimer = 0;
      sim.bootFill = 46;
      sim.stallGraceTimer = 2.2;
      sim.operatorCallout = 'MOTOR RESTARTED — REBALANCE SPEED!';
      sim.operatorCalloutTimer = 2.6;
    }
    updateBucketsAndParticles(sim, dt, 0, 0, true);
    updatePopups(sim, dt);
    return {
      triggerDiagnostic: null,
      shiftVictory: sim.timeRemaining <= 0,
      thermalTripGameOver: false,
    };
  }

  // Compute Actual Belt Speed (factoring Belt Slip & Jog Mode low-torque pulses)
  let targetActualSpeed = sim.beltSpeedMs;
  if (sim.beltSlipTimer > 0) {
    const slipDrop = 0.72 + Math.sin(sim.elapsed * 19) * 0.06;
    targetActualSpeed *= slipDrop;
  }
  if (sim.reliefActiveTimer > 0) {
    // Low-torque pulsing jog cycle
    const jogWave = 0.78 + 0.16 * Math.sin(sim.elapsed * 16);
    targetActualSpeed *= jogWave;
  }
  // Slight drag when boot is heavily packed (>75%)
  if (sim.bootFill > 75) {
    targetActualSpeed *= 1 - ((sim.bootFill - 75) / 25) * 0.18;
  }
  sim.actualBeltSpeedMs = approach(
    sim.actualBeltSpeedMs,
    targetActualSpeed,
    6.5,
    dt,
  );

  // Optimal Centrifugal Discharge Calculation
  const effectiveFeed = clamp(
    sim.feedRate + (sim.surgeActiveTimer > 0 ? sim.surgeStrength : 0),
    0,
    1.35,
  );
  const optSpeed = getOptimalSpeedMs(sim.grainMode, clamp(effectiveFeed, 0, 1));
  const halfBand = getOptimalHalfBandMs(sim.grainMode, controls.assistOn);
  const speedDelta = sim.actualBeltSpeedMs - optSpeed;
  const absDelta = Math.abs(speedDelta);

  let dischargeEff = 100;
  let backLegRate = 0;
  let regime: DischargeRegime = 'optimal';

  if (sim.beltSlipTimer > 0) {
    regime = 'slip';
  }

  if (absDelta <= halfBand) {
    // Inside the glowing centrifugal target band: 92%..100% clean discharge
    const norm = absDelta / Math.max(0.01, halfBand);
    dischargeEff = 100 - norm * norm * 8;
    backLegRate = norm > 0.75 ? (norm - 0.75) * 0.25 : 0;
  } else {
    const excess = absDelta - halfBand;
    dischargeEff = clamp(92 - excess * 52, 12, 92);
    backLegRate = clamp(0.18 + excess * 0.52, 0, 0.95);
    if (regime !== 'slip') {
      regime = speedDelta < 0 ? 'underspeed' : 'overspeed';
    }
  }

  if (sim.beltSlipTimer > 0) {
    dischargeEff = Math.min(dischargeEff, 68);
    backLegRate = Math.max(backLegRate, 0.35);
  }

  sim.dischargeEfficiency = approach(sim.dischargeEfficiency, dischargeEff, 7, dt);
  sim.backLegRate = approach(sim.backLegRate, backLegRate, 6, dt);
  sim.regime = regime;

  // Boot Grain Level Integration (Authentic Mass Balance!)
  // Scoop capacity rises with belt speed, but saturates slightly if overspeeding
  const scoopFactor =
    sim.actualBeltSpeedMs <= optSpeed + halfBand
      ? sim.actualBeltSpeedMs / Math.max(0.5, optSpeed)
      : 1.05 - (sim.actualBeltSpeedMs - (optSpeed + halfBand)) * 0.14;
  const bucketPickupCapacity = clamp(scoopFactor * 0.86, 0.18, 1.18);

  // Net inflow into boot: inlet stream + back-legged recirculated grain
  const densityRatio = spec.densityKgM3 / 780;
  const grainInflow = effectiveFeed * 0.88 * densityRatio;
  const backLegReturn = sim.backLegRate * (0.28 + effectiveFeed * 0.45);
  const reliefDrain =
    sim.reliefActiveTimer > 0 ? getConfig('reliefDrainPerSecond') : 0;

  // Compute boot fill delta (%/sec)
  const assistChokeScale = controls.assistOn ? 0.75 : 1.0;
  const chokeRate =
    getConfig('chokeBuildupMultiplier') *
    spec.chokeRateMultiplier *
    assistChokeScale;

  // Natural equilibrium when matched: keeps boot around ~28-44% emerald
  const massBalance = grainInflow + backLegReturn - bucketPickupCapacity;
  let dBootFill = 0;
  if (massBalance > 0) {
    dBootFill = massBalance * 30 * chokeRate;
  } else {
    dBootFill = massBalance * 18;
  }
  // Gently settle toward healthy operating cushion (18-32%) when feed is low
  if (effectiveFeed < 0.08 && sim.bootFill > 12) {
    dBootFill -= 8;
  }
  dBootFill -= reliefDrain;

  if (sim.stallGraceTimer > 0 && dBootFill > 0) {
    dBootFill *= 0.25;
  }

  sim.bootFill = clamp(sim.bootFill + dBootFill * dt, 5, 100);

  // Motor temperature response
  const targetTemp =
    46 +
    (sim.bootFill > 60 ? (sim.bootFill - 60) * 0.95 : 0) +
    (sim.beltSlipTimer > 0 ? 18 : 0) +
    sim.stalls * 9;
  sim.motorTempC = approach(sim.motorTempC, targetTemp, 1.8, dt);

  // Track choke-safe operating time for performance rating
  if (sim.bootFill < 70) {
    sim.chokeSafeSeconds += dt;
  }

  // Warning buzzer at >=80% boot load
  if (sim.bootFill >= 80 && sim.buzzerCooldown <= 0) {
    gameAudio.playErrorBuzz();
    sim.buzzerCooldown = 1.05;
    sim.shakeIntensity = Math.max(sim.shakeIntensity, 2.8);
  }

  // Check for 100% Catastrophic Boot Choke Stall!
  if (sim.bootFill >= 99.6 && sim.stallGraceTimer <= 0) {
    sim.stalls += 1;
    sim.score = Math.max(0, sim.score - 250);
    sim.optimalStreakTime = 0;
    sim.shakeIntensity = 12;
    sim.operatorMood = 'alert';
    sim.operatorMoodTimer = 3.0;
    sim.selectedMiniMapZone = 'boot';
    gameAudio.playGeneralDamage();

    const maxTrips = Math.max(1, Math.round(getConfig('maxThermalTrips')));
    if (sim.stalls >= maxTrips) {
      sim.operatorCallout = 'MOTOR THERMAL TRIP — EMERGENCY HALT!';
      sim.operatorCalloutTimer = 4.0;
      return {
        triggerDiagnostic: null,
        shiftVictory: false,
        thermalTripGameOver: true,
      };
    }

    sim.stallRecoveryTimer = getConfig('stallRecoverySeconds');
    sim.operatorCallout = `BOOT CHOKE STALL (${sim.stalls}/${maxTrips})! HIT RELIEF!`;
    sim.operatorCalloutTimer = 3.2;
    sim.popups.push({
      x: ELEVATOR_GEOM.centerX,
      y: ELEVATOR_GEOM.bootY - 70,
      text: `BOOT STALL! -250 (${sim.stalls}/${maxTrips})`,
      color: THEME.criticalRed,
      life: 0,
      maxLife: 2.0,
    });
    return {
      triggerDiagnostic: null,
      shiftVictory: false,
      thermalTripGameOver: false,
    };
  }

  // Throughput & Live Score Integration
  const bootAvailability = clamp((sim.bootFill - 6) / 22, 0.15, 1.0);
  const carriedRatio = clamp(
    Math.min(effectiveFeed * 1.15, bucketPickupCapacity) * bootAvailability,
    0,
    1.1,
  );
  const cleanTph =
    carriedRatio * (sim.dischargeEfficiency / 100) * spec.maxThroughputTph;
  sim.throughputTph = approach(sim.throughputTph, cleanTph, 5.5, dt);

  // Accumulate realistic tonnes moved (t/h * dt / 3600)
  const dTonnes = sim.throughputTph * (dt / 3600);
  sim.totalTonnes += dTonnes;

  // Optimal zone streak multiplier
  const inOptimalZone =
    sim.dischargeEfficiency >= 90 &&
    sim.bootFill < 65 &&
    sim.feedRate >= 0.25 &&
    sim.beltSlipTimer <= 0;
  if (inOptimalZone) {
    sim.optimalStreakTime += dt;
  } else {
    sim.optimalStreakTime = Math.max(0, sim.optimalStreakTime - dt * 1.5);
  }
  const streakBonus = sim.optimalStreakTime >= 4 ? 1.35 : 1.0;

  // Score gain scales cleanly with clean throughput
  const dScore =
    sim.throughputTph *
    (sim.dischargeEfficiency / 100) *
    0.58 *
    spec.scoreMultiplier *
    streakBonus *
    dt;
  sim.score += dScore;

  // Milestone chime every 1.0 tonne moved!
  const currentMilestone = Math.floor(sim.totalTonnes);
  if (currentMilestone > sim.lastTonneMilestone) {
    sim.lastTonneMilestone = currentMilestone;
    gameAudio.playCoinPickup();
    sim.popups.push({
      x: ELEVATOR_GEOM.centerX + 145,
      y: 225,
      text: `${currentMilestone}.0 TONNES MOVED!`,
      color: THEME.forestEmerald,
      life: 0,
      maxLife: 1.5,
    });
  }

  // Advance belt, pulleys, buckets, and grain particles
  const loopSpeed = sim.actualBeltSpeedMs * 0.145;
  sim.beltPhase = (sim.beltPhase + loopSpeed * dt) % 1;
  sim.headAngle += sim.actualBeltSpeedMs * 2.4 * dt;
  sim.tailAngle += sim.actualBeltSpeedMs * 2.4 * dt;

  updateBucketsAndParticles(sim, dt, sim.dischargeEfficiency / 100, sim.backLegRate, false);
  updatePopups(sim, dt);

  // Check for 3-minute shift completion
  if (sim.timeRemaining <= 0) {
    return {
      triggerDiagnostic: null,
      shiftVictory: true,
      thermalTripGameOver: false,
    };
  }

  return {
    triggerDiagnostic: null,
    shiftVictory: false,
    thermalTripGameOver: false,
  };
}

function getBucketPose(t: number): {
  x: number;
  y: number;
  angle: number;
  leg: 'up' | 'head' | 'down' | 'boot';
} {
  const {centerX, headY, bootY, pulleyRadius} = ELEVATOR_GEOM;
  const straightLen = bootY - headY;
  const arcLen = Math.PI * pulleyRadius;
  const totalLen = 2 * straightLen + 2 * arcLen;
  const d = ((t % 1) + 1) % 1 * totalLen;

  if (d < straightLen) {
    // Up-leg (left side, moving upward)
    const y = bootY - d;
    return {x: centerX - pulleyRadius, y, angle: 0, leg: 'up'};
  }
  const d2 = d - straightLen;
  if (d2 < arcLen) {
    // Head pulley semicircle (left -> top -> right, clockwise)
    const theta = Math.PI + (d2 / arcLen) * Math.PI; // PI -> 2*PI
    const x = centerX + Math.cos(theta) * pulleyRadius;
    const y = headY + Math.sin(theta) * pulleyRadius;
    return {x, y, angle: theta - Math.PI, leg: 'head'};
  }
  const d3 = d2 - arcLen;
  if (d3 < straightLen) {
    // Down-leg (right side, moving downward)
    const y = headY + d3;
    return {x: centerX + pulleyRadius, y, angle: Math.PI, leg: 'down'};
  }
  const d4 = d3 - straightLen;
  // Boot pulley semicircle (right -> bottom -> left, clockwise)
  const theta = (d4 / arcLen) * Math.PI; // 0 -> PI
  const x = centerX + Math.cos(theta) * pulleyRadius;
  const y = bootY + Math.sin(theta) * pulleyRadius;
  return {x, y, angle: theta + Math.PI, leg: 'boot'};
}

function updateBucketsAndParticles(
  sim: ElevatorSimState,
  dt: number,
  effRatio: number,
  backLegRate: number,
  stalled: boolean,
) {
  const loopSpeed = stalled ? 0 : sim.actualBeltSpeedMs * 0.145;
  const effectiveFeed = clamp(
    sim.feedRate + (sim.surgeActiveTimer > 0 ? sim.surgeStrength : 0),
    0,
    1.25,
  );

  // Move buckets & trigger scoop/discharge events
  for (let i = 0; i < sim.buckets.length; i++) {
    const b = sim.buckets[i];
    const prevT = b.t;
    b.t = (b.t + loopSpeed * dt) % 1;
    const pose = getBucketPose(b.t);

    // Scoop at boot
    if (pose.leg === 'boot' || (prevT > 0.85 && b.t < 0.1)) {
      b.discharged = false;
      const scoopFill = clamp(
        (sim.bootFill / 52) * (0.45 + effectiveFeed * 0.55),
        0.12,
        1,
      );
      b.fill = Math.max(b.fill, scoopFill);
    }

    // Discharge over head pulley
    if (pose.leg === 'head' && !b.discharged && pose.angle > 1.25 && b.fill > 0.08) {
      b.discharged = true;
      const particleCount = Math.max(2, Math.round(b.fill * 6));
      for (let p = 0; p < particleCount; p++) {
        const goesToBackLeg = Math.random() < backLegRate;
        const colorIndex = (Math.floor(Math.random() * 3) as 0 | 1 | 2);
        if (goesToBackLeg) {
          // Under-speed drops near inner leg; over-speed bounces off hood
          const isOverspeed = sim.regime === 'overspeed';
          sim.particles.push({
            x: isOverspeed
              ? ELEVATOR_GEOM.centerX + 35 + Math.random() * 32
              : ELEVATOR_GEOM.downLegCenterX + (Math.random() - 0.5) * 30,
            y: isOverspeed
              ? ELEVATOR_GEOM.headY - 76 + Math.random() * 24
              : ELEVATOR_GEOM.headY + 12 + Math.random() * 22,
            vx: (Math.random() - 0.5) * 42,
            vy: isOverspeed ? 40 + Math.random() * 80 : 120 + Math.random() * 90,
            size: sim.grainMode === 'expert' ? 4.4 : 3.6,
            colorIndex,
            kind: 'backleg',
            life: 0,
            maxLife: 1.55,
          });
        } else {
          // Clean centrifugal arc into right discharge chute!
          const launchSpeed = 160 + sim.actualBeltSpeedMs * 42 * effRatio;
          sim.particles.push({
            x: pose.x + 12 + (Math.random() - 0.5) * 14,
            y: pose.y - 6 + (Math.random() - 0.5) * 12,
            vx: launchSpeed * (0.85 + Math.random() * 0.28),
            vy: 30 + Math.random() * 70,
            size: sim.grainMode === 'expert' ? 4.3 : 3.5,
            colorIndex,
            kind: 'discharge',
            life: 0,
            maxLife: 0.78,
          });
        }
      }
      b.fill = 0;
    }
  }

  // Spawn inlet hopper grain stream particles proportional to feedRate
  if (effectiveFeed > 0.03) {
    const spawnChance = effectiveFeed * 55 * dt;
    const count = Math.floor(spawnChance) + (Math.random() < spawnChance % 1 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const colorIndex = (Math.floor(Math.random() * 3) as 0 | 1 | 2);
      sim.particles.push({
        x: 598 + Math.random() * 26,
        y: 472 + Math.random() * 14,
        vx: 72 + Math.random() * 36,
        vy: 118 + Math.random() * 58,
        size: sim.grainMode === 'expert' ? 4.3 : 3.5,
        colorIndex,
        kind: 'inlet',
        life: 0,
        maxLife: 0.95,
      });
    }
  }

  // Spawn belt slip friction sparks at head pulley during slip
  if (sim.beltSlipTimer > 0 && Math.random() < dt * 24) {
    sim.particles.push({
      x: ELEVATOR_GEOM.centerX + (Math.random() - 0.5) * 70,
      y: ELEVATOR_GEOM.headY - 40 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 150,
      vy: -40 - Math.random() * 80,
      size: 3.2,
      colorIndex: 0,
      kind: 'spark',
      life: 0,
      maxLife: 0.32,
    });
  }

  // Integrate & prune particles
  const maxParticles = 220;
  for (let i = sim.particles.length - 1; i >= 0; i--) {
    const p = sim.particles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      sim.particles.splice(i, 1);
      continue;
    }
    if (p.kind === 'inlet') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 190 * dt;
      if (p.x > ELEVATOR_GEOM.centerX - 65 && p.y > ELEVATOR_GEOM.bootY - 12) {
        sim.particles.splice(i, 1);
      }
    } else if (p.kind === 'discharge') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
      if (p.x > 1004 || p.y > 282) {
        sim.particles.splice(i, 1);
      }
    } else if (p.kind === 'backleg') {
      p.x = clamp(
        p.x + p.vx * dt,
        ELEVATOR_GEOM.downLegCenterX - 28,
        ELEVATOR_GEOM.downLegCenterX + 28,
      );
      p.y += p.vy * dt;
      p.vy += 420 * dt;
      if (p.y > ELEVATOR_GEOM.bootY + 12) {
        sim.particles.splice(i, 1);
      }
    } else if (p.kind === 'relief_air') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.size += dt * 10;
    } else if (p.kind === 'spark') {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
    }
  }
  if (sim.particles.length > maxParticles) {
    sim.particles.splice(0, sim.particles.length - maxParticles);
  }
}

function updatePopups(sim: ElevatorSimState, dt: number) {
  for (let i = sim.popups.length - 1; i >= 0; i--) {
    const pop = sim.popups[i];
    pop.life += dt;
    pop.y -= 32 * dt;
    if (pop.life >= pop.maxLife) {
      sim.popups.splice(i, 1);
    }
  }
}

// ============================================================================
// CANVAS RENDERER (MODERN 2D VECTOR INDUSTRIAL CUTAWAY + SAGMA TELEMETRY)
// ============================================================================

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function getBootColor(bootFill: number): string {
  if (bootFill >= 80) return THEME.criticalRed;
  if (bootFill >= 60) return THEME.alertAmber;
  return THEME.forestEmerald;
}

export function renderElevatorScene(
  ctx: CanvasRenderingContext2D,
  sim: ElevatorSimState,
  assets: Record<string, HTMLImageElement | null>,
  operatorRenderer: SpriteRenderer | null,
  options: {usingTouch: boolean; assistOn: boolean},
) {
  const spec = GRAIN_MODES[sim.grainMode];
  const operator =
    OPERATORS.find((o) => o.id === sim.operatorId) ?? OPERATORS[0];

  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  // 1. Mill Bay Interior Background (respecting 1376x768 exact aspect ratio)
  drawBackground(
    ctx,
    assets['mill_bay_background'],
    CANVAS_W,
    CANVAS_H,
    '#D5DFE6',
  );

  // Subtle technical blueprint overlay grid in the central bay
  ctx.save();
  ctx.strokeStyle = 'rgba(0, 56, 43, 0.05)';
  ctx.lineWidth = 1;
  for (let gx = 360; gx < 1020; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, CANVAS_H);
    ctx.stroke();
  }
  for (let gy = 0; gy < CANVAS_H; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(360, gy);
    ctx.lineTo(1020, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Micro-shake strictly on the central machinery layer (keeps sliders rock steady!)
  const shakeX =
    sim.shakeIntensity > 0.1
      ? (Math.random() - 0.5) * sim.shakeIntensity * 1.4
      : 0;
  const shakeY =
    sim.shakeIntensity > 0.1
      ? (Math.random() - 0.5) * sim.shakeIntensity * 1.4
      : 0;

  ctx.save();
  ctx.translate(shakeX, shakeY);
  drawFloorAndOperator(ctx, sim, assets, operatorRenderer, operator);
  drawBucketElevatorCutaway(ctx, sim, assets, spec);
  drawFloatingPopups(ctx, sim);
  ctx.restore();

  // 3. Flanking Industrial Telemetry & Control Panels (rock-steady, zero overlap!)
  drawLeftConsolePanel(ctx, sim, assets, spec, options);
  drawRightConsolePanel(ctx, sim, spec, options);
}

function drawFloorAndOperator(
  ctx: CanvasRenderingContext2D,
  sim: ElevatorSimState,
  assets: Record<string, HTMLImageElement | null>,
  operatorRenderer: SpriteRenderer | null,
  operator: (typeof OPERATORS)[number],
) {
  const floorY = ELEVATOR_GEOM.floorY;

  // Ground contact shadows under operator & console
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
  ctx.beginPath();
  ctx.ellipse(444, floorY + 2, 46, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(534, floorY + 3, 48, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Control Console Pedestal (using exact assetConsoleAspectRatio 417/625)
  const consoleH = getConfig('assetConsoleHeight');
  const consoleW = consoleH * getConfig('assetConsoleAspectRatio');
  const consoleX = 480;
  const consoleY = floorY - consoleH + 6;
  drawAsset(
    ctx,
    assets['control_console_station'],
    consoleX,
    consoleY,
    consoleW,
    consoleH,
    (fCtx) => {
      fCtx.fillStyle = THEME.bootCharcoal;
      fCtx.fillRect(consoleX, consoleY, consoleW, consoleH);
      fCtx.fillStyle = THEME.academyGold;
      fCtx.fillRect(consoleX + 8, consoleY + 36, consoleW - 16, 8);
    },
  );

  // Subtle illuminated status lamp on console desk
  ctx.save();
  ctx.fillStyle =
    sim.bootFill >= 80
      ? THEME.criticalRed
      : sim.bootFill >= 60
        ? THEME.alertAmber
        : THEME.forestEmerald;
  ctx.beginPath();
  ctx.arc(consoleX + 46, consoleY + 52, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Standing SAGMA Operator Sprite (512x512 frames via SpriteRenderer)
  const opSize = getConfig('assetOperatorDrawSize');
  const opX = 352;
  const opY = floorY - opSize + 10;
  if (operatorRenderer) {
    operatorRenderer.draw(
      ctx,
      sim.operatorAnim,
      opX,
      opY,
      opSize,
      opSize,
      assets,
    );
  }

  // Operator ID Badge Plate on floor apron
  ctx.save();
  drawRoundedRect(ctx, 366, floorY + 18, 212, 44, 8);
  ctx.fillStyle = 'rgba(20, 25, 32, 0.90)';
  ctx.fill();
  ctx.strokeStyle = THEME.forestGreen;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 12px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText(operator.name.toUpperCase(), 378, floorY + 36);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `600 10px ${THEME.fontMono}`;
  ctx.fillText(`${operator.role} · ${operator.badgeCode}`, 378, floorY + 52);
  ctx.restore();

  // Reactive Operator Callout Speech Pill above operator's head
  if (sim.operatorCallout) {
    ctx.save();
    const isDanger =
      sim.bootFill >= 80 || sim.stallRecoveryTimer > 0 || sim.beltSlipTimer > 0;
    const isCelebrate = sim.operatorMood === 'celebrate';
    const text = sim.operatorCallout;
    ctx.font = `700 12px ${THEME.fontDisplay}`;
    const textW = ctx.measureText(text).width;
    const boxW = Math.min(256, textW + 24);
    const boxX = clamp(436 - boxW / 2, 344, 544 - boxW);
    const boxY = opY - 44;

    drawRoundedRect(ctx, boxX, boxY, boxW, 30, 8);
    ctx.fillStyle = isDanger
      ? 'rgba(153, 27, 27, 0.95)'
      : isCelebrate
        ? 'rgba(0, 56, 43, 0.96)'
        : 'rgba(20, 25, 32, 0.92)';
    ctx.fill();
    ctx.strokeStyle = isDanger
      ? THEME.criticalRed
      : isCelebrate
        ? THEME.academyGold
        : THEME.forestEmerald;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = THEME.cleanroomWhite;
    ctx.textAlign = 'center';
    ctx.fillText(text, boxX + boxW / 2, boxY + 19, boxW - 14);
    ctx.restore();
  }
}

function drawBucketElevatorCutaway(
  ctx: CanvasRenderingContext2D,
  sim: ElevatorSimState,
  assets: Record<string, HTMLImageElement | null>,
  spec: (typeof GRAIN_MODES)[GrainModeId],
) {
  const {centerX, headY, bootY, pulleyRadius, upLegCenterX, downLegCenterX} =
    ELEVATOR_GEOM;
  const bootColor = getBootColor(sim.bootFill);
  const pulse = 0.5 + 0.5 * Math.sin(sim.alarmFlashPhase);

  // Structural base concrete plinth
  ctx.save();
  drawRoundedRect(ctx, centerX - 146, 706, 292, 34, 6);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Safety yellow-green hazard stripes on plinth
  ctx.fillStyle = THEME.academyGold;
  ctx.fillRect(centerX - 138, 712, 276, 5);
  ctx.fillStyle = THEME.forestGreen;
  ctx.fillRect(centerX - 138, 720, 276, 5);
  ctx.restore();

  // =========================================================================
  // 1. RIGHT-SIDE DISCHARGE CHUTE (BEHIND HEAD HOUSING FLANGE)
  // =========================================================================
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(centerX + 82, headY - 26);
  ctx.lineTo(1008, headY + 62);
  ctx.lineTo(1008, headY + 132);
  ctx.lineTo(centerX + 76, headY + 52);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = THEME.forestGreen;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Inner cutaway glass chute channel
  ctx.beginPath();
  ctx.moveTo(centerX + 86, headY - 12);
  ctx.lineTo(998, headY + 72);
  ctx.lineTo(998, headY + 116);
  ctx.lineTo(centerX + 80, headY + 38);
  ctx.closePath();
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  // Discharge efficiency flow chevron inside chute
  if (sim.throughputTph > 8 && sim.stallRecoveryTimer <= 0) {
    ctx.strokeStyle =
      sim.dischargeEfficiency >= 85
        ? THEME.forestEmerald
        : THEME.alertAmber;
    ctx.lineWidth = 3;
    const shift = (sim.elapsed * 45) % 24;
    for (let c = 0; c < 3; c++) {
      const cx = centerX + 114 + c * 28 + shift * 0.7;
      const cy = headY + 30 + c * 18 + shift * 0.45;
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 8);
      ctx.lineTo(cx + 4, cy + 2);
      ctx.lineTo(cx - 8, cy + 7);
      ctx.stroke();
    }
  }

  // Discharge chute label tag
  drawRoundedRect(ctx, 892, headY + 140, 114, 38, 6);
  ctx.fillStyle = 'rgba(0, 56, 43, 0.94)';
  ctx.fill();
  ctx.strokeStyle = THEME.academyGold;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText('DISCHARGE CHUTE', 949, headY + 155);
  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.font = `700 13px ${THEME.fontMono}`;
  ctx.fillText(`${Math.round(sim.throughputTph)} t/h`, 949, headY + 171);
  ctx.restore();

  // =========================================================================
  // 2. LEFT-SIDE INLET HOPPER & ANIMATED SLIDE GATE
  // =========================================================================
  ctx.save();
  // Angled hopper funnel feeding into the boot
  ctx.beginPath();
  ctx.moveTo(578, 456);
  ctx.lineTo(654, 456);
  ctx.lineTo(676, 540);
  ctx.lineTo(676, 616);
  ctx.lineTo(640, 616);
  ctx.lineTo(596, 526);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = THEME.forestGreen;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Grain pile inside top of hopper
  ctx.beginPath();
  ctx.moveTo(584, 464);
  ctx.lineTo(648, 464);
  ctx.lineTo(640, 514);
  ctx.lineTo(600, 514);
  ctx.closePath();
  ctx.fillStyle = spec.kernelColors[0];
  ctx.fill();

  // Animated Slide Gate Plate (moves upward as feedRate increases 0..100%)
  const gateOpenPx = sim.feedRate * 54;
  const gateX = 636;
  const gateY = 516 - gateOpenPx * 0.55;
  ctx.fillStyle = THEME.academyGold;
  ctx.fillRect(gateX - 10, gateY, 12, 62 - gateOpenPx * 0.48);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.strokeRect(gateX - 10, gateY, 12, 62 - gateOpenPx * 0.48);

  // Hopper Label
  drawRoundedRect(ctx, 562, 416, 102, 32, 6);
  ctx.fillStyle = 'rgba(20, 25, 32, 0.92)';
  ctx.fill();
  ctx.strokeStyle =
    sim.surgeTelegraphTimer > 0 || sim.surgeActiveTimer > 0
      ? THEME.alertAmber
      : THEME.steelMid;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText('INLET GATE', 613, 430);
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 11px ${THEME.fontMono}`;
  ctx.fillText(`${Math.round(sim.feedRate * 100)}% OPEN`, 613, 443);

  // Surge Telegraph Chevrons (2.5s advance warning!)
  if (sim.surgeTelegraphTimer > 0 || sim.surgeActiveTimer > 0) {
    const isActive = sim.surgeActiveTimer > 0;
    const alertColor = isActive ? THEME.criticalRed : THEME.alertAmber;
    ctx.globalAlpha = 0.55 + 0.45 * pulse;
    drawRoundedRect(ctx, 554, 360, 118, 34, 7);
    ctx.fillStyle = isActive
      ? 'rgba(185, 28, 28, 0.95)'
      : 'rgba(180, 83, 9, 0.95)';
    ctx.fill();
    ctx.strokeStyle = THEME.academyGold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = THEME.cleanroomWhite;
    ctx.font = `700 11px ${THEME.fontDisplay}`;
    ctx.fillText(
      isActive
        ? 'SURGE FLOW!'
        : `SURGE IN ${sim.surgeTelegraphTimer.toFixed(1)}s`,
      613,
      381,
    );
    // Flashing downward arrows into hopper
    ctx.strokeStyle = alertColor;
    ctx.lineWidth = 3;
    for (let a = 0; a < 2; a++) {
      const ay = 446 + a * 10;
      ctx.beginPath();
      ctx.moveTo(604, ay);
      ctx.lineTo(613, ay + 8);
      ctx.lineTo(622, ay);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  // =========================================================================
  // 3. MAIN VERTICAL ELEVATOR CASING, HEAD HOOD & BOOT CHAMBER
  // =========================================================================
  ctx.save();
  // Outer Forest Green & Brushed Steel Housing
  const casingLeft = centerX - 108;
  const casingWidth = 216;
  drawRoundedRect(ctx, casingLeft, headY, casingWidth, bootY - headY + 94, 14);
  const metalGrad = ctx.createLinearGradient(
    casingLeft,
    0,
    casingLeft + casingWidth,
    0,
  );
  metalGrad.addColorStop(0, '#00241C');
  metalGrad.addColorStop(0.14, THEME.forestGreen);
  metalGrad.addColorStop(0.5, '#0A4F3E');
  metalGrad.addColorStop(0.86, THEME.forestGreen);
  metalGrad.addColorStop(1, '#00241C');
  ctx.fillStyle = metalGrad;
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Rounded Upper Head Hood
  ctx.beginPath();
  ctx.arc(centerX, headY, 108, Math.PI, 0, false);
  ctx.closePath();
  ctx.fillStyle = metalGrad;
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Highlight selected mini-map zone on main cutaway
  ctx.save();
  ctx.strokeStyle = THEME.academyGold;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 5]);
  if (sim.selectedMiniMapZone === 'head') {
    ctx.beginPath();
    ctx.arc(centerX, headY, 114, Math.PI * 0.9, Math.PI * 2.1);
    ctx.stroke();
  } else if (sim.selectedMiniMapZone === 'belt') {
    ctx.strokeRect(casingLeft - 6, headY + 76, casingWidth + 12, 360);
  } else if (sim.selectedMiniMapZone === 'boot') {
    ctx.strokeRect(casingLeft - 6, bootY - 68, casingWidth + 12, 168);
  }
  ctx.restore();

  // Inner Cutaway Dark Interior (Head Semicircle + Twin Vertical Legs + Boot)
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(centerX, headY, 94, Math.PI, 0, false);
  ctx.lineTo(centerX + 94, bootY + 82);
  ctx.lineTo(centerX - 94, bootY + 82);
  ctx.closePath();
  ctx.fill();

  // Up-Leg and Down-Leg Cutaway Windows
  const legTop = headY + 56;
  const legHeight = bootY - legTop - 54;
  ctx.fillStyle = '#151E29';
  ctx.fillRect(upLegCenterX - 34, legTop, 68, legHeight);
  ctx.fillRect(downLegCenterX - 34, legTop, 68, legHeight);

  // Center Structural Divider Column between Up-Leg & Down-Leg
  const divGrad = ctx.createLinearGradient(
    centerX - 24,
    0,
    centerX + 24,
    0,
  );
  divGrad.addColorStop(0, '#1E293B');
  divGrad.addColorStop(0.5, '#475569');
  divGrad.addColorStop(1, '#1E293B');
  ctx.fillStyle = divGrad;
  ctx.fillRect(centerX - 24, legTop - 6, 48, legHeight + 12);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.strokeRect(centerX - 24, legTop - 6, 48, legHeight + 12);

  // SAGMA Gear Emblem proudly stamped on the central steel divider column!
  const embSize = 38;
  const embW = embSize * getConfig('assetSagmaEmblemAspectRatio');
  drawAsset(
    ctx,
    assets['sagma_emblem'],
    centerX - embW / 2,
    (legTop + bootY - 54) / 2 - embSize / 2,
    embW,
    embSize,
    () => {},
  );

  // Up-Leg / Down-Leg Directional Markings
  ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText('▲ UP-LEG', upLegCenterX, legTop + 16);
  ctx.fillText('▼ RETURN', downLegCenterX, legTop + 16);

  // Back-Legging Hazard Chevrons inside Down-Leg when backLegRate > 0.16
  if (sim.backLegRate > 0.16) {
    ctx.save();
    ctx.fillStyle = `rgba(239, 68, 68, ${0.14 + 0.14 * pulse})`;
    ctx.fillRect(downLegCenterX - 34, legTop, 68, legHeight);
    ctx.strokeStyle = THEME.criticalRed;
    ctx.lineWidth = 3;
    const chevronOffset = (sim.elapsed * 95) % 44;
    for (let cy = legTop + 34 + chevronOffset; cy < legTop + legHeight - 16; cy += 44) {
      ctx.beginPath();
      ctx.moveTo(downLegCenterX - 14, cy - 8);
      ctx.lineTo(downLegCenterX, cy + 6);
      ctx.lineTo(downLegCenterX + 14, cy - 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 4. BOOT FLUID-LIKE GRAIN FILL & RELIEF BYPASS FLAP
  // =========================================================================
  const bootChamberTop = bootY - 62;
  const bootChamberBottom = bootY + 82;
  const bootChamberH = bootChamberBottom - bootChamberTop;
  const fillHeight = (clamp(sim.bootFill, 0, 100) / 100) * bootChamberH;
  const grainSurfaceY = bootChamberBottom - fillHeight;

  ctx.save();
  ctx.beginPath();
  ctx.rect(centerX - 94, bootChamberTop, 188, bootChamberH);
  ctx.clip();

  // Animated grain pile inside boot
  ctx.beginPath();
  ctx.moveTo(centerX - 96, bootChamberBottom + 2);
  for (let gx = centerX - 96; gx <= centerX + 96; gx += 12) {
    const wave =
      Math.sin(gx * 0.06 + sim.elapsed * 5.2) * 3.5 +
      (gx < centerX ? -5 * sim.feedRate : 3);
    ctx.lineTo(gx, grainSurfaceY + wave);
  }
  ctx.lineTo(centerX + 96, bootChamberBottom + 2);
  ctx.closePath();
  const grainGrad = ctx.createLinearGradient(
    0,
    grainSurfaceY,
    0,
    bootChamberBottom,
  );
  grainGrad.addColorStop(0, spec.kernelColors[1]);
  grainGrad.addColorStop(0.55, spec.kernelColors[0]);
  grainGrad.addColorStop(1, spec.kernelColors[2]);
  ctx.fillStyle = grainGrad;
  ctx.fill();

  // Individual kernel texture dots inside the boot pile
  ctx.fillStyle = spec.kernelColors[2];
  for (let k = 0; k < 28; k++) {
    const kx = centerX - 84 + ((k * 37) % 168);
    const ky = grainSurfaceY + 10 + ((k * 23) % Math.max(12, fillHeight - 8));
    if (ky < bootChamberBottom - 4) {
      ctx.beginPath();
      ctx.ellipse(kx, ky, 3.2, 2.0, (k % 5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Danger glow tint over boot chamber when >=60%
  if (sim.bootFill >= 60) {
    ctx.fillStyle =
      sim.bootFill >= 80
        ? `rgba(239, 68, 68, ${0.18 + 0.22 * pulse})`
        : 'rgba(245, 158, 11, 0.16)';
    ctx.fillRect(centerX - 94, bootChamberTop, 188, bootChamberH);
  }
  ctx.restore();

  // Boot chamber border frame
  ctx.strokeStyle =
    sim.bootFill >= 80
      ? `rgba(239, 68, 68, ${0.65 + 0.35 * pulse})`
      : bootColor;
  ctx.lineWidth = sim.bootFill >= 80 ? 4 : 2.5;
  ctx.strokeRect(centerX - 94, bootChamberTop, 188, bootChamberH);

  // Boot Relief Bypass Door (right side of boot)
  ctx.save();
  const reliefOpenAngle = sim.reliefActiveTimer > 0 ? -0.78 : 0;
  ctx.translate(centerX + 108, bootY + 12);
  ctx.rotate(reliefOpenAngle);
  ctx.fillStyle = sim.reliefActiveTimer > 0 ? THEME.academyGold : '#475569';
  ctx.fillRect(-4, 0, 14, 58);
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.strokeRect(-4, 0, 14, 58);
  ctx.restore();

  // =========================================================================
  // 5. CONTINUOUS ELEVATOR BELT, HEAD & TAIL PULLEYS, AND 16 GOLD BUCKETS
  // =========================================================================
  // Belt loop line
  ctx.save();
  ctx.strokeStyle =
    sim.beltSlipTimer > 0
      ? `rgba(239, 68, 68, ${0.6 + 0.4 * pulse})`
      : '#1E293B';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(centerX, headY, pulleyRadius, Math.PI, 0, false);
  ctx.lineTo(centerX + pulleyRadius, bootY);
  ctx.arc(centerX, bootY, pulleyRadius, 0, Math.PI, false);
  ctx.closePath();
  ctx.stroke();

  // Moving dashed belt rib texture
  ctx.strokeStyle = sim.beltSlipTimer > 0 ? THEME.academyGold : '#64748B';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 10]);
  ctx.lineDashOffset = sim.beltPhase * 960;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Draw Head Pulley & Tail Pulley with rotating spokes
  drawPulley(
    ctx,
    centerX,
    headY,
    pulleyRadius - 5,
    sim.headAngle,
    sim.beltSlipTimer > 0 ? THEME.criticalRed : '#64748B',
    true,
  );
  drawPulley(
    ctx,
    centerX,
    bootY,
    pulleyRadius - 8,
    sim.tailAngle,
    sim.bootFill >= 80 ? THEME.criticalRed : '#475569',
    false,
  );

  // Draw 16 Animated Academy Gold (#FDB813) Buckets
  for (let i = 0; i < sim.buckets.length; i++) {
    const b = sim.buckets[i];
    const pose = getBucketPose(b.t);
    ctx.save();
    ctx.translate(pose.x, pose.y);
    ctx.rotate(pose.angle);

    // Grain mound inside bucket if carrying grain
    if (b.fill > 0.08) {
      const moundH = 6 + b.fill * 11;
      ctx.fillStyle = spec.kernelColors[0];
      ctx.beginPath();
      ctx.ellipse(-10, -4, 11, Math.max(2, moundH * 0.55), 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = spec.kernelColors[1];
      ctx.beginPath();
      ctx.ellipse(-10, -5, 7, Math.max(1.5, moundH * 0.32), 0, Math.PI, 0);
      ctx.fill();
    }

    // Academy Gold Steel Scoop Bucket silhouette (facing outward from belt)
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(-22, -6);
    ctx.lineTo(-18, 10);
    ctx.lineTo(0, 10);
    ctx.closePath();
    ctx.fillStyle = THEME.academyGold;
    ctx.fill();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Specular rim highlight
    ctx.fillStyle = THEME.academyGoldSoft;
    ctx.fillRect(-20, -6, 16, 2.5);
    ctx.restore();
  }

  // =========================================================================
  // 6. DYNAMIC GRAIN & PNEUMATIC PARTICLES
  // =========================================================================
  for (let i = 0; i < sim.particles.length; i++) {
    const p = sim.particles[i];
    ctx.save();
    if (p.kind === 'relief_air') {
      const alpha = Math.max(0, 1 - p.life / p.maxLife) * 0.6;
      ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = THEME.academyGold;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = spec.kernelColors[p.colorIndex];
      ctx.strokeStyle =
        p.kind === 'backleg' ? 'rgba(239, 68, 68, 0.7)' : 'rgba(15, 23, 42, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        p.x,
        p.y,
        Math.max(1.5, p.size),
        Math.max(1.2, p.size * 0.68),
        Math.atan2(p.vy, p.vx),
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Live Boot Percentage Pill right on the lower plinth
  ctx.save();
  drawRoundedRect(ctx, centerX - 76, bootY + 62, 152, 28, 6);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.strokeStyle = bootColor;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = bootColor;
  ctx.font = `700 12px ${THEME.fontMono}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    `BOOT: ${Math.round(sim.bootFill)}% ${
      sim.bootFill >= 80 ? 'CHOKE' : sim.bootFill >= 60 ? 'WARN' : 'OK'
    }`,
    centerX,
    bootY + 80,
  );
  ctx.restore();

  // Live Head Discharge Regime Tag right above the head hood
  ctx.save();
  const headBadgeColor =
    sim.regime === 'optimal'
      ? THEME.forestEmerald
      : sim.regime === 'stalled' || sim.regime === 'slip'
        ? THEME.criticalRed
        : THEME.alertAmber;
  const headLabel =
    sim.regime === 'optimal'
      ? `CENTRIFUGAL OPTIMAL · ${Math.round(sim.dischargeEfficiency)}%`
      : sim.regime === 'underspeed'
        ? 'UNDER-SPEED DROP · RAISE SPEED'
        : sim.regime === 'overspeed'
          ? 'OVER-SPEED HOOD HIT · LOWER SPEED'
          : sim.regime === 'slip'
            ? 'HEAD PULLEY BELT SLIP!'
            : 'BOOT CHOKE STALL!';
  drawRoundedRect(ctx, centerX - 134, 8, 268, 26, 6);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.strokeStyle = headBadgeColor;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = headBadgeColor;
  ctx.font = `700 11px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText(headLabel, centerX, 25);
  ctx.restore();
}

function drawPulley(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angle: number,
  rimColor: string,
  isHead: boolean,
) {
  const safeR = Math.max(8, radius);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // Pulley drum
  ctx.beginPath();
  ctx.arc(0, 0, safeR, 0, Math.PI * 2);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 5;
  ctx.stroke();

  // Inner spokes
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 4;
  for (let s = 0; s < 6; s++) {
    const a = (s * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * (safeR - 6), Math.sin(a) * (safeR - 6));
    ctx.stroke();
  }

  // Center drive hub
  ctx.beginPath();
  ctx.arc(0, 0, isHead ? 15 : 12, 0, Math.PI * 2);
  ctx.fillStyle = isHead ? THEME.academyGold : '#CBD5E1';
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// LEFT CONSOLE PANEL (TELEMETRY + INLET SLIDE GATE + INTERACTIVE MINI-MAP)
// ============================================================================

function drawLeftConsolePanel(
  ctx: CanvasRenderingContext2D,
  sim: ElevatorSimState,
  assets: Record<string, HTMLImageElement | null>,
  spec: (typeof GRAIN_MODES)[GrainModeId],
  options: {usingTouch: boolean; assistOn: boolean},
) {
  // Outer Chassis
  ctx.save();
  drawRoundedRect(ctx, 26, 16, 322, 736, 14);
  ctx.fillStyle = 'rgba(20, 25, 32, 0.94)';
  ctx.fill();
  ctx.strokeStyle = THEME.forestGreen;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Top Header Strip with Grain Mode Icon
  drawRoundedRect(ctx, 36, 26, 302, 48, 8);
  ctx.fillStyle = THEME.forestGreen;
  ctx.fill();
  const iconH = 34;
  const iconRatio =
    sim.grainMode === 'standard'
      ? getConfig('assetWheatIconAspectRatio')
      : getConfig('assetWhiteMaizeIconAspectRatio');
  const iconW = iconH * iconRatio;
  drawAsset(
    ctx,
    assets[spec.assetKey],
    46,
    33,
    iconW,
    iconH,
    (fCtx) => {
      fCtx.fillStyle = spec.kernelColors[0];
      fCtx.beginPath();
      fCtx.arc(63, 50, 14, 0, Math.PI * 2);
      fCtx.fill();
    },
  );
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 13px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText(spec.grainName.toUpperCase(), 92, 46);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `600 10px ${THEME.fontMono}`;
  ctx.fillText(
    `${spec.label} · ${spec.densityKgM3} kg/m³`,
    92,
    63,
  );

  // Boot Load Gauge Bar
  const bootColor = getBootColor(sim.bootFill);
  const bootStatus =
    sim.bootFill >= 80 ? 'CHOKE!' : sim.bootFill >= 60 ? 'WARN' : 'OPTIMAL';
  drawGaugeRow(
    ctx,
    38,
    88,
    298,
    'BOOT LOAD GAUGE',
    `${Math.round(sim.bootFill)}% · ${bootStatus}`,
    sim.bootFill / 100,
    bootColor,
    [0.6, 0.8],
  );

  // Discharge Efficiency Gauge Bar
  const effColor =
    sim.dischargeEfficiency >= 85
      ? THEME.forestEmerald
      : sim.dischargeEfficiency >= 62
        ? THEME.alertAmber
        : THEME.criticalRed;
  drawGaugeRow(
    ctx,
    38,
    150,
    298,
    'DISCHARGE EFFICIENCY',
    `${Math.round(sim.dischargeEfficiency)}% · ${Math.round(sim.throughputTph)} t/h`,
    sim.dischargeEfficiency / 100,
    effColor,
    [],
  );

  // Total Tonnes + Optimal Streak Mini Telemetry Bar
  drawRoundedRect(ctx, 38, 212, 298, 42, 8);
  ctx.fillStyle = '#1B232D';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText('TONNES MOVED', 50, 228);
  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.font = `700 15px ${THEME.fontMono}`;
  ctx.fillText(`${sim.totalTonnes.toFixed(2)} t`, 50, 246);

  ctx.textAlign = 'right';
  ctx.fillStyle =
    sim.optimalStreakTime >= 4 ? THEME.academyGold : '#94A3B8';
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.fillText(
    sim.optimalStreakTime >= 4 ? 'OPTIMAL STREAK 1.35x' : 'MOTOR TEMP',
    324,
    228,
  );
  ctx.fillStyle =
    sim.motorTempC >= 82 ? THEME.criticalRed : THEME.forestEmerald;
  ctx.font = `700 15px ${THEME.fontMono}`;
  ctx.fillText(`${Math.round(sim.motorTempC)}°C`, 324, 246);

  // =========================================================================
  // INLET SLIDE GATE VERTICAL FADER (LEFT SUB-COLUMN)
  // =========================================================================
  const {feedTrack} = UI_ZONES;
  drawRoundedRect(ctx, 38, 266, 146, 474, 10);
  ctx.fillStyle = '#171E27';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 12px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText('INLET SLIDE GATE', 111, 288);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `700 14px ${THEME.fontMono}`;
  ctx.fillText(`${Math.round(sim.feedTarget * 100)}%`, 111, 308);

  // Track slot
  const trackH = feedTrack.bottom - feedTrack.top;
  drawRoundedRect(ctx, feedTrack.x - 10, feedTrack.top, 20, trackH, 10);
  ctx.fillStyle = '#0B1016';
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Filled portion from bottom up
  const feedFillH = sim.feedRate * trackH;
  if (feedFillH > 2) {
    drawRoundedRect(
      ctx,
      feedTrack.x - 8,
      feedTrack.bottom - feedFillH,
      16,
      feedFillH,
      8,
    );
    ctx.fillStyle =
      sim.surgeActiveTimer > 0 ? THEME.alertAmber : THEME.forestEmerald;
    ctx.fill();
  }

  // Detent ticks every 20%
  ctx.font = `600 9px ${THEME.fontMono}`;
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'right';
  for (let p = 0; p <= 100; p += 20) {
    const ty = feedTrack.bottom - (p / 100) * trackH;
    ctx.fillRect(feedTrack.x - 24, ty - 1, 10, 2);
    ctx.fillRect(feedTrack.x + 14, ty - 1, 10, 2);
    ctx.fillText(`${p}`, feedTrack.x - 28, ty + 3);
  }

  // Tactile Fader Knob Handle
  const knobY = feedTrack.bottom - sim.feedTarget * trackH;
  drawRoundedRect(ctx, feedTrack.x - 42, knobY - 22, 84, 44, 10);
  ctx.fillStyle = THEME.academyGold;
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Grip ridges
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(feedTrack.x - 22, knobY - 7, 44, 3);
  ctx.fillRect(feedTrack.x - 22, knobY, 44, 3);
  ctx.fillRect(feedTrack.x - 22, knobY + 7, 44, 3);

  // Control Hint below fader
  ctx.fillStyle = '#94A3B8';
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText(
    options.usingTouch ? 'DRAG SLIDER' : 'DRAG OR W / S',
    111,
    724,
  );

  // =========================================================================
  // INTERACTIVE MINI-MAP SCHEMATIC (RIGHT SUB-COLUMN OF LEFT PANEL)
  // =========================================================================
  drawRoundedRect(ctx, 190, 266, 150, 474, 10);
  ctx.fillStyle = '#171E27';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  ctx.font = `700 11px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillText('SYSTEM MINI-MAP', 265, 286);

  const headStatus: 'ok' | 'warn' | 'crit' =
    sim.regime === 'stalled' || sim.regime === 'slip'
      ? 'crit'
      : sim.regime === 'optimal'
        ? 'ok'
        : 'warn';
  const beltStatus: 'ok' | 'warn' | 'crit' =
    sim.beltSlipTimer > 0 || sim.backLegRate > 0.35
      ? 'crit'
      : sim.backLegRate > 0.14
        ? 'warn'
        : 'ok';
  const bootNodeStatus: 'ok' | 'warn' | 'crit' =
    sim.bootFill >= 80 ? 'crit' : sim.bootFill >= 60 ? 'warn' : 'ok';

  drawMiniMapNode(
    ctx,
    UI_ZONES.miniMapNodes.head,
    'HEAD PULLEY',
    `${Math.round(sim.dischargeEfficiency)}% EFF`,
    headStatus,
    sim.selectedMiniMapZone === 'head',
    assets['elevator_head_ref'],
  );
  drawMiniMapNode(
    ctx,
    UI_ZONES.miniMapNodes.belt,
    'BELT & LEGS',
    sim.beltSlipTimer > 0
      ? 'SLIPPING!'
      : sim.backLegRate > 0.15
        ? 'BACK-LEG'
        : 'NOMINAL',
    beltStatus,
    sim.selectedMiniMapZone === 'belt',
    assets['elevator_unit_ref'],
  );
  drawMiniMapNode(
    ctx,
    UI_ZONES.miniMapNodes.boot,
    'BOOT INTAKE',
    `${Math.round(sim.bootFill)}% FILL`,
    bootNodeStatus,
    sim.selectedMiniMapZone === 'boot',
    null,
  );

  // Zone Inspector Detail Readout Box (bottom of mini-map)
  drawRoundedRect(ctx, 196, 592, 138, 138, 8);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.strokeStyle = THEME.academyGold;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const inspectorInfo = getInspectorCopy(sim);
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText(inspectorInfo.title, 204, 610);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = `500 11px ${THEME.fontDisplay}`;
  drawWrappedText(ctx, inspectorInfo.body, 204, 630, 122, 16);

  ctx.restore();
}

function drawMiniMapNode(
  ctx: CanvasRenderingContext2D,
  rect: {x: number; y: number; w: number; h: number},
  label: string,
  valueText: string,
  status: 'ok' | 'warn' | 'crit',
  selected: boolean,
  refSheetImg: HTMLImageElement | null | undefined,
) {
  const color =
    status === 'crit'
      ? THEME.criticalRed
      : status === 'warn'
        ? THEME.alertAmber
        : THEME.forestEmerald;

  ctx.save();
  drawRoundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 8);
  ctx.fillStyle = selected ? '#1F2D3D' : '#111822';
  ctx.fill();
  ctx.strokeStyle = selected ? THEME.academyGold : color;
  ctx.lineWidth = selected ? 2.5 : 1.5;
  ctx.stroke();

  // Status LED lamp
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(rect.x + 14, rect.y + 18, 5, 0, Math.PI * 2);
  ctx.fill();

  // Optional cropped Row-0 reference schematic icon (768x768 top-left clean frame)
  if (refSheetImg && refSheetImg.complete && refSheetImg.naturalWidth >= 768) {
    ctx.drawImage(
      refSheetImg,
      0,
      0,
      768,
      768,
      rect.x + rect.w - 46,
      rect.y + 24,
      40,
      40,
    );
  }

  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText(label, rect.x + 25, rect.y + 22);

  ctx.fillStyle = color;
  ctx.font = `700 12px ${THEME.fontMono}`;
  ctx.fillText(valueText, rect.x + 12, rect.y + 54);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 9px ${THEME.fontDisplay}`;
  ctx.fillText(selected ? 'INSPECTING' : 'TAP TO INSPECT', rect.x + 12, rect.y + 76);
  ctx.restore();
}

function getInspectorCopy(sim: ElevatorSimState): {title: string; body: string} {
  if (sim.selectedMiniMapZone === 'head') {
    if (sim.regime === 'underspeed') {
      return {
        title: 'HEAD: UNDER-SPEED',
        body: 'Buckets dump early. Raise Belt Speed into the glowing target band.',
      };
    }
    if (sim.regime === 'overspeed') {
      return {
        title: 'HEAD: OVER-SPEED',
        body: 'Kernels hit top hood & bounce back. Lower Belt Speed into band.',
      };
    }
    return {
      title: 'HEAD: CENTRIFUGAL',
      body: `Clean arc into chute at ${Math.round(sim.dischargeEfficiency)}% efficiency.`,
    };
  }
  if (sim.selectedMiniMapZone === 'belt') {
    if (sim.beltSlipTimer > 0) {
      return {
        title: 'BELT: DRIVE SLIP!',
        body: 'Pulley traction lost! Reduce feed & tap Boot Relief to recover.',
      };
    }
    if (sim.backLegRate > 0.16) {
      return {
        title: 'BELT: BACK-LEGGING',
        body: 'Grain falling down return leg into boot. Center Belt Speed.',
      };
    }
    return {
      title: 'BELT: TRACKING OK',
      body: `Running steady at ${sim.actualBeltSpeedMs.toFixed(2)} m/s (${Math.round(sim.actualBeltSpeedMs * getConfig('rpmPerMs'))} RPM).`,
    };
  }
  if (sim.bootFill >= 80) {
    return {
      title: 'BOOT: CHOKE RISK!',
      body: 'Boot above 80%! Throttle Inlet Gate down & hit Relief Lever now!',
    };
  }
  if (sim.bootFill >= 60) {
    return {
      title: 'BOOT: HIGH FILL',
      body: 'Accumulation rising. Ease Inlet Gate or raise Belt Speed slightly.',
    };
  }
  return {
    title: 'BOOT: HEALTHY FLOW',
    body: `Smooth scooping at ${Math.round(sim.bootFill)}% fill. Ready for steady feed.`,
  };
}

// ============================================================================
// RIGHT CONSOLE PANEL (HEAD DRIVE BELT SPEED + EMERGENCY BOOT RELIEF LEVER)
// ============================================================================

function drawRightConsolePanel(
  ctx: CanvasRenderingContext2D,
  sim: ElevatorSimState,
  spec: (typeof GRAIN_MODES)[GrainModeId],
  options: {usingTouch: boolean; assistOn: boolean},
) {
  const minSpeed = getConfig('minBeltSpeedMs');
  const maxSpeed = getConfig('maxBeltSpeedMs');
  const effectiveFeed = clamp(
    sim.feedRate + (sim.surgeActiveTimer > 0 ? sim.surgeStrength : 0),
    0,
    1,
  );
  const optSpeed = getOptimalSpeedMs(sim.grainMode, effectiveFeed);
  const halfBand = getOptimalHalfBandMs(sim.grainMode, options.assistOn);
  const pulse = 0.5 + 0.5 * Math.sin(sim.alarmFlashPhase);

  // Outer Chassis
  ctx.save();
  drawRoundedRect(ctx, 1028, 16, 322, 736, 14);
  ctx.fillStyle = 'rgba(20, 25, 32, 0.94)';
  ctx.fill();
  ctx.strokeStyle = THEME.forestGreen;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Top Speed Digital Telemetry Header
  drawRoundedRect(ctx, 1040, 26, 298, 110, 10);
  ctx.fillStyle = '#171E27';
  ctx.fill();
  ctx.strokeStyle =
    sim.regime === 'optimal'
      ? THEME.forestEmerald
      : sim.regime === 'slip' || sim.regime === 'stalled'
        ? THEME.criticalRed
        : THEME.alertAmber;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 12px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText('HEAD DRIVE BELT SPEED', 1054, 48);

  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.font = `700 28px ${THEME.fontMono}`;
  ctx.fillText(`${sim.actualBeltSpeedMs.toFixed(2)} m/s`, 1054, 86);

  ctx.textAlign = 'right';
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 18px ${THEME.fontMono}`;
  ctx.fillText(
    `${Math.round(sim.actualBeltSpeedMs * getConfig('rpmPerMs'))} RPM`,
    1326,
    82,
  );

  // Regime Status Strip
  const regimeColor =
    sim.regime === 'optimal'
      ? THEME.forestEmerald
      : sim.regime === 'slip' || sim.regime === 'stalled'
        ? THEME.criticalRed
        : THEME.alertAmber;
  drawRoundedRect(ctx, 1052, 98, 274, 26, 6);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fill();
  ctx.fillStyle = regimeColor;
  ctx.font = `700 11px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  const statusText =
    sim.regime === 'optimal'
      ? `IN CENTRIFUGAL ZONE (${spec.shortLabel})`
      : sim.regime === 'underspeed'
        ? 'TOO SLOW — GRAVITY BACK-LEGGING'
        : sim.regime === 'overspeed'
          ? 'TOO FAST — HOOD REBOUND'
          : sim.regime === 'slip'
            ? 'BELT SLIP — ENGAGE RELIEF!'
            : 'ELEVATOR STALLED!';
  ctx.fillText(statusText, 1189, 115);

  // =========================================================================
  // BELT SPEED VERTICAL FADER WITH GLOWING DYNAMIC TARGET BAND
  // =========================================================================
  const {speedTrack} = UI_ZONES;
  const trackH = speedTrack.bottom - speedTrack.top;
  const speedToY = (s: number) =>
    speedTrack.bottom -
    (clamp(s - minSpeed, 0, maxSpeed - minSpeed) / (maxSpeed - minSpeed)) *
      trackH;

  drawRoundedRect(ctx, 1040, 148, 298, 418, 10);
  ctx.fillStyle = '#171E27';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Track background channel
  drawRoundedRect(ctx, speedTrack.x - 14, speedTrack.top, 28, trackH, 12);
  ctx.fillStyle = '#0B1016';
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Glowing Optimal Centrifugal Target Band right on the slider!
  const bandTopY = speedToY(Math.min(maxSpeed, optSpeed + halfBand));
  const bandBotY = speedToY(Math.max(minSpeed, optSpeed - halfBand));
  const bandH = Math.max(12, bandBotY - bandTopY);

  ctx.save();
  drawRoundedRect(
    ctx,
    speedTrack.x - 42,
    bandTopY,
    84,
    bandH,
    8,
  );
  ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
  ctx.fill();
  ctx.strokeStyle = THEME.forestEmerald;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Center optimal dashed line
  const optCenterY = speedToY(optSpeed);
  ctx.strokeStyle = THEME.academyGold;
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(speedTrack.x - 40, optCenterY);
  ctx.lineTo(speedTrack.x + 40, optCenterY);
  ctx.stroke();
  ctx.setLineDash([]);

  // "TARGET BAND" label beside band
  ctx.fillStyle = THEME.forestEmerald;
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText('OPTIMAL', speedTrack.x + 48, optCenterY - 2);
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 10px ${THEME.fontMono}`;
  ctx.fillText(`${optSpeed.toFixed(1)} m/s`, speedTrack.x + 48, optCenterY + 12);
  ctx.restore();

  // Scale ticks (1.0 to 5.0 m/s)
  ctx.fillStyle = '#94A3B8';
  ctx.font = `600 10px ${THEME.fontMono}`;
  ctx.textAlign = 'right';
  for (let s = minSpeed; s <= maxSpeed + 0.01; s += 0.5) {
    const ty = speedToY(s);
    const major = Math.abs(s % 1) < 0.05;
    ctx.fillRect(speedTrack.x - (major ? 30 : 22), ty - 1, major ? 12 : 6, 2);
    if (major) {
      ctx.fillText(`${s.toFixed(1)}`, speedTrack.x - 48, ty + 4);
    }
  }

  // Danger zone annotations (Over-speed top / Under-speed bottom)
  ctx.font = `700 9px ${THEME.fontDisplay}`;
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
  ctx.fillText('▲ OVER-SPEED REBOUND', speedTrack.x, speedTrack.top - 10);
  ctx.fillStyle = 'rgba(245, 158, 11, 0.9)';
  ctx.fillText('▼ UNDER-SPEED DROP', speedTrack.x, speedTrack.bottom + 18);

  // Actual Belt Speed Ghost Indicator (visible during slip/inertia)
  const actualY = speedToY(sim.actualBeltSpeedMs);
  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.beginPath();
  ctx.moveTo(speedTrack.x - 54, actualY);
  ctx.lineTo(speedTrack.x - 42, actualY - 7);
  ctx.lineTo(speedTrack.x - 42, actualY + 7);
  ctx.closePath();
  ctx.fill();

  // Commanded Belt Speed Tactile Handle
  const speedKnobY = speedToY(sim.speedTargetMs);
  drawRoundedRect(ctx, speedTrack.x - 46, speedKnobY - 22, 92, 44, 10);
  ctx.fillStyle =
    sim.regime === 'optimal' ? THEME.forestEmerald : THEME.academyGold;
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = `800 14px ${THEME.fontMono}`;
  ctx.textAlign = 'center';
  ctx.fillText(`${sim.speedTargetMs.toFixed(1)}`, speedTrack.x, speedKnobY + 5);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.fillText(
    options.usingTouch ? 'DRAG SPEED FADER' : 'DRAG OR A / D  (◀ / ▶)',
    speedTrack.x,
    556,
  );

  // =========================================================================
  // EMERGENCY BOOT RELIEF / JOG LEVER BUTTON (BOTTOM OF RIGHT PANEL)
  // =========================================================================
  const btn = UI_ZONES.reliefButtonHit;
  const ready = sim.reliefCooldown <= 0 || sim.stallRecoveryTimer > 0;
  const active = sim.reliefActiveTimer > 0;
  const urgent = sim.bootFill >= 70 || sim.stallRecoveryTimer > 0;

  drawRoundedRect(ctx, btn.x, btn.y, btn.w, btn.h, 12);
  ctx.fillStyle = active
    ? '#065F46'
    : urgent && ready
      ? `rgba(185, 28, 28, ${0.84 + 0.16 * pulse})`
      : ready
        ? '#7F1D1D'
        : '#1E293B';
  ctx.fill();
  ctx.strokeStyle = active
    ? THEME.forestEmerald
    : urgent && ready
      ? THEME.academyGold
      : ready
        ? THEME.criticalRed
        : '#475569';
  ctx.lineWidth = urgent && ready ? 3.5 : 2.5;
  ctx.stroke();

  // Tactile Lever Handle Graphic on left side of button
  drawRoundedRect(ctx, btn.x + 18, btn.y + 24, 34, 100, 8);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  const leverY = active ? btn.y + 84 : btn.y + 34;
  drawRoundedRect(ctx, btn.x + 12, leverY, 46, 30, 8);
  ctx.fillStyle = active
    ? THEME.forestEmerald
    : ready
      ? THEME.academyGold
      : '#64748B';
  ctx.fill();
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Button Text
  ctx.textAlign = 'left';
  ctx.fillStyle = THEME.academyGold;
  ctx.font = `700 11px ${THEME.fontDisplay}`;
  ctx.fillText(
    active
      ? 'JOG RELIEF ENGAGED'
      : ready
        ? urgent
          ? '⚠ EMERGENCY ACTION'
          : 'STANDBY READY'
        : `RECHARGING (${sim.reliefCooldown.toFixed(1)}s)`,
    btn.x + 70,
    btn.y + 42,
  );

  ctx.fillStyle = THEME.cleanroomWhite;
  ctx.font = `800 18px ${THEME.fontDisplay}`;
  ctx.fillText('BOOT RELIEF', btn.x + 70, btn.y + 68);
  ctx.font = `700 14px ${THEME.fontDisplay}`;
  ctx.fillText('& JOG MODE', btn.x + 70, btn.y + 88);

  // Cooldown / Active Progress Bar
  const barX = btn.x + 70;
  const barY = btn.y + 104;
  const barW = btn.w - 86;
  drawRoundedRect(ctx, barX, barY, barW, 12, 6);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  const baseCd = options.assistOn
    ? getConfig('reliefCooldownSeconds') * 0.8
    : getConfig('reliefCooldownSeconds');
  const fillPct = active
    ? sim.reliefActiveTimer / Math.max(0.1, getConfig('reliefDurationSeconds'))
    : ready
      ? 1
      : 1 - sim.reliefCooldown / Math.max(0.1, baseCd);
  if (fillPct > 0.02) {
    drawRoundedRect(ctx, barX + 1, barY + 1, (barW - 2) * clamp(fillPct, 0, 1), 10, 5);
    ctx.fillStyle = active
      ? THEME.forestEmerald
      : ready
        ? THEME.academyGold
        : '#64748B';
    ctx.fill();
  }

  ctx.fillStyle = '#E2E8F0';
  ctx.font = `700 10px ${THEME.fontMono}`;
  ctx.fillText(
    options.usingTouch ? 'TAP LEVER TO CLEAR BOOT' : 'CLICK OR PRESS SPACEBAR',
    barX,
    btn.y + 134,
  );
  ctx.restore();
}

function drawGaugeRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  label: string,
  valueText: string,
  fraction: number,
  color: string,
  thresholds: number[],
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, 52, 8);
  ctx.fillStyle = '#1B232D';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  ctx.font = `700 10px ${THEME.fontDisplay}`;
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 12, y + 18);

  ctx.fillStyle = color;
  ctx.font = `700 12px ${THEME.fontMono}`;
  ctx.textAlign = 'right';
  ctx.fillText(valueText, x + w - 12, y + 18);

  const barX = x + 12;
  const barY = y + 28;
  const barW = w - 24;
  drawRoundedRect(ctx, barX, barY, barW, 14, 7);
  ctx.fillStyle = '#0B1016';
  ctx.fill();

  const fillW = Math.max(0, Math.min(1, fraction)) * (barW - 2);
  if (fillW > 2) {
    drawRoundedRect(ctx, barX + 1, barY + 1, fillW, 12, 6);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // Threshold ticks (e.g., 60% & 80% on Boot Load)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  for (const th of thresholds) {
    ctx.fillRect(barX + barW * th, barY - 2, 2, 18);
  }
  ctx.restore();
}

function drawFloatingPopups(
  ctx: CanvasRenderingContext2D,
  sim: ElevatorSimState,
) {
  for (let i = 0; i < sim.popups.length; i++) {
    const pop = sim.popups[i];
    const alpha = clamp(1 - pop.life / pop.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 16px ${THEME.fontDisplay}`;
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line ? `${line} ${words[n]}` : words[n];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[n];
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
  }
}
