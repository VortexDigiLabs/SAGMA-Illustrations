import { useEffect, useRef } from "react";
import { LogoMark } from "./Logo";

const HERO_IMAGE_URL = "/assets/hero-wide.jpg";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -8;
      ty = (e.clientY / window.innerHeight - 0.5) * -6;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden text-[#f8f9fa]"
      style={{
        background:
          "radial-gradient(ellipse at 72% 42%, rgba(0, 82, 62, 0.55) 0%, rgba(0, 36, 27, 0.96) 58%, #0f172a 100%)",
      }}
    >
      {/* Subtle architectural technical grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f8f9fa 1px, transparent 1px), linear-gradient(to bottom, #f8f9fa 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Bottom fade into library surface */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background: "linear-gradient(180deg, transparent 0%, #0f172a 100%)",
        }}
      />

      {/* Top navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1 shadow-sm">
            <LogoMark className="h-full w-full" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#f8f9fa]">SAGMA</span>
        </div>
      </header>

      {/* Two-column architectural hero: typography left, full uncropped 16:9 visual right */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pt-2 pb-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-4 lg:pb-16">
        <div className="lg:col-span-5">
          <h1
            className="animate-hero-rise font-black tracking-tight text-[#f8f9fa]"
            style={{
              fontSize: "clamp(2.5rem, 4.6vw, 4.25rem)",
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
            }}
          >
            Inside grain milling machinery
          </h1>
          <p
            className="animate-hero-rise mt-5 max-w-md text-base leading-relaxed text-[#cbd5e1] sm:text-lg"
            style={{ animationDelay: "90ms" }}
          >
            Interactive 3D cutaways, technical posters, and offline training clips built for
            Southern African Grain Milling Academy students.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-emerald-400/20 bg-[#00241b] shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
            <div ref={parallaxRef} className="h-full w-full will-change-transform">
              <img
                src={HERO_IMAGE_URL}
                alt="Southern African Grain Milling Academy instructors and milling machinery"
                className="animate-hero-bg h-full w-full object-contain object-center will-change-transform"
              />
            </div>
            {/* Soft inner vignette so frame blends cleanly */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                boxShadow: "inset 0 0 36px rgba(0, 24, 18, 0.55)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
