import { useRef, useState } from "react";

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
      aria-label="SAGMA introduction video"
      className="w-full border-b border-[#DCD6C8] bg-[#F7F5F0] py-8 text-[#17231E]"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-3 sm:px-5 lg:grid-cols-[5fr_7fr] lg:gap-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#43534C]">30-second overview</p>
          <h2 className="font-display text-2xl font-bold leading-tight text-[#00382B] sm:text-3xl">
            Welcome to the SAGMA Illustration Library
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#43534C]">
            Explore 70 grain milling units across intake, conditioning, roller milling, plansifting, and quality assurance. Open any machine card for technical specifications, diagrams, and interactive 3D cutaways.
          </p>
          {!started && (
            <div className="pt-1">
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center gap-2 rounded-full bg-[#00382B] px-5 py-2.5 text-sm font-bold text-[#FDB813] transition hover:bg-[#00241B]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Play overview
              </button>
            </div>
          )}
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#DCD6C8] bg-[#00241B] shadow-md">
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
              className="group absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDB813]"
            >
              <img
                src={INTRO_POSTER_URL}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(0, 36, 27, 0.38) 0%, rgba(0, 24, 18, 0.72) 100%)",
                }}
              />
              <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#FDB813] text-[#00382B] shadow-[0_0_32px_rgba(253,184,19,0.5)] transition duration-200 group-hover:scale-105 group-hover:bg-[#ffc93d]">
                <svg className="ml-0.5 h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
