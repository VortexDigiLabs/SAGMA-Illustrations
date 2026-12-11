import { useEffect, useRef } from "react";
import { LogoMark } from "./Logo";

const HERO_IMAGE_URL =
  "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Website_Hero_Image_wjdzmt";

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

  return (
    <section className="relative flex min-h-[76dvh] w-full flex-col justify-between overflow-hidden bg-[#06241d] text-[#f8f9fa]">
      {/* Seamless full-bleed ambient backdrop (eliminates sidebars on ultrawide screens) */}
      <img
        src={HERO_IMAGE_URL}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-50 blur-2xl"
      />

      {/* Sharp centred Cloudinary Hero with feathered side edges so nothing is cropped or boxed */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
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
          background:
            "linear-gradient(180deg, rgba(6,36,29,0.52) 0%, rgba(6,36,29,0.16) 44%, rgba(15,23,42,0.94) 100%), radial-gradient(ellipse at 18% 78%, rgba(0,36,27,0.82) 0%, rgba(0,36,27,0.34) 52%, transparent 78%)",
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
