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
      "Wheat intake removes straw, weed seeds and stones via combi-separators, indented cylinders and scourers. Controlled dampening and 18 to 24 h tempering toughen the bran coat while mellowing the endosperm for clean break release.",
    both:
      "Every clean mill starts at intake: remove ferrous metal, lift light dust with negative-pressure aspiration, and separate stones by density. Condition moisture accurately so kernels mill cleanly without excessive bran powder.",
    studentCheck: "Verify moisture before AND after dampening; check aspirator air velocity each shift so chaff lifts without losing sound kernels.",
    specimen: { label: "Cleaned Cream-White Maize & Wheat", sub: "11.5 to 15.5% tempered moisture", swatch: "radial-gradient(circle at 30% 30%, #FFFDF5 0%, #EDE3C8 55%, #C9B993 100%)" },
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
      "Sieve mesh selection and purifier air balance determine yield. Every fraction must route into its intended stream; listen for rhythm changes that warn of blinded cloths or worn sieve cleaners.",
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
    <section id="stages" className="border-b border-[#DCD6C8] bg-[#F7F5F0] py-10 text-[#17231E]">
      <div className="mx-auto max-w-7xl space-y-6 px-3 sm:px-5">
        {/* Top Bar: Title + Grain Focus Toggle */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#43534C]">
              Interactive grain-flow workbench
            </p>
            <h2 className="font-display text-2xl font-bold text-[#00382B] sm:text-3xl">
              Milling process stage navigator
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Grain Focus Toggle */}
            <div className="inline-flex items-center rounded-full border border-[#DCD6C8] bg-[#EFECE4] p-0.5 text-xs font-bold" role="group" aria-label="Grain focus">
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
                  className={`rounded-full px-3.5 py-1.5 transition ${
                    grainFocus === k ? "bg-[#00382B] text-white shadow-sm" : "text-[#43534C] hover:text-[#00382B]"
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
              className="rounded-full border border-[#DCD6C8] bg-white px-4 py-1.5 text-xs font-bold text-[#00382B] hover:border-[#00382B]"
            >
              Show all {MACHINES.length}
            </button>
          </div>
        </div>

        {/* 5-Stage Navigator */}
        <div className="rounded-xl border border-[#DCD6C8] bg-white p-4 shadow-xs">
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
                    className={`group flex w-full flex-col rounded-lg border p-3.5 text-left transition ${
                      on
                        ? "border-[#00382B] bg-[#00382B] text-white shadow-sm"
                        : "border-[#DCD6C8] bg-[#F7F5F0] text-[#17231E] hover:border-[#00382B]/50 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-bold tabular-nums ${on ? "text-[#FDB813]" : "text-[#43534C]"}`}>
                        0{idx + 1} · Stage
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                          on ? "bg-[#FDB813] text-[#00382B]" : "bg-[#00382B] text-white"
                        }`}
                      >
                        {cnt}
                      </span>
                    </div>
                    <span className="font-display mt-2 text-[15px] font-bold leading-snug">{s.label}</span>
                    {/* Mini grain level bar */}
                    <div className={`mt-3 h-2 w-full overflow-hidden rounded-full border ${on ? "border-white/20 bg-black/25" : "border-[#DCD6C8] bg-[#EFECE4]"}`}>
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

          <p className="mt-3 text-center text-xs font-semibold text-[#43534C] tabular-nums" data-testid="stage-status">
            Process stage: <span className="font-bold text-[#00382B]">{activeStageLabel}</span>
          </p>
        </div>

        {/* Instructor Lab Guides & Module Explainer */}
        <div id="instructors" className="rounded-xl border border-[#DCD6C8] bg-white p-4 shadow-xs sm:p-5">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#43534C]">
                Official SAGMA curriculum guides
              </p>
              <h2 className="font-display text-xl font-bold text-[#00382B] sm:text-2xl">
                Instructor lab guides
              </h2>
            </div>
            <span className="text-xs font-medium text-[#43534C]">
              Select an instructor to view their milling module
            </span>
          </div>

          {/* 4 Official Avatar Selector Tabs */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                  className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${
                    selected
                      ? "border-[#00382B] bg-[#00382B] text-white shadow-sm"
                      : "border-[#DCD6C8] bg-[#F7F5F0] text-[#17231E] hover:border-[#00382B]/50 hover:bg-white"
                  }`}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className={`h-12 w-12 shrink-0 rounded-full border-2 bg-white object-cover object-top ${
                      selected ? "border-[#FDB813]" : "border-[#DCD6C8]"
                    }`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{p.name}</span>
                    <span className={`block truncate text-xs ${selected ? "text-white/80" : "text-[#43534C]"}`}>{p.role}</span>
                    <span className={`block truncate text-xs font-semibold ${selected ? "text-[#FDB813]" : "text-[#00382B]"}`}>
                      {filtering ? "Filtering grid" : p.discipline}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Morphing Explanation Panel */}
          <div
            key={`${activeInst.name}-${grainFocus}`}
            className="animate-fade-in mt-4 grid gap-4 rounded-lg border border-[#DCD6C8] bg-[#F7F5F0] p-4 md:grid-cols-[auto_1fr_auto]"
            data-testid="instructor-morph-panel"
          >
            <div className="flex items-center gap-3 md:flex-col md:items-start">
              <img
                src={activeInst.img}
                alt={activeInst.name}
                className="h-20 w-20 rounded-lg border border-[#DCD6C8] bg-white object-cover object-top"
              />
              <div>
                <p className="text-sm font-bold text-[#00382B]">{activeInst.name}</p>
                <p className="text-xs font-medium text-[#43534C]">{brief.focusLabel}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#00382B]">
                  Module brief ({grainFocus === "maize" ? "White Maize" : grainFocus === "wheat" ? "Wheat" : "White Maize & Wheat"})
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#17231E]">{explanationText}</p>
              </div>
              <div className="rounded-md border-l-4 border-[#FDB813] bg-white px-3.5 py-2.5 text-[13px] text-[#17231E]">
                <span className="font-bold text-[#00382B]">Student check: </span>
                {brief.studentCheck}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-[#DCD6C8] pt-3 md:w-56 md:border-l md:border-t-0 md:pl-4 md:pt-0">
              <div className="flex items-center gap-3 rounded-md border border-[#DCD6C8] bg-white p-2.5">
                <span
                  className="h-10 w-10 shrink-0 rounded-full border border-[#DCD6C8] shadow-inner"
                  style={{ background: brief.specimen.swatch }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold leading-tight text-[#00382B]">{brief.specimen.label}</p>
                  <p className="mt-0.5 text-xs text-[#43534C]">{brief.specimen.sub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onViewRelatedUnits(activeInst.name)}
                data-testid="view-related-units"
                className="w-full rounded-full bg-[#00382B] px-4 py-2.5 text-xs font-bold text-[#FDB813] transition hover:bg-[#00241B] tabular-nums"
              >
                View {relatedCount} units
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
