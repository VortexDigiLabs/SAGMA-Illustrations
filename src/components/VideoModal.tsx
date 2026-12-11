import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Machine } from "../types";
import { getSavedVideoObjectUrl, type OfflineApi } from "../hooks/useOfflineVideos";
import { cn } from "../utils/cn";
import {
  CheckCircleIcon,
  CloseIcon,
  DownloadIcon,
  ExitFullscreenIcon,
  FullscreenIcon,
  MutedIcon,
  PauseIcon,
  PlayIcon,
  SpinnerIcon,
  VolumeIcon,
} from "./icons";

interface Props {
  machine: Machine;
  offline: OfflineApi;
  onClose: () => void;
}

const fmt = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

type VideoWithWebkit = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export default function VideoModal({ machine, offline, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);

  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [autoMuted, setAutoMuted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffering, setBuffering] = useState(true);
  const [failed, setFailed] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFs, setIsFs] = useState(false);
  const [detected, setDetected] = useState<"portrait" | "landscape" | null>(null);

  const saved = offline.isSaved(machine);
  const saving = offline.isSaving(machine);
  const saveError = offline.errorFor(machine);

  // Declared ratio wins; intrinsic dimensions are the fallback if the field is ever missing.
  const orientation = machine.aspectRatio ?? detected ?? "landscape";
  const portrait = orientation === "portrait";

  /* ---------- Source: prefer the saved offline copy ---------- */
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;
    setSrc(null);
    setFailed(false);
    setBuffering(true);
    setCurrent(0);
    getSavedVideoObjectUrl(machine.videoUrl).then((u) => {
      if (cancelled) {
        if (u) URL.revokeObjectURL(u);
        return;
      }
      objectUrl = u;
      setSrc(u ?? machine.videoUrl);
    });
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [machine.videoUrl]);

  /* ---------- Autoplay: try unmuted first, fall back to muted + "Tap to Unmute" ---------- */
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !src) return;
    v.muted = false;
    setAutoMuted(false);
    v.play().catch(() => {
      v.muted = true;
      setAutoMuted(true);
      v.play().catch(() => setPlaying(false));
    });
  }, [src]);

  /* ---------- Controls auto-hide ---------- */
  const revealControls = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) setControlsVisible(false);
    }, 2800);
  }, []);
  useEffect(() => {
    revealControls();
    return () => window.clearTimeout(hideTimer.current);
  }, [revealControls]);

  /* ---------- Body scroll lock, focus, keyboard ---------- */
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled])"
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    const h = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  /* ---------- Actions ---------- */
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
    revealControls();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setAutoMuted(false);
    revealControls();
  };

  const toggleFullscreen = () => {
    const el = panelRef.current;
    const v = videoRef.current as VideoWithWebkit | null;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => v?.webkitEnterFullscreen?.());
    } else {
      v?.webkitEnterFullscreen?.(); // iPhone Safari
    }
  };

  const seek = (t: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = t;
    setCurrent(t);
  };

  const toggleOffline = () => {
    if (saving) return;
    if (saved) offline.remove(machine);
    else offline.save(machine);
  };

  /* ---------- Sizing: adapts to portrait / landscape ---------- */
  const panelStyle: CSSProperties = isFs
    ? { width: "100vw", height: "100vh" }
    : portrait
      ? {
          width: "min(calc(82dvh * 9 / 16), calc(100vw - 1.5rem))",
          aspectRatio: "9 / 16",
        }
      : {
          width: "min(64rem, calc(100vw - 1.5rem), calc(82dvh * 16 / 9))",
          aspectRatio: "16 / 9",
        };

  const hidden = !controlsVisible && playing;
  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${machine.name} clip`}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        style={panelStyle}
        className={cn(
          "animate-pop-in relative overflow-hidden bg-black shadow-2xl shadow-black/60 ring-1 ring-white/15",
          isFs ? "rounded-none" : "rounded-2xl sm:rounded-3xl",
          hidden && "cursor-none"
        )}
        onPointerMove={revealControls}
        onPointerDown={revealControls}
        onFocusCapture={revealControls}
      >
        {/* Video */}
        <video
          ref={videoRef}
          src={src ?? undefined}
          poster={machine.thumbnailUrl}
          className="absolute inset-0 h-full w-full cursor-pointer bg-black object-contain"
          loop
          playsInline
          preload="auto"
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onPlaying={() => setBuffering(false)}
          onCanPlay={() => setBuffering(false)}
          onWaiting={() => setBuffering(true)}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            setDuration(v.duration);
            if (v.videoWidth && v.videoHeight) {
              setDetected(v.videoHeight > v.videoWidth ? "portrait" : "landscape");
            }
          }}
          onError={() => {
            setFailed(true);
            setBuffering(false);
          }}
        />

        {/* Top gradient + header */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent px-4 pb-10 pt-4 transition-opacity duration-300 sm:px-5 sm:pt-5",
            hidden ? "opacity-0" : "opacity-100"
          )}
        >
          <div className="pr-14">
            <h2 className="text-lg font-bold leading-tight text-white drop-shadow sm:text-xl">
              {machine.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand/80 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
                {machine.category}
              </span>
              {machine.stage && <span className="text-xs text-white/70">{machine.stage}</span>}
              {machine.code && (
                <span className="font-mono text-[11px] text-white/60">{machine.code}</span>
              )}
              {saved && (
                <span className="flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-black">
                  <CheckCircleIcon className="h-3.5 w-3.5" />
                  Saved Offline
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Close (always visible) */}
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-4 sm:top-4"
        >
          <CloseIcon />
        </button>

        {/* Centre status */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {failed ? (
            <div className="mx-6 rounded-2xl border border-white/15 bg-black/60 px-5 py-4 text-center text-sm text-white backdrop-blur-md">
              <p className="font-semibold">This clip can't be played right now.</p>
              <p className="mt-1 text-white/70">
                Check your connection. Saved clips play without data.
              </p>
            </div>
          ) : buffering ? (
            <SpinnerIcon className="h-10 w-10 text-white/90" />
          ) : !playing ? (
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md">
              <PlayIcon className="ml-1 h-7 w-7" />
            </span>
          ) : null}
        </div>

        {/* Tap to unmute */}
        {autoMuted && muted && !failed && (
          <button
            onClick={toggleMute}
            className="absolute left-1/2 top-16 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-black/55 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-accent hover:text-black sm:top-20"
          >
            <MutedIcon className="h-4 w-4" />
            Tap to Unmute
          </button>
        )}

        {/* Controls */}
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-3 pb-3 pt-14 transition-opacity duration-300 sm:px-4 sm:pb-4",
            hidden ? "pointer-events-none opacity-0" : "opacity-100"
          )}
        >
          {saveError && (
            <p
              role="alert"
              className="mb-2 rounded-xl border border-red-300/30 bg-red-950/70 px-3 py-2 text-xs text-red-100 backdrop-blur-md"
            >
              {saveError}
            </p>
          )}

          <div className="rounded-2xl border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-xl">
            {/* Timeline */}
            <div className="flex items-center gap-3">
              <span className="w-9 text-right text-[11px] tabular-nums text-white/90">
                {fmt(current)}
              </span>
              <input
                type="range"
                className="scrub"
                aria-label="Seek"
                min={0}
                max={duration > 0 && isFinite(duration) ? duration : 0}
                step={0.05}
                value={Math.min(current, duration || 0)}
                style={{ ["--p" as string]: `${progress}%` }}
                onChange={(e) => seek(parseFloat(e.target.value))}
                disabled={!duration || !isFinite(duration)}
              />
              <span className="w-9 text-[11px] tabular-nums text-white/70">
                {duration && isFinite(duration) ? fmt(duration) : (machine.duration ?? "0:00")}
              </span>
            </div>

            {/* Buttons */}
            <div className="mt-1 flex items-center justify-between gap-2">
              <CtrlButton
                onClick={togglePlay}
                label={playing ? "Pause" : "Play"}
                className="bg-white text-black hover:bg-accent"
              >
                {playing ? <PauseIcon /> : <PlayIcon className="ml-0.5" />}
              </CtrlButton>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {offline.supported && (
                  <button
                    onClick={toggleOffline}
                    disabled={saving}
                    aria-label={saved ? "Remove offline copy" : "Save offline"}
                    className={cn(
                      "flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-80",
                      saved
                        ? "border border-accent/60 bg-accent/15 text-accent hover:bg-accent hover:text-black"
                        : "border border-white/20 bg-white/10 text-white hover:bg-white/25"
                    )}
                  >
                    {saving ? (
                      <>
                        <SpinnerIcon className="h-4 w-4" />
                        Saving…
                      </>
                    ) : saved ? (
                      <>
                        <CloseIcon className="h-4 w-4" />
                        Remove
                      </>
                    ) : (
                      <>
                        <DownloadIcon className="h-4 w-4" />
                        Save Offline
                      </>
                    )}
                  </button>
                )}
                <CtrlButton
                  onClick={toggleMute}
                  label={muted ? "Unmute" : "Mute"}
                  className="border border-white/20 bg-white/10 text-white hover:bg-white/25"
                >
                  {muted ? <MutedIcon /> : <VolumeIcon />}
                </CtrlButton>
                <CtrlButton
                  onClick={toggleFullscreen}
                  label={isFs ? "Exit fullscreen" : "Fullscreen"}
                  className="border border-white/20 bg-white/10 text-white hover:bg-white/25"
                >
                  {isFs ? <ExitFullscreenIcon /> : <FullscreenIcon />}
                </CtrlButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CtrlButton({
  onClick,
  label,
  className,
  children,
}: {
  onClick: () => void;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className
      )}
    >
      {children}
    </button>
  );
}
