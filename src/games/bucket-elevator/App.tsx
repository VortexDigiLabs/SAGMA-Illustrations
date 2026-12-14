// tslint:disable
/* eslint-disable */
import {
  Activity,
  Clock,
  HelpCircle,
  Home,
  Menu,
  Play,
  RotateCw,
  Shield,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  GRAIN_MODES,
  GrainModeId,
  OPERATORS,
  OperatorId,
  THEME,
  getConfig,
} from './constants';
import {
  ActiveDiagnosticPrompt,
  ElevatorSimState,
  MiniMapZoneId,
  TelemetrySnapshot,
  UI_ZONES,
  createInitialSimState,
  getOptimalSpeedMs,
  getTelemetrySnapshot,
  renderElevatorScene,
  resolveDiagnosticAnswer,
  stepElevatorSimulation,
  triggerEmergencyBootRelief,
} from './elevatorSim';
import {SpriteActionConfig, SpriteRenderer} from './SpriteRenderer';
import BackgroundMusic from './utils/BackgroundMusic';
import {
  GameState,
  MenuOverlay,
  clamp,
  createFixedStepper,
  formatTime,
  gameAudio,
  prepareCanvas,
  useAssets,
  useInput,
  useIsMobile,
  usePageVisibility,
} from './utils/helper';
import {
  usePlayground,
  usePlaygroundGameLifecycle,
  usePlaygroundResume,
  useRpc,
} from './utils/usePlayground';

// Official generated SAGMA Mill Shift background music
const BACKGROUND_MUSIC_URL = '/games/bucket-elevator/assets/audio/bgm_mill_shift.mp3';

// Preload ALL discovered image assets (defined outside App to prevent reload loops)
const ASSETS_MANIFEST: Record<string, string> = {
  mill_bay_background: '/games/bucket-elevator/assets/images/mill_bay_background.png',
  sagma_emblem: '/games/bucket-elevator/assets/images/sagma_emblem.png',
  wheat_grain_icon: '/games/bucket-elevator/assets/images/wheat_grain_icon.png',
  white_maize_icon: '/games/bucket-elevator/assets/images/white_maize_icon.png',
  control_console_station: '/games/bucket-elevator/assets/images/control_console_station.png',
  operator_aisha: '/games/bucket-elevator/assets/images/operator_aisha.png',
  operator_caleb: '/games/bucket-elevator/assets/images/operator_caleb.png',
  operator_thabo: '/games/bucket-elevator/assets/images/operator_thabo.png',
  operator_priya: '/games/bucket-elevator/assets/images/operator_priya.png',
  elevator_head_ref: '/games/bucket-elevator/assets/images/new_asset_1797250442341.png',
  elevator_unit_ref: '/games/bucket-elevator/assets/images/new_asset_1797251493740.png',
};

const STORAGE_KEY_BESTS = 'sagma_bucket_elevator_best_v1';

interface SavedModeBest {
  score: number;
  tonnes: number;
  chokeRating: number;
}

type SavedBests = Record<GrainModeId, SavedModeBest>;

const DEFAULT_BESTS: SavedBests = {
  standard: {score: 0, tonnes: 0, chokeRating: 0},
  expert: {score: 0, tonnes: 0, chokeRating: 0},
};

function loadPersonalBests(): SavedBests {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_BESTS);
    if (!raw) return DEFAULT_BESTS;
    const parsed = JSON.parse(raw) as Partial<SavedBests>;
    return {
      standard: parsed.standard ?? DEFAULT_BESTS.standard,
      expert: parsed.expert ?? DEFAULT_BESTS.expert,
    };
  } catch {
    return DEFAULT_BESTS;
  }
}

function savePersonalBest(
  mode: GrainModeId,
  score: number,
  tonnes: number,
  chokeRating: number,
): {bests: SavedBests; isNewBest: boolean} {
  const prev = loadPersonalBests();
  const current = prev[mode];
  const isNewBest = score > current.score;
  const next: SavedBests = {
    ...prev,
    [mode]: {
      score: Math.max(current.score, score),
      tonnes: Math.max(current.tonnes, tonnes),
      chokeRating: Math.max(current.chokeRating, chokeRating),
    },
  };
  try {
    window.localStorage.setItem(STORAGE_KEY_BESTS, JSON.stringify(next));
  } catch {
    // Ignore storage quota / sandbox restrictions
  }
  return {bests: next, isNewBest};
}

function buildOperatorSpriteRenderer(assetKey: string): SpriteRenderer {
  const frameW = getConfig('assetOperatorFrameWidth');
  const frameH = getConfig('assetOperatorFrameHeight');
  const configs: Record<string, SpriteActionConfig> = {
    // 8192x2816 composite sheet: Row 0 = 768px portrait, Rows 1-4 = 512px x 16 frames
    IDLE: {
      imageUrl: assetKey,
      totalFrames: 16,
      frameWidth: frameW,
      frameHeight: frameH,
      rowOffsetY: 768,
      fps: 9,
      loop: true,
    },
    HURT: {
      imageUrl: assetKey,
      totalFrames: 16,
      frameWidth: frameW,
      frameHeight: frameH,
      rowOffsetY: 1792,
      fps: 12,
      loop: true,
    },
    JUMP: {
      imageUrl: assetKey,
      totalFrames: 16,
      frameWidth: frameW,
      frameHeight: frameH,
      rowOffsetY: 2304,
      fps: 14,
      loop: true,
    },
  };
  return new SpriteRenderer(configs);
}

// Coarse pointer detection for input-aware ergonomic helpers & hints
const isCoarsePointer = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches ?? false);

function useTouchInputMode(): {
  usingTouch: boolean;
  usingTouchRef: React.MutableRefObject<boolean>;
} {
  const [usingTouch, setUsingTouch] = useState<boolean>(isCoarsePointer);
  const usingTouchRef = useRef<boolean>(usingTouch);
  usingTouchRef.current = usingTouch;

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch' || e.pointerType === 'pen';
      usingTouchRef.current = isTouch;
      setUsingTouch(isTouch);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        e.isComposing ||
        el?.isContentEditable ||
        el?.closest?.('input, textarea, select')
      ) {
        return;
      }
      if (
        e.key === 'Unidentified' ||
        e.key.startsWith('AudioVolume') ||
        e.key.startsWith('Media')
      ) {
        return;
      }
      usingTouchRef.current = false;
      setUsingTouch(false);
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, []);

  return {usingTouch, usingTouchRef};
}

/** Renders the crisp Row-0 (768x768) front-facing portrait of a SAGMA operator. */
function OperatorPortrait({
  img,
  size = 54,
}: {
  img: HTMLImageElement | null | undefined;
  size?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (img && img.complete && img.naturalWidth >= 768) {
      // Slice upper-body framing from Row-0 768x768 reference keyframe
      ctx.drawImage(img, 140, 24, 520, 520, 0, 0, canvas.width, canvas.height);
    }
  }, [img]);

  return (
    <canvas
      ref={ref}
      width={size * 2}
      height={size * 2}
      style={{width: size, height: size}}
      className="rounded-lg bg-[#0F172A] border border-emerald-700/60 shrink-0"
    />
  );
}

