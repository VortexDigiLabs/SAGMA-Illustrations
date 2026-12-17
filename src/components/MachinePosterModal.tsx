import { useEffect, useRef, useState } from "react";
import { getAvatarById } from "../data/avatars";
import type { PortalMachine } from "../data/portalMachines";

/** Generic data-driven 3D technical poster modal for any SAGMA machine with a posterUrl. */
export default function MachinePosterModal({
  machine,
  initialTab = "poster",
  onClose,
}: {
  machine: PortalMachine;
  initialTab?: "poster" | "diagrams";
  onClose: () => void;
}) {
  const diagrams = machine.diagrams ?? [];
  const [tab, setTab] = useState<"poster" | "diagrams">(
    initialTab === "diagrams" && diagrams.length > 0 ? "diagrams" : "poster"
  );
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    localStorage.getItem("sagma-poster-theme") === "dark" ? "dark" : "light"
  );
  const [posterExpanded, setPosterExpanded] = useState(false);
  const ref = useRef<HTMLIFrameElement | null>(null);
  const avatar = getAvatarById(machine.avatarId);
  const title = machine.posterTitle ?? machine.name;

  useEffect(() => {
    localStorage.setItem("sagma-poster-theme", theme);
    ref.current?.contentWindow?.postMessage({ type: "sagma-poster-theme", theme }, "*");
  }, [theme]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "sagma-poster-expanded") {
        setPosterExpanded(Boolean(event.data.expanded));
      }
    };
    window.addEventListener("message", onMessage);
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const tabBtn = (id: "poster" | "diagrams", label: string) => (
    <button
      onClick={() => setTab(id)}
      className={`rounded-full px-3 py-1 ${tab === id ? "bg-[#FDB813] text-[#00382B]" : "text-white/80 hover:text-white"}`}
    >
      {label}
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#00241b]/90 p-2 py-4 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      data-testid="machine-poster-modal"
    >
      <div
        className="my-auto w-full max-w-[1160px] overflow-hidden rounded-2xl border border-white/15 bg-[#00382B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#00241b]/60 px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-3">
            <img
              src={avatar.image}
              alt={avatar.name}
              className="h-10 w-10 rounded-full border-2 border-[#FDB813] bg-white object-cover object-top"
            />
            <div>
              <h2 className="font-display text-base font-bold text-white">
                {title}{" "}
                <span className="ml-1 text-xs font-bold text-[#FDB813] tabular-nums">{machine.code}</span>
              </h2>
              <p className="text-[13px] text-white/80">
                Guided by <span className="font-semibold text-[#FDB813]">{avatar.name}</span>, {avatar.role}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            {diagrams.length > 0 && (
              <div className="inline-flex rounded-full border border-white/15 bg-black/20 p-0.5">
                {tabBtn("poster", "3D technical poster")}
                {tabBtn("diagrams", `Diagrams (${diagrams.length})`)}
              </div>
            )}
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="rounded-full border border-white/25 px-3.5 py-1 text-white hover:border-[#FDB813]"
            >
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
            <button
              onClick={onClose}
              className="rounded-full bg-white/10 px-3.5 py-1 text-white hover:bg-white/20"
              aria-label={`Close ${machine.name} viewer`}
            >
              Close
            </button>
          </div>
        </div>
        {tab === "poster" && machine.posterUrl ? (
          <iframe
            ref={ref}
            src={`${machine.posterUrl}?theme=${theme}`}
            title={`Interactive 3D Technical Poster - ${title}`}
            onLoad={() =>
              ref.current?.contentWindow?.postMessage({ type: "sagma-poster-theme", theme }, "*")
            }
            className={`w-full border-0 transition-[height] duration-300 ease-out ${posterExpanded ? "h-[90vh] min-h-[660px]" : "h-[84vh] min-h-[600px]"} ${theme === "dark" ? "bg-[#0d1512]" : "bg-[#f5f3ee]"}`}
          />
        ) : (
          <div className={`grid gap-4 bg-[#F7F5F0] p-4 ${diagrams.length === 1 ? "mx-auto max-w-3xl grid-cols-1" : diagrams.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            {diagrams.map((d) => (
              <a
                key={d.id}
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-[#DCD6C8] bg-white p-3.5 transition hover:border-[#00382B]"
              >
                <img src={d.url} alt={d.title} loading="lazy" className="h-56 w-full object-contain" />
                <p className="mt-2.5 text-center text-sm font-semibold text-[#17231E]">{d.title}</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
