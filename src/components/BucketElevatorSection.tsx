import { useCallback, useRef } from "react";

export default function BucketElevatorSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const toggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  }, []);

  return (
    <section
      id="bucket-elevator-challenge"
      aria-label="SAGMA Bucket Elevator Shift Challenge"
      className="w-full bg-[#00241b] pb-12 pt-2 text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-5">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-white/15 bg-[#141920] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
        >
          {/* Header strip matching SAGMA brand palette and IntroVideo frame */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FDB813]/40 bg-[#00382B] px-4 py-3 sm:px-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDB813]" aria-hidden="true" />
              <h2 className="text-sm font-extrabold tracking-wide text-white sm:text-base">
                SAGMA Bucket Elevator Shift Challenge
              </h2>
              <span className="rounded-full border border-[#FDB813]/40 bg-[#00241b] px-2.5 py-0.5 text-[11px] font-semibold text-[#FDB813]">
                Interactive Mill Simulator
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden text-xs font-medium text-emerald-100/80 md:inline">
                Standard: Light Natural Wheat · Expert: Bright White Maize
              </span>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#FDB813] hover:bg-white/20"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
                <span>Full screen</span>
              </button>
            </div>
          </div>

          {/* Isolated sandboxed game viewport */}
          <div className="relative h-[700px] w-full bg-[#141920] sm:h-[780px] lg:h-[820px]">
            <iframe
              src="/?embed=bucket-elevator"
              title="SAGMA Bucket Elevator Shift Challenge"
              allow="autoplay; fullscreen"
              allowFullScreen
              className="h-full w-full border-0 bg-[#141920]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