interface CustomWindow extends Window {
  canHandleBackKey?: boolean;
}

function getRatingGrade(rating: number): {grade: string; color: string} {
  if (rating >= 92) return {grade: 'S', color: '#FDB813'};
  if (rating >= 80) return {grade: 'A', color: '#10B981'};
  if (rating >= 65) return {grade: 'B', color: '#38BDF8'};
  return {grade: 'C', color: '#F59E0B'};
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepperRef = useRef<ReturnType<typeof createFixedStepper> | undefined>(undefined);

  // --- GLOBAL PAUSE / CANCEL STATE ---
  const lastCancelRef = useRef(false);
  const lastReliefKeyRef = useRef(false);

  // --- PLAYGROUND SDK INTEGRATION ---
  const {sdk, isReady} = usePlayground();
  const [exitChat] = useRpc<Record<string, unknown>, void>('ExitChat');

  // --- ASSETS & VISIBILITY ---
  const {assets, isReady: assetsReady} = useAssets(ASSETS_MANIFEST);
  const isPageVisible = usePageVisibility();
  const isMobile = useIsMobile();
  const {usingTouchRef} = useTouchInputMode();

  const canvasWidth = getConfig('baseCanvasWidth') as number;
  const canvasHeight = getConfig('baseCanvasHeight') as number;

  // --- PLAYER SELECTIONS & OVERLAY STATES ---
  const [selectedOperator, setSelectedOperator] = useState<OperatorId>('aisha');
  const [grainMode, setGrainMode] = useState<GrainModeId>('standard');
  const selectedOperatorRef = useRef<OperatorId>(selectedOperator);
  selectedOperatorRef.current = selectedOperator;
  const grainModeRef = useRef<GrainModeId>(grainMode);
  grainModeRef.current = grainMode;

  const [isGameMenuOpen, setIsGameMenuOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isSfxMuted, setIsSfxMuted] = useState(false);
  const [assistOn, setAssistOn] = useState(false);
  const assistOnRef = useRef(assistOn);
  assistOnRef.current = assistOn;

  const [activeDiagnostic, setActiveDiagnostic] =
    useState<ActiveDiagnosticPrompt | null>(null);
  const [personalBests, setPersonalBests] =
    useState<SavedBests>(loadPersonalBests);
  const [lastRunWasNewBest, setLastRunWasNewBest] = useState(false);

  // Initialize default audio volume from constants
  useEffect(() => {
    gameAudio.setVolume(getConfig('defaultSfxVolume'));
  }, []);

  // Do not remove: Playground save/resume
  const {initialLevel, initialScore, persistenceEnabled, autoStartPending} =
    usePlaygroundResume({
      isReady,
      assetsReady,
      onAutoStart: () => {
        if (gameStateRef.current.status === 'START') {
          initGame();
        }
      },
    });

  const startLevel = Math.min(initialLevel, 1);
  const startScore = initialScore;

  const levelStartScoreRef = useRef(startScore);
  const prevLevelRef = useRef(startLevel);
  const runWonRef = useRef(false);

  const [gameState, setGameState] = useState<GameState>({
    status: 'START',
    score: startScore,
    level: startLevel,
    timer: getConfig('shiftDurationSeconds'),
    lives: getConfig('maxThermalTrips'),
  });

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  // High-frequency simulation state lives strictly in refs (zero 60fps React re-renders)
  const simRef = useRef<ElevatorSimState>(
    createInitialSimState('standard', 'aisha'),
  );
  const operatorRendererRef = useRef<SpriteRenderer | null>(null);
  const hudSyncTimerRef = useRef(0);

  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>(() =>
    getTelemetrySnapshot(simRef.current),
  );

  // Rebuild operator sprite renderer whenever selected operator changes
  useEffect(() => {
    const profile =
      OPERATORS.find((o) => o.id === selectedOperator) ?? OPERATORS[0];
    operatorRendererRef.current = buildOperatorSpriteRenderer(profile.assetKey);
    simRef.current.operatorId = selectedOperator;
  }, [selectedOperator]);

  // Keep levelStartScoreRef synced with level changes
  useEffect(() => {
    if (gameState.level !== prevLevelRef.current) {
      prevLevelRef.current = gameState.level;
      levelStartScoreRef.current = gameStateRef.current.score;
    }
  }, [gameState.level]);

  // Win/Lose audio stingers & runWon tracking
  useEffect(() => {
    if (gameState.status === 'VICTORY') {
      runWonRef.current = true;
      gameAudio.playVictoryFanfare();
    } else if (gameState.status === 'GAME_OVER') {
      gameAudio.playDefeatMotif();
    }
  }, [gameState.status]);

  // Notify host when Back/Esc key is handled by the game
  useEffect(() => {
    const canHandleBackKey =
      gameState.status !== 'START' || isGameMenuOpen || isHowToPlayOpen;
    (window as CustomWindow).canHandleBackKey = canHandleBackKey;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'PLAYGROUND_CAN_HANDLE_BACK_KEY',
          value: canHandleBackKey,
        },
        '*',
      );
    }
  }, [gameState.status, isGameMenuOpen, isHowToPlayOpen]);

  const inputRef = useInput(canvasRef, true, {
    width: canvasWidth,
    height: canvasHeight,
  });

  // --- CENTRALIZED LIFECYCLE RESET & START ---
  const startRun = useCallback(
    (
      level: number,
      score: number,
      overrideMode?: GrainModeId,
      overrideOp?: OperatorId,
    ) => {
      const modeToUse = overrideMode ?? grainModeRef.current;
      const opToUse = overrideOp ?? selectedOperatorRef.current;
      const freshSim = createInitialSimState(modeToUse, opToUse);
      freshSim.score = score;
      simRef.current = freshSim;

      const profile = OPERATORS.find((o) => o.id === opToUse) ?? OPERATORS[0];
      operatorRendererRef.current = buildOperatorSpriteRenderer(
        profile.assetKey,
      );

      levelStartScoreRef.current = score;
      prevLevelRef.current = level;
      runWonRef.current = false;
      hudSyncTimerRef.current = 0;

      setIsGameMenuOpen(false);
      setIsHowToPlayOpen(false);
      setActiveDiagnostic(null);
      setLastRunWasNewBest(false);
      setTelemetry(getTelemetrySnapshot(freshSim));

      setGameState({
        status: 'PLAYING',
        level,
        score: Math.round(score),
        timer: freshSim.timeRemaining,
        lives: Math.max(1, Math.round(getConfig('maxThermalTrips'))),
      });

      gameAudio.playConfirmSelect();
      if (sdk) {
        sdk.startGame();
      }
    },
    [sdk],
  );

  // START & TRY AGAIN
  const initGame = useCallback(() => {
    if (persistenceEnabled && !runWonRef.current) {
      startRun(gameStateRef.current.level, levelStartScoreRef.current);
    } else {
      startRun(1, 0);
    }
  }, [startRun, persistenceEnabled]);

  // PLAY AGAIN after VICTORY
  const resetGame = useCallback(() => {
    startRun(1, 0);
  }, [startRun]);

  // Switch between Standard Wheat and Expert White Maize directly from report
  const handleSwitchGrainAndReplay = useCallback(() => {
    const nextMode: GrainModeId =
      grainModeRef.current === 'standard' ? 'expert' : 'standard';
    setGrainMode(nextMode);
    grainModeRef.current = nextMode;
    startRun(1, 0, nextMode, selectedOperatorRef.current);
  }, [startRun]);

  // Quit to Pre-Shift Setup Menu (resets all overlays cleanly)
  const handleQuitToMenu = useCallback(() => {
    setIsGameMenuOpen(false);
    setIsHowToPlayOpen(false);
    setActiveDiagnostic(null);
    gameAudio.playCrispClick();
    setGameState((prev) => ({...prev, status: 'START'}));
  }, []);

  // --- PLAYGROUND SDK SCORE & LIFECYCLE REPORTING ---
  usePlaygroundGameLifecycle(gameState, sdk);

  // Auto-start when ?autoplay is in the URL
  const hasAutoplayed = useRef(false);
  useEffect(() => {
    if (
      !hasAutoplayed.current &&
      assetsReady &&
      new URLSearchParams(window.location.search).has('autoplay')
    ) {
      hasAutoplayed.current = true;
      initGame();
    }
  }, [initGame, assetsReady]);

  // --- MULTI-TOUCH DIRECT CANVAS SLIDER & LEVER DRAG HANDLERS ---
  const activeDragsRef = useRef<Map<number, 'feed' | 'speed'>>(new Map());

  const applyCanvasDrag = useCallback(
    (kind: 'feed' | 'speed', logicalY: number) => {
      const sim = simRef.current;
      if (kind === 'feed') {
        const {top, bottom} = UI_ZONES.feedTrack;
        const nextFeed = clamp((bottom - logicalY) / (bottom - top), 0, 1);
        sim.feedTarget = nextFeed;
      } else {
        const {top, bottom} = UI_ZONES.speedTrack;
        const minS = getConfig('minBeltSpeedMs');
        const maxS = getConfig('maxBeltSpeedMs');
        const frac = clamp((bottom - logicalY) / (bottom - top), 0, 1);
        let targetSpeed = minS + frac * (maxS - minS);

        // Gentle ergonomic target-band magnet assist on touch pointers
        if (usingTouchRef.current) {
          const effFeed = clamp(
            sim.feedRate + (sim.surgeActiveTimer > 0 ? sim.surgeStrength : 0),
            0,
            1,
          );
          const optS = getOptimalSpeedMs(sim.grainMode, effFeed);
          const snapRange = getConfig('touchSnapMagnetMs');
          if (Math.abs(targetSpeed - optS) < snapRange) {
            targetSpeed = optS;
          }
        }
        sim.speedTargetMs = clamp(targetSpeed, minS, maxS);
      }
    },
    [usingTouchRef],
  );

  // Clear active pointer drags whenever gameplay pauses, stops, or loses focus
  useEffect(() => {
    if (
      gameState.status !== 'PLAYING' ||
      isGameMenuOpen ||
      isHowToPlayOpen ||
      activeDiagnostic !== null
    ) {
      activeDragsRef.current.clear();
    }
  }, [gameState.status, isGameMenuOpen, isHowToPlayOpen, activeDiagnostic]);

  useEffect(() => {
    const clearDrags = () => activeDragsRef.current.clear();
    const onVis = () => {
      if (document.hidden) clearDrags();
    };
    window.addEventListener('blur', clearDrags);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('blur', clearDrags);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const toLogicalCoords = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return {x: 0, y: 0};
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return {x: 0, y: 0};
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvasWidth,
        y: ((e.clientY - rect.top) / rect.height) * canvasHeight,
      };
    },
    [canvasWidth, canvasHeight],
  );

  const handleCanvasPointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        isGameMenuOpen ||
        isHowToPlayOpen ||
        activeDiagnostic !== null
      ) {
        return;
      }
      const {x, y} = toLogicalCoords(e);
      const sim = simRef.current;

      // 1. Feed Slide Gate Fader hit-test
      const fh = UI_ZONES.feedSliderHit;
      if (x >= fh.x && x <= fh.x + fh.w && y >= fh.y && y <= fh.y + fh.h) {
        activeDragsRef.current.set(e.pointerId, 'feed');
        if (e.currentTarget.isConnected) {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore capture errors
          }
        }
        applyCanvasDrag('feed', y);
        gameAudio.playCrispClick();
        return;
      }

      // 2. Belt Speed Fader hit-test
      const sh = UI_ZONES.speedSliderHit;
      if (x >= sh.x && x <= sh.x + sh.w && y >= sh.y && y <= sh.y + sh.h) {
        activeDragsRef.current.set(e.pointerId, 'speed');
        if (e.currentTarget.isConnected) {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // Ignore capture errors
          }
        }
        applyCanvasDrag('speed', y);
        gameAudio.playCrispClick();
        return;
      }

      // 3. Emergency Boot Relief / Jog Lever hit-test
      const rb = UI_ZONES.reliefButtonHit;
      if (x >= rb.x && x <= rb.x + rb.w && y >= rb.y && y <= rb.y + rb.h) {
        triggerEmergencyBootRelief(sim, assistOnRef.current);
        return;
      }

      // 4. Clickable Mini-Map Subsystem Nodes
      const zones: MiniMapZoneId[] = ['head', 'belt', 'boot'];
      for (const z of zones) {
        const rect = UI_ZONES.miniMapNodes[z];
        if (
          x >= rect.x &&
          x <= rect.x + rect.w &&
          y >= rect.y &&
          y <= rect.y + rect.h
        ) {
          sim.selectedMiniMapZone = z;
          gameAudio.playCrispClick();
          return;
        }
      }
    },
    [
      activeDiagnostic,
      applyCanvasDrag,
      isGameMenuOpen,
      isHowToPlayOpen,
      toLogicalCoords,
    ],
  );

  const handleCanvasPointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const kind = activeDragsRef.current.get(e.pointerId);
      if (!kind) return;
      const {y} = toLogicalCoords(e);
      applyCanvasDrag(kind, y);
    },
    [applyCanvasDrag, toLogicalCoords],
  );

  const handleCanvasPointerRelease = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      activeDragsRef.current.delete(e.pointerId);
    },
    [],
  );

  // --- DIAGNOSTIC CHECK ANSWER HANDLERS ---
  const handleSelectDiagnosticOption = useCallback((displayIndex: number) => {
    setActiveDiagnostic((prev) => {
      if (!prev || prev.selectedDisplayIndex !== null) return prev;
      const originalIdx = prev.optionOrder[displayIndex];
      const wasCorrect = originalIdx === prev.question.correctIndex;
      resolveDiagnosticAnswer(simRef.current, wasCorrect);
      const snap = getTelemetrySnapshot(simRef.current);
      setTelemetry(snap);
      setGameState((gs) => ({...gs, score: snap.score}));
      return {
        ...prev,
        selectedDisplayIndex: displayIndex,
        wasCorrect,
      };
    });
  }, []);

  const handleCloseDiagnostic = useCallback(() => {
    gameAudio.playCrispClick();
    setActiveDiagnostic(null);
  }, []);

  // --- SIMULATION UPDATE & RENDER (CALLED VIA REFS IN RAF LOOP) ---
  const isPausedOverlayOpenRef = useRef(false);
  isPausedOverlayOpenRef.current =
    isGameMenuOpen || isHowToPlayOpen || activeDiagnostic !== null;

  const update = (dt: number) => {
    if (gameStateRef.current.status !== 'PLAYING') {
      // Gently animate idle operator on background scene behind overlays
      if (operatorRendererRef.current) {
        simRef.current.operatorAnim = operatorRendererRef.current.getNextState(
          simRef.current.operatorAnim,
          dt,
        );
      }
      return;
    }

    // Strictly freeze shift timer & elevator physics while Game Menu, How to Play, or Diagnostic Check is open
    if (isPausedOverlayOpenRef.current) return;

    const input = inputRef.current;
    const feedDeltaKey =
      (input.actions.up ? 1 : 0) - (input.actions.down ? 1 : 0);
    const speedDeltaKey =
      (input.actions.right ? 1 : 0) - (input.actions.left ? 1 : 0);

    // Edge-trigger Spacebar / Enter for Emergency Boot Relief
    const reliefHeld = input.actions.confirm;
    const reliefPressedEdge = reliefHeld && !lastReliefKeyRef.current;
    lastReliefKeyRef.current = reliefHeld;

    const result = stepElevatorSimulation(
      simRef.current,
      dt,
      {
        feedDeltaKey,
        speedDeltaKey,
        reliefPressedEdge,
        assistOn: assistOnRef.current,
      },
      operatorRendererRef.current,
    );

    if (result.triggerDiagnostic) {
      setActiveDiagnostic(result.triggerDiagnostic);
      const snap = getTelemetrySnapshot(simRef.current);
      setTelemetry(snap);
      setGameState((prev) => ({
        ...prev,
        score: snap.score,
        timer: Math.ceil(snap.timeRemaining),
        lives: Math.max(0, snap.maxStalls - snap.stalls),
      }));
      return;
    }

    if (result.shiftVictory || result.thermalTripGameOver) {
      const snap = getTelemetrySnapshot(simRef.current);
      const {bests, isNewBest} = savePersonalBest(
        simRef.current.grainMode,
        snap.score,
        snap.totalTonnes,
        snap.chokePreventionRating,
      );
      setPersonalBests(bests);
      setLastRunWasNewBest(isNewBest);
      setTelemetry(snap);
      setGameState((prev) => ({
        ...prev,
        status: result.shiftVictory ? 'VICTORY' : 'GAME_OVER',
        score: snap.score,
        timer: Math.ceil(snap.timeRemaining),
        lives: Math.max(0, snap.maxStalls - snap.stalls),
      }));
      return;
    }

    // Throttled HUD telemetry sync (~10 Hz) to keep React UI crisp at zero frame cost
    hudSyncTimerRef.current += dt;
    if (hudSyncTimerRef.current >= 0.1) {
      hudSyncTimerRef.current = 0;
      const snap = getTelemetrySnapshot(simRef.current);
      setTelemetry(snap);
      setGameState((prev) => {
        const nextTimer = Math.ceil(snap.timeRemaining);
        const nextLives = Math.max(0, snap.maxStalls - snap.stalls);
        if (
          prev.score === snap.score &&
          prev.timer === nextTimer &&
          prev.lives === nextLives
        ) {
          return prev;
        }
        return {
          ...prev,
          score: snap.score,
          timer: nextTimer,
          lives: nextLives,
        };
      });
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    prepareCanvas(ctx, canvasWidth, canvasHeight);
    renderElevatorScene(
      ctx,
      simRef.current,
      assets,
      operatorRendererRef.current,
      {
        usingTouch: usingTouchRef.current,
        assistOn: assistOnRef.current,
      },
    );
  };

  const updateRef = useRef(update);
  const drawRef = useRef(draw);
  updateRef.current = update;
  drawRef.current = draw;

  const drawCanvasFrame = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) drawRef.current(ctx);
  }, []);

  // --- ESCAPE KEY / GLOBAL PAUSE HANDLER ---
  const handleCancelInput = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const cancelPressed = input.actions.cancel;
    if (cancelPressed && !lastCancelRef.current) {
      const currentStatus = gameStateRef.current.status;
      if (isHowToPlayOpen) {
        setIsHowToPlayOpen(false);
      } else if (currentStatus === 'PLAYING') {
        if (!activeDiagnostic) {
          setIsGameMenuOpen((open) => !open);
        }
      } else if (currentStatus === 'START') {
        exitChat({}).catch(() => {});
      } else if (currentStatus === 'GAME_OVER' || currentStatus === 'VICTORY') {
        setGameState((prev) => ({...prev, status: 'START'}));
      }
    }
    lastCancelRef.current = cancelPressed;
  }, [activeDiagnostic, exitChat, inputRef, isHowToPlayOpen]);

  const handleCancelRef = useRef(handleCancelInput);
  handleCancelRef.current = handleCancelInput;

  // --- MAIN REQUESTANIMATIONFRAME LOOP (STABLE DEPS ONLY) ---
  useEffect(() => {
    if (!isPageVisible) return;

    stepperRef.current = createFixedStepper(
      getConfig('stepMs'),
      getConfig('maxSubSteps'),
    );
    let raf = 0;
    const loop = (time: number) => {
      handleCancelRef.current();
      stepperRef.current?.(time, (dt) => updateRef.current(dt));
      drawCanvasFrame();
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [drawCanvasFrame, isPageVisible]);

  const isMusicPlaying =
    gameState.status === 'PLAYING' && !isGameMenuOpen && !isHowToPlayOpen;

  const activeOperatorProfile = useMemo(
    () => OPERATORS.find((o) => o.id === selectedOperator) ?? OPERATORS[0],
    [selectedOperator],
  );
  const activeGrainSpec = GRAIN_MODES[grainMode];

  const diagnosticAccuracyPct =
    telemetry.diagnosticsAnswered > 0
      ? Math.round(
          (telemetry.diagnosticsCorrect / telemetry.diagnosticsAnswered) * 100,
        )
      : 100;
  const ratingGradeInfo = getRatingGrade(telemetry.chokePreventionRating);

  return (
    <div
      className="fixed inset-0 w-screen h-screen overflow-hidden touch-none flex flex-col bg-[#141920] text-white select-none"
      style={{fontFamily: THEME.fontDisplay}}>
      {/* Thematic Industrial Typography Import */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@600;700&display=swap');`}</style>

      {/* Asset Preloader Curtain */}
      {!assetsReady && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#00241C] text-white gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-[#FDB813] border-t-transparent animate-spin" />
          <div className="text-lg font-bold tracking-wider text-[#FDB813]">
            INITIALIZING SAGMA MILL BAY...
          </div>
        </div>
      )}

      {/* Seamless Background Music */}
      <BackgroundMusic
        url={BACKGROUND_MUSIC_URL}
        isPlaying={isMusicPlaying}
        isMuted={isMusicMuted}
        volume={getConfig('defaultMusicVolume')}
      />

      {/* COMPACT DEDICATED TOP HUD BAR (<= 56px landscape, zero 360px overflow) */}
      <header className="w-full max-w-full overflow-x-hidden flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1 px-2 sm:px-3 py-1.5 bg-[#00382B] border-b-2 border-[#FDB813]/70 shrink-0 z-20">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          {/* SAGMA Brand Pill */}
          <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded bg-[#00241C] border border-[#FDB813]/50 whitespace-nowrap">
            {assets['sagma_emblem'] && (
              <img
                src={ASSETS_MANIFEST.sagma_emblem}
                alt="SAGMA"
                className="w-4 h-4 object-contain shrink-0"
              />
            )}
            <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#FDB813]">
              SAGMA
            </span>
            <span className="max-[400px]:hidden text-[10px] text-emerald-200 font-semibold">
              · {activeGrainSpec.shortLabel}
            </span>
          </div>

          {/* Shift Countdown Timer */}
          <div
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] sm:text-xs font-bold whitespace-nowrap ${
              telemetry.timeRemaining <= 25
                ? 'bg-amber-900/80 border-[#FDB813] text-[#FDB813]'
                : 'bg-[#141920]/90 border-emerald-700/70 text-white'
            }`}
            style={{fontFamily: THEME.fontMono}}>
            <Clock size={12} className="text-[#FDB813] shrink-0" />
            <span>{formatTime(telemetry.timeRemaining)}</span>
          </div>

          {/* Tonnes & Throughput Pill */}
          <div
            className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#141920]/90 border border-emerald-700/70 text-[10px] sm:text-xs font-bold whitespace-nowrap"
            style={{fontFamily: THEME.fontMono}}>
            <Activity size={12} className="text-emerald-400 shrink-0" />
            <span>{telemetry.totalTonnes.toFixed(2)}t</span>
            <span className="max-[400px]:hidden text-emerald-300">
              ({Math.round(telemetry.throughputTph)} t/h)
            </span>
          </div>

          {/* Live Score Pill */}
          <div
            className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#141920]/90 border border-[#FDB813]/50 text-[10px] sm:text-xs font-bold text-[#FDB813] whitespace-nowrap"
            style={{fontFamily: THEME.fontMono}}>
            <Trophy size={12} className="shrink-0" />
            <span>{telemetry.score.toLocaleString()}</span>
          </div>

          {/* Thermal Trip Strikes Remaining */}
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#141920]/90 border border-slate-700 text-[10px] sm:text-xs font-bold whitespace-nowrap">
            <Shield
              size={12}
              className={
                telemetry.stalls >= telemetry.maxStalls - 1
                  ? 'text-red-400 shrink-0'
                  : 'text-emerald-400 shrink-0'
              }
            />
            <span className="max-[400px]:hidden text-slate-300">TRIP</span>
            <span
              className={
                telemetry.stalls > 0 ? 'text-amber-400' : 'text-emerald-300'
              }
              style={{fontFamily: THEME.fontMono}}>
              {telemetry.stalls}/{telemetry.maxStalls}
            </span>
          </div>
        </div>

        {/* TOP-RIGHT: QUICK AUDIO TOGGLE & GAME MENU BUTTON */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              const nextMuted = !(isMusicMuted && isSfxMuted);
              setIsMusicMuted(nextMuted);
              if (nextMuted !== isSfxMuted) {
                const nowMuted = gameAudio.toggleMute();
                setIsSfxMuted(nowMuted);
              }
              if (!nextMuted) {
                gameAudio.playCrispClick();
              }
            }}
            aria-label={isMusicMuted && isSfxMuted ? 'Unmute game audio' : 'Mute game audio'}
            className="shrink-0 min-h-[34px] px-2 py-1 rounded-lg bg-[#222831] hover:bg-[#2d3642] border border-emerald-500/60 text-white text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer">
            {isMusicMuted && isSfxMuted ? (
              <VolumeX size={14} className="text-red-400" />
            ) : (
              <Volume2 size={14} className="text-emerald-400" />
            )}
            <span className="max-[440px]:hidden">
              {isMusicMuted && isSfxMuted ? 'Muted' : 'Sound'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              gameAudio.playCrispClick();
              if (gameState.status === 'PLAYING' && !activeDiagnostic) {
                setIsGameMenuOpen((open) => !open);
              } else if (gameState.status === 'START') {
                setIsHowToPlayOpen(true);
              }
            }}
            aria-label="Open Game Menu"
            className="shrink-0 min-h-[34px] px-2.5 py-1 rounded-lg bg-[#222831] hover:bg-[#2d3642] border border-[#FDB813]/80 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer">
            <Menu size={14} className="text-[#FDB813]" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* MAIN RESPONSIVE CANVAS PLAYFIELD */}
      <div className="flex-1 w-full min-h-0 flex items-center justify-center relative bg-[#1A212B]">
        {assetsReady && (
          <canvas
            ref={canvasRef}
            width={canvasWidth}
            height={canvasHeight}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerRelease}
            onPointerCancel={handleCanvasPointerRelease}
            onLostPointerCapture={handleCanvasPointerRelease}
            onContextMenu={(e) => e.preventDefault()}
            style={{
              aspectRatio: `${canvasWidth} / ${canvasHeight}`,
              width: `min(100%, calc(100vh * ${canvasWidth} / ${canvasHeight}))`,
              WebkitTouchCallout: 'none',
            }}
            className="h-auto max-w-full max-h-full touch-none shadow-2xl"
          />
        )}

        {/* Standalone Non-Blocking Launch Countdown Badge (1.5s Ready Beat) */}
        {gameState.status === 'PLAYING' &&
          telemetry.launchCountdown > 0 &&
          !isGameMenuOpen &&
          !activeDiagnostic && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
              <div className="px-6 py-3 rounded-xl bg-[#00382B]/95 border-2 border-[#FDB813] shadow-2xl text-center">
                <div className="text-xs font-bold tracking-widest text-[#FDB813]">
                  SHIFT STARTING · {activeGrainSpec.grainName.toUpperCase()}
                </div>
                <div
                  className="text-3xl font-bold text-white mt-0.5"
                  style={{fontFamily: THEME.fontMono}}>
                  {telemetry.launchCountdown > 0.5 ? 'READY' : 'RUN!'}
                </div>
              </div>
            </div>
          )}

        {/* Compact Portrait Orientation Hint (dismissible via natural landscape rotation, non-blocking) */}
        {isMobile &&
          gameState.status === 'PLAYING' &&
          !isGameMenuOpen &&
          !activeDiagnostic && (
            <div className="hidden portrait:flex pointer-events-none absolute bottom-2 inset-x-0 justify-center z-20 px-4">
              <div className="px-3 py-1 rounded-full bg-[#00382B]/90 border border-[#FDB813]/70 text-[11px] font-semibold text-[#FDE68A] shadow">
                Rotate to landscape for full-width control sliders
              </div>
            </div>
          )}
      </div>

      {/* =================================================================== */}
      {/* PRE-SHIFT SETUP SCREEN (START)                                      */}
      {/* =================================================================== */}
      {gameState.status === 'START' && !autoStartPending && assetsReady && (
        <MenuOverlay
          tone="neutral"
          zIndex={40}
          backdropClassName="bg-[#081310]/85 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#141920] border-2 border-[#FDB813]/80 rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-1.5 shadow-2xl">
            {/* Brand Title Strip */}
            <div className="w-full flex items-center justify-between gap-3 border-b border-emerald-900 pb-2 [@media(max-height:450px)]:pb-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={ASSETS_MANIFEST.sagma_emblem}
                  alt="SAGMA Emblem"
                  className="w-11 h-11 [@media(max-height:450px)]:w-8 [@media(max-height:450px)]:h-8 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold tracking-widest text-[#FDB813]">
                    SOUTH AFRICAN GRAIN MILLING ACADEMY
                  </div>
                  <h1 className="text-xl sm:text-2xl [@media(max-height:450px)]:text-lg font-bold leading-tight text-white truncate">
                    Bucket Elevator Shift Challenge
                  </h1>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsHowToPlayOpen(true);
                }}
                className="shrink-0 min-h-[40px] px-3 py-1.5 rounded-lg bg-[#222831] hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-100 flex items-center gap-1.5 cursor-pointer">
                <HelpCircle size={15} className="text-[#FDB813]" />
                <span>Guide</span>
              </button>
            </div>

            {/* Primary CTA placed ABOVE setup grids so it is ALWAYS above the fold on 800x360! */}
            <div className="w-full grid grid-cols-1 [@media(max-height:450px)]:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={initGame}
                autoFocus
                data-testid="start-button"
                className="w-full min-h-[48px] px-5 py-2.5 [@media(max-height:450px)]:py-2 rounded-xl bg-[#FDB813] hover:bg-amber-300 text-[#00241C] font-bold text-base sm:text-lg [@media(max-height:450px)]:text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer">
                <Play size={20} />
                <span>START 3-MIN SHIFT</span>
              </button>
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#00382B]/70 border border-emerald-700/60 text-xs text-emerald-100">
                <span className="truncate font-semibold">
                  {activeOperatorProfile.name} · {activeGrainSpec.shortLabel}
                </span>
                <span
                  className="font-bold text-[#FDB813] shrink-0 ml-2"
                  style={{fontFamily: THEME.fontMono}}>
                  BEST: {personalBests[grainMode].score.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Grain Mode Selector (Standard Light Natural Wheat vs Expert Bright White Maize) */}
            <div className="w-full">
              <div className="text-[11px] font-bold tracking-wider text-slate-300 mb-1.5">
                1. SELECT GRAIN STREAM MODE
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(['standard', 'expert'] as GrainModeId[]).map((mId) => {
                  const spec = GRAIN_MODES[mId];
                  const isSelected = grainMode === mId;
                  return (
                    <button
                      key={mId}
                      type="button"
                      onClick={() => {
                        gameAudio.playConfirmSelect();
                        setGrainMode(mId);
                      }}
                      className={`min-h-[48px] p-2.5 [@media(max-height:450px)]:p-2 rounded-xl border-2 text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#00382B] border-[#FDB813] shadow-md'
                          : 'bg-[#1B232D] border-slate-700 hover:border-slate-500'
                      }`}>
                      <img
                        src={ASSETS_MANIFEST[spec.assetKey]}
                        alt={spec.grainName}
                        className="w-10 h-10 [@media(max-height:450px)]:w-8 [@media(max-height:450px)]:h-8 object-contain shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold tracking-wider text-[#FDB813]">
                            {spec.label}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white truncate">
                          {spec.grainName}
                        </div>
                        <div className="text-[10px] text-slate-300 line-clamp-1 [@media(max-height:450px)]:hidden">
                          {spec.difficultyTag} · {spec.maxThroughputTph} t/h max
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Operator Carousel Grid */}
            <div className="w-full">
              <div className="text-[11px] font-bold tracking-wider text-slate-300 mb-1.5">
                2. SELECT SAGMA SHIFT OPERATOR
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {OPERATORS.map((op) => {
                  const isSelected = selectedOperator === op.id;
                  return (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => {
                        gameAudio.playCrispClick();
                        setSelectedOperator(op.id);
                      }}
                      className={`p-2 rounded-xl border-2 flex sm:flex-col items-center gap-2 text-left sm:text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#00382B] border-[#FDB813] shadow-md'
                          : 'bg-[#1B232D] border-slate-700 hover:border-slate-500'
                      }`}>
                      <OperatorPortrait img={assets[op.assetKey]} size={46} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {op.name}
                        </div>
                        <div className="text-[10px] text-[#FDB813] font-semibold truncate">
                          {op.role}
                        </div>
                        <div
                          className="text-[9px] text-slate-300 [@media(max-height:450px)]:hidden"
                          style={{fontFamily: THEME.fontMono}}>
                          {op.badgeCode}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-slate-300 text-center line-clamp-2 [@media(max-height:450px)]:hidden">
              Balance Inlet Slide Gate &amp; Belt Speed to keep buckets in the
              optimal centrifugal discharge band, prevent boot chokes, and pass
              SAGMA Diagnostic Checks.
            </p>
          </div>
        </MenuOverlay>
      )}

      {/* =================================================================== */}
      {/* GAME MENU / PAUSE OVERLAY (DOES NOT CHANGE gameState.status)        */}
      {/* =================================================================== */}
      {isGameMenuOpen && gameState.status === 'PLAYING' && (
        <MenuOverlay
          tone="neutral"
          zIndex={45}
          backdropClassName="bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#141920] border-2 border-[#FDB813] rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-1.5 shadow-2xl">
            <div className="flex items-center gap-2">
              <img
                src={ASSETS_MANIFEST.sagma_emblem}
                alt="SAGMA"
                className="w-7 h-7 object-contain [@media(max-height:450px)]:hidden"
              />
              <h2 className="text-2xl sm:text-3xl [@media(max-height:450px)]:text-xl font-bold text-[#FDB813] tracking-wide">
                SHIFT PAUSED
              </h2>
            </div>

            {/* ONLY Resume is full-width (strict short-landscape 4-row cap) */}
            <button
              type="button"
              autoFocus
              onClick={() => {
                gameAudio.playCrispClick();
                setIsGameMenuOpen(false);
              }}
              className="w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded-xl bg-[#FDB813] hover:bg-amber-300 text-[#00241C] font-bold text-base sm:text-lg [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 cursor-pointer">
              <Play size={18} />
              <span>Resume Shift</span>
            </button>

            {/* ALL 6 Secondary Controls in compact 2-column grid (3 rows -> 4 rows total!) */}
            <div className="w-full grid grid-cols-2 gap-2 [@media(max-height:450px)]:gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsGameMenuOpen(false);
                  startRun(
                    gameStateRef.current.level,
                    levelStartScoreRef.current,
                  );
                }}
                className="min-h-[48px] px-3 py-2 rounded-xl bg-[#00382B] hover:bg-emerald-900 border border-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                <RotateCw size={15} className="text-[#FDB813] shrink-0" />
                <span>Try Level Again</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsHowToPlayOpen(true);
                }}
                className="min-h-[48px] px-3 py-2 rounded-xl bg-[#222831] hover:bg-slate-700 border border-slate-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                <HelpCircle size={15} className="text-[#FDB813] shrink-0" />
                <span>How to Play</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextMuted = !isMusicMuted;
                  setIsMusicMuted(nextMuted);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[48px] px-3 py-2 rounded-xl bg-[#222831] hover:bg-slate-700 border border-slate-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                {isMusicMuted ? (
                  <VolumeX size={15} className="text-red-400 shrink-0" />
                ) : (
                  <Volume2 size={15} className="text-emerald-400 shrink-0" />
                )}
                <span>Music: {isMusicMuted ? 'Off' : 'On'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const nowMuted = gameAudio.toggleMute();
                  setIsSfxMuted(nowMuted);
                }}
                className="min-h-[48px] px-3 py-2 rounded-xl bg-[#222831] hover:bg-slate-700 border border-slate-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                {isSfxMuted ? (
                  <VolumeX size={15} className="text-red-400 shrink-0" />
                ) : (
                  <Volume2 size={15} className="text-emerald-400 shrink-0" />
                )}
                <span>SFX: {isSfxMuted ? 'Off' : 'On'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setAssistOn((v) => !v);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  assistOn
                    ? 'bg-emerald-900 border-emerald-400 text-emerald-100'
                    : 'bg-[#222831] hover:bg-slate-700 border-slate-600 text-white'
                }`}>
                <Sparkles size={15} className="text-[#FDB813] shrink-0" />
                <span>Assist: {assistOn ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={handleQuitToMenu}
                className="min-h-[48px] px-3 py-2 rounded-xl bg-red-950/90 hover:bg-red-900 border border-red-700/80 text-red-100 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                <Home size={15} className="shrink-0" />
                <span>Quit to Menu</span>
              </button>
            </div>
          </div>
        </MenuOverlay>
      )}

      {/* =================================================================== */}
      {/* HOW TO PLAY MODAL (STACKS CLEANLY OVER START OR GAME MENU AT z-55)  */}
      {/* =================================================================== */}
      {isHowToPlayOpen && (
        <MenuOverlay
          tone="neutral"
          zIndex={55}
          backdropClassName="bg-black/90 backdrop-blur-md">
          <div className="w-full max-w-lg max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col bg-[#141920] border-2 border-[#FDB813] rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-2 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-emerald-900 pb-2">
              <h2 className="text-xl sm:text-2xl [@media(max-height:450px)]:text-lg font-bold text-[#FDB813]">
                SAGMA OPERATOR MANUAL
              </h2>
              <button
                type="button"
                autoFocus
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsHowToPlayOpen(false);
                }}
                className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#FDB813] hover:bg-amber-300 text-[#00241C] font-bold text-sm flex items-center gap-1.5 cursor-pointer">
                <X size={16} />
                <span>Close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="font-bold text-[#FDB813] mb-0.5">
                  1. Inlet Slide Gate (W / S or Drag)
                </div>
                <p>
                  Controls grain feed rate (0%–100%). Higher feed earns more
                  tonnes/hour, but overfeeding fills the boot toward a choke.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="font-bold text-[#FDB813] mb-0.5">
                  2. Belt Speed (A / D or Drag)
                </div>
                <p>
                  Keep belt speed inside the glowing green Centrifugal Target
                  Band. Too slow or too fast triggers down-leg Back-Legging!
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="font-bold text-[#FDB813] mb-0.5">
                  3. Emergency Boot Relief (Space / Tap Lever)
                </div>
                <p>
                  Opens the boot bypass &amp; runs low-torque jog cycles to
                  rapidly drain high boot load (&gt;=80%) or clear a belt slip.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="font-bold text-[#FDB813] mb-0.5">
                  4. Diagnostic Checks (+500 Bonus)
                </div>
                <p>
                  Timer-paused troubleshooting checkpoints reward +500 points
                  and clear active surges on the right mechanical diagnosis.
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[#00382B]/80 border border-[#FDB813]/40 text-xs text-emerald-100">
              <strong>Win Condition:</strong> Complete the full 03:00 shift
              without suffering 3 Boot Choke Stalls (100% boot fill), which
              triggers an Emergency Motor Thermal Trip.
            </div>
          </div>
        </MenuOverlay>
      )}

      {/* =================================================================== */}
      {/* TIMER-PAUSED DIAGNOSTIC CHECK MODAL                                 */}
      {/* =================================================================== */}
      {activeDiagnostic && gameState.status === 'PLAYING' && !isGameMenuOpen && (
        <MenuOverlay
          tone="neutral"
          zIndex={42}
          backdropClassName="bg-[#050C0A]/85 backdrop-blur-sm">
          <div className="w-full max-w-xl max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col bg-[#141920] border-2 border-[#FDB813] rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-2 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-emerald-900 pb-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={ASSETS_MANIFEST.sagma_emblem}
                  alt="SAGMA"
                  className="w-8 h-8 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold tracking-widest text-[#FDB813] flex items-center gap-1">
                    <Zap size={12} />
                    <span>SHIFT ALERT: DIAGNOSTIC CHECK (TIMER PAUSED)</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-white truncate">
                    {activeDiagnostic.question.alertTitle}
                  </h2>
                </div>
              </div>
              <span className="shrink-0 px-2 py-0.5 rounded bg-[#00382B] border border-[#FDB813]/60 text-[10px] font-bold text-[#FDB813]">
                +{getConfig('diagnosticBonusPoints')} PTS
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed bg-[#1B232D] p-3 rounded-xl border border-slate-700">
              {activeDiagnostic.question.symptom}
            </p>

            {/* 3 Multiple Choice Milling Engineering Answers */}
            <div className="flex flex-col gap-2">
              {activeDiagnostic.optionOrder.map((origIdx, dispIdx) => {
                const text = activeDiagnostic.question.options[origIdx];
                const answered = activeDiagnostic.selectedDisplayIndex !== null;
                const isThisSelected =
                  activeDiagnostic.selectedDisplayIndex === dispIdx;
                const isThisCorrect =
                  origIdx === activeDiagnostic.question.correctIndex;

                let btnClass =
                  'bg-[#1B232D] hover:bg-[#00382B] border-slate-600 hover:border-[#FDB813] text-white';
                if (answered) {
                  if (isThisCorrect) {
                    btnClass =
                      'bg-emerald-900 border-emerald-400 text-emerald-50';
                  } else if (isThisSelected) {
                    btnClass = 'bg-red-950 border-red-500 text-red-100';
                  } else {
                    btnClass =
                      'bg-[#141920] border-slate-800 text-slate-400 opacity-65';
                  }
                }

                return (
                  <button
                    key={origIdx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSelectDiagnosticOption(dispIdx)}
                    className={`w-full min-h-[48px] px-3 py-2 rounded-xl border-2 text-left text-xs sm:text-sm font-semibold flex items-start gap-2.5 transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}>
                    <span className="shrink-0 w-6 h-6 rounded-md bg-black/40 border border-current flex items-center justify-center text-xs font-bold mt-0.5">
                      {String.fromCharCode(65 + dispIdx)}
                    </span>
                    <span className="leading-snug">{text}</span>
                  </button>
                );
              })}
            </div>

            {/* Immediate Mechanical Feedback + Resume CTA */}
            {activeDiagnostic.selectedDisplayIndex !== null && (
              <div
                className={`p-3 rounded-xl border-2 flex flex-col gap-2 ${
                  activeDiagnostic.wasCorrect
                    ? 'bg-emerald-950/90 border-emerald-400'
                    : 'bg-amber-950/90 border-amber-400'
                }`}>
                <div className="text-xs sm:text-sm font-bold text-white">
                  {activeDiagnostic.wasCorrect
                    ? `CORRECT DIAGNOSIS! +${getConfig('diagnosticBonusPoints')} Safety & Efficiency Bonus · Surge Cleared!`
                    : 'MECHANICAL FIX NOTE:'}
                </div>
                <p className="text-xs text-slate-100 leading-snug">
                  {activeDiagnostic.question.explanation}
                </p>
                <button
                  type="button"
                  autoFocus
                  onClick={handleCloseDiagnostic}
                  className="w-full min-h-[48px] px-4 py-2 rounded-xl bg-[#FDB813] hover:bg-amber-300 text-[#00241C] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer">
                  <Play size={16} />
                  <span>RESUME SHIFT</span>
                </button>
              </div>
            )}
          </div>
        </MenuOverlay>
      )}

      {/* =================================================================== */}
      {/* END-OF-SHIFT SAGMA PERFORMANCE REPORT (VICTORY & GAME OVER)         */}
      {/* =================================================================== */}
      {(gameState.status === 'VICTORY' || gameState.status === 'GAME_OVER') && (
        <MenuOverlay
          tone={gameState.status === 'VICTORY' ? 'victory' : 'danger'}
          zIndex={40}
          backdropClassName={
            gameState.status === 'VICTORY'
              ? 'bg-[#00241C]/90 backdrop-blur-sm'
              : 'bg-[#2A0A0A]/90 backdrop-blur-sm'
          }>
          <div className="w-full max-w-lg max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#141920] border-2 border-[#FDB813] rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-2 shadow-2xl">
            <div className="w-full flex items-center justify-between gap-2 border-b border-slate-700 pb-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={ASSETS_MANIFEST.sagma_emblem}
                  alt="SAGMA Emblem"
                  className="w-10 h-10 [@media(max-height:450px)]:w-8 [@media(max-height:450px)]:h-8 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold tracking-widest text-[#FDB813]">
                    SAGMA SHIFT PERFORMANCE REPORT
                  </div>
                  <h2
                    className={`text-xl sm:text-2xl [@media(max-height:450px)]:text-lg font-bold leading-tight ${
                      gameState.status === 'VICTORY'
                        ? 'text-emerald-300'
                        : 'text-red-400'
                    }`}>
                    {gameState.status === 'VICTORY'
                      ? 'SHIFT COMPLETE!'
                      : 'EMERGENCY MOTOR THERMAL TRIP'}
                  </h2>
                </div>
              </div>
              {lastRunWasNewBest && (
                <span className="shrink-0 px-2 py-1 rounded-lg bg-[#FDB813] text-[#00241C] text-[10px] font-extrabold">
                  NEW BEST!
                </span>
              )}
            </div>

            <div className="w-full text-xs text-slate-300 flex items-center justify-between px-2">
              <span>
                Operator: <strong className="text-white">{activeOperatorProfile.name}</strong> ({activeOperatorProfile.badgeCode})
              </span>
              <span className="text-[#FDB813] font-bold">
                {activeGrainSpec.grainName}
              </span>
            </div>

            {/* 4-Card Official Performance Metrics Grid */}
            <div className="w-full grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="text-[10px] font-bold text-slate-400">
                  TOTAL TONNES MOVED
                </div>
                <div
                  className="text-xl font-bold text-white"
                  style={{fontFamily: THEME.fontMono}}>
                  {telemetry.totalTonnes.toFixed(2)} t
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="text-[10px] font-bold text-slate-400">
                  CHOKE PREVENTION RATING
                </div>
                <div
                  className="text-xl font-bold flex items-baseline gap-2"
                  style={{
                    fontFamily: THEME.fontMono,
                    color: ratingGradeInfo.color,
                  }}>
                  <span>{telemetry.chokePreventionRating}%</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-black/40 border border-current">
                    GRADE {ratingGradeInfo.grade}
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#1B232D] border border-emerald-800/70">
                <div className="text-[10px] font-bold text-slate-400">
                  DIAGNOSTIC ACCURACY
                </div>
                <div
                  className="text-xl font-bold text-emerald-300"
                  style={{fontFamily: THEME.fontMono}}>
                  {diagnosticAccuracyPct}%{' '}
                  <span className="text-xs text-slate-400">
                    ({telemetry.diagnosticsCorrect}/
                    {telemetry.diagnosticsAnswered})
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-[#00382B] border border-[#FDB813]/70">
                <div className="text-[10px] font-bold text-[#FDE68A]">
                  FINAL SHIFT SCORE
                </div>
                <div
                  className="text-xl font-bold text-[#FDB813]"
                  style={{fontFamily: THEME.fontMono}}>
                  {telemetry.score.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full grid grid-cols-1 [@media(max-height:450px)]:grid-cols-2 gap-2">
              <button
                type="button"
                autoFocus
                data-testid="start-button"
                onClick={
                  gameState.status === 'VICTORY' ? resetGame : initGame
                }
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FDB813] hover:bg-amber-300 text-[#00241C] font-bold text-base flex items-center justify-center gap-2 cursor-pointer">
                <RotateCw size={18} />
                <span>
                  {gameState.status === 'VICTORY' ? 'PLAY AGAIN' : 'TRY AGAIN'}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleSwitchGrainAndReplay}
                  className="min-h-[48px] px-2.5 py-2 rounded-xl bg-[#00382B] hover:bg-emerald-900 border border-emerald-600 text-white text-xs font-bold flex items-center justify-center text-center cursor-pointer">
                  Switch to {grainMode === 'standard' ? 'White Maize' : 'Wheat'}
                </button>
                <button
                  type="button"
                  onClick={handleQuitToMenu}
                  className="min-h-[48px] px-2.5 py-2 rounded-xl bg-[#222831] hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer">
                  <Home size={14} />
                  <span>Setup</span>
                </button>
              </div>
            </div>
          </div>
        </MenuOverlay>
      )}
    </div>
  );
}
