import { useEffect, useRef } from "react";

export interface DestonerScrollStoryProps {
  onOpen3D: () => void;
  onBack: () => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function DestonerScrollStory({ onOpen3D, onBack }: DestonerScrollStoryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const millBgRef = useRef<HTMLImageElement | null>(null);
  const blueprintLayerRef = useRef<HTMLDivElement | null>(null);
  const blueprintImgRef = useRef<HTMLImageElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const beat2Ref = useRef<HTMLDivElement | null>(null);
  const beat3Ref = useRef<HTMLDivElement | null>(null);
  const beat4Ref = useRef<HTMLDivElement | null>(null);
  const finaleRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches && !reduced;

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      pointerX += (targetX - pointerX) * 0.08;
      pointerY += (targetY - pointerY) * 0.08;

      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const p = clamp01(-rect.top / scrollable);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }

      // Corner header hidden at p = 0, revealed cleanly once scrolling begins
      if (headerRef.current) {
        const showHeader = p > 0.04;
        headerRef.current.style.opacity = showHeader ? "1" : "0";
        headerRef.current.style.visibility = showHeader ? "visible" : "hidden";
        headerRef.current.style.pointerEvents = showHeader ? "auto" : "none";
      }

      // Plane 1: Sunlit Mill Hero (z-scene)
      if (millBgRef.current) {
        const zoom = 1.06 + p * 0.14;
        const tx = -pointerX * 1.2 - p * 2.5;
        const ty = -pointerY * 0.9 - p * 1.8;
        millBgRef.current.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${zoom})`;
      }

      // Cover Title (monumental Z-layered title drifting & fading on scroll)
      if (titleRef.current) {
        const tOut = smooth(range(p, 0.02, 0.17));
        const op = 1 - tOut;
        const y = -tOut * 14;
        const px = pointerX * 1.6;
        titleRef.current.style.opacity = String(op);
        titleRef.current.style.transform = `translate3d(${px}%, ${y}%, 0)`;
        titleRef.current.style.visibility = op <= 0.01 ? "hidden" : "visible";
      }

      // Plane 2: One-way clip-path wipe into CAD Architectural Blueprint (p: 0.16 -> 0.72)
      if (blueprintLayerRef.current && blueprintImgRef.current) {
        const wipeIn = smooth(range(p, 0.16, 0.28));
        const wipeOut = smooth(range(p, 0.68, 0.78));
        const active = wipeIn > 0.001 && wipeOut < 0.999;

        blueprintLayerRef.current.style.visibility = active ? "visible" : "hidden";
        if (active) {
          const rightInset = (1 - wipeIn) * 100;
          const leftInset = wipeOut * 100;
          blueprintLayerRef.current.style.clipPath = `inset(0% ${rightInset}% 0% ${leftInset}%)`;

          // Smooth camera pan across Side Elevation Cutaway -> Operating Principle Schematic
          const panProgress = smooth(range(p, 0.28, 0.66));
          const bScale = 1.08 + panProgress * 0.24;
          const bTx = 3 - panProgress * 12 - pointerX * 1.5;
          const bTy = 2 - panProgress * 9 - pointerY * 1.1;
          blueprintImgRef.current.style.transform = `translate3d(${bTx}%, ${bTy}%, 0) scale(${bScale})`;
        }
      }

      // Beat 2 Copy: Twelve millibars of air
      if (beat2Ref.current) {
        const enter = smooth(range(p, 0.24, 0.31));
        const exit = smooth(range(p, 0.43, 0.49));
        const op = enter * (1 - exit);
        beat2Ref.current.style.opacity = String(op);
        beat2Ref.current.style.transform = `translate3d(0, ${(1 - enter) * 18 - exit * 14}px, 0)`;
        beat2Ref.current.style.visibility = op <= 0.01 ? "hidden" : "visible";
      }

      // Beat 3 Copy: Opposite paths on one inclined deck
      if (beat3Ref.current) {
        const enter = smooth(range(p, 0.49, 0.55));
        const exit = smooth(range(p, 0.66, 0.71));
        const op = enter * (1 - exit);
        beat3Ref.current.style.opacity = String(op);
        beat3Ref.current.style.transform = `translate3d(0, ${(1 - enter) * 18 - exit * 14}px, 0)`;
        beat3Ref.current.style.visibility = op <= 0.01 ? "hidden" : "visible";
      }

      // Beat 4 Copy: Built to protect every roller downstream
      if (beat4Ref.current) {
        const enter = smooth(range(p, 0.75, 0.81));
        const exit = smooth(range(p, 0.87, 0.91));
        const op = enter * (1 - exit);
        beat4Ref.current.style.opacity = String(op);
        beat4Ref.current.style.transform = `translate3d(0, ${(1 - enter) * 18 - exit * 14}px, 0)`;
        beat4Ref.current.style.visibility = op <= 0.01 ? "hidden" : "visible";
      }

      // Beat 5 Finale: Interactive 3D Cutaway CTA
      if (finaleRef.current) {
        const enter = smooth(range(p, 0.9, 0.96));
        finaleRef.current.style.opacity = String(enter);
        finaleRef.current.style.transform = `translate3d(0, ${(1 - enter) * 20}px, 0)`;
        finaleRef.current.style.visibility = enter <= 0.01 ? "hidden" : "visible";
        finaleRef.current.style.pointerEvents = enter > 0.5 ? "auto" : "none";
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div ref={trackRef} className="relative h-[540vh] w-full bg-[#0f1714]">
      {/* Fixed Full-Viewport 2.5D Stage */}
      <div className="fixed inset-0 overflow-hidden bg-[#0f1714]">
        {/* Minimal Corner Header (hidden at p = 0) */}
        <header
          ref={headerRef}
          className="fixed top-0 right-0 left-0 z-40 flex items-center justify-between px-6 py-6 sm:px-10"
          style={{
            opacity: 0,
            visibility: "hidden",
            pointerEvents: "none",
            transition: "opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <button
            onClick={onBack}
            className="text-lg font-extrabold tracking-tight text-[#f8f9fa] hover:text-[#fdb813]"
            style={{ transition: "color 180ms ease-out" }}
          >
            SAGMA
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpen3D}
              className="rounded-md bg-[#fdb813] px-4 py-2 text-sm font-bold text-[#212529] hover:bg-[#e5a50b]"
              style={{ transition: "background-color 180ms ease-out" }}
            >
              Open 3D Cutaway
            </button>
            <button
              onClick={onBack}
              className="rounded-md border border-white/25 bg-[#00382b]/85 px-4 py-2 text-sm font-semibold text-[#f8f9fa] backdrop-blur-sm hover:bg-[#00382b]"
              style={{ transition: "background-color 180ms ease-out" }}
            >
              Library
            </button>
          </div>
        </header>

        {/* Subtle Top Scroll Progress Hairline */}
        <div className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-[#fdb813]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* PLANE 1: Full-Bleed Photorealistic Bühler MTSD in Sunlit Mill */}
        <div className="absolute inset-0">
          <img
            ref={millBgRef}
            src="/assets/destoner-mill-hero.jpg"
            alt="Buhler MTSD Dry Destoner installed in a sunlit grain mill"
            className="h-full w-full object-cover will-change-transform"
            style={{ transform: "scale(1.06)" }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,56,43,0.42) 0%, rgba(15,23,20,0.12) 45%, rgba(15,23,20,0.72) 100%)",
            }}
          />
        </div>

        {/* COVER TITLE (Monumental Opening Frame at p = 0) */}
        <div
          ref={titleRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-14"
        >
          <div className="max-w-5xl">
            <h1
              className="font-black tracking-tight text-[#f8f9fa]"
              style={{
                fontSize: "clamp(3.2rem, min(9.5vw, 15dvh), 8.5rem)",
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
              }}
            >
              MTSD Destoner
            </h1>
          </div>
          <div className="max-w-lg">
            <p className="text-base font-medium leading-relaxed text-[#f8f9fa] sm:text-lg">
              Gravity, negative air, and a vibrating stainless deck separating stones and glass from
              twenty-two tonnes of grain every hour.
            </p>
          </div>
        </div>

        {/* PLANE 2: Architectural CAD Blueprint Cutaway (One-Way Clip-Path Wipe) */}
        <div
          ref={blueprintLayerRef}
          className="absolute inset-0 z-20 overflow-hidden bg-[#13293d]"
          style={{ visibility: "hidden", clipPath: "inset(0% 100% 0% 0%)" }}
        >
          <img
            ref={blueprintImgRef}
            src="/assets/destoner-blueprint.jpg"
            alt="Buhler MTSD Dry Destoner architectural CAD blueprint cutaway"
            className="h-full w-full object-contain will-change-transform"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 22% 72%, rgba(11, 28, 44, 0.86) 0%, rgba(11, 28, 44, 0.32) 55%, rgba(11, 28, 44, 0.15) 100%)",
            }}
          />
        </div>

        {/* BEAT 2 COPY: Air Stream & Fluidisation */}
        <div
          ref={beat2Ref}
          className="pointer-events-none absolute bottom-12 left-6 z-30 max-w-md sm:bottom-16 sm:left-14"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-[#f8f9fa] sm:text-4xl">
            Twelve millibars lift every kernel clear
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#e2e8f0]">
            A continuous upward draft flows through the 120 by 120 cm perforated deck, turning raw
            wheat and maize into a fluidised bed suspended on air.
          </p>
        </div>

        {/* BEAT 3 COPY: Opposite Paths */}
        <div
          ref={beat3Ref}
          className="pointer-events-none absolute right-6 bottom-12 z-30 max-w-md sm:right-14 sm:bottom-16"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-[#f8f9fa] sm:text-4xl">
            Clean grain glides down while stones climb up
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#e2e8f0]">
            Light kernels float downhill to the clean outlets. Heavy pebbles, glass, and metal sink
            onto the screen and hop uphill under dual 0.3 kW vibro-motors.
          </p>
        </div>

        {/* BEAT 4 COPY: Downstream Protection */}
        <div
          ref={beat4Ref}
          className="pointer-events-none absolute bottom-12 left-6 z-30 max-w-md sm:bottom-16 sm:left-14"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-[#f8f9fa] sm:text-4xl">
            Built to protect every roller downstream
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#e2e8f0]">
            Extracting 99.85% of high-density contaminants before first break extends roll life and
            keeps finished flour food-safe.
          </p>
        </div>

        {/* BEAT 5 FINALE: Interactive 3D Cutaway CTA */}
        <div
          ref={finaleRef}
          className="absolute inset-0 z-30 flex items-end justify-start px-6 pb-14 sm:px-14 sm:pb-20"
          style={{ opacity: 0, visibility: "hidden", pointerEvents: "none" }}
        >
          <div className="max-w-lg">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#f8f9fa] sm:text-5xl">
              Step inside the live 3D cutaway
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#e2e8f0]">
              Orbit the vibrating deck, inspect the 12 mbar air cushion in slow motion, and review
              every SAGMA curriculum component.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={onOpen3D}
                className="rounded-md bg-[#fdb813] px-6 py-3 text-sm font-bold text-[#212529] shadow-lg hover:bg-[#e5a50b]"
                style={{ transition: "background-color 180ms ease-out" }}
              >
                Launch 3D Cutaway
              </button>
              <button
                onClick={onBack}
                className="rounded-md border border-white/30 bg-[#00382b]/90 px-6 py-3 text-sm font-semibold text-[#f8f9fa] hover:bg-[#00382b]"
                style={{ transition: "background-color 180ms ease-out" }}
              >
                Return to Library
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
