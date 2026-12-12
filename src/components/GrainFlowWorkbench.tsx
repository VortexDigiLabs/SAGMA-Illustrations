import { useState } from "react";
import { INSTRUCTORS, MACHINES, STAGES, type StageId } from "../data/portalMachines";

export type GrainFocus = "all" | "maize" | "wheat";

interface InstructorBrief {
  name: string;
  code: string;
  focusLabel: string;
  whiteMaize: string;
  wheat: string;
  both: string;
  studentCheck: string;
  specimen: { label: string; sub: string; swatch: string };
}

const BRIEFS: Record<string, InstructorBrief> = {
  "Thabo Maizewell": {
    name: "Thabo Maizewell",
    code: "SAGMA-INST-001",
    focusLabel: "Intake, Cleaning & Conditioning",
    whiteMaize:
      "Raw white maize arrives with cobs, dust, stones and tramp metal. We scalp, aspirate light chaff and destone by density, then dampen briefly so the hull toughens cleanly before degermination without saturating the endosperm.",
    wheat:
      "Wheat intake removes straw, weed seeds and stones via combi-separators, indented cylinders and scourers. Controlled dampening and 18–24 h tempering toughen the bran coat while mellowing the endosperm for clean break release.",
    both:
      "Every clean mill starts at intake: remove ferrous metal, lift light dust with negative-pressure aspiration, and separate stones by density. Condition moisture accurately so kernels mill cleanly without excessive bran powder.",
    studentCheck: "Verify moisture before AND after dampening; check aspirator air velocity each shift so chaff lifts without losing sound kernels.",
    specimen: { label: "Cleaned Cream-White Maize & Wheat", sub: "11.5–15.5% tempered moisture", swatch: "radial-gradient(circle at 30% 30%, #FFFDF5 0%, #EDE3C8 55%, #C9B993 100%)" },
  },
  "Caleb Millstone": {
    name: "Caleb Millstone",
    code: "SAGMA-ENG-003",
    focusLabel: "Roller Milling & Mechanical Action",
    whiteMaize:
      "White maize requires degermination first to strip the oil-rich germ and prevent rancidity, followed by coarse fluted break rolls and progressive reduction passages to produce samp, grits and super white maize meal.",
    wheat:
      "Wheat passes through corrugated break rolls running at a 2.5:1 differential to shear open the kernel and scrape endosperm from bran, then smooth reduction rolls at 1.25:1 differential to reduce semolina into fine flour.",
    both:
      "Match corrugated vs. smooth roll flutes, differential speeds and servo nip settings to the grain. Progressive size reduction across break and reduction passages maximises extraction without overheating starch.",
    studentCheck: "Check roll gap parallelism across both ends of the roll barrel and confirm differential ratio matches the passage flute spec.",
    specimen: { label: "Coarse White Maize Grits & Semolina", sub: "Progressive break & reduction", swatch: "radial-gradient(circle at 35% 35%, #FAF6E8 0%, #E5D7B2 60%, #C7B07B 100%)" },
  },
  "Nadia Branwell": {
    name: "Nadia Branwell",
    code: "SAGMA-INST-004",
    focusLabel: "Separation, Sifting & Purifying",
    whiteMaize:
      "Plansifter sieve stacks grade degermed white maize stock into samp, grits, super meal and sifted meal by aperture size, while grits aspirators lift light bran specks so every fraction routes cleanly.",
    wheat:
      "Gyratory plansifters classify ground wheat into coarse bran, semolina, middlings and patent flour. Purifiers combine oscillating sieves with upward air currents to lift bran-attached particles off clean semolina.",
    both:
      "Sieve mesh selection and purifier air balance determine yield. Every fraction must route into its intended stream—listen for rhythm changes that warn of blinded cloths or worn sieve cleaners.",
    studentCheck: "Inspect sieve cleaners and check tail-over streams for sound endosperm loss or bran specks crossing into clean flour.",
    specimen: { label: "Sifted Meal & Purified Middlings", sub: "Multi-aperture mesh grading", swatch: "radial-gradient(circle at 30% 30%, #FDFCF8 0%, #EFEAD8 65%, #D5C9A8 100%)" },
  },
  "Aisha Wheatley": {
    name: "Aisha Wheatley",
    code: "SAGMA-TECH-002",
    focusLabel: "Quality Assurance, Moisture & Lab Testing",
    whiteMaize:
      "Before packing, white maize meal is verified for granulation, fat content (confirming effective degermination), moisture, vitamin-mineral fortification dosing and mycotoxin screening.",
    wheat:
      "Wheat flour undergoes rapid NIR testing for protein, moisture and ash, alongside Falling Number, wet gluten and farinograph dough-rheology checks to guarantee consistent baking performance.",
    both:
      "Quality assurance protects food safety and brand trust: verify moisture, granulation, metal-detection sensitivity and hygiene standards on every lot, and retain labelled samples before release.",
    studentCheck: "Log lot number, bin and timestamp on every retained sample; verify metal detector test pieces at every shift handover.",
    specimen: { label: "Verified Super Maize Meal & Flour", sub: "Lab-cleared & fortified output", swatch: "radial-gradient(circle at 30% 30%, #FFFFFF 0%, #F5F1E6 65%, #DFD6C0 100%)" },
  },
};

