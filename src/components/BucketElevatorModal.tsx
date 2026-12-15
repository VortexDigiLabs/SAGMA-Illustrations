import { useEffect, useRef, useState } from "react";
import { getAvatarForCategory } from "../data/avatars";

const BUCKET_ELEVATOR_DIAGRAMS = [
  {
    id: "canva-labelled",
    title: "SAGMA Canva Labelled Bucket Elevator Diagram (1 to 8)",
    url: "/assets/bucket-elevator-diagrams/canva-bucket-elevator-labelled.png",
  },
  {
    id: "boot-cutaway",
    title: "Boot, Inlet Hopper & Tensioning Pulley Cutaway",
    url: "/assets/bucket-elevator-diagrams/boot-inlet-cutaway.png",
  },
  {
    id: "cad-view-1",
    title: "Industrial Bucket Elevator CAD Assembly (View 1)",
    url: "/assets/bucket-elevator-diagrams/cad-assembly-view-1.png",
  },
  {
    id: "cad-view-2",
    title: "Industrial Bucket Elevator CAD Assembly (View 2)",
    url: "/assets/bucket-elevator-diagrams/cad-assembly-view-2.png",
  },
];

/** Industrial Bucket Elevator interactive 3D technical poster modal, guided by Caleb Millstone. */
export default function BucketElevatorModal({
  onClose,
  initialTab = "poster",
}: {
  onClose: () => void;
  initialTab?: "poster" | "diagrams";
}) {
  const [tab, setTab] = useState<"poster" | "diagrams">(initialTab);
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    localStorage.getItem("sagma-poster-theme") === "dark" ? "dark" : "light"
  );
  const ref = useRef<HTMLIFrameElement | null>(null);
  const caleb = getAvatarForCategory("Conveying");

  useEffect(() => {
    localStorage.setItem("sagma-poster-theme", theme);
    ref.current?.contentWindow?.postMessage({ type: "sagma-poster-theme", theme }, "*");
  }, [theme]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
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
      data-testid="bucket-elevator-modal"
    >
      <div
        className="my-auto w-full max-w-[1160px] overflow-hidden rounded-lg border border-[#D8E2DF]/30 bg-[#00382B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2 sm:px-4">
          <div className="flex items-center gap-2.5">
            <img
              src={caleb.image}
              alt={caleb.name}
              className="h-9 w-9 rounded-full border-2 border-[#FDB813] bg-white object-cover object-top"
            />
            <div>
              <h2 className="text-sm font-bold text-white">
                Industrial Bucket Elevator{" "}
                <span className="font-mono text-[11px] text-[#FDB813]">SAGMA-BE-150</span>
              </h2>
              <p className="text-[11px] text-white/70">
                Guided by <span className="font-semibold text-[#FDB813]">{caleb.name}</span> · {caleb.role}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            <div className="inline-flex rounded-full border border-white/15 bg-black/20 p-0.5">
              {tabBtn("poster", "3D Technical Poster")}
              {tabBtn("diagrams", `Diagrams (${BUCKET_ELEVATOR_DIAGRAMS.length})`)}
            </div>
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="rounded-full border border-white/20 px-3 py-1 text-white hover:border-[#FDB813]"
            >
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
            <button
              onClick={onClose}
              className="rounded-full bg-white/10 px-3 py-1 text-white hover:bg-white/20"
              aria-label="Close bucket elevator viewer"
            >
              Close ✕
            </button>
          </div>
        </div>
        {tab === "poster" ? (
          <iframe
            ref={ref}
            src={`/interactive-poster/bucket-elevator/index.html?theme=${theme}`}
            title="Interactive 3D Technical Poster - Industrial Bucket Elevator"
            onLoad={() =>
              ref.current?.contentWindow?.postMessage({ type: "sagma-poster-theme", theme }, "*")
            }
            className={`h-[80vh] w-full border-0 ${theme === "dark" ? "bg-[#0d1512]" : "bg-[#f5f3ee]"}`}
          />
        ) : (
          <div className="grid gap-3 bg-[#FDFEFE] p-3 lg:grid-cols-3">
            {BUCKET_ELEVATOR_DIAGRAMS.map((d) => (
              <a
                key={d.id}
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="ticks rounded-md border border-[#D8E2DF] bg-[#F4F7F6] p-3 hover:border-[#FDB813]"
              >
                <img src={d.url} alt={d.title} loading="lazy" className="h-56 w-full object-contain" />
                <p className="mt-2 text-center text-xs font-semibold text-[#00382B]">{d.title}</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
