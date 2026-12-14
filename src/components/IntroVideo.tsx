const INTRO_VIDEO_URL =
  "https://res.cloudinary.com/ddfuc0ktg/video/upload/f_auto,q_auto/sagma-intro-30s_ejqiia.mp4";
const INTRO_POSTER_URL =
  "https://res.cloudinary.com/ddfuc0ktg/video/upload/so_0,f_auto,q_auto/sagma-intro-30s_ejqiia.jpg";

export default function IntroVideo() {
  return (
    <section
      aria-label="SAGMA Introduction Video"
      className="mx-auto w-full max-w-7xl px-5 pt-2 pb-10 sm:px-8"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-brand-dark/80 px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <h2 className="text-sm font-bold tracking-wide text-white sm:text-base">
              Welcome to the SAGMA Illustration Library
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-300">30s Overview</span>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            src={INTRO_VIDEO_URL}
            poster={INTRO_POSTER_URL}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>
      </div>
    </section>
  );
}
