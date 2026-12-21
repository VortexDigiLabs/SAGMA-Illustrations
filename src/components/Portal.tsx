import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LogoMark } from "./Logo";
import IntroVideo from "./IntroVideo";
import MachineArt from "./MachineArt";
import MachinePosterModal from "./MachinePosterModal";
import GrainFlowWorkbench, { type GrainFocus } from "./GrainFlowWorkbench";
import { INSTRUCTORS, LINE_ORDER, MACHINES, STAGES, type PortalMachine, type StageId } from "../data/portalMachines";

type Pill = "all" | "maize" | "wheat" | "cutaway";
const PAGE = 9;
const TOTAL = MACHINES.length;
const HERO_VIDEO_URL = "/assets/hero-hq.mp4";
const count = (s: StageId) => MACHINES.filter((m) => m.stage === s).length;
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
const stageLabel = (s: StageId) => STAGES.find((x) => x.id === s)!.label;
const cardRibbonLabel = (name: string) =>
  name.replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+[A-Z]{2}-\d{3}$/, "").trim();

/* ─────────────── small icons ─────────────── */
const I = {
  search: <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  cube: <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2 3 7v10l9 5 9-5V7z" /><path d="M3 7l9 5 9-5M12 12v10" /></svg>,
  plan: <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M7 8h5v5H7zM15 8h2M15 12h2M7 16h10" /></svg>,
  sift: <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v4c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 10v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4" /></svg>,
  book: <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z" /><path d="M12 6v14" /></svg>,
};