const stageCount = (s: StageId) => MACHINES.filter((m) => m.stage === s).length;

export default function GrainFlowWorkbench({
  stage,
  instructor,
  grainFocus,
  onSelectStage,
  onSelectInstructor,
  onChangeGrainFocus,
  onResetAll,
  onViewRelatedUnits,
}: {
  stage: StageId | null;
  instructor: string | null;
  grainFocus: GrainFocus;
  onSelectStage: (s: StageId | null) => void;
  onSelectInstructor: (name: string | null) => void;
  onChangeGrainFocus: (g: GrainFocus) => void;
  onResetAll: () => void;
  onViewRelatedUnits: (instructorName: string) => void;
}) {
  const [activeGuide, setActiveGuide] = useState<string>(instructor ?? "Caleb Millstone");

  const currentGuideName = instructor ?? activeGuide;
  const activeInst = INSTRUCTORS.find((i) => i.name === currentGuideName) ?? INSTRUCTORS[1];
  const brief = BRIEFS[activeInst.name];
  const relatedCount = MACHINES.filter((m) => activeInst.stages.includes(m.stage)).length;

  const explanationText =
    grainFocus === "maize" ? brief.whiteMaize : grainFocus === "wheat" ? brief.wheat : brief.both;

  const activeStageLabel = stage
    ? `${STAGES.find((s) => s.id === stage)!.label} (${stageCount(stage)} units active)`
    : instructor
      ? `${activeInst.discipline} · ${instructor} (${relatedCount} units)`
      : `All 5 stages (${MACHINES.length} units active)`;

  const handleGuideClick = (name: string) => {
    setActiveGuide(name);
    onSelectInstructor(instructor === name ? null : name);
  };

  return (
    <section id="stages" className="border-b border-[#D8D2C5] bg-[#F6F3EC] py-7 text-[#1C342B]">
      <div className="mx-auto max-w-7xl space-y-5 px-3 sm:px-5">
        {/* ─── Top Bar: Title + Grain Focus Toggle + Flow Speed Controls ─── */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A6820]">
              SAGMA Interactive Grain-Flow Workbench
            </p>
            <h2 className="text-base font-extrabold uppercase tracking-wide text-[#00382B] sm:text-lg">
              Milling Process Stage Navigator
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Grain Focus Toggle */}
            <div className="inline-flex items-center rounded-full border border-[#D4C9B4] bg-[#ECE6D8] p-0.5 text-xs font-bold" role="group" aria-label="Grain focus">
              {([
                ["maize", "White Maize"],
                ["wheat", "Wheat"],
                ["all", "Both"],
              ] as [GrainFocus, string][]).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => onChangeGrainFocus(k)}
                  aria-pressed={grainFocus === k}
                  data-testid={`grain-${k}`}
                  className={`rounded-full px-3 py-1 transition ${
                    grainFocus === k ? "bg-[#00382B] text-[#FDFEFE] shadow-sm" : "text-[#1C342B]/80 hover:text-[#00382B]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onResetAll}
              data-testid="reset-stages"
              className="rounded-full border border-[#C8BEA8] bg-white px-3 py-1 text-xs font-bold text-[#00382B] hover:border-[#00382B]"
            >
              Show all {MACHINES.length}
            </button>
          </div>
        </div>

        {/* ─── Tactile 5-Stage Glass-Hopper Matrix + Live Grain Conduit ─── */}
        <div className="ticks rounded-lg border border-[#D4C9B4] bg-[#FDFBF7] p-3.5 shadow-sm">
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {STAGES.map((s, idx) => {
              const on = stage === s.id;
              const cnt = stageCount(s.id);
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStage(s.id);
                      setActiveGuide(s.instructor);
                    }}
                    aria-pressed={on}
                    data-testid={`stage-${s.id}`}
                    className={`group flex w-full flex-col rounded-md border-2 p-3 text-left transition ${
                      on
                        ? "border-[#B88A2E] bg-[#00382B] text-[#FDFEFE] shadow-md"
                        : "border-[#DDD6C7] bg-[#F7F4EC] text-[#1C342B] hover:border-[#B88A2E]/70 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${on ? "text-[#FDB813]" : "text-[#8A6820]"}`}>
                        0{idx + 1} · STAGE
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                          on ? "bg-[#FDB813] text-[#00382B]" : "bg-[#00382B] text-[#FDFEFE]"
                        }`}
                      >
                        {cnt}
                      </span>
                    </div>
                    <span className="mt-1.5 text-[13px] font-extrabold leading-snug">{s.label}</span>
                    {/* Mini glass-hopper grain level bar */}
                    <div className={`mt-2.5 h-2 w-full overflow-hidden rounded-full border ${on ? "border-white/20 bg-black/25" : "border-[#D4C9B4] bg-[#E8E2D4]"}`}>
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.round((cnt / 18) * 100)}%`,
                          background:
                            grainFocus === "maize"
                              ? "linear-gradient(90deg,#F5EED8,#E4D3A3)"
                              : grainFocus === "wheat"
                                ? "linear-gradient(90deg,#D9A84E,#B88A2E)"
                                : "linear-gradient(90deg,#F5EED8,#D4A843)",
                        }}
                      />
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          <p className="mt-2.5 text-center font-mono text-[11px] font-bold uppercase tracking-wider text-[#00382B] tabular-nums" data-testid="stage-status">
            Process Stage: {activeStageLabel}
          </p>
        </div>

        {/* ─── Instructor Lab Guides & Student Explanation Morph Panel ─── */}
        <div id="instructors" className="rounded-lg border border-[#D4C9B4] bg-[#FDFBF7] p-3.5 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A6820]">
                Official SAGMA Curriculum Guides
              </p>
              <h2 className="text-base font-extrabold uppercase tracking-wide text-[#00382B]">
                Instructor Lab Guides &amp; Module Explainer
              </h2>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#5A6B63]">
              Select an instructor to visualise their milling module
            </span>
          </div>

          {/* 4 Official Avatar Selector Tabs */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {INSTRUCTORS.map((p) => {
              const selected = activeInst.name === p.name;
              const filtering = instructor === p.name;
              return (
                <button
                  key={p.name}
                  type="button"
                  data-testid={`instructor-${p.name.split(" ")[0].toLowerCase()}`}
                  aria-pressed={selected}
                  onClick={() => handleGuideClick(p.name)}
                  className={`flex items-center gap-3 rounded-md border-2 p-2.5 text-left transition ${
                    selected
                      ? "border-[#B88A2E] bg-[#00382B] text-[#FDFEFE] shadow-md"
                      : "border-[#DDD6C7] bg-[#F6F3EC] text-[#1C342B] hover:border-[#B88A2E]/60 hover:bg-white"
                  }`}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className={`h-12 w-12 shrink-0 rounded-full border-2 bg-white object-cover object-top ${
                      selected ? "border-[#FDB813]" : "border-[#C8BEA8]"
                    }`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-extrabold">{p.name}</span>
                    <span className={`block truncate text-[11px] ${selected ? "text-[#E2E8F0]" : "text-[#475569]"}`}>{p.role}</span>
                    <span className={`block truncate font-mono text-[10px] font-bold ${selected ? "text-[#FDB813]" : "text-[#0b7a63]"}`}>
                      {filtering ? "● Filtering Grid" : p.discipline}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Morphing Explanation Panel */}
          <div
            key={`${activeInst.name}-${grainFocus}`}
            className="animate-fade-in mt-3 grid gap-3 rounded-md border border-[#C8BEA8] bg-[#F7F4EC] p-3.5 md:grid-cols-[auto_1fr_auto]"
            data-testid="instructor-morph-panel"
          >
            <div className="flex items-center gap-3 md:flex-col md:items-start">
              <img
                src={activeInst.img}
                alt={activeInst.name}
                className="h-20 w-20 rounded-md border-2 border-[#B88A2E] bg-white object-cover object-top shadow-sm"
              />
              <div>
                <span className="inline-block rounded bg-[#00382B] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FDB813]">
                  {brief.code}
                </span>
                <p className="mt-1 text-sm font-extrabold text-[#00382B]">{activeInst.name}</p>
                <p className="text-[11px] font-semibold text-[#5A6B63]">{brief.focusLabel}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2.5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8A6820]">
                  Module Brief · {grainFocus === "maize" ? "White Maize Focus" : grainFocus === "wheat" ? "Wheat Focus" : "White Maize & Wheat"}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#1E293B]">{explanationText}</p>
              </div>
              <div className="rounded border-l-3 border-[#B88A2E] bg-white px-3 py-2 text-[12px] text-[#1C342B] shadow-2xs">
                <span className="font-bold text-[#00382B]">Student Check: </span>
                {brief.studentCheck}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2.5 border-t border-[#D8D2C5] pt-2.5 md:w-52 md:border-l md:border-t-0 md:pl-3 md:pt-0">
              <div className="flex items-center gap-2.5 rounded border border-[#D4C9B4] bg-white p-2">
                <span
                  className="h-10 w-10 shrink-0 rounded-full border border-[#B88A2E]/60 shadow-inner"
                  style={{ background: brief.specimen.swatch }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold leading-tight text-[#00382B]">{brief.specimen.label}</p>
                  <p className="font-mono text-[10px] text-[#5A6B63]">{brief.specimen.sub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onViewRelatedUnits(activeInst.name)}
                data-testid="view-related-units"
                className="w-full rounded-full bg-[#00382B] px-3 py-2 text-xs font-bold text-[#FDB813] transition hover:bg-[#014a39] tabular-nums"
              >
                View Related Units ({relatedCount}) →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
