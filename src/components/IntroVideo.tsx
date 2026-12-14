import { useRef, useState } from "react";
import { LogoMark } from "./Logo";

const INTRO_VIDEO_URL =
  "https://res.cloudinary.com/ddfuc0ktg/video/upload/sagma-intro-30s_ejqiia.mp4";
const INTRO_POSTER_URL = "/assets/hero-wide.jpg";

export default function IntroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
    const v = videoRef.current;
    if (v) {
      v.muted = false;
      v.volume = 1;
      v.play().catch(() => {});
    }
  };

  return (
    <section
      aria-label="SAGMA Introduction Video"
      className="w-full bg-[#00241b] pt-8 pb-6 text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-5">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FDB813]/40 bg-[#00382B] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDB813]" aria-hidden="true" />
              <h2 className="text-sm font-extrabold tracking-wide text-white sm:text-base">
                Welcome to the SAGMA Illustration Library
              </h2>
            </div>
            <span className="text-xs font-semibold text-emerald-100/80">30s Overview</span>
          </div>

          <div className="relative aspect-video w-full bg-[#00241b]">
            <video
              ref={videoRef}
              src={INTRO_VIDEO_URL}
              poster={INTRO_POSTER_URL}
              controls={started}
              playsInline
              preload="metadata"
              onPlay={() => setStarted(true)}
              className="h-full w-full object-contain"
            >
              Your browser does not support HTML5 video playback.
            </video>

            {!started && (
              <button
                type="button"
                onClick={handleStart}
                aria-label="Play 30-second SAGMA introduction video"
                className="group absolute inset-0 flex flex-col items-center justify-center overflow-hidden text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDB813]"
              >
                {/* Branded SAGMA starting frame backdrop */}
                <img
                  src={INTRO_POSTER_URL}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 48%, rgba(0, 36, 27, 0.58) 0%, rgba(0, 24, 18, 0.84) 100%)",
                  }}
                />

                {/* Centred SAGMA emblem + Play button */}
                <div className="relative z-10 flex flex-col items-center gap-4 px-6">
                  <div className="flex items-center gap-3 rounded-full border border-white/20 bg-[#00241b]/85 px-4 py-2 shadow-lg backdrop-blur-sm">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white p-1">
                      <LogoMark className="h-full w-full" />
                    </span>
                    <div className="text-left">
                      <div className="text-xs font-extrabold tracking-wider text-[#FDB813]">
                        SAGMA
                      </div>
                      <div className="text-[11px] font-medium text-white/90">
                        Southern African Grain Milling Academy
                      </div>
                    </div>
                  </div>

                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FDB813] text-[#00382B] shadow-[0_0_40px_rgba(253,184,19,0.55)] transition duration-200 group-hover:scale-110 group-hover:bg-[#ffc93d]">
                    <svg
                      className="ml-1 h-9 w-9"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>

                  <div>
                    <p className="text-lg font-extrabold tracking-tight text-white drop-shadow sm:text-2xl">
                      Watch the 30-Second Portal Introduction
                    </p>
                    <p className="mt-1 text-xs font-medium text-emerald-100/85 sm:text-sm">
                      Click to play · Explore 70 grain milling machines and interactive simulators
                    </p>
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