export default function Portal() {
  const [stage, setStage] = useState<StageId | null>(null);
  const [instructor, setInstructor] = useState<string | null>(null);
  const [pill, setPill] = useState<Pill>("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [selected, setSelected] = useState<PortalMachine>(MACHINES[0]);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [hot, setHot] = useState<string | null>("01");
  const [show3D, setShow3D] = useState(false);
  const [activePoster, setActivePoster] = useState<{ machine: PortalMachine; tab: "poster" | "diagrams" } | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  /* filtering */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const instStages = instructor ? INSTRUCTORS.find((i) => i.name === instructor)!.stages : null;
    return MACHINES.filter((m) => {
      if (stage && m.stage !== stage) return false;
      if (instStages && !instStages.includes(m.stage)) return false;
      if (pill === "maize" && m.grainType === "Wheat") return false;
      if (pill === "wheat" && m.grainType === "White Maize") return false;
      if (pill === "cutaway" && !m.hasCutaway) return false;
      if (q && !`${m.name} ${m.code} ${m.shortSpec} ${Object.values(m.technicalSpecs).join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [stage, instructor, pill, query]);

  useEffect(() => setShown(PAGE), [stage, instructor, pill, query]);

  /* scroll-spy for nav pill */
  useEffect(() => {
    const ids = ["home", "stages", "directory"];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActiveNav(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const resetAll = () => { setStage(null); setInstructor(null); setPill("all"); setQuery(""); };
  const pickStage = (s: StageId | null, scroll = false) => { setInstructor(null); setStage((cur) => (cur === s ? null : s)); if (scroll) scrollTo("directory"); };
  const focusSearch = () => { scrollTo("directory"); setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 450); };
  const inspect = useCallback((m: PortalMachine) => {
    setSelected(m);
    setHot("01");
    setInspectorOpen(true);
  }, []);
  const step = (dir: 1 | -1) => {
    const i = LINE_ORDER.findIndex((m) => m.id === selected.id);
    setSelected(LINE_ORDER[(i + dir + LINE_ORDER.length) % LINE_ORDER.length]);
    setHot("01");
  };
  const open3D = () => {
    if (selected.posterUrl) {
      setActivePoster({ machine: selected, tab: "poster" });
    } else {
      setShow3D(true);
    }
  };

  const defaultLabMachine = useMemo(
    () => MACHINES.find((m) => m.code === "SAGMA-DS-300") ?? MACHINES.find((m) => m.posterUrl) ?? MACHINES[0],
    []
  );
  const navItems: [string, string, () => void][] = [
    ["home", "Home", () => scrollTo("home")],
    ["units", "Units", () => scrollTo("directory")],
    ["lab", "3D Lab", () => setActivePoster({ machine: defaultLabMachine, tab: "poster" })],
    ["about", "About", () => setAboutOpen(true)],
  ];
  const navActive = (k: string) =>
    (k === "home" && activeNav === "home") || (k === "units" && activeNav === "directory") || (k === "lab" && activePoster !== null) || (k === "about" && aboutOpen);
  const pillCls = (on: boolean) =>
    `rounded-full px-3 py-1 text-[13px] font-semibold transition ${on ? "bg-[#FDFEFE] text-[#00382B]" : "text-white/85 hover:text-white"}`;

  return (
    <div className="portal min-h-screen">
      {/* NAV (overlaid) */}
      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10 bg-[#00241b]/75 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-3 sm:px-5">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2.5 text-left" aria-label="SAGMA home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 p-1"><LogoMark className="h-full w-full" /></span>
            <span className="font-display text-lg font-bold tracking-tight text-white">SAGMA</span>
            <span className="hidden border-l border-white/25 pl-2.5 text-xs font-medium leading-tight text-white/85 sm:block">Grain Milling<br />Student Portal</span>
          </button>

          <nav className="hidden items-center gap-1 rounded-full bg-black/25 p-1 backdrop-blur-sm md:flex" aria-label="Main">
            <button className={pillCls(navActive("home"))} onClick={navItems[0][2]}>Home</button>
            <div className="relative" onMouseLeave={() => setDropOpen(false)}>
              <button className={pillCls(activeNav === "stages" || dropOpen)} onClick={() => setDropOpen((o) => !o)} onMouseEnter={() => setDropOpen(true)} aria-expanded={dropOpen}>
                Machines
              </button>
              {dropOpen && (
                <div className="absolute left-0 top-full w-64 pt-1.5">
                  <div className="overflow-hidden rounded-xl border border-[#DCD6C8] bg-white py-1.5 shadow-xl">
                    {STAGES.map((s, i) => (
                      <button key={s.id} onClick={() => { setDropOpen(false); setInstructor(null); setStage(s.id); scrollTo("directory"); }}
                        className="flex w-full items-center justify-between px-3.5 py-2 text-left text-[13px] font-semibold text-[#17231E] hover:bg-[#F7F5F0]">
                        <span>{i + 1}. {s.label}</span><span className="rounded-full bg-[#00382B] px-2 py-0.5 text-xs font-bold text-[#FDB813] tabular-nums">{count(s.id)}</span>
                      </button>
                    ))}
                    <button onClick={() => { setDropOpen(false); resetAll(); scrollTo("directory"); }} className="w-full border-t border-[#DCD6C8] px-3.5 py-2 text-left text-[13px] font-bold text-[#00382B] hover:bg-[#F7F5F0]">All {TOTAL} units</button>
                  </div>
                </div>
              )}
            </div>
            {navItems.slice(1).map(([k, label, fn]) => <button key={k} className={pillCls(navActive(k))} onClick={fn}>{label}</button>)}
          </nav>

          <div className="flex items-center gap-1.5">
            <button onClick={focusSearch} aria-label="Search milling units" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white hover:border-[#FDB813] hover:text-[#FDB813]">{I.search}</button>
            <button onClick={() => setMenuOpen((o) => !o)} aria-label="Open menu" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white md:hidden">☰</button>
          </div>
        </div>
        {menuOpen && (
          <div className="mx-3 rounded-xl border border-white/15 bg-[#00382B]/95 p-2 backdrop-blur md:hidden">
            {[...navItems, ["machines", "Machines", () => scrollTo("stages")] as [string, string, () => void]].map(([k, l, fn]) => (
              <button key={k} onClick={() => { setMenuOpen(false); fn(); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-white hover:bg-white/10">{l}</button>
            ))}
          </div>
        )}
      </header>

      {/* HERO (1440p Video, zero edge crop + Clickable CTAs) */}
      <section id="home" className="relative isolate w-full overflow-hidden bg-[#00382B]">
        <div className="relative mx-auto w-full pt-14 lg:pt-0">
          <div className="relative aspect-video w-full bg-[#00382B]">
            <video
              className="h-full w-full object-contain"
              src={HERO_VIDEO_URL}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controls={false}
              aria-hidden="true"
              data-testid="hero-video"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#00241b]/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-[#00241b]/92 via-[#00241b]/50 to-transparent lg:block" />
          </div>

          <h1 className="sr-only">Step into a modern grain milling world - Machine Illustrations</h1>

          <div className="relative z-10 flex flex-col items-center gap-3 bg-[#00382B] px-3 pb-5 pt-3 text-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-transparent lg:pb-6 lg:pt-0">
            <p className="max-w-xl text-[15px] font-medium text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.75)] sm:text-base">
              Explore the precision machines and separation systems<br className="hidden sm:block" /> that power modern grain processing.
            </p>
            <button
              onClick={() => scrollTo("stages")}
              className="rounded-full bg-[#FDB813] px-6 py-2.5 text-sm font-bold text-[#00382B] shadow-[0_6px_24px_rgba(253,184,19,.4)] transition hover:bg-[#ffc93d]"
              data-testid="hero-cta"
            >
              Explore the units
            </button>
            <div className="mt-1 grid w-full max-w-sm grid-cols-3 gap-x-4 gap-y-2.5 px-2 sm:max-w-2xl sm:grid-cols-3 sm:gap-x-0 sm:divide-x sm:divide-white/20 sm:px-0">
              {([
                [I.plan, "Unit", "Schematics", () => inspect(selected)],
                [I.sift, "Sifting &", "Milling", () => { setInstructor(null); setStage("sifting"); scrollTo("directory"); }],
                [I.book, "Learn &", "Explore", () => scrollTo("instructors")],
              ] as const).map(([icon, a, b, fn]) => (
                <button key={a + b} onClick={fn} className="group flex items-center justify-start gap-2.5 px-2 py-0.5 text-left text-white/95 transition hover:text-[#FDB813] sm:justify-center">
                  <span className="shrink-0 text-white group-hover:text-[#FDB813]">{icon}</span>
                  <span className="text-xs font-semibold leading-tight">{a}<br />{b}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ 30S INTRO VIDEO ═════════ */}
      <IntroVideo />

      {/* ═════════ GRAIN-FLOW WORKBENCH (Stages + Official SAGMA Avatars) ═════════ */}
      <GrainFlowWorkbench
        stage={stage}
        instructor={instructor}
        grainFocus={pill === "maize" || pill === "wheat" ? pill : "all"}
        onSelectStage={(s) => pickStage(s)}
        onSelectInstructor={(name) => { setStage(null); setInstructor(name); }}
        onChangeGrainFocus={(g: GrainFocus) => setPill(g)}
        onResetAll={resetAll}
        onViewRelatedUnits={(name) => { setStage(null); setInstructor(name); scrollTo("directory"); }}
      />

      {/* DIRECTORY (All unit info & Interactive Viewer live inside each unit card/modal) */}
      <section id="directory" className="scroll-mt-0 bg-[#F7F5F0] py-12 text-[#17231E]">
        <div className="mx-auto mb-4 flex max-w-7xl flex-wrap items-end justify-between gap-2 px-3 sm:px-5">
          <div>
            <p className="text-xs font-semibold text-[#43534C]">Full equipment catalogue</p>
            <h2 className="font-display text-2xl font-bold text-[#00382B] sm:text-3xl">{TOTAL}-machine directory</h2>
          </div>
          <p className="text-sm font-semibold text-[#43534C] tabular-nums" data-testid="counter">
            Showing {filtered.length} of {TOTAL} units{stage ? ` in ${stageLabel(stage)}` : instructor ? ` for ${instructor}` : ""}
          </p>
        </div>
        <div className="sticky top-0 z-30 mx-auto max-w-7xl px-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#00382B] px-3.5 py-2.5 shadow-md md:h-14 md:flex-nowrap md:py-0">
            <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full bg-white/10 px-3.5 text-white/75 focus-within:ring-2 focus-within:ring-[#FDB813] md:max-w-xs">
              {I.search}
              <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${TOTAL} milling units...`}
                className="w-full bg-transparent text-sm text-white placeholder:text-white/60 focus:outline-none" data-testid="search" aria-label="Search milling units" />
              {query && <button onClick={() => setQuery("")} aria-label="Clear search" className="text-white/75 hover:text-white">✕</button>}
            </label>
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
              {([["all", `All units (${TOTAL})`], ["maize", "White maize"], ["wheat", "Wheat"], ["cutaway", "Cutaway available"]] as [Pill, string][]).map(([k, l]) => (
                <button key={k} data-testid={`pill-${k}`} aria-pressed={pill === k}
                  onClick={() => { setPill(k); if (k === "all") { setStage(null); setInstructor(null); setQuery(""); } }}
                  className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition ${pill === k ? "border-[#FDB813] bg-[#FDB813] text-[#00382B]" : "border-white/25 text-white hover:border-white/60"}`}>{l}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-5 max-w-7xl px-3 sm:px-5">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[#DCD6C8] bg-white p-8 text-center text-sm text-[#43534C]">
              No units match your current filters. <button onClick={resetAll} className="font-bold text-[#00382B] underline">Reset filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="grid">
              {filtered.slice(0, shown).map((m) => (
                <article
                  key={m.id}
                  onClick={() => inspect(m)}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white p-4 transition hover:border-[#00382B] ${
                    m.posterUrl ? "border-l-4 border-l-[#FDB813]" : ""
                  } ${selected.id === m.id && inspectorOpen ? "border-[#00382B] ring-2 ring-[#FDB813]/40" : "border-[#DCD6C8]"}`}
                  data-testid="card"
                >
                  <div className={`relative mb-3.5 flex h-48 items-center justify-center overflow-hidden rounded-lg border border-[#DCD6C8]/60 ${(m.cardImage ?? m.image) ? "bg-white" : "bg-[#F3EFE7]"}`}>
                    <div className="machine-card-ribbon pointer-events-none" aria-hidden="true">
                      <span className="font-display">{cardRibbonLabel(m.name)}</span>
                    </div>
                    {(m.cardImage ?? m.image) ? <img src={m.cardImage ?? m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover" /> : <MachineArt kind={m.art} className="h-full w-auto p-2" />}
                  </div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#43534C] tabular-nums">
                      {STAGES.find((s) => s.id === m.stage)!.short} · {m.code}
                    </span>
                    {m.posterUrl ? (
                      <span className="rounded-full bg-[#FDB813] px-2.5 py-0.5 text-xs font-bold text-[#00382B]">Interactive 3D</span>
                    ) : m.hasCutaway ? (
                      <span className="rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-xs font-semibold text-[#00382B]">Cutaway</span>
                    ) : null}
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug text-[#17231E]">{m.name}</h3>
                  <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                    <p className="line-clamp-1 text-sm text-[#43534C]">{m.shortSpec}</p>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); inspect(m); }}
                      className="shrink-0 text-sm font-bold text-[#00382B] group-hover:underline"
                      data-testid="inspect"
                    >
                      Inspect unit
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
          {filtered.length > PAGE && (
            <div className="mt-6 flex items-center justify-center gap-2.5">
              {shown < filtered.length ? (
                <>
                  <button onClick={() => setShown((s) => s + PAGE)} className="rounded-full bg-[#00382B] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#00241B]" data-testid="show-more">Show more ({filtered.length - shown} left)</button>
                  <button onClick={() => setShown(filtered.length)} className="rounded-full border border-[#DCD6C8] bg-white px-5 py-2.5 text-sm font-bold text-[#00382B] hover:border-[#00382B]" data-testid="show-all">Show all</button>
                </>
              ) : (
                <button onClick={() => { setShown(PAGE); scrollTo("directory"); }} className="rounded-full border border-[#DCD6C8] bg-white px-5 py-2.5 text-sm font-bold text-[#00382B] hover:border-[#00382B]">Show less</button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ═════════ UNIT INSPECTOR MODAL (Interactive Machine Viewer + Unit Focus per machine) ═════════ */}
      {inspectorOpen && (
        <MachineInspectorModal
          machine={selected}
          hot={hot}
          setHot={setHot}
          onStep={step}
          onOpen3D={open3D}
          onOpenPoster={(tab) => setActivePoster({ machine: selected, tab })}
          onClose={() => setInspectorOpen(false)}
        />
      )}

      {show3D && <Viewer3D machine={selected} onClose={() => setShow3D(false)} />}
      {activePoster && (
        <MachinePosterModal
          machine={activePoster.machine}
          initialTab={activePoster.tab}
          onClose={() => setActivePoster(null)}
        />
      )}
      {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} />}
    </div>
  );
}

/* ─────────────── Unit Inspector Modal (Interactive Machine Viewer + Unit Focus) ─────────────── */
function MachineInspectorModal({
  machine, hot, setHot, onStep, onOpen3D, onOpenPoster, onClose,
}: {
  machine: PortalMachine;
  hot: string | null;
  setHot: (n: string | null) => void;
  onStep: (dir: 1 | -1) => void;
  onOpen3D: () => void;
  onOpenPoster: (tab: "poster" | "diagrams") => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);

  const activeHotspot = hot ? machine.hotspots.find((x) => x.n === hot) ?? machine.hotspots[0] : null;
  const inst = INSTRUCTORS.find((i) => i.name === machine.instructor)!;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#00241b]/85 p-2 py-4 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      data-testid="inspector-modal"
      role="dialog"
      aria-label={`Interactive Machine Viewer - ${machine.name}`}
    >
      <div
        className="my-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#00382B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#00241b]/70 px-5 py-3 text-white">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[#FDB813] px-2.5 py-0.5 text-xs font-bold text-[#00382B] tabular-nums">{machine.code}</span>
            <span className="text-xs font-semibold text-white/80">Interactive machine viewer</span>
          </div>
          <button onClick={onClose} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-white/20" data-testid="close-inspector" aria-label="Close inspector">
            Close
          </button>
        </div>

        {/* Split-screen viewer + unit focus */}
        <div className="grid md:grid-cols-[1.2fr_1fr]">
          {/* Left: Dark Industrial Studio Illustration Stage */}
          <div className="machine-hero-stage relative flex flex-col justify-between">
            {/* Decorative subtle coordinate crosshair marks */}
            <div className="pointer-events-none absolute inset-4 z-[1]" aria-hidden="true">
              <span className="absolute left-0 top-0 h-3 w-3 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:bg-white/25 after:absolute after:left-0 after:top-1/2 after:h-px after:w-full after:-translate-y-1/2 after:bg-white/25" />
              <span className="absolute right-0 top-0 h-3 w-3 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:bg-white/25 after:absolute after:left-0 after:top-1/2 after:h-px after:w-full after:-translate-y-1/2 after:bg-white/25" />
              <span className="absolute bottom-0 left-0 h-3 w-3 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:bg-white/25 after:absolute after:left-0 after:top-1/2 after:h-px after:w-full after:-translate-y-1/2 after:bg-white/25" />
              <span className="absolute bottom-0 right-0 h-3 w-3 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:bg-white/25 after:absolute after:left-0 after:top-1/2 after:h-px after:w-full after:-translate-y-1/2 after:bg-white/25" />
            </div>
            <div className="machine-hero-frame-wrap">
              {machine.image && machine.heroCutout ? (
                <img src={machine.image} alt={machine.name} className="machine-hero-cutout" />
              ) : machine.image ? (
                <div className="machine-hero-showcase">
                  <img src={machine.image} alt={machine.name} className="machine-hero-img" />
                </div>
              ) : (
                <div className="relative aspect-[200/140] w-full max-w-[520px] drop-shadow-[0_20px_36px_rgba(0,0,0,0.45)]">
                  <MachineArt kind={machine.art} mode="illustration" className="h-full w-full" />
                  {machine.hotspots.map((h) => (
                    <button key={h.n} onMouseEnter={() => setHot(h.n)} onFocus={() => setHot(h.n)} onClick={() => setHot(h.n)} data-testid={`pin-${h.n}`}
                      style={{ left: `${h.x}%`, top: `${h.y}%` }} aria-label={`${h.n} ${h.name}`}
                      className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-[11px] font-bold transition ${hot === h.n ? "pin-pulse border-[#FDB813] bg-[#FDB813] text-[#00382B]" : "border-[#0EA5E9] bg-[#00382B] text-[#7dd3fc] hover:border-[#FDB813]"}`}>
                      {h.n}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {!machine.image && activeHotspot && (
              <div className="relative z-10 mx-3 mb-3 rounded border border-[#0EA5E9]/40 bg-[#00241b]/85 p-2.5 text-white" data-testid="hotspot-info">
                <p className="text-xs font-bold text-[#14B8A6]">{activeHotspot.n} · {activeHotspot.name}</p>
                <p className="text-[13px] text-white/85">{activeHotspot.fn}</p>
              </div>
            )}
          </div>

          {/* Right: Unit Focus */}
          <div className="flex flex-col gap-3 border-t border-white/10 p-5 text-white md:border-l md:border-t-0">
            <div>
              <p className="text-xs font-semibold text-[#FDB813]">{stageLabel(machine.stage)} · {machine.code}</p>
              <h3 className="font-display mt-0.5 text-2xl font-bold leading-tight text-white" data-testid="viewer-title">{machine.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/85">{machine.description}</p>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {Object.entries(machine.technicalSpecs).map(([k, v]) => (
                  <tr key={k} className="border-b border-white/10"><th className="py-2 pr-3 text-left font-bold text-[#FDB813]">{k}</th><td className="py-2 text-white/90">{v}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="flex gap-3 rounded-xl border border-white/15 bg-white/5 p-3">
              <img src={inst.img} alt={machine.instructor} className="h-11 w-11 shrink-0 rounded-full bg-white object-cover object-top" />
              <div>
                <p className="text-xs font-bold text-[#FDB813]">{machine.instructor.split(" ")[0]}'s note:</p>
                <p className="mt-0.5 text-sm leading-snug text-white/90">{machine.instructorTip}</p>
              </div>
            </div>

            {/* Technical diagrams quick-access inside the unit's own modal */}
            {machine.diagrams && machine.diagrams.length > 0 && (
              <div className="rounded-xl border border-[#FDB813]/35 bg-white/5 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#FDB813]">Technical diagrams ({machine.diagrams.length})</span>
                  <button onClick={() => onOpenPoster("diagrams")} className="text-xs font-bold text-white hover:text-[#FDB813] hover:underline">View all</button>
                </div>
                <div className={`grid gap-2 ${machine.diagrams.length === 1 ? "grid-cols-1" : machine.diagrams.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                  {machine.diagrams.map((d) => (
                    <button key={d.id} onClick={() => onOpenPoster("diagrams")} className="overflow-hidden rounded-lg border border-white/15 bg-white p-1.5 hover:border-[#FDB813]">
                      <img src={d.url} alt={d.title} loading="lazy" className={`${machine.diagrams!.length === 1 ? "h-24" : "h-14"} w-full object-contain`} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-auto grid grid-cols-2 gap-2.5 pt-1">
              <button onClick={() => onStep(-1)} className="rounded-full border border-white/25 py-2 text-sm font-bold hover:border-white" data-testid="prev">Previous unit</button>
              <button onClick={() => onStep(1)} className="rounded-full border border-white/25 py-2 text-sm font-bold hover:border-white" data-testid="next">Next unit</button>
            </div>
            <button onClick={onOpen3D} className="rounded-full bg-[#FDB813] py-2.5 text-sm font-bold text-[#00382B] hover:bg-[#ffc93d]" data-testid="open-3d">
              {machine.posterUrl ? "Open 3D technical poster" : "Open 3D viewer"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────── About Modal ─────────────── */
function AboutModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#00241b]/85 p-3 backdrop-blur-sm" onClick={onClose} role="dialog" aria-label="About SAGMA">
      <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#00382B] p-6 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1"><LogoMark className="h-full w-full" /></span>
            <div>
              <h3 className="font-display text-lg font-bold">Southern African Grain Milling Academy</h3>
              <p className="text-xs font-medium text-[#FDB813]">Grain Milling Student Portal</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold hover:bg-white/20">Close</button>
        </div>
        <p className="text-sm leading-relaxed text-white/80">
          The SAGMA Student Portal is a hands-on catalogue of {TOTAL} milling units across the full programme, from intake and cleaning through roller milling, plansifting and QA. Customise your study path by stage or instructor, and click any unit card to open its Interactive Machine Viewer and technical specifications.
        </p>
        <p className="mt-3 text-xs text-white/55">© {new Date().getFullYear()} SAGMA. All rights reserved.</p>
      </div>
    </div>
  );
}

/* ─────────────── 3D modal (CSS 3D, drag to rotate) ─────────────── */
function Viewer3D({ machine, onClose }: { machine: PortalMachine; onClose: () => void }) {
  const [rot, setRot] = useState({ x: -14, y: -30 });
  const [auto, setAuto] = useState(true);
  const drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setRot((r) => ({ ...r, y: r.y + 0.6 })), 16);
    return () => clearInterval(t);
  }, [auto]);
  const S = 260;
  const face = (t: string, mode: "illustration" | "blueprint") => (
    <div className={`absolute inset-0 flex items-center justify-center border border-[#0EA5E9]/50 ${mode === "blueprint" ? "bp-grid" : "bg-gradient-to-b from-white to-[#dfe7e4]"}`} style={{ transform: t, backfaceVisibility: "hidden" }}>
      <MachineArt kind={machine.art} mode={mode} className="h-full w-full p-3" />
    </div>
  );
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#00241b]/90 p-3 backdrop-blur-sm" onClick={onClose} data-testid="modal-3d" role="dialog" aria-label="3D interactive viewer">
      <div className="w-full max-w-3xl rounded-2xl border border-white/15 bg-[#00382B] p-5 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#FDB813]">3D lab · {machine.code}</p>
            <h3 className="font-display text-lg font-bold">{machine.name}</h3>
          </div>
          <div className="flex gap-1.5">
            <button onClick={() => setAuto((a) => !a)} className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-bold">{auto ? "Pause" : "Auto-rotate"}</button>
            <button onClick={onClose} className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold" aria-label="Close 3D viewer" data-testid="close-3d">Close</button>
          </div>
        </div>
        <div className="bp-grid flex h-[380px] cursor-grab touch-none items-center justify-center rounded active:cursor-grabbing" style={{ perspective: 900 }}
          onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; setAuto(false); (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
          onPointerMove={(e) => { if (!drag.current) return; const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y; drag.current = { x: e.clientX, y: e.clientY }; setRot((r) => ({ x: Math.max(-60, Math.min(60, r.x - dy * 0.4)), y: r.y + dx * 0.5 })); }}
          onPointerUp={() => (drag.current = null)}>
          <div className="relative" style={{ width: S, height: S * 0.7, transformStyle: "preserve-3d", transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
            {face(`translateZ(${S * 0.35}px)`, "illustration")}
            {face(`rotateY(180deg) translateZ(${S * 0.35}px)`, "blueprint")}
            {face(`rotateY(90deg) translateZ(${S / 2}px) scaleX(.7)`, "blueprint")}
            {face(`rotateY(-90deg) translateZ(${S / 2}px) scaleX(.7)`, "illustration")}
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-white/65">Drag to rotate · front = studio render, rear & side = blueprint cutaway. Full photoreal 3D models arrive as each unit's illustration is completed.</p>
      </div>
    </div>
  );
}
