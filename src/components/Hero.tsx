import { useEffect, useRef } from "react";
import { LogoMark } from "./Logo";

const HERO_IMAGE_URL =
  "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Website_Hero_Image_wjdzmt";

interface HeroProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function Hero({ theme, onToggleTheme }: HeroProps) {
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
      ty = (e.clientY / window.innerHeight - 0.5) * -5;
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

  const bottomFade = theme === "light" ? "rgba(245,243,238,0.96)" : "rgba(15,23,42,0.94)";

  return (
    <section className="relative flex min-h-[76dvh] w-full flex-col justify-between overflow-hidden bg-[#06241d] text-[#f8f9fa]">
      {/* Centred Cloudinary Hero with gentle Ken Burns drift and subtle 2.5D pointer parallax */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <img
          src={HERO_IMAGE_URL}
          alt="Southern African Grain Milling Academy Hero"
          className="animate-hero-bg h-full w-full object-contain object-center will-change-transform"
        />
      </div>

      {/* Editorial contrast veil */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(6,36,29,0.52) 0%, rgba(6,36,29,0.16) 44%, ${bottomFade} 100%), radial-gradient(ellipse at 18% 78%, rgba(0,36,27,0.82) 0%, rgba(0,36,27,0.34) 52%, transparent 78%)`,
        }}
      />

      {/* Single-line borderless top navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1 shadow-sm">
            <LogoMark className="h-full w-full" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#f8f9fa]">SAGMA</span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-accent hover:bg-black/50"
        >
          {theme === "dark" ? (
            <>
              <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
              </svg>
              <span>Light mode</span>
            </>
          ) : (
            <>
              <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <span>Dark mode</span>
            </>
          )}
        </button>
      </header>

      {/* Architectural display headline */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16">
        <div className="max-w-3xl">
          <h1
            className="animate-hero-rise font-black tracking-tight text-[#f8f9fa]"
            style={{
              fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)",
              lineHeight: 0.96,
              letterSpacing: "-0.035em",
            }}
          >
            Inside grain milling machinery
          </h1>
          <p
            className="animate-hero-rise mt-4 max-w-xl text-base leading-relaxed text-[#e2e8f0] sm:text-lg"
            style={{ animationDelay: "90ms" }}
          >
            Interactive 3D cutaways, technical posters, and offline training clips built for
            Southern African Grain Milling Academy students.
          </p>
        </div>
      </div>
    </section>
  );
}
