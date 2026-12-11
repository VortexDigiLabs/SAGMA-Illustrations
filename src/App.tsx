import { useCallback, useEffect, useRef, useState } from "react";
import Hero from "./components/Hero";
import Library from "./components/Library";
import VideoModal from "./components/VideoModal";
import { LogoMark } from "./components/Logo";
import { DESTONER_CLOUDINARY_DIAGRAMS, getAvatarForCategory } from "./data/avatars";
import { useOfflineVideos } from "./hooks/useOfflineVideos";
import type { Machine } from "./types";

export default function App() {
  const offline = useOfflineVideos();
  const [active, setActive] = useState<Machine | null>(null);
  const [destonerTab, setDestonerTab] = useState<"poster" | "diagrams">("poster");
  const [posterTheme, setPosterTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    return localStorage.getItem("sagma-poster-theme") === "dark" ? "dark" : "light";
  });
  const posterIframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    localStorage.setItem("sagma-poster-theme", posterTheme);
    posterIframeRef.current?.contentWindow?.postMessage(
      { type: "sagma-poster-theme", theme: posterTheme },
      "*"
    );
  }, [posterTheme]);

  const togglePosterTheme = useCallback(() => {
    setPosterTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const close = useCallback(() => setActive(null), []);
  const nadia = getAvatarForCategory("Cleaning");

  return (
    <div className="min-h-screen bg-surface">
      <Hero />
      <main>
        <Library isSaved={offline.isSaved} onOpen={setActive} />
      </main>

      <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1">
              <LogoMark className="h-full w-full" />
            </span>
            <span>Southern African Grain Milling Academy</span>
          </div>
          <span>© {new Date().getFullYear()} SAGMA. All rights reserved.</span>
        </div>
      </footer>

      {active && active.interactiveComponent === "destoner-mtsd" ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/90 p-3 py-5 backdrop-blur-sm sm:p-6"
          onClick={close}
        >
          <div
            className="my-auto w-full max-w-[1160px] overflow-hidden rounded-2xl border border-white/15 bg-surface-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Friendly Instructor Bar and View Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-brand-dark px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <img
                  src={nadia.image}
                  alt={nadia.name}
                  className="h-11 w-11 rounded-full border-2 border-accent bg-white object-cover object-top"
                />
                <div>
                  <h2 className="text-sm font-bold text-white sm:text-base">
                    Buhler Dry Destoner / Vibrostoner
                  </h2>
                  <p className="text-xs text-slate-300">
                    Guided by <span className="font-semibold text-accent">{nadia.name}</span> ·{" "}
                    {nadia.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-white/15 bg-black/30 p-0.5 text-xs font-semibold">
                  <button
                    onClick={() => setDestonerTab("poster")}
                    className={`rounded-md px-3 py-1.5 ${
                      destonerTab === "poster"
                        ? "bg-accent text-[#212529]"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    3D Technical Poster
                  </button>
                  <button
                    onClick={() => setDestonerTab("diagrams")}
                    className={`rounded-md px-3 py-1.5 ${
                      destonerTab === "diagrams"
                        ? "bg-accent text-[#212529]"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    Diagrams (3)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={togglePosterTheme}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-accent hover:bg-white/20"
                  aria-label={`Switch poster to ${posterTheme === "dark" ? "light" : "dark"} mode`}
                >
                  {posterTheme === "dark" ? "Light mode" : "Dark mode"}
                </button>

                <button
                  onClick={close}
                  className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Active Interactive Panel */}
            {destonerTab === "poster" ? (
              <iframe
                ref={posterIframeRef}
                src={`/interactive-poster/index.html?theme=${posterTheme}`}
                title="Interactive 3D Technical Poster - Buhler Dry Destoner"
                onLoad={() => {
                  posterIframeRef.current?.contentWindow?.postMessage(
                    { type: "sagma-poster-theme", theme: posterTheme },
                    "*"
                  );
                }}
                className={`h-[78vh] w-full border-0 ${posterTheme === "dark" ? "bg-[#0d1512]" : "bg-[#f5f3ee]"}`}
              />
            ) : (
              <div className="grid gap-5 bg-surface p-5 sm:grid-cols-1 lg:grid-cols-3">
                {DESTONER_CLOUDINARY_DIAGRAMS.map((d) => (
                  <a
                    key={d.id}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group overflow-hidden rounded-xl border border-white/10 bg-white p-3 shadow-md hover:border-accent"
                    style={{ transition: "border-color 180ms ease-out" }}
                  >
                    <img
                      src={d.url}
                      alt={d.title}
                      loading="lazy"
                      className="h-56 w-full object-contain"
                    />
                    <p className="mt-2 text-center text-xs font-semibold text-[#212529]">
                      {d.title}
                    </p>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}

      {active && !active.interactiveComponent ? (
        <VideoModal key={active.id} machine={active} offline={offline} onClose={close} />
      ) : null}
    </div>
  );
}
