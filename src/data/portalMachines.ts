import {
  AIR_CLASSIFIER_DIAGRAMS,
  AIRLOCK_VALVE_DIAGRAMS,
  ASPIRATOR_DIAGRAMS,
  BAG_FILTER_DIAGRAMS,
  BAG_SEWING_UNIT_DIAGRAMS,
  BATCH_BLENDER_DIAGRAMS,
  BLENDING_BIN_DIAGRAMS,
  BRAN_FINISHER_DIAGRAMS,
  BUCKET_ELEVATOR_DIAGRAMS,
  CENTRIFUGAL_SIFTER_DIAGRAMS,
  CHAIN_CONVEYOR_DIAGRAMS,
  CHECK_SIFTER_DIAGRAMS,
  CHECK_WEIGHER_DIAGRAMS,
  COMBI_SEPARATOR_DIAGRAMS,
  DEGERMINATOR_DIAGRAMS,
  DESTONER_CLOUDINARY_DIAGRAMS,
  DRUM_PRE_CLEANER_DIAGRAMS,
  DUST_CYCLONE_DIAGRAMS,
  ENTOLETER_DIAGRAMS,
  FALLING_NUMBER_TESTER_DIAGRAMS,
  FARINOGRAPH_DIAGRAMS,
  FLOW_BALANCER_DIAGRAMS,
  FLOW_SCALE_DIAGRAMS,
  FLOUR_COLLECTOR_DIAGRAMS,
  GLUTEN_WASHER_DIAGRAMS,
  GRAIN_SILO_DIAGRAMS,
  GRITS_ASPIRATOR_DIAGRAMS,
  HAMMER_MILL_DIAGRAMS,
  IMPACT_DETACHER_DIAGRAMS,
  INDENTED_CYLINDER_DIAGRAMS,
  INTAKE_PIT_GRID_DIAGRAMS,
  INTENSIVE_DAMPENER_DIAGRAMS,
  MAGNETIC_SEPARATOR_DIAGRAMS,
  METAL_DETECTOR_DIAGRAMS,
  MICRO_FEEDER_DIAGRAMS,
  MOISTURE_CONTROLLER_DIAGRAMS,
  MYCOTOXIN_READER_DIAGRAMS,
  NIR_ANALYSER_DIAGRAMS,
  OPEN_MOUTH_BAGGER_DIAGRAMS,
  OPTICAL_SORTER_DIAGRAMS,
  PLANSIFTER_DIAGRAMS,
  PNEUMATIC_FAN_DIAGRAMS,
  PURIFIER_DIAGRAMS,
  RETAIL_PACKER_DIAGRAMS,
  ROBOTIC_PALLETISER_DIAGRAMS,
  ROLL_GAP_CONTROLLER_DIAGRAMS,
  ROLLER_MILL_DIAGRAMS,
  SCOURER_DIAGRAMS,
  SCREW_CONVEYOR_DIAGRAMS,
  SEMOLINA_GRADER_DIAGRAMS,
  SIEVE_CLEANER_SET_DIAGRAMS,
  STEAM_CONDITIONER_DIAGRAMS,
  TEMPERED_GRAIN_SCALE_DIAGRAMS,
  TEMPERING_BIN_DIAGRAMS,
  VALVE_BAGGER_DIAGRAMS,
  VIBRO_SEPARATOR_DIAGRAMS,
  WATER_FLOW_METER_DIAGRAMS,
  type MachineDiagram,
  type SagmaAvatar,
} from "./avatars";

// SAGMA Grain Milling Student Portal - 70-unit catalogue (mock data)
// Distribution: Intake & Cleaning 14 · Conditioning 8 · Roller Milling 18 · Plansifting & Purifying 16 · QA & Packing 14

export type StageId = "intake" | "conditioning" | "roller" | "sifting" | "qa";
export type GrainType = "White Maize" | "Wheat" | "Both";
export type ArtKind =
  | "roller" | "sifter" | "cylinder" | "cyclone" | "hopper" | "hammer"
  | "conveyor" | "scale" | "bagger" | "lab" | "box";

export interface Hotspot { n: string; name: string; fn: string; x: number; y: number }
export interface PortalMachine {
  id: number;
  code: string;
  name: string;
  stage: StageId;
  instructor: string;
  grainType: GrainType;
  hasCutaway: boolean;
  shortSpec: string;
  description: string;
  technicalSpecs: Record<string, string>;
  hotspots: Hotspot[];
  instructorTip: string;
  art: ArtKind;
  flagship?: boolean;
  /** Main unobstructed illustration or labelled diagram shown in Illustration View. */
  image?: string;
  /** True when image is a transparent RGBA cutout floated directly on the dark studio stage. */
  heroCutout?: boolean;
  /** Optional directory card thumbnail override when image is a labelled diagram or cutout. */
  cardImage?: string;
  /** Relative URL to the self-contained 3D technical poster HTML. */
  posterUrl?: string;
  /** Optional custom heading shown in the 3D poster modal header. */
  posterTitle?: string;
  /** Assigned SAGMA instructor avatar for the 3D poster modal header. */
  avatarId?: SagmaAvatar["id"];
  /** Technical reference diagrams shown in the unit modal and poster Diagrams tab. */
  diagrams?: MachineDiagram[];
}

export const STAGES: { id: StageId; label: string; short: string; instructor: string }[] = [
  { id: "intake", label: "Intake & Cleaning", short: "Intake", instructor: "Thabo Maizewell" },
  { id: "conditioning", label: "Conditioning", short: "Conditioning", instructor: "Thabo Maizewell" },
  { id: "roller", label: "Roller Milling", short: "Roller", instructor: "Caleb Millstone" },
  { id: "sifting", label: "Plansifting & Purifying", short: "Sifting", instructor: "Nadia Branwell" },
  { id: "qa", label: "QA & Packing", short: "QA", instructor: "Aisha Wheatley" },
];

export const INSTRUCTORS = [
  { name: "Thabo Maizewell", role: "Senior Milling Instructor", discipline: "Intake, Cleaning & Conditioning", stages: ["intake", "conditioning"] as StageId[], img: "/assets/avatars/thabo-official.jpg" },
  { name: "Caleb Millstone", role: "Milling Engineer", discipline: "Roller Milling & Mechanical Action", stages: ["roller"] as StageId[], img: "/assets/avatars/caleb-official.jpg" },
  { name: "Nadia Branwell", role: "Science Instructor", discipline: "Separation, Sifting & Purifying", stages: ["sifting"] as StageId[], img: "/assets/avatars/nadia-official.jpg" },
  { name: "Aisha Wheatley", role: "QA Specialist", discipline: "Quality Assurance, Moisture & Lab Testing", stages: ["qa"] as StageId[], img: "/assets/avatars/aisha-official.jpg" },
];

// [prefix, model, name, art, grain, cutaway, shortSpec, purpose, flagship?]
type Row = [string, string, string, ArtKind, GrainType, boolean, string, string, boolean?];

const ROWS: Record<StageId, Row[]> = {
  intake: [
    ["IP", "100", "Intake Pit Grid", "hopper", "Both", false, "60 t/h | Grated Receiving Pit", "receiving grain from road and rail tippers"],
    ["BE", "150", "Bucket Elevator", "box", "Both", true, "80 t/h | 32 m Lift", "lifting grain vertically between floors"],
    ["CC", "200", "Chain Conveyor", "conveyor", "Both", true, "100 t/h | Enclosed Trough", "horizontal transport of bulk grain"],
    ["WC", "210", "Worm / Screw Conveyor", "conveyor", "Both", true, "Horizontal & Incline | Mixing & Conveying", "conveying and mixing bulk grain horizontally with a rotating helical screw", true],
    ["MS", "120", "Magnetic Separator", "cylinder", "Both", false, "Rare-earth Drum | 40 t/h", "removing tramp iron and ferrous metal"],
    ["AS", "210", "Aspirator", "cyclone", "Both", true, "Light Impurity Extraction", "lifting dust, chaff and light impurities with air", true],
    ["DS", "300", "Dry Destoner", "sifter", "Both", true, "Vibro Deck | 12 t/h", "separating stones from grain by density"],
    ["SC", "160", "Drum Pre-cleaner", "cylinder", "White Maize", false, "Rotary Screen | 120 t/h", "scalping cobs, straw and large debris"],
    ["SP", "400", "Combi Separator", "sifter", "Both", true, "Twin-deck Screen + Air", "sizing and removing coarse and fine impurities"],
    ["IC", "250", "Indented Cylinder", "cylinder", "Wheat", true, "Ø600 mm | Seed Sorting", "separating round seeds and broken kernels by length"],
    ["OS", "500", "Optical Sorter", "box", "Both", true, "RGB + NIR | 256 Channels", "ejecting discoloured and mycotoxin-suspect kernels"],
    ["SR", "180", "Scourer", "cylinder", "Wheat", true, "Beater Rotor | 10 t/h", "scrubbing kernel surfaces of dirt and spores"],
    ["DC", "320", "Dust Cyclone", "cyclone", "Both", false, "High-efficiency Cyclone", "collecting dust from aspiration lines"],
    ["BF", "700", "Bag Filter", "box", "Both", false, "Pulse-jet | 99.9% Capture", "filtering dusty exhaust air"],
    ["RS", "900", "Raw Grain Silo", "hopper", "Both", false, "2 500 t Steel Silo", "storing cleaned raw grain before conditioning"],
  ],
  conditioning: [
    ["DG", "110", "Degerminator", "hammer", "White Maize", true, "Maize De-hulling & Germ Separation", "removing germ and hull from white maize", true],
    ["DM", "140", "Intensive Dampener", "conveyor", "Both", true, "Paddle Mixer | ±0.2% H₂O", "adding precise water to grain"],
    ["MC", "220", "Moisture Controller", "box", "Both", false, "Microwave Sensor | Inline", "measuring and dosing moisture automatically"],
    ["TB", "600", "Tempering Bin", "hopper", "Both", false, "24 h Rest | 400 t", "letting water soak evenly into kernels"],
    ["WS", "130", "Water Flow Meter", "box", "Both", false, "Electromagnetic | 0-800 l/h", "metering conditioning water"],
    ["SM", "330", "Steam Conditioner", "cylinder", "White Maize", true, "Low-pressure Steam | 8 t/h", "softening maize bran with gentle steam"],
    ["FS", "240", "Flow Balancer", "scale", "Both", false, "Gravimetric | ±0.25%", "keeping grain flow constant into the mill"],
    ["TS", "260", "Tempered Grain Scale", "scale", "Both", false, "Batch Weigher | 500 kg", "recording grain weight into first break"],
  ],
  roller: [
    ["RM", "400", "Roller Mill", "roller", "Both", true, "180 kW | Four-Roll System", "grinding grain between fluted and smooth rolls", true],
    ["HM", "500", "Hammer Mill", "hammer", "White Maize", true, "Coarse Reduction & Sizing", "impact grinding for coarse maize products", true],
    ["RM", "410", "Roller Mill 1st Break", "roller", "Wheat", true, "1 000 × 250 mm | Fluted", "opening the wheat kernel on first break"],
    ["RM", "420", "Roller Mill 2nd Break", "roller", "Wheat", true, "Fluted 10/cm | 2.5:1 Diff.", "releasing more endosperm from bran"],
    ["RM", "430", "Roller Mill 3rd Break", "roller", "Both", true, "Fine Flutes | 2.5:1", "scraping remaining endosperm from bran"],
    ["RM", "440", "Roller Mill 4th Break", "roller", "Wheat", false, "Very Fine Flutes", "final cleaning of bran flakes"],
    ["RM", "450", "Reduction Mill C1", "roller", "Both", true, "Smooth Rolls | 1.25:1", "reducing semolina to flour"],
    ["RM", "460", "Reduction Mill C2", "roller", "Both", false, "Smooth Rolls | Matte", "further reduction of middlings"],
    ["RM", "470", "Reduction Mill C3", "roller", "Both", false, "Smooth Rolls | Matte", "tail-end reduction"],
    ["RM", "480", "Sizing Roll", "roller", "Wheat", false, "Fine Flutes | Coarse Semolina", "sizing large semolina particles"],
    ["MD", "200", "Maize Break Mill", "roller", "White Maize", true, "Coarse Flutes | Samp & Grits", "breaking degermed white maize into grits"],
    ["MD", "220", "Maize Reduction Mill", "roller", "White Maize", false, "Medium Flutes | Super Maize Meal", "reducing grits to super maize meal"],
    ["DT", "100", "Impact Detacher", "cylinder", "Both", false, "Pin Rotor | 3 000 rpm", "breaking flakes formed on smooth rolls"],
    ["ET", "120", "Entoleter", "cylinder", "Wheat", true, "Impact Disc | Infestation Kill", "destroying insect eggs in flour"],
    ["BB", "150", "Bran Finisher", "cylinder", "Wheat", true, "Rotor + Screen", "removing last endosperm from bran"],
    ["PN", "300", "Pneumatic Fan", "cyclone", "Both", false, "75 kW | Mill Lift", "conveying stock by air between floors"],
    ["AL", "310", "Airlock Valve", "box", "Both", false, "Rotary Valve | 8 Pocket", "discharging stock from cyclones"],
    ["RG", "100", "Roll Gap Controller", "box", "Both", false, "Servo Nip Adjust | 0.01 mm", "setting roll gap precisely"],
  ],
  sifting: [
    ["PS", "820", "Plansifter", "sifter", "Both", true, "8-Section | Multi-Sieve", "sieving ground stock into size fractions", true],
    ["PF", "305", "Purifier", "sifter", "Both", true, "Bran & Endosperm Separation", "cleaning semolina with air and sieves", true],
    ["PS", "620", "Plansifter 6-Section", "sifter", "Wheat", true, "6-Section | 28 Frames", "sieving break and reduction stock"],
    ["PS", "420", "Plansifter 4-Section", "sifter", "White Maize", false, "4-Section | Maize Line", "grading white maize meal"],
    ["PF", "205", "Purifier Twin Deck", "sifter", "Wheat", true, "Twin Deck | 3 Sieves", "grading semolina by purity"],
    ["CS", "110", "Check Sifter", "sifter", "Both", false, "Safety Screen | 700 µm", "final security sieving of flour"],
    ["CS", "210", "Centrifugal Sifter", "cylinder", "Both", true, "Rotary Paddle | 6 t/h", "rebolting fine stock"],
    ["BD", "130", "Bran Duster", "cylinder", "Wheat", false, "Beater + Screen", "recovering flour from bran"],
    ["VS", "240", "Vibro Separator", "sifter", "White Maize", false, "Circular | 2 Decks", "grading maize grits"],
    ["AS", "260", "Air Classifier", "cyclone", "Wheat", true, "Protein Shift | 20 µm", "splitting flour by particle size and protein"],
    ["SG", "180", "Semolina Grader", "sifter", "Wheat", false, "3 Decks | Fine Grading", "grading semolina for pasta"],
    ["SV", "300", "Sieve Cleaner Set", "box", "Both", false, "Cotton Pads & Brushes", "keeping sieves open"],
    ["GR", "140", "Grits Aspirator", "cyclone", "White Maize", false, "Air Channel", "removing bran specks from maize grits"],
    ["FC", "200", "Flour Collector", "cyclone", "Both", false, "Flour Cyclone", "collecting flour from pneumatics"],
    ["BS", "500", "Blending Bin", "hopper", "Both", false, "6 × 80 t Bins", "holding fractions for blending"],
    ["MX", "250", "Batch Blender", "conveyor", "Both", true, "Ribbon | 2 t Batch", "blending flour streams into grades"],
  ],
  qa: [
    ["FD", "100", "Micro-ingredient Feeder", "box", "Both", false, "Loss-in-weight | Fortification", "dosing vitamins and minerals"],
    ["FW", "200", "Flow Scale", "scale", "Both", false, "Legal-for-trade | ±0.1%", "recording finished product output"],
    ["MD", "300", "Metal Detector", "box", "Both", true, "Aperture Coil | 1.5 mm Fe", "rejecting metal-contaminated product"],
    ["BG", "400", "Open-mouth Bagger", "bagger", "Both", true, "12.5-50 kg | 8 bags/min", "filling and weighing bags"],
    ["BG", "250", "Valve Bagger", "bagger", "White Maize", false, "Impeller | 25 kg", "filling valve bags with maize meal"],
    ["PK", "100", "Retail Packer", "bagger", "Both", true, "1-5 kg Pillow Pack", "packing retail flour and meal"],
    ["CW", "150", "Check-weigher", "scale", "Both", false, "Dynamic | 60 packs/min", "rejecting under-weight packs"],
    ["SW", "220", "Bag Sewing Unit", "box", "Both", false, "Crepe Tape Seal", "closing filled bags"],
    ["PL", "500", "Robotic Palletiser", "box", "Both", true, "4-Axis | 600 bags/h", "stacking bags on pallets"],
    ["NI", "100", "NIR Analyser", "lab", "Both", false, "Protein · Moisture · Ash", "rapid composition testing"],
    ["FN", "110", "Falling Number Tester", "lab", "Wheat", false, "ICC 107 | Hagberg", "measuring sprout damage in wheat"],
    ["GL", "120", "Gluten Washer", "lab", "Wheat", false, "Glutomatic | Wet Gluten", "testing gluten quality"],
    ["MY", "130", "Mycotoxin Reader", "lab", "White Maize", false, "Lateral Flow | ppb", "screening white maize for aflatoxin"],
    ["FS", "140", "Farinograph", "lab", "Wheat", true, "Dough Rheology", "measuring water absorption and dough stability"],
  ],
};

const COMPONENTS: Record<ArtKind, [string, string][]> = {
  roller: [["Feed Rolls", "Feed-roll system of accurate stock distribution"], ["Grinding Flutes", "7-10 flutes/cm shearing endosperm from bran"], ["Nip Adjustment", "Servo handwheel sets precise roll gap"], ["Roll Scraper", "Keeps smooth rolls clean of flaked stock"], ["Discharge Hopper", "Routes ground stock to pneumatic lift"]],
  sifter: [["Inlet Sleeve", "Flexible sock feeds stock without dust"], ["Sieve Stack", "Stacked frames split particles by size"], ["Sieve Cleaners", "Pads bounce to keep mesh open"], ["Drive Unit", "Eccentric weight creates gyratory motion"], ["Outlet Spouts", "Each fraction exits to its own stream"]],
  cylinder: [["Inlet", "Even feed across rotor width"], ["Rotor", "High-speed rotor impacts or tumbles stock"], ["Screen Jacket", "Perforated shell separates fines"], ["Drive Motor", "Belt drive with tension guard"], ["Outlet", "Clean stock discharges by gravity"]],
  cyclone: [["Air Inlet", "Tangential entry creates vortex"], ["Cyclone Body", "Centrifugal force drops heavy particles"], ["Vortex Finder", "Clean air exits through the top"], ["Fan", "Generates negative pressure"], ["Airlock", "Rotary valve discharges collected material"]],
  hopper: [["Grid / Roof", "Protects inlet from foreign objects"], ["Bin Wall", "Corrugated steel or concrete storage"], ["Level Sensor", "Radar probe reports fill level"], ["Discharge Cone", "60° cone ensures mass flow"], ["Slide Gate", "Controls outflow to conveyor"]],
  hammer: [["Feed Hopper", "Regulated feed via magnet plate"], ["Hammer Rotor", "Swinging hammers impact grain"], ["Screen", "Perforations set final particle size"], ["Main Motor", "Direct-coupled high-speed drive"], ["Discharge", "Ground product falls to conveyor"]],
  conveyor: [["Inlet Spout", "Accepts stock from above"], ["Trough", "Enclosed dust-tight housing"], ["Chain / Paddle", "Moves stock along the trough"], ["Drive End", "Gear motor with shear pin"], ["Outlet Gate", "Pneumatic gates divert flow"]],
  scale: [["Inlet Hopper", "Buffers incoming flow"], ["Weigh Hopper", "Mounted on precision load cells"], ["Load Cells", "Strain gauges measure mass"], ["Controller", "PLC records and totalises weight"], ["Discharge Flap", "Releases each weighed batch"]],
  bagger: [["Product Hopper", "Holds finished product"], ["Feed Auger", "Doses product at controlled rate"], ["Bag Clamp", "Pneumatic jaws hold the bag"], ["Weigh Frame", "Gross weighing on load cells"], ["Bag Conveyor", "Takes filled bags to closing"]],
  lab: [["Sample Port", "Representative sample loaded here"], ["Analysis Chamber", "Measurement under controlled conditions"], ["Sensor Head", "Optical or mechanical sensing"], ["Display", "Results shown to the technician"], ["Data Link", "Results logged to the LIMS"]],
  box: [["Inlet", "Product or air entry point"], ["Main Housing", "Sealed steel housing"], ["Core Module", "Primary working element"], ["Control Panel", "HMI and interlocks"], ["Outlet", "Treated stream leaves the unit"]],
};

const PIN_POS = [[18, 28], [44, 16], [80, 30], [70, 72], [28, 78]];

const TIPS: Record<StageId, string> = {
  intake: "Clean grain is safe grain: check the aspirator air velocity every shift so you lift chaff, not kernels.",
  conditioning: "Measure moisture before AND after dampening; for white maize keep tempering short to protect the germ split.",
  roller: "Ensure roll differential ratio matches white maize flute specifications for optimal starch release.",
  sifting: "Listen to your plansifter: a change in rhythm usually means a blinded sieve or a broken cleaner.",
  qa: "Never skip the retained sample: label it with lot, time and bin so every bag is fully traceable.",
};

let id = 0;
export const MACHINES: PortalMachine[] = (Object.keys(ROWS) as StageId[]).flatMap((stage) =>
  ROWS[stage].map(([prefix, model, base, art, grainType, hasCutaway, shortSpec, purpose, flagship]) => {
    id += 1;
    const name = `${base} ${prefix}-${model}`;
    const st = STAGES.find((s) => s.id === stage)!;
    return {
      id,
      code: `SAGMA-${prefix}-${model}`,
      name,
      stage,
      instructor: st.instructor,
      grainType,
      hasCutaway,
      shortSpec,
      description: `The ${base} is used in the ${st.label} stage for ${purpose}. Students study its flow path, safety interlocks and daily maintenance routine on the SAGMA training line.`,
      technicalSpecs: {
        "Capacity": shortSpec.match(/\d[\d ]*\s?(t\/h|t|kg)/)?.[0] ?? `${(4 + (id % 9) * 2)} t/h`,
        "Installed Power": `${(3 + (id * 7) % 70)} kW`,
        "Grain Type": grainType,
        "Construction": id % 3 ? "Mild steel, epoxy coated" : "Food-grade stainless 304",
        "Footprint": `${(1 + (id % 4) * 0.6).toFixed(1)} × ${(1 + (id % 3) * 0.5).toFixed(1)} m`,
      },
      hotspots: COMPONENTS[art].map(([cname, fn], i) => ({ n: `0${i + 1}`, name: cname, fn, x: PIN_POS[i][0], y: PIN_POS[i][1] })),
      instructorTip: TIPS[stage],
      art,
      flagship: !!flagship,
    };
  })
);

// Dry Destoner keeps its full interactive technical illustration + Cloudinary photoreal
const ds = MACHINES.find((m) => m.code === "SAGMA-DS-300")!;
ds.name = "Buhler Dry Destoner DS-300";
ds.shortSpec = "MTSD-120/120 | 12 to 22 t/h Wheat | 9 to 16.5 t/h Maize";
ds.technicalSpecs = {
  "Capacity (Soft Wheat)": "12 to 22 t/h (Durum: 8 to 14.5 t/h)",
  "Capacity (White Maize)": "9 to 16.5 t/h (MTSD-120/120)",
  "Aspiration & Pressure": "130 m³/min at 12 mbar negative pressure",
  "Vibromotor Drive": "2 × 0.3 kW counter-rotating (600 kg net)",
  "Dimensions": "1600 × 1540 × 1805 mm (120 × 120 cm deck)",
};
ds.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Gemini_Generated_Image_j49rfqj49rfqj49r_uomvap";
ds.image = "/assets/hero-cutouts/dry-destoner.webp";
ds.heroCutout = true;
ds.posterUrl = "/interactive-poster/dry-destoner/index.html";
ds.posterTitle = "Buhler Dry Destoner / Vibrostoner";
ds.avatarId = "nadia";
ds.diagrams = DESTONER_CLOUDINARY_DIAGRAMS;
ds.hotspots = [
  { n: "01", name: "Product Inlet & Airlock Gate", fn: "Balanced feed gate builds a grain seal to prevent pirate air.", x: 46, y: 18 },
  { n: "02", name: "Aspiration Hood & Throttle Gate", fn: "Draws 130 m³/min of air upward at 12 mbar negative pressure.", x: 64, y: 20 },
  { n: "03", name: "Inclined Stoning Deck", fn: "120 × 120 cm heavy plated wire mesh over perforated sheet metal.", x: 52, y: 48 },
  { n: "04", name: "Twin Counter-Rotating Vibromotors", fn: "Two 0.3 kW eccentric-weight motors driving uphill stone motion.", x: 56, y: 74 },
  { n: "05", name: "Pinch-Tube Outlets (Grain B / Stones C)", fn: "Flexible rubber pinch tubes discharge clean grain downhill and stones uphill.", x: 24, y: 76 },
];

// Industrial Bucket Elevator (EP-02) interactive 3D technical poster + Cloudinary photoreal image
const be = MACHINES.find((m) => m.code === "SAGMA-BE-150")!;
be.name = "Industrial Bucket Elevator BE-150";
be.shortSpec = "LBEB 400/225 | 80 t/h at 2.4 m/s | 55 m Max Lift";
be.technicalSpecs = {
  "Throughput (LBEB 400/225)": "80 t/h at 2.4 m/s (67 to 100 t/h range)",
  "Belt & Pulley": "200 mm DIN 22104 (400/630 N/mm) / 500 mm pulley",
  "Buckets & Spacing": "8.5 buckets/m (EU deep buckets)",
  "Max Lift & Drive": "Up to 55 m height / 15 kW max geared motor",
  "Safety Suite": "Speed guard, XY 81 misalignment, explosion relief",
};
be.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Gemini_Generated_Image_4omhm04omhm04omh_krgxmr";
be.image = "/assets/hero-cutouts/bucket-elevator.webp";
be.heroCutout = true;
be.posterUrl = "/interactive-poster/bucket-elevator/index.html";
be.posterTitle = "Industrial Bucket Elevator";
be.avatarId = "caleb";
be.diagrams = BUCKET_ELEVATOR_DIAGRAMS;
be.hotspots = [
  { n: "01", name: "Elevator Head & Drive Pulley", fn: "3-section split head with cambered drive pulley and 6.0 kW geared motor.", x: 28, y: 20 },
  { n: "02", name: "Up-Leg & Down-Leg Trunking", fn: "Enclosed steel legs with bolted angle flanges and tool-only access plates.", x: 35, y: 48 },
  { n: "03", name: "Endless Belt & Bolted Buckets", fn: "Antistatic DIN 22104 belt carrying deep buckets at 300 mm pitch.", x: 24, y: 60 },
  { n: "04", name: "Elevator Boot & Tension Pulley", fn: "Lower terminal pulley with threaded belt tensioners and choke slide valve.", x: 30, y: 84 },
  { n: "05", name: "Inlet Hopper & Discharge Chute", fn: "Down-leg boot infeed and centrifugal throw-out chute with rubber deflector.", x: 20, y: 34 },
];

// Horizontal Chain Conveyor (EP-03) interactive 3D technical poster + Diagram 90
const cc = MACHINES.find((m) => m.code === "SAGMA-CC-200")!;
cc.name = "Horizontal Chain Conveyor CC-200";
cc.shortSpec = "En Masse | RFKG up to 1 200 t/h | 150 m Max";
cc.description = "Transports bulk wheat and white maize horizontally as a solid en-masse bed with minimum breakage. Stock falls through the top slack chain onto the trough floor and slides to the discharge outlet.";
cc.technicalSpecs = {
  "Conveying Principle": "En-masse solid bed (bottom tight side, +5% series margin)",
  "RFKG Industrial Range": "Up to 1 200 t/h | Up to 150 m | Max 15 deg incline",
  "Chain & Casing": "Drop-forged 90(a) T-flights / up to 1 000 mm trough",
  "Maintenance & Wear": "Bolted-segment sprockets + replaceable bottom liner",
  "Safety & Sensors": "Zero-speed detector, backup sensor, timber cane for chokes",
};
cc.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Chain_Conveyor_Hero_img_zyu6i6";
cc.image = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/W4_DIAGRAM_90_-_Horizontal_chain_conveyors_6_pqakkz";
cc.posterUrl = "/interactive-poster/chain-conveyor/index.html";
cc.posterTitle = "Horizontal Chain Conveyor (Redler / En Masse)";
cc.avatarId = "caleb";
cc.diagrams = CHAIN_CONVEYOR_DIAGRAMS;
cc.hotspots = [
  { n: "01", name: "Product Feed Inlet & En-Masse Bed", fn: "Stock enters the feed inlet and falls through the top slack chain onto the bottom floor.", x: 72, y: 24 },
  { n: "02", name: "Intermediate Troughs & Return Rails", fn: "Rectangular bolted steel casing with internal return runners supporting the empty top strand.", x: 46, y: 42 },
  { n: "03", name: "Endless Hardened Conveyor Chain", fn: "Hardened horizontal T-flight scraper links (Diagram 90a) sliding stock gently with low breakage.", x: 38, y: 62 },
  { n: "04", name: "Tensioning Station & Take-Up Roll", fn: "Tail tensioning roll and external adjustable take-up device (isolate machine before adjusting).", x: 86, y: 50 },
  { n: "05", name: "Drive Station, Sprocket & Outlet", fn: "Geared drive shaft and toothed sprocket pulling the tight bottom strand to the discharge outlet.", x: 16, y: 68 },
];
cc.instructorTip = "Never walk on the conveyor casing or place a hand inside a running trough. Always isolate before adjusting tension, and use a light timber cane to clear chokes.";

// Semolina Purifier (EP-04) interactive 3D technical poster + 6 Cloudinary diagrams
const pf = MACHINES.find((m) => m.code === "SAGMA-PF-305")!;
pf.name = "Semolina Purifier PF-305 (Puromat MQRF)";
pf.shortSpec = "MQRF-46/200 | 3 Decks | 2 × 0.18 kW | 970 kg";
pf.description = "Separates loose bran, beeswing and composite particles from pure wheat semolina or white maize grits using oscillating sieve decks and controlled upward aspiration air currents before the reduction rolls.";
pf.technicalSpecs = {
  "Sieve Decks (MQRF-46/200)": "3 stacked decks (2 × 460 mm net width, slide-out drawers)",
  "Drive & Stroke": "2 × 0.18 kW vibromotors at 590 rpm, 7 deg, 0 to 9 mm stroke",
  "Aspiration Control": "16 section air gates + 1 main throttle per half",
  "Dimensions & Weight": "2750 × 1290 × 1290 mm / 970 kg net",
  "Grain Type": "Wheat Semolina & White Maize Grits",
};
pf.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Hero_Img_gu3i67";
pf.image = "/assets/hero-cutouts/purifier.webp";
pf.heroCutout = true;
pf.posterUrl = "/interactive-poster/purifier/index.html";
pf.posterTitle = "Semolina Purifier (Buhler Puromat MQRF)";
pf.avatarId = "nadia";
pf.diagrams = PURIFIER_DIAGRAMS;
pf.hotspots = [
  { n: "01", name: "Product Inlet & Feed Gate", fn: "Head-end inlet chute, automatic retarding gate and vibrating spreader plate laying an even full-width curtain.", x: 24, y: 24 },
  { n: "02", name: "Air Hood & 16 Aspiration Gates", fn: "Streamlined upper hood with plexiglass sight panels, 16 compartment air valves and central exhaust manifold.", x: 56, y: 22 },
  { n: "03", name: "Three Oscillating Sieve Decks", fn: "Three stacked 460 mm aluminium sieve decks with progressively coarser nylon grit gauze and self-propelling brushes.", x: 52, y: 52 },
  { n: "04", name: "7-Degree Twin Vibromotors & Springs", fn: "Head-mounted counter-rotating vibromotors angled at 7 degrees oscillating the sieve box on 4 hollow rubber springs.", x: 25, y: 70 },
  { n: "05", name: "Throughs Hopper & Overtails Box", fn: "Sawtooth 16-flap reciprocating throughs channel (pure endosperm) and tail-end 3-deck overtails discharge box.", x: 78, y: 74 },
];
pf.instructorTip = "Check sieve covers daily for holes, patches, slack tension and correct fine-to-coarse head-to-tail order, and inspect brush guide rails and reversing knockers so apertures never blind.";

// Worm / Screw Conveyor (EP-05) interactive 3D technical poster + Diagram 71
const wc = MACHINES.find((m) => m.code === "SAGMA-WC-210")!;
wc.name = "Worm / Screw Conveyor WC-210 (Auger)";
wc.shortSpec = "NFAT up to 60 t/h | 200 to 400 mm | Diagram 71";
wc.description = "Transports bulk wheat, white maize, meal, and conditioning stock horizontally or on an incline while turning over and mixing material inside a bolted sheet-steel trough.";
wc.technicalSpecs = {
  "NFAT Industrial Range": "Up to 60 t/h (wheat) | 200 to 400 mm screw | Up to 40 m / 15 deg",
  "Blade Types": "Full flight (convey), crescent & paddle (mix + convey)",
  "Damping Worm Spec": "Min. 6 m stainless trough; Simon-Technovator 20 deg, 22 paddles",
  "Trough & Access": "Removable sealed cover + optional hinged bottom cleanout gate",
  "Safety & Sensors": "Speed detector, overflow gate, level probe, local isolator",
};
wc.image = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto,e_trim:10/DIAGRAM_71_2_lgdsz1";
wc.posterUrl = "/interactive-poster/screw-conveyor/index.html";
wc.posterTitle = "Worm / Screw Conveyor (Diagram 71)";
wc.avatarId = "caleb";
wc.diagrams = SCREW_CONVEYOR_DIAGRAMS;
wc.hotspots = [
  { n: "01", name: "Bolted Sheet-Steel Trough & Cover", fn: "Sectional half-round steel trough with sealed removable cover, top inlet, and bottom slide-valve outlet.", x: 24, y: 66 },
  { n: "02", name: "Tubular Shaft, Crescent & Full Flights", fn: "Central tubular shaft combining crescent mixing blades (with screwed stems and lock nuts) and full conveying flights.", x: 54, y: 52 },
  { n: "03", name: "End & Intermediate Hanger Bearings", fn: "Flanged end-plate bearings with grease nipples plus an intermediate hanger bearing between trough sections.", x: 42, y: 34 },
  { n: "04", name: "Drive Shaft & Geared Motor", fn: "Discharge-end drive shaft and geared transmission turning the screw at controlled speed.", x: 88, y: 50 },
  { n: "05", name: "Safety End Switches & Local Isolator", fn: "Overflow end switches on the trough cover/outlet plus a local isolator switch beside the drive.", x: 74, y: 26 },
];
wc.instructorTip = "Always lock out the local isolator switch before opening the trough, never walk on covers, clear chokes only with a timber cane, and watch for razor-sharp worn blade edges.";

// Four-Roller Mill (EP-06) interactive 3D technical poster + SAGMA Wheat 4 diagrams
const rm = MACHINES.find((m) => m.code === "SAGMA-RM-400")!;
rm.name = "Four-Roller Mill RM-400 (Dolomit MDDP)";
rm.shortSpec = "MDDP 250 × 1000 | 4 Rolls | 2.5:1 Break | 2 930 kg";
rm.description = "Grinds wheat and white maize between two symmetric pairs of counter-rotating chilled cast-iron rolls. A precision feed module distributes an even curtain across the roll length while micrometer nip adjustment and aspiration control ensure consistent extraction and sanitary operation.";
rm.technicalSpecs = {
  "Roll Pack (MDDP Reference)": "4 rolls, 250 × 1000 mm OEM class (two grinding pairs)",
  "Differential Ratio": "2.5:1 break (fluted) / 1.25:1 reduction (smooth)",
  "Nip Gap Control": "Clock-face micrometer handwheel + pneumatic disengagement",
  "Feed & Sanitation": "Sight-glass inlet, swing-out feed module, Alphorn pick-up",
  "Dimensions & Weight": "1810 × 1493 × 1716 mm / 2 930 kg net",
};
rm.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/RollerMill_oqbot3";
rm.image = "/assets/hero-cutouts/roller-mill.webp";
rm.heroCutout = true;
rm.posterUrl = "/interactive-poster/roller-mill/index.html";
rm.posterTitle = "Four-Roller Mill (Buhler Dolomit MDDP)";
rm.avatarId = "caleb";
rm.diagrams = ROLLER_MILL_DIAGRAMS;
rm.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Sight-glass hopper with Christmas-tree level sensor, segment gate and twin fluted feed rolls laying a uniform curtain.", x: 26, y: 18 },
  { n: "02", name: "Four-Roll Grinding Pack (2.5:1)", fn: "Two symmetric pairs of chilled cast-iron rolls counter-rotating inward to shear endosperm from bran.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap & Clamping Dial", fn: "Clock-face micrometer handwheels, locking handles, tension springs and pneumatic disengagement cylinders.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Grooved pulleys and multi-ribbed timing belt maintaining exact fast-to-slow roll differential speed.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Adjustable roll scrapers feeding ground stock into a V-sloped stainless hopper with central exhaust and Alphorn elbows.", x: 56, y: 78 },
];
rm.instructorTip = "Always isolate and lock out the drive before opening roll guards or clearing chokes. Check roll parallelism with feeler gauges and keep the micrometer dial calibrated for clean white maize starch release.";

// 8-Section Square Plansifter (EP-07) interactive 3D technical poster + SAGMA Wheat 4 diagrams
const ps = MACHINES.find((m) => m.code === "SAGMA-PS-820")!;
ps.name = "8-Section Plansifter PS-820 (MPAJ / MPAV)";
ps.shortSpec = "8 Sections | 26 to 30 Sieves | Up to 84 m² | 7.5 to 11 kW";
ps.description = "Classifies ground wheat and white maize stock into flour, semolina, grits and bran fractions using horizontal circular gyratory motion. Eight insulated sieve compartments flank a rigid central cast drive bay suspended on four clusters of flexible fibreglass canes.";
ps.technicalSpecs = {
  "Sections & Sieves": "8 compartments (4 front + 4 rear), 26 to 30 sieves per stack",
  "Net Sifting Area": "68.6 to 84.0 m² (MPAV-8 / MPAJ class)",
  "Gyratory Drive": "7.5 to 11 kW vertical motor + adjustable swing counterweight",
  "Suspension & Hygiene": "4 corner fibreglass cane clusters + Nova Y-shaped cleaners",
  "Dimensions & Weight": "3451 × 2565 × 2300 mm cabinet / 5 570 kg net",
};
ps.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Plansifter_wbpfix";
ps.image = "/assets/hero-cutouts/plansifter.webp";
ps.heroCutout = true;
ps.posterUrl = "/interactive-poster/plansifter/index.html";
ps.posterTitle = "8-Section Square Plansifter (Buhler MPAJ / MPAV)";
ps.avatarId = "nadia";
ps.diagrams = PLANSIFTER_DIAGRAMS;
ps.hotspots = [
  { n: "01", name: "Overhead Hanger Beams & Fibreglass Canes", fn: "Four corner clusters of flexible fibreglass canes suspending the gyrating cabinet from overhead steel beams.", x: 22, y: 18 },
  { n: "02", name: "Flexible Inlet Sleeves & Feed Deck", fn: "Stationary overhead spouts coupled via flexible ribbed inlet socks to the gyrating sifter roof.", x: 56, y: 20 },
  { n: "03", name: "8-Section NovaTec Sieve Stacks", fn: "Insulated compartments holding stacked synthetic sieve frames with wire mesh inlays and side bypass channels.", x: 34, y: 50 },
  { n: "04", name: "Central Vertical Motor & Eccentric Drive", fn: "Rigid central cast drive bay housing the vertical electric motor, shaft and eccentric swing counterweight.", x: 52, y: 48 },
  { n: "05", name: "Nova Sieve Cleaners & Discharge Socks", fn: "Y-shaped three-legged Nova sieve cleaners keeping mesh apertures open above flexible floor discharge socks.", x: 64, y: 82 },
];
ps.instructorTip = "Listen carefully to your plansifter during start-up and production. Any knock or change in gyratory rhythm points to a broken suspension cane, blinded sieve, loose clamping door, or worn Nova cleaner.";

// Horizontal Maize Degerminator (EP-08) interactive 3D technical poster + SAGMA curriculum diagrams
const dg = MACHINES.find((m) => m.code === "SAGMA-DG-110")!;
dg.name = "Maize Degerminator DG-110 (MHXL / MHXK)";
dg.shortSpec = "White Maize | Screw Feed + Spiked Rotor | Strainer Basket";
dg.description = "Removes germ, tip cap and fibrous hull from conditioned white maize by combining high-shear mechanical rubbing inside a perforated steel strainer basket with controlled discharge pressure. Produces clean maize grits for samp and super maize meal production.";
dg.technicalSpecs = {
  "Primary Grain": "Conditioned White Maize (short tempering window)",
  "Degerming Action": "Helical screw feed + spiked horizontal cast-iron rotor",
  "Separation Screen": "Perforated wrap-around strainer basket + impact bars",
  "Discharge Control": "Counterweighted hinged retarding flap + spring adjuster",
  "Drive & Aspiration": "Multi-groove V-belt motor + accessory bran fan",
};
dg.cardImage = "/assets/degerminator-diagrams/buhler-mhxl-card.webp";
dg.image = "/assets/degerminator-diagrams/buhler-mhxl-degermer.png";
dg.posterUrl = "/interactive-poster/degerminator/index.html";
dg.posterTitle = "Maize Degerminator (Buhler MHXL / MHXK)";
dg.avatarId = "thabo";
dg.diagrams = DEGERMINATOR_DIAGRAMS;
dg.hotspots = [
  { n: "01", name: "Inlet Housing & Feed Scroll", fn: "Top maize inlet feeding a heavy bearing-supported helical screw scroll that charges the chamber evenly.", x: 28, y: 30 },
  { n: "02", name: "Fluted / Spiked Degerming Rotor", fn: "Horizontal cast-iron drum studded with hardened spikes and axial ribs stripping germ and bran from kernels.", x: 52, y: 44 },
  { n: "03", name: "Perforated Strainer Basket & Bars", fn: "Wrap-around perforated steel screen with external adjustable impact bars allowing bran and germ fines to exit.", x: 58, y: 58 },
  { n: "04", name: "Discharge Housing & Retarding Flap", fn: "Right-hand cast housing with counterweighted hinged gate regulating chamber pressure and residence time.", x: 76, y: 36 },
  { n: "05", name: "Steel Stand, V-Belt Drive & Hopper", fn: "Rigid structural frame, left-side multi-groove V-belt motor drive, accessory fan and underside bran hopper.", x: 34, y: 74 },
];
dg.instructorTip = "Check strainer basket wear and impact bar clearance before every run, and balance the retarding flap weight so you release the germ cleanly without crushing white maize endosperm.";

// Closed-Circuit Air-Recycling Aspirator (EP-09) interactive 3D technical poster + RGBA studio cutout
const as = MACHINES.find((m) => m.code === "SAGMA-AS-210")!;
as.name = "Air-Recycling Aspirator AS-210 (MVST / CR163)";
as.shortSpec = "Closed-Circuit Air | Light Impurity Extraction | Damper Control";
as.description = "Separates dust, glumes, chaff and shrivelled kernels from wheat and white maize using a calibrated upward air current inside a vertical channel. Recirculates air continuously through an expansion settling chamber and integrated blower to minimise dust emissions and energy loss.";
as.technicalSpecs = {
  "Air Circuit": "Closed-circuit air recycling (MVST / CR163 class)",
  "Separation Principle": "Uniform falling grain curtain vs upward air velocity",
  "Velocity Control": "Calibrated external throttle damper lever & quadrant",
  "Dust Discharge": "Expansion settling chamber + horizontal auger + airlock",
  "Inspection": "Bolted front sight-glass window on rising aspiration leg",
};
as.cardImage = "/assets/aspirator-diagrams/aspirator-card.jpg";
as.image = "/assets/hero-cutouts/aspirator.webp";
as.heroCutout = true;
as.posterUrl = "/interactive-poster/aspirator/index.html";
as.posterTitle = "Air-Recycling Aspirator (Buhler MVST / Cimbria CR163)";
as.avatarId = "nadia";
as.diagrams = ASPIRATOR_DIAGRAMS;
as.hotspots = [
  { n: "01", name: "Feed Hopper & Counterweighted Gate", fn: "Top inlet with balanced retarding gate spreading stock into a thin, even curtain across the channel.", x: 30, y: 20 },
  { n: "02", name: "Rising Aspiration Channel & Sight Glass", fn: "Vertical separation leg with illuminated inspection window showing sound kernels falling past rising chaff.", x: 32, y: 46 },
  { n: "03", name: "Air-Velocity Throttle Damper & Hood", fn: "Curved top hood fitted with an external calibrated quadrant lever setting exact upward air speed.", x: 52, y: 18 },
  { n: "04", name: "Expansion Chamber & Discharge Auger", fn: "Wide settling chamber slowing air so light impurities drop into a bottom auger screw and rotary airlock.", x: 70, y: 50 },
  { n: "05", name: "Recirculating Blower & Clean Outlet", fn: "Integrated centrifugal fan and return duct driving air back beneath the curtain above the clean-grain spout.", x: 48, y: 78 },
];
as.instructorTip = "Inspect the grain curtain through the sight glass every shift. If sound kernels start lifting over the hood, close the throttle damper one notch until only chaff and dust rise.";

// Industrial Hammer Mill (EP-10) interactive 3D technical poster + SAGMA W3 PG44 diagram
const hm = MACHINES.find((m) => m.code === "SAGMA-HM-500")!;
hm.name = "Industrial Hammer Mill HM-500 (Pulverex / Granulex)";
hm.shortSpec = "Free-Swinging Hammers | Quick-Change Screen | White Maize";
hm.description = "Reduces whole white maize kernels, screenings and coarse milling fractions by high-velocity mechanical impact inside a teardrop grinding chamber. Hardened free-swinging hammers shatter incoming stock against serrated breaker plates until particles pass cleanly through the perforated screen.";
hm.technicalSpecs = {
  "OEM Reference Class": "Buhler Granulex / Pulverex 5 (AHBX series)",
  "Grinding Mechanism": "Multi-disc horizontal rotor with free-swinging hammers",
  "Screen & Liners": "270 deg quick-change perforated screen + breaker plates",
  "Drive Arrangement": "Direct-coupled TEFC motor + twin pillow-block bearings",
  "Safety & Prep": "Gravity feed diverter flap + magnetic tramp-iron trap",
};
hm.cardImage = "/assets/hammer-mill-diagrams/single-stage-hammer-grinder.png";
hm.image = "/assets/hammer-mill-diagrams/single-stage-hammer-grinder.png";
hm.posterUrl = "/interactive-poster/hammer-mill/index.html";
hm.posterTitle = "Industrial Hammer Mill (Buhler Pulverex / Granulex)";
hm.avatarId = "caleb";
hm.diagrams = HAMMER_MILL_DIAGRAMS;
hm.hotspots = [
  { n: "01", name: "Gravity Feed Chute & Magnet Trap", fn: "Top inlet chute with reversible diverter flap and permanent magnet trap removing tramp iron before impact.", x: 30, y: 18 },
  { n: "02", name: "Multi-Disc Rotor & Swinging Hammers", fn: "Balanced high-speed rotor discs carrying rows of hardened reversible steel hammers on outer pin rods.", x: 32, y: 48 },
  { n: "03", name: "Perforated Screen & Breaker Plates", fn: "Curved quick-change grinding screen defining particle size below serrated upper impact breaker plates.", x: 38, y: 66 },
  { n: "04", name: "Direct-Coupled Motor & Bearings", fn: "Heavy finned slate-blue drive motor connected through an elastomeric coupling and twin roller bearings.", x: 74, y: 46 },
  { n: "05", name: "Teardrop Housing, Door & Skid Base", fn: "Sealed grinding casing with clamped inspection door, bottom aspirated hopper and anti-vibration skid base.", x: 48, y: 80 },
];
hm.instructorTip = "Clean the magnetic tramp-iron trap on every shift handover and never open the front service door until the rotor has come to a complete stop and the isolator is locked out.";

// Combi Separator / Screen Cleaner (EP-11) interactive 3D technical poster + RGBA studio cutout
const sp = MACHINES.find((m) => m.code === "SAGMA-SP-400")!;
sp.name = "Combi Separator SP-400 (MTRD / DELTA 146)";
sp.shortSpec = "Twin-Deck Screen + Air | Up to 100 t/h DELTA Class | Ball Cleaners";
sp.description = "Performs high-capacity pre-cleaning, fine cleaning and grading of raw wheat and white maize by combining oscillating upper coarse scalping and lower fine sand decks with an integrated discharge-end air aspiration channel.";
sp.technicalSpecs = {
  "OEM Reference Class": "Buhler MTRD / MTKC & Cimbria DELTA 146 (up to 100 t/h)",
  "Screen Decks": "Inclined upper scalping deck + lower fine sand deck",
  "Sieve Cleaning": "Captive bouncing rubber ball-cleaner trays beneath deck",
  "Oscillation Drive": "Twin counter-rotating vibromotors on rubber springs",
  "Integrated Air Leg": "Discharge-end vertical aspiration + top exhaust hood",
};
sp.cardImage = "/assets/combi-separator-diagrams/delta-cleaner-card.jpg";
sp.image = "/assets/hero-cutouts/combi-separator.webp";
sp.heroCutout = true;
sp.posterUrl = "/interactive-poster/combi-separator/index.html";
sp.posterTitle = "Combi Separator (Buhler MTRD / Cimbria DELTA 146)";
sp.avatarId = "nadia";
sp.diagrams = COMBI_SEPARATOR_DIAGRAMS;
sp.hotspots = [
  { n: "01", name: "Inlet Hopper & Shaker Feeder", fn: "Top feed hopper feeding an oscillating shaker feeder that distributes stock across the full screen width.", x: 24, y: 20 },
  { n: "02", name: "Upper Coarse Scalping Deck", fn: "Inclined perforated upper screen carrying straw, cobs and oversize debris off to the coarse reject chute.", x: 46, y: 40 },
  { n: "03", name: "Lower Fine Deck & Ball Cleaners", fn: "Fine-mesh lower screen kept open by bouncing rubber balls separating sand and broken fines underneath.", x: 48, y: 58 },
  { n: "04", name: "Twin Vibromotors & Rubber Springs", fn: "Counter-rotating eccentric motors oscillating the entire sieve shoe smoothly on four corner rubber springs.", x: 56, y: 48 },
  { n: "05", name: "Aspiration Channel & Outlets", fn: "Discharge-end air leg lifting light chaff to the top exhaust manifold above separate clean, coarse and fine spouts.", x: 78, y: 42 },
];
sp.instructorTip = "Check rubber cleaner ball bounce and screen clamping wedges weekly. An uneven feed curtain from the shaker feeder cuts capacity and lets coarse impurities sneak into clean grain.";

// Indented Cylinder Length Grader (EP-12) interactive 3D technical poster + RGBA studio cutout
const ic = MACHINES.find((m) => m.code === "SAGMA-IC-250")!;
ic.name = "Indented Cylinder IC-250 (LADB / HSR)";
ic.shortSpec = "Ø600 mm Drum | Length Grading | 1.0 to 24 mm Grains";
ic.description = "Grades wheat, oats and granular stock precisely by kernel length. Short or round weed seeds and broken kernels lodge inside deep-drawn teardrop pockets in the rotating cylinder wall, are lifted into an internal tilted catch trough, and are augered out separately from sound long grain.";
ic.technicalSpecs = {
  "OEM Reference Class": "Buhler LADB Ultratrieur & Cimbria HSR 1010 / 16010",
  "Separation Basis": "Length and roundness grading (1.0 to 24 mm particles)",
  "Cylinder Shell": "Rotating horizontal drum with deep-drawn teardrop pockets",
  "Internal Rejects": "Eccentric U-shaped catch trough + full-length auger screw",
  "Operator Tuning": "External trough-angle handwheel & degree quadrant scale",
};
ic.cardImage = "/assets/indented-cylinder-diagrams/indented-cylinder-card.jpg";
ic.image = "/assets/hero-cutouts/indented-cylinder.webp";
ic.heroCutout = true;
ic.posterUrl = "/interactive-poster/indented-cylinder/index.html";
ic.posterTitle = "Indented Cylinder (Buhler LADB Ultratrieur / Cimbria HSR)";
ic.avatarId = "nadia";
ic.diagrams = INDENTED_CYLINDER_DIAGRAMS;
ic.hotspots = [
  { n: "01", name: "Inlet Pedestal & Feed Spout", fn: "Left-hand pedestal housing receiving raw grain through a top chute and guiding it into the cylinder belly.", x: 16, y: 34 },
  { n: "02", name: "Rotating Indented Cylinder Shell", fn: "Horizontal drum pressed with deep-drawn teardrop pockets lifting short broken kernels and round seeds upward.", x: 50, y: 42 },
  { n: "03", name: "Internal Catch Trough & Auger", fn: "Tilted U-shaped trough catching lifted rejects and conveying them axially via a rotating spiral auger screw.", x: 52, y: 54 },
  { n: "04", name: "Trough-Angle Handwheel & Quadrant", fn: "External handwheel and calibrated degree scale adjusting the catch-trough lip angle for clean cut-off.", x: 18, y: 54 },
  { n: "05", name: "Drive Motor & Dual Outlets", fn: "Right-hand geared motor turning the cylinder and auger above twin discharge spouts for clean and reject streams.", x: 84, y: 56 },
];
ic.instructorTip = "Adjust the catch-trough handwheel slowly while sampling both spouts. Too high loses round weed seeds into clean wheat; too low carries good whole kernels into the reject auger.";

// Batch 4a Roller Mill Family Variants (EP-13 to EP-17, parameterised $0 variants of RollerMill.jsx)
const ROLLER_MILL_HERO_IMG = "/assets/hero-cutouts/roller-mill.webp";
const ROLLER_MILL_CARD_IMG = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/RollerMill_oqbot3";

const rm410 = MACHINES.find((m) => m.code === "SAGMA-RM-410")!;
rm410.name = "Roller Mill 1st Break RM-410";
rm410.hasCutaway = true;
rm410.shortSpec = "1000 x 250 mm | Coarse Flutes | 2.5:1 Diff. | 0.55 mm Gap";
rm410.description = "First break passage opening tempered wheat kernels gently between coarse spiral-fluted chilled-iron rolls to release large intact bran flakes and coarse semolina with minimal starch damage.";
rm410.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (coarse break flutes)",
  "Flute Specification": "4 to 5 flutes/cm, 1 in 7 (14%) spiral angle",
  "Differential Ratio": "2.5:1 fast-to-slow shearing action",
  "Nominal Nip Gap": "0.55 mm (micrometer dial + feeler gauge check)",
  "Target Release": "Opened wheat halves, intact bran & coarse semolina",
};
rm410.cardImage = ROLLER_MILL_CARD_IMG;
rm410.image = ROLLER_MILL_HERO_IMG;
rm410.heroCutout = true;
rm410.posterUrl = "/interactive-poster/roller-mill-1st-break/index.html";
rm410.posterTitle = "Roller Mill 1st Break (RM-410)";
rm410.avatarId = "caleb";
rm410.diagrams = ROLLER_MILL_DIAGRAMS;
rm410.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Level-sensed feed rolls spreading tempered wheat evenly across the 1000 mm roll width.", x: 26, y: 18 },
  { n: "02", name: "Coarse Fluted 1st Break Rolls (2.5:1)", fn: "Coarse spiral flutes opening the wheat kernel cleanly while keeping bran flakes intact.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.55 mm)", fn: "Handwheel dial and pneumatic disengagement setting the open 1st Break clearance.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Multi-ribbed timing belt maintaining the 2.5:1 fast-to-slow shearing differential.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "V-sloped stainless hopper transferring opened stock to the plansifter pneumatic lift.", x: 56, y: 78 },
];
rm410.instructorTip = "Check parallelism across both ends of 1st Break with feeler gauges at start-up. Going too tight shreds bran early and pushes ash up through the rest of the mill.";

const rm420 = MACHINES.find((m) => m.code === "SAGMA-RM-420")!;
rm420.name = "Roller Mill 2nd Break RM-420";
rm420.hasCutaway = true;
rm420.shortSpec = "1000 x 250 mm | 7 to 10 Flutes/cm | 2.5:1 | 0.32 mm Gap";
rm420.description = "Second break passage processing coarse overtails from 1st Break sifting to release prime coarse and medium semolina from opened wheat bran halves.";
rm420.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (medium break flutes)",
  "Flute Specification": "7 to 10 flutes/cm, 1 in 7 (14%) spiral angle",
  "Differential Ratio": "2.5:1 fast-to-slow shearing action",
  "Nominal Nip Gap": "0.32 mm (prime semolina release)",
  "Target Release": "Prime coarse & medium semolina for purifiers",
};
rm420.cardImage = ROLLER_MILL_CARD_IMG;
rm420.image = ROLLER_MILL_HERO_IMG;
rm420.heroCutout = true;
rm420.posterUrl = "/interactive-poster/roller-mill-2nd-break/index.html";
rm420.posterTitle = "Roller Mill 2nd Break (RM-420)";
rm420.avatarId = "caleb";
rm420.diagrams = ROLLER_MILL_DIAGRAMS;
rm420.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Sight-glass feeder distributing 1st Break sifter overtails across the full roll length.", x: 26, y: 18 },
  { n: "02", name: "Medium Fluted 2nd Break Rolls (2.5:1)", fn: "Medium-density spiral flutes releasing prime semolina cleanly from bran halves.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.32 mm)", fn: "Micrometer handwheels and clamps holding tighter clearance for consistent release.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Positive timing belt driving the 2.5:1 shearing differential under full load.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Sanitary discharge hopper feeding 2nd Break stock and aspirated fines to sifting.", x: 56, y: 78 },
];
rm420.instructorTip = "Balance 1st and 2nd Break release tests every shift. Healthy 2nd Break stock feels granular and bright, not dusty or dark with chopped bran.";

const rm430 = MACHINES.find((m) => m.code === "SAGMA-RM-430")!;
rm430.name = "Roller Mill 3rd Break RM-430";
rm430.hasCutaway = true;
rm430.shortSpec = "1000 x 250 mm | 9 to 11 Flutes/cm | 2.5:1 | 0.16 mm Gap";
rm430.description = "Third break scraping passage lifting residual endosperm cleanly from wheat bran flakes and secondary maize stock using fine spiral flutes and tight parallel gap control.";
rm430.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (fine break flutes)",
  "Flute Specification": "9 to 11 flutes/cm, 1 in 7 (14%) spiral angle",
  "Differential Ratio": "2.5:1 fast-to-slow scraping action",
  "Nominal Nip Gap": "0.16 mm (fine endosperm scraping)",
  "Target Release": "Fine middlings & cleaner broad bran flakes",
};
rm430.cardImage = ROLLER_MILL_CARD_IMG;
rm430.image = ROLLER_MILL_HERO_IMG;
rm430.heroCutout = true;
rm430.posterUrl = "/interactive-poster/roller-mill-3rd-break/index.html";
rm430.posterTitle = "Roller Mill 3rd Break (RM-430)";
rm430.avatarId = "caleb";
rm430.diagrams = ROLLER_MILL_DIAGRAMS;
rm430.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Swing-out feeder metering lighter 2nd Break bran stock uniformly into the nip.", x: 26, y: 18 },
  { n: "02", name: "Fine Fluted 3rd Break Rolls (2.5:1)", fn: "Fine spiral flutes scraping remaining endosperm from bran flakes without shredding.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.16 mm)", fn: "Clock-face dial control maintaining close parallel pressure across both roll ends.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Ribbed timing belt delivering steady 2.5:1 scraping speed with low heat buildup.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Discharge hopper and aspiration pick-up routing scraped stock to the plansifter.", x: 56, y: 78 },
];
rm430.instructorTip = "Watch roll temperature closely on 3rd Break. Uneven nip pressure heats one end of the roll quickly and accelerates flute wear.";

const rm440 = MACHINES.find((m) => m.code === "SAGMA-RM-440")!;
rm440.name = "Roller Mill 4th Break RM-440";
rm440.hasCutaway = true;
rm440.shortSpec = "1000 x 250 mm | 11 to 13 Flutes/cm | 2.5:1 | 0.09 mm Gap";
rm440.description = "Final break cleaning passage using high-density shallow spiral flutes to strip the last adhering endosperm off broad bran flakes prior to the bran finisher.";
rm440.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (very fine break flutes)",
  "Flute Specification": "11 to 13 flutes/cm, shallow spiral cut",
  "Differential Ratio": "2.5:1 fast-to-slow scraping action",
  "Nominal Nip Gap": "0.09 mm (final bran cleaning)",
  "Target Release": "Cleaned bran flakes & low-ash fine dunst",
};
rm440.cardImage = ROLLER_MILL_CARD_IMG;
rm440.image = ROLLER_MILL_HERO_IMG;
rm440.heroCutout = true;
rm440.posterUrl = "/interactive-poster/roller-mill-4th-break/index.html";
rm440.posterTitle = "Roller Mill 4th Break (RM-440)";
rm440.avatarId = "caleb";
rm440.diagrams = ROLLER_MILL_DIAGRAMS;
rm440.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Level-controlled feed rolls spreading flaky final-break bran gently across the nip.", x: 26, y: 18 },
  { n: "02", name: "Very Fine Fluted 4th Break Rolls (2.5:1)", fn: "High-density shallow flutes performing final bran cleaning before the finisher.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.09 mm)", fn: "Micrometer dial setting close clearance without cutting dark bran specks into flour.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Enclosed timing belt sustaining consistent 2.5:1 scraping differential.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Low-ash discharge hopper routing cleaned bran flakes and fine dunst to sifting.", x: 56, y: 78 },
];
rm440.instructorTip = "On 4th Break, stop chasing the last percent of extraction if the stock turns grey. Protect flour colour and leave final dusting to the bran finisher.";

const rm450 = MACHINES.find((m) => m.code === "SAGMA-RM-450")!;
rm450.name = "Reduction Mill C1 RM-450";
rm450.hasCutaway = true;
rm450.shortSpec = "1000 x 250 mm | Smooth Matte Rolls | 1.25:1 | 0.06 mm Gap";
rm450.description = "Primary reduction passage grinding clean purified wheat semolina and maize grits between frosted matte smooth chilled-iron rolls at a gentle 1.25:1 speed differential to produce bright patent flour.";
rm450.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (smooth chilled iron)",
  "Surface Finish": "Frosted matte-blasted smooth finish (zero flutes)",
  "Differential Ratio": "1.25:1 fast-to-slow gentle compression",
  "Nominal Nip Gap": "0.06 mm (controlled starch damage)",
  "Target Release": "Prime patent flour & soft breakable flakes",
};
rm450.cardImage = ROLLER_MILL_CARD_IMG;
rm450.image = ROLLER_MILL_HERO_IMG;
rm450.heroCutout = true;
rm450.posterUrl = "/interactive-poster/reduction-mill-c1/index.html";
rm450.posterTitle = "Reduction Mill C1 (RM-450)";
rm450.avatarId = "caleb";
rm450.diagrams = ROLLER_MILL_DIAGRAMS;
rm450.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Level-sensed feed rolls presenting pure semolina uniformly into the smooth nip.", x: 26, y: 18 },
  { n: "02", name: "Smooth Matte Reduction Rolls (1.25:1)", fn: "Frosted matte chilled-iron rolls compressing pure semolina into bright fine flour.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.06 mm)", fn: "Fine pressure handwheels controlling starch damage and soft flake formation.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Timing belt and matched pulleys setting the gentle 1.25:1 reduction differential.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Full-width roll scrapers clearing pressed flakes above the stainless discharge hopper.", x: 56, y: 78 },
];
rm450.instructorTip = "Rub C1 stock lightly between thumb and forefinger. You want silky flour and crisp breakable flakes, not hard glassy discs that overload the detacher.";

// Batch 4b Roller Mill Family Variants (EP-18 to EP-22, parameterised $0 variants of RollerMill.jsx)
const rm460 = MACHINES.find((m) => m.code === "SAGMA-RM-460")!;
rm460.name = "Reduction Mill C2 RM-460";
rm460.hasCutaway = true;
rm460.shortSpec = "1000 x 250 mm | Smooth Matte Rolls | 1.25:1 | 0.05 mm Gap";
rm460.description = "Secondary reduction passage grinding purified wheat middlings and C1 overtails between smooth frosted matte chilled-iron rolls at 1.25:1 differential for high-quality patent and bakers flour.";
rm460.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (smooth chilled iron)",
  "Surface Finish": "Frosted matte-blasted smooth finish (zero flutes)",
  "Differential Ratio": "1.25:1 fast-to-slow gentle compression",
  "Nominal Nip Gap": "0.05 mm (fine middlings reduction)",
  "Target Release": "Secondary patent & bakers flour",
};
rm460.cardImage = ROLLER_MILL_CARD_IMG;
rm460.image = ROLLER_MILL_HERO_IMG;
rm460.heroCutout = true;
rm460.posterUrl = "/interactive-poster/reduction-mill-c2/index.html";
rm460.posterTitle = "Reduction Mill C2 (RM-460)";
rm460.avatarId = "caleb";
rm460.diagrams = ROLLER_MILL_DIAGRAMS;
rm460.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Level-sensed feed rolls metering C1 middlings evenly across the smooth matte rolls.", x: 26, y: 18 },
  { n: "02", name: "Smooth Matte Reduction Rolls (1.25:1)", fn: "Frosted matte smooth rolls reducing secondary middlings cleanly with minimal heat.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.05 mm)", fn: "Precision dial handwheel setting fine C2 clearance for balanced starch damage.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Positive timing belt maintaining the gentle 1.25:1 speed differential.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Roll scrapers clearing pressed flakes into the aspirated hopper ahead of detaching.", x: 56, y: 78 },
];
rm460.instructorTip = "Keep C2 rolls running cool by checking roll exhaust air flow. Tighter gaps only work cleanly when the scraper blades sit evenly across the full roll length.";

const rm470 = MACHINES.find((m) => m.code === "SAGMA-RM-470")!;
rm470.name = "Reduction Mill C3 RM-470";
rm470.hasCutaway = true;
rm470.shortSpec = "1000 x 250 mm | Smooth Matte Rolls | 1.25:1 | 0.04 mm Gap";
rm470.description = "Tail-end reduction passage extracting remaining fine flour from secondary middlings between close-set frosted matte smooth rolls at a gentle 1.25:1 differential.";
rm470.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (smooth chilled iron)",
  "Surface Finish": "Frosted matte-blasted smooth finish (zero flutes)",
  "Differential Ratio": "1.25:1 fast-to-slow gentle compression",
  "Nominal Nip Gap": "0.04 mm (tail-end extraction)",
  "Target Release": "Tail-end flour & clean pollard / offal",
};
rm470.cardImage = ROLLER_MILL_CARD_IMG;
rm470.image = ROLLER_MILL_HERO_IMG;
rm470.heroCutout = true;
rm470.posterUrl = "/interactive-poster/reduction-mill-c3/index.html";
rm470.posterTitle = "Reduction Mill C3 (RM-470)";
rm470.avatarId = "caleb";
rm470.diagrams = ROLLER_MILL_DIAGRAMS;
rm470.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Precision feed rolls spreading fine tail-end middlings uniformly into the nip.", x: 26, y: 18 },
  { n: "02", name: "Smooth Matte Reduction Rolls (1.25:1)", fn: "Matte chilled-iron smooth rolls recovering remaining fine flour from tail streams.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.04 mm)", fn: "Close micrometer dial setting balanced carefully against heat and bran flaking.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Timing-belt drive holding quiet, steady 1.25:1 compression across both pairs.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Full-width scrapers discharging pressed tail-end flakes into the aspirated hopper.", x: 56, y: 78 },
];
rm470.instructorTip = "Check C3 for hard glossy flakes after every gap adjustment. Excessive nip pressure spikes power draw, raises temperature and hurts starch quality.";

const rm480 = MACHINES.find((m) => m.code === "SAGMA-RM-480")!;
rm480.name = "Sizing Roll RM-480";
rm480.hasCutaway = true;
rm480.shortSpec = "1000 x 250 mm | 10 to 12 Flutes/cm | 1.5:1 | 0.14 mm Gap";
rm480.description = "Sizing passage gently opening large composite semolina particles with attached bran specks between fine-fluted rolls at a mild 1.5:1 differential so pure endosperm separates cleanly on the purifier.";
rm480.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (fine sizing flutes)",
  "Flute Specification": "10 to 12 flutes/cm, mild spiral cut",
  "Differential Ratio": "1.5:1 fast-to-slow gentle release",
  "Nominal Nip Gap": "0.14 mm (speck liberation)",
  "Target Release": "Clean graded semolina & flattened bran specks",
};
rm480.cardImage = ROLLER_MILL_CARD_IMG;
rm480.image = ROLLER_MILL_HERO_IMG;
rm480.heroCutout = true;
rm480.posterUrl = "/interactive-poster/sizing-roll/index.html";
rm480.posterTitle = "Sizing Roll (RM-480)";
rm480.avatarId = "caleb";
rm480.diagrams = ROLLER_MILL_DIAGRAMS;
rm480.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Level-sensed feed module laying coarse semolina with bran specks evenly into the nip.", x: 26, y: 18 },
  { n: "02", name: "Fine Fluted Sizing Rolls (1.5:1)", fn: "Fine spiral flutes releasing attached bran specks without pulverising the endosperm.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.14 mm)", fn: "Micrometer dial keeping light controlled pressure so bran flattens for sifting.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Ribbed timing belt sustaining the mild 1.5:1 fast-to-slow sizing differential.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Adjustable scrapers and V-sloped hopper routing freed semolina back to purification.", x: 56, y: 78 },
];
rm480.instructorTip = "On sizing rolls, aim to flatten the bran speck and free the bright semolina chunk cleanly. Over-grinding turns sizing into a dusty break pass.";

const md200 = MACHINES.find((m) => m.code === "SAGMA-MD-200")!;
md200.name = "Maize Break Mill MD-200";
md200.hasCutaway = true;
md200.shortSpec = "White Maize | Coarse 3 to 4 Flutes/cm | 2.5:1 | 0.65 mm";
md200.description = "Primary white maize break roller mill shearing degermed white maize kernels into samp, large low-fat grits and hominy feed using deep coarse spiral flutes and high-torque 2.5:1 differential action.";
md200.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (coarse maize break flutes)",
  "Flute Specification": "3 to 4 flutes/cm, 1 in 7 (14%) spiral angle",
  "Differential Ratio": "2.5:1 fast-to-slow shearing action",
  "Nominal Nip Gap": "0.65 mm (degermed white maize break)",
  "Target Release": "Samp, large bright grits & low-fat stock",
};
md200.cardImage = ROLLER_MILL_CARD_IMG;
md200.image = ROLLER_MILL_HERO_IMG;
md200.heroCutout = true;
md200.posterUrl = "/interactive-poster/maize-break-mill/index.html";
md200.posterTitle = "Maize Break Mill (MD-200)";
md200.avatarId = "caleb";
md200.diagrams = ROLLER_MILL_DIAGRAMS;
md200.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Fluted feed rolls delivering degermed white maize kernels uniformly into the break nip.", x: 26, y: 18 },
  { n: "02", name: "Coarse Fluted Maize Break Rolls (2.5:1)", fn: "Deep coarse spiral flutes shearing white maize into samp and large low-fat grits.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.65 mm)", fn: "Open break-gap setting preserving bright grits while detaching residual hull pieces.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Heavy timing belt carrying torque across the 2.5:1 differential maize break rolls.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "Stainless discharge hopper sending broken white maize grits and light hulls to sifting.", x: 56, y: 78 },
];
md200.instructorTip = "Verify degermed white maize moisture before 1st Maize Break. Dry brittle kernels shatter into fines and depress your bright grits yield.";

const md220 = MACHINES.find((m) => m.code === "SAGMA-MD-220")!;
md220.name = "Maize Reduction Mill MD-220";
md220.hasCutaway = true;
md220.shortSpec = "White Maize | 7 to 9 Flutes/cm | 2.0:1 | 0.18 mm Gap";
md220.description = "Secondary white maize reduction mill grinding purified white maize grits into bright super and special maize meal between medium-fluted chilled-iron rolls running at a 2.0:1 speed differential.";
md220.technicalSpecs = {
  "Roll Pack": "4 rolls, 1000 x 250 mm class (medium maize flutes)",
  "Flute Specification": "7 to 9 flutes/cm, 1 in 7 (14%) spiral angle",
  "Differential Ratio": "2.0:1 fast-to-slow maize reduction",
  "Nominal Nip Gap": "0.18 mm (super maize meal granulation)",
  "Target Release": "Bright white super & special maize meal",
};
md220.cardImage = ROLLER_MILL_CARD_IMG;
md220.image = ROLLER_MILL_HERO_IMG;
md220.heroCutout = true;
md220.posterUrl = "/interactive-poster/maize-reduction-mill/index.html";
md220.posterTitle = "Maize Reduction Mill (MD-220)";
md220.avatarId = "caleb";
md220.diagrams = ROLLER_MILL_DIAGRAMS;
md220.hotspots = [
  { n: "01", name: "Glass Inlet & Swing-Out Feed Module", fn: "Uniform feed curtain supplying purified white maize grits to the reduction rolls.", x: 26, y: 18 },
  { n: "02", name: "Medium Fluted Maize Reduction Rolls (2.0:1)", fn: "Medium spiral flutes grinding white maize grits cleanly into bright super maize meal.", x: 52, y: 48 },
  { n: "03", name: "Micrometer Nip Gap (0.18 mm)", fn: "Dial-controlled clearance balancing meal granulation against power draw and heat.", x: 18, y: 52 },
  { n: "04", name: "Toothed Timing-Belt Differential Drive", fn: "Multi-ribbed timing belt sustaining the 2.0:1 differential for maize meal texture.", x: 84, y: 46 },
  { n: "05", name: "Scrapers, Hopper & Aspiration Duct", fn: "V-sloped hopper with exhaust pick-up moving warm super maize meal to sifting.", x: 56, y: 78 },
];
md220.instructorTip = "Sample MD-220 meal on your hand sieve every two hours to confirm granulation matches super maize meal specs without overheating the flutes.";

// Batch 5: Plansifter & Purifier Variants (EP-23 to EP-25, $0) + Intensive Dampener (EP-26) + Optical Sorter (EP-27)
const ps620 = MACHINES.find((m) => m.code === "SAGMA-PS-620")!;
ps620.name = "Plansifter 6-Section PS-620";
ps620.hasCutaway = true;
ps620.shortSpec = "6 Sections | 28 Frames | 51 to 63 m² | 5.5 to 7.5 kW";
ps620.description = "Six-section square plansifter classifying wheat break and reduction stocks into flour, semolina, middlings and bran using horizontal gyratory motion across three compartments per side of the central drive bay.";
ps620.technicalSpecs = {
  "Sections & Sieves": "6 compartments (3 front + 3 rear), 28 frames class",
  "Net Sifting Area": "51 to 63 m² (MPAJ / MPAV-6 class)",
  "Gyratory Drive": "5.5 to 7.5 kW vertical motor + swing counterweight",
  "Suspension & Hygiene": "4 corner fibreglass cane clusters + Nova Y-cleaners",
  "Flow Role": "Medium-capacity wheat break & reduction sifting",
};
ps620.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Plansifter_wbpfix";
ps620.image = "/assets/hero-cutouts/plansifter.webp";
ps620.heroCutout = true;
ps620.posterUrl = "/interactive-poster/plansifter-6-section/index.html";
ps620.posterTitle = "6-Section Square Plansifter (PS-620)";
ps620.avatarId = "nadia";
ps620.diagrams = PLANSIFTER_DIAGRAMS;
ps620.hotspots = [
  { n: "01", name: "Overhead Hanger Beams & Fibreglass Canes", fn: "Four corner cane clusters suspending the gyrating 6-section cabinet from steel beams.", x: 22, y: 18 },
  { n: "02", name: "Flexible Inlet Sleeves & Feed Deck", fn: "Six overhead feed spouts joined by flexible ribbed inlet socks to the gyrating roof.", x: 56, y: 20 },
  { n: "03", name: "6-Section NovaTec Sieve Stacks", fn: "Six insulated compartments stacked with synthetic sieve frames and bypass channels.", x: 34, y: 50 },
  { n: "04", name: "Central Vertical Motor & Eccentric Drive", fn: "Cast centre drive bay housing the vertical motor, shaft and eccentric counterweight.", x: 52, y: 48 },
  { n: "05", name: "Nova Sieve Cleaners & Discharge Socks", fn: "Y-shaped Nova sieve cleaners preventing blinding above flexible floor discharge socks.", x: 64, y: 82 },
];
ps620.instructorTip = "Balance feed load evenly across all six compartments so the counterweight keeps a smooth circular throw without knocking the suspension canes.";

const ps420 = MACHINES.find((m) => m.code === "SAGMA-PS-420")!;
ps420.name = "Plansifter 4-Section PS-420";
ps420.hasCutaway = true;
ps420.shortSpec = "4 Sections | White Maize Line | 34 to 42 m² | 4.0 to 5.5 kW";
ps420.description = "Compact four-section square plansifter tailored for white maize lines, separating ground stock into bright super maize meal, special meal, grits, samp fines and bran fractions.";
ps420.technicalSpecs = {
  "Sections & Sieves": "4 compartments (2 front + 2 rear), compact square",
  "Net Sifting Area": "34 to 42 m² (MPAJ / MPAV-4 class)",
  "Gyratory Drive": "4.0 to 5.5 kW vertical motor + swing counterweight",
  "Suspension & Hygiene": "4 corner fibreglass cane clusters + Nova Y-cleaners",
  "Flow Role": "Dedicated white maize meal grading sifter",
};
ps420.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Plansifter_wbpfix";
ps420.image = "/assets/hero-cutouts/plansifter.webp";
ps420.heroCutout = true;
ps420.posterUrl = "/interactive-poster/plansifter-4-section/index.html";
ps420.posterTitle = "4-Section Square Plansifter (PS-420)";
ps420.avatarId = "nadia";
ps420.diagrams = PLANSIFTER_DIAGRAMS;
ps420.hotspots = [
  { n: "01", name: "Overhead Hanger Beams & Fibreglass Canes", fn: "Flexible fibreglass cane clusters suspending the compact 4-section maize cabinet.", x: 22, y: 18 },
  { n: "02", name: "Flexible Inlet Sleeves & Feed Deck", fn: "Overhead white maize spouts coupled via flexible inlet socks to the gyrating roof.", x: 56, y: 20 },
  { n: "03", name: "4-Section NovaTec Sieve Stacks", fn: "Four compartments grading white maize meal, grits, samp fines and bran fractions.", x: 34, y: 50 },
  { n: "04", name: "Central Vertical Motor & Eccentric Drive", fn: "Rigid centre bay holding the vertical motor, shaft and eccentric counterweight.", x: 52, y: 48 },
  { n: "05", name: "Nova Sieve Cleaners & Discharge Socks", fn: "Y-shaped Nova sieve cleaners keeping maize meal meshes open above discharge socks.", x: 64, y: 82 },
];
ps420.instructorTip = "Inspect white maize meal tailing sieves for condensation buildup after warm reduction passes, and replace worn Nova cleaner pads promptly.";

const pf205 = MACHINES.find((m) => m.code === "SAGMA-PF-205")!;
pf205.name = "Purifier Twin Deck PF-205";
pf205.hasCutaway = true;
pf205.shortSpec = "Twin Deck | 2 Oscillating Sieves | 16 Air Gates | Wheat";
pf205.description = "Two-deck semolina purifier separating loose bran and beeswing from pure wheat semolina using two stacked oscillating sieve decks combined with controlled upward aspiration air (SAGMA W4 Diagram 59).";
pf205.technicalSpecs = {
  "Deck Configuration": "2 stacked oscillating sieve decks (twin-deck class)",
  "Drive & Stroke": "2 x 0.18 kW vibromotors at 590 rpm, 7 deg, 0 to 9 mm",
  "Aspiration Control": "16 compartment air gates + main exhaust throttle",
  "Curriculum Reference": "SAGMA Wheat 4 Diagram 59 (Two-Deck Purifier)",
  "Grain Type": "Wheat Semolina Purification",
};
pf205.cardImage = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto/Hero_Img_gu3i67";
pf205.image = "/assets/hero-cutouts/purifier.webp";
pf205.heroCutout = true;
pf205.posterUrl = "/interactive-poster/purifier-twin-deck/index.html";
pf205.posterTitle = "Purifier Twin Deck (PF-205)";
pf205.avatarId = "nadia";
pf205.diagrams = PURIFIER_DIAGRAMS;
pf205.hotspots = [
  { n: "01", name: "Product Inlet & Feed Gate", fn: "Head-end inlet chute and spreader plate laying an even curtain across the upper deck.", x: 24, y: 24 },
  { n: "02", name: "Air Hood & 16 Aspiration Gates", fn: "Streamlined hood with 16 compartment air valves balancing upward air velocity.", x: 56, y: 22 },
  { n: "03", name: "Twin Oscillating Sieve Decks", fn: "Two stacked sieve decks grading wheat semolina by purity with brush cleaners.", x: 52, y: 52 },
  { n: "04", name: "7-Degree Twin Vibromotors & Springs", fn: "Counter-rotating vibromotors oscillating the twin-deck box on four hollow rubber springs.", x: 25, y: 70 },
  { n: "05", name: "Throughs Hopper & Overtails Box", fn: "Reciprocating throughs channel for clean semolina and tail-end overtails box.", x: 78, y: 74 },
];
pf205.instructorTip = "On a twin-deck purifier, keep the upper deck lightly loaded so upward air fluidises the bed cleanly and lifts beeswing without starving the lower grading deck.";

const dm140 = MACHINES.find((m) => m.code === "SAGMA-DM-140")!;
dm140.name = "Intensive Dampener DM-140 (MOZL)";
dm140.hasCutaway = true;
dm140.shortSpec = "Turbolizer MOZL | +/-0.2% H2O | High-Speed Paddle Rotor";
dm140.description = "Applies precise metered conditioning water to wheat and white maize inside a high-speed horizontal cylindrical paddle mixer so kernels absorb moisture uniformly before tempering rest.";
dm140.technicalSpecs = {
  "OEM Reference Class": "Buhler Turbolizer MOZL (Wheat 3 PG39)",
  "Moisture Accuracy": "+/-0.2% H2O with metered water dosing manifold",
  "Mixing Trough": "1560 x 440 mm brushed stainless cylindrical barrel",
  "Rotor Design": "Helical infeed scroll + 24 pitched mixing paddles",
  "Dosing Controls": "Vertical rotameter, solenoid valve & brass nozzles",
};
dm140.cardImage = "/assets/intensive-dampener-diagrams/buhler-intensive-damper-card.jpg";
dm140.image = "/assets/intensive-dampener-diagrams/buhler-intensive-damper.png";
dm140.posterUrl = "/interactive-poster/intensive-dampener/index.html";
dm140.posterTitle = "Intensive Dampener (Buhler MOZL)";
dm140.avatarId = "thabo";
dm140.diagrams = INTENSIVE_DAMPENER_DIAGRAMS;
dm140.hotspots = [
  { n: "01", name: "Gravity Inlet & Water Dosing Manifold", fn: "Top-left chute with rotameter sight glass, solenoid valve and brass injection nozzles.", x: 26, y: 24 },
  { n: "02", name: "Stainless Cylindrical Mixing Trough", fn: "Sealed 1.56 m horizontal stainless barrel with removable front-upper inspection shell.", x: 48, y: 42 },
  { n: "03", name: "High-Speed Paddle & Flight Rotor", fn: "Heavy twin-bearing shaft with helical infeed scroll and pitched mixing paddles.", x: 48, y: 56 },
  { n: "04", name: "Finned V-Belt Drive Motor & Guard", fn: "Slate-blue TEFC motor on tensioning slide base driving enclosed multi-groove V-belts.", x: 78, y: 48 },
  { n: "05", name: "Structural Stand & Grain Outlet", fn: "Bolted steel pedestal stand and bottom-right flanged conditioned-grain chute.", x: 64, y: 76 },
];
dm140.instructorTip = "Flush the brass water nozzles and check rotameter flow linearity weekly. For white maize, keep conditioning rest short so moisture softens the hull without toughening the germ.";

const os500 = MACHINES.find((m) => m.code === "SAGMA-OS-500")!;
os500.name = "Optical Sorter OS-500 (SORTEX / SEA.IQ+)";
os500.hasCutaway = true;
os500.shortSpec = "RGB + SWIR | 4 Chutes | Air-Ejector Defect Rejection";
os500.description = "Inspects every falling wheat and white maize kernel across four inclined gravity chutes using dual-sided RGB and SWIR cameras, firing high-speed compressed-air jets to eject discoloured and mycotoxin-suspect defects.";
os500.technicalSpecs = {
  "OEM Reference Class": "Buhler SORTEX A / Cimbria SEA.IQ PLUS",
  "Sorting Chutes": "4 inclined grooved stainless chutes (monolayer feed)",
  "Optical Sensing": "Dual-sided RGB + multi-frequency SWIR line-scan",
  "Rejection Mechanism": "High-speed pneumatic air-ejector bank + splitter",
  "Safety Impact": "Ejects discoloured, broken & mycotoxin-suspect grain",
};
os500.cardImage = "/assets/optical-sorter-diagrams/optical-sorter-card.jpg";
os500.image = "/assets/hero-cutouts/optical-sorter.webp";
os500.heroCutout = true;
os500.posterUrl = "/interactive-poster/optical-sorter/index.html";
os500.posterTitle = "Optical Sorter (SORTEX A / SEA.IQ PLUS)";
os500.avatarId = "nadia";
os500.diagrams = OPTICAL_SORTER_DIAGRAMS;
os500.hotspots = [
  { n: "01", name: "Top Feed Hoppers & 4 Vibratory Feeders", fn: "Four upper product hoppers and oscillating feeder trays spreading an even monolayer.", x: 46, y: 18 },
  { n: "02", name: "Four Inclined Gravity Sorting Chutes", fn: "Steep grooved stainless chutes accelerating kernels cleanly into the free-fall scan zone.", x: 44, y: 38 },
  { n: "03", name: "Dual-Sided RGB + NIR Inspection Box", fn: "LED lighting bars and line-scan cameras checking colour and mycotoxin defects.", x: 56, y: 50 },
  { n: "04", name: "Pneumatic Air-Ejector Bank & Splitter", fn: "Solenoid air jets kicking defective kernels cleanly over the accept/reject splitter.", x: 60, y: 66 },
  { n: "05", name: "HMI Console, Cabinet & Dual Outlets", fn: "Touchscreen operator console and separate front Accept / rear Reject discharge hoppers.", x: 76, y: 58 },
];
os500.instructorTip = "Keep the optical viewing glass spotless and inspect reject stream samples every shift. Too many good kernels in rejects means ejector timing or air pressure needs tuning.";

// Batch 6: Intake and Cleaning Core Heroes (EP-28 to EP-32)
const sc160 = MACHINES.find((m) => m.code === "SAGMA-SC-160")!;
sc160.name = "Drum Pre-cleaner SC-160 (LAKA / DS1250)";
sc160.hasCutaway = true;
sc160.shortSpec = "Rotary Drum | 120 t/h | Coarse Scalping + Aspiration";
sc160.description = "Heavy-duty rotary perforated drum pre-cleaner removing large impurities such as white maize cobs, straw, strings and stones at mill intake while horizontal cross-flow aspiration lifts fine dust and chaff.";
sc160.technicalSpecs = {
  "OEM Reference Class": "Buhler LAKA / Cimbria Drum Scalper DS1250",
  "Nominal Capacity": "Up to 120 t/h intake pre-cleaning",
  "Drum Mechanism": "Inclined rotating perforated steel screen drum",
  "Aspiration System": "Cross-flow lower air channel & dust exhaust hood",
  "Discharge Streams": "Clean grain / coarse overtails / aspiration air",
};
sc160.cardImage = "/assets/drum-pre-cleaner-diagrams/drum-pre-cleaner-card.jpg";
sc160.image = "/assets/hero-cutouts/drum-pre-cleaner.webp";
sc160.heroCutout = true;
sc160.posterUrl = "/interactive-poster/drum-pre-cleaner/index.html";
sc160.posterTitle = "Drum Pre-cleaner (LAKA / DS1250)";
sc160.avatarId = "thabo";
sc160.diagrams = DRUM_PRE_CLEANER_DIAGRAMS;
sc160.hotspots = [
  { n: "01", name: "Top Feed Inlet & Automatic Flow Gate", fn: "Weighted regulator flap spreading incoming bulk grain evenly into the drum head.", x: 30, y: 20 },
  { n: "02", name: "Rotating Perforated Scalping Drum", fn: "Inclined perforated cylinder passing clean grain while tumbling cobs and straw forward.", x: 48, y: 46 },
  { n: "03", name: "Lower Aspiration Air Channel & Dust Exhaust", fn: "Cross-flow air plenum lifting dust and light chaff from the falling grain curtain.", x: 56, y: 34 },
  { n: "04", name: "Geared Drum Drive Motor & Support Rollers", fn: "Slate-blue TEFC gearmotor and trunnion rollers riding on machined drum tyres.", x: 76, y: 50 },
  { n: "05", name: "Steel Housing, Cutaway Doors & Hoppers", fn: "Bolted steel enclosure with clean-grain bottom hopper and coarse reject chute.", x: 56, y: 78 },
];
sc160.instructorTip = "Inspect the perforated drum sleeve daily for wedged cobs or twine wrapping around the internal flights. Over-feeding the drum pushes good white maize into the coarse reject chute.";

const sr180 = MACHINES.find((m) => m.code === "SAGMA-SR-180")!;
sr180.name = "Scourer SR-180 (MHXS / CB-181)";
sr180.hasCutaway = true;
sr180.shortSpec = "Beater Rotor | 10 t/h | Surface Cleaning & Spore Removal";
sr180.description = "Horizontal grain scourer using a high-speed rotor fitted with angled beater bars inside a slotted cylindrical screen jacket to scrub adhering dirt, bran flakes and fungal spores from wheat and white maize surfaces.";
sr180.technicalSpecs = {
  "OEM Reference Class": "Buhler MHXS / Cimbria Brush Machine CB-181",
  "Nominal Capacity": "Up to 10 t/h cleaning line",
  "Rotor Assembly": "6 axial rows of angled cast-steel beater bars",
  "Screen Jacket": "Slotted perforated steel cylindrical mantle",
  "Dust Extraction": "Bottom screenings hopper + top aspiration spigot",
};
sr180.cardImage = "/assets/scourer-diagrams/scourer-card.jpg";
sr180.image = "/assets/hero-cutouts/scourer.webp";
sr180.heroCutout = true;
sr180.posterUrl = "/interactive-poster/scourer/index.html";
sr180.posterTitle = "Horizontal Scourer (MHXS / CB-181)";
sr180.avatarId = "thabo";
sr180.diagrams = SCOURER_DIAGRAMS;
sr180.hotspots = [
  { n: "01", name: "Tangential Grain Inlet & Flow Regulator", fn: "Flanged inlet hopper and slide damper directing grain tangentially into the cylinder.", x: 24, y: 22 },
  { n: "02", name: "Horizontal Beater Rotor & Abrasive Paddles", fn: "Spinning central shaft with six axial beater rows scouring kernel surfaces.", x: 46, y: 48 },
  { n: "03", name: "Perforated Scouring Screen Jacket", fn: "Slotted cylindrical screen passing loosened dirt, bran and fungal spores outward.", x: 56, y: 38 },
  { n: "04", name: "Slate-Blue Main Drive Motor & V-Belt Guard", fn: "End-mounted TEFC motor on slide rails turning enclosed multi-groove V-belts.", x: 78, y: 54 },
  { n: "05", name: "Aspiration Outlet, Screenings Hopper & Frame", fn: "Pedestal frame with bottom screenings hopper, clean outlet and exhaust spigot.", x: 52, y: 78 },
];
sr180.instructorTip = "Watch for excessive broken kernels in the scoured sample. If breakage climbs, check beater-bar tip clearance to the screen jacket and verify V-belt tension.";

const ms120 = MACHINES.find((m) => m.code === "SAGMA-MS-120")!;
ms120.name = "Magnetic Separator MS-120 (MMUN / MMUA)";
ms120.hasCutaway = true;
ms120.shortSpec = "Rare-Earth Drum | 40 t/h | Self-Cleaning Tramp-Iron Removal";
ms120.description = "Self-cleaning rare-earth drum magnetic separator removing ferrous tramp iron such as bolts, nuts, washers and wire snippets from flowing grain to protect roller mills and prevent dust-ignition sparks.";
ms120.technicalSpecs = {
  "OEM Reference Class": "Buhler MMUN / MMUA Rare-Earth Drum",
  "Nominal Capacity": "Up to 40 t/h cleaning line",
  "Magnet Core": "Stationary 180 deg neodymium pole arc",
  "Drum Shell": "Non-magnetic rotating stainless sleeve with wiper ribs",
  "Safety Role": "Protects mill rolls & prevents spark ignition",
};
ms120.cardImage = "/assets/magnetic-separator-diagrams/w3-drum-magnet.png";
ms120.image = "/assets/magnetic-separator-diagrams/w3-drum-magnet.png";
ms120.posterUrl = "/interactive-poster/magnetic-separator/index.html";
ms120.posterTitle = "Magnetic Separator (MMUN / MMUA)";
ms120.avatarId = "thabo";
ms120.diagrams = MAGNETIC_SEPARATOR_DIAGRAMS;
ms120.hotspots = [
  { n: "01", name: "Top Gravity Feed Chute & Distribution Baffle", fn: "Spreads incoming grain into a thin, even curtain onto the rotating drum crown.", x: 50, y: 18 },
  { n: "02", name: "Rotating Drum Shell & Fixed Magnetic Core", fn: "Stainless shell with wiper ribs sweeping across a stationary rare-earth magnet arc.", x: 54, y: 44 },
  { n: "03", name: "Flow-Splitting Tongue & Dual Discharge Chutes", fn: "Adjustable divider separating clean grain from ferrous tramp iron carried past release.", x: 60, y: 66 },
  { n: "04", name: "Geared Drum Drive Motor & Inspection Housing", fn: "Side-mounted slate-blue gearmotor and bolted cutaway inspection enclosure.", x: 74, y: 46 },
  { n: "05", name: "Tramp-Iron Collection Drawer & Pedestal Frame", fn: "Pull-out ferrous scrap drawer capturing bolts, nuts and wire fragments safely.", x: 38, y: 80 },
];
ms120.instructorTip = "Log and inspect the tramp-iron drawer every shift. Sudden spikes in ferrous fragments point to a loose bolt or wearing screen upstream that needs immediate maintenance.";

const ip100 = MACHINES.find((m) => m.code === "SAGMA-IP-100")!;
ip100.name = "Intake Pit Grid IP-100 (MAYK / Exhaust Pit)";
ip100.hasCutaway = true;
ip100.shortSpec = "60 t/h | Drive-Over Grate | Dust Baffles + Exhaust Hood";
ip100.description = "Drive-over bulk grain receiving pit fitted with small-aperture I-beam bar grating, self-closing dust-control baffle flaps, rear aspiration exhaust hood and a bottom slide-gate chain-conveyor boot.";
ip100.technicalSpecs = {
  "OEM Reference Class": "Buhler MAYK / Cimbria Intake Exhaust Pit",
  "Nominal Capacity": "60 t/h road and rail receiving",
  "Grating Deck": "Heavy drive-over I-beam steel bar grid",
  "Dust Control": "Self-closing baffle flaps + rear suction plenum",
  "Discharge Unit": "Handwheel slide gate + chain conveyor boot",
};
ip100.cardImage = "/assets/intake-pit-grid-diagrams/cimbria-intake-hero.jpg";
ip100.image = "/assets/intake-pit-grid-diagrams/cimbria-intake-hero.jpg";
ip100.posterUrl = "/interactive-poster/intake-pit-grid/index.html";
ip100.posterTitle = "Intake Pit Grid & Exhaust (MAYK)";
ip100.avatarId = "thabo";
ip100.diagrams = INTAKE_PIT_GRID_DIAGRAMS;
ip100.hotspots = [
  { n: "01", name: "Heavy-Duty Drive-Over Steel Grating Deck", fn: "Load-bearing bar grid stopping stones, bags and cobs while passing bulk grain.", x: 64, y: 40 },
  { n: "02", name: "Self-Closing Dust-Control Baffle Flaps", fn: "Counterweighted stainless flaps opening under grain load and sealing dust when idle.", x: 40, y: 48 },
  { n: "03", name: "Overhead Aspiration Hood & Exhaust Ductwork", fn: "Rear slotted suction hood capturing airborne grain dust across the tipping zone.", x: 64, y: 24 },
  { n: "04", name: "Tapered Steel Receiving Pit Hopper", fn: "Braced pyramidal steel hopper funnelling grain down to the discharge gate.", x: 30, y: 66 },
  { n: "05", name: "Bottom Discharge Slide Gate & Conveyor Boot", fn: "Handwheel slide gate feeding the horizontal intake chain-conveyor trough.", x: 58, y: 84 },
];
ip100.instructorTip = "Confirm the pit exhaust fan is running before every truck tip, and clear trapped straw or bags from the grating promptly so grain never bridges above the baffle flaps.";

const dc320 = MACHINES.find((m) => m.code === "SAGMA-DC-320")!;
dc320.name = "Dust Cyclone DC-320 (MVRT / Dia 11)";
dc320.hasCutaway = true;
dc320.shortSpec = "Centrifugal Vortex | Rotary Airlock | Aspiration Line";
dc320.description = "High-efficiency industrial dust cyclone using a tangential inlet and tapered conical body to spin grain dust and chaff outward against the wall while cleaned air exits upward through the central vortex finder.";
dc320.technicalSpecs = {
  "OEM Reference Class": "Buhler MVRT / SAGMA Adv 7 Diagram 11",
  "Separation Principle": "Double-helix centrifugal vortex separation",
  "Inlet Geometry": "Tangential rectangular scroll inlet duct",
  "Clean-Air Outlet": "Central stainless vortex finder + top stack",
  "Apex Dust Seal": "Motorised cast-iron rotary star airlock valve",
};
dc320.cardImage = "/assets/dust-cyclone-diagrams/w3-cyclone-cutaway.jpg";
dc320.image = "/assets/dust-cyclone-diagrams/w3-cyclone-cutaway.jpg";
dc320.posterUrl = "/interactive-poster/dust-cyclone/index.html";
dc320.posterTitle = "Industrial Dust Cyclone (MVRT / Dia 11)";
dc320.avatarId = "thabo";
dc320.diagrams = DUST_CYCLONE_DIAGRAMS;
dc320.hotspots = [
  { n: "01", name: "Tangential Dirty-Air Inlet Duct", fn: "Flanged rectangular duct introducing dusty air tangentially to induce vortex swirl.", x: 26, y: 26 },
  { n: "02", name: "Upper Vortex Barrel & Central Vortex Finder", fn: "Cylindrical chamber housing the inner clean-air exhaust tube extending downward.", x: 58, y: 24 },
  { n: "03", name: "Tapered Conical Separation Body", fn: "Inverted cone accelerating centrifugal dust separation downward to the apex.", x: 56, y: 54 },
  { n: "04", name: "Bottom Rotary Airlock Valve & Discharge Spout", fn: "Cast-iron star valve sealing vacuum while discharging collected dust continuously.", x: 54, y: 80 },
  { n: "05", name: "Structural 4-Leg Support Frame & Clean-Air Stack", fn: "Braced steel collar and four anchored legs supporting the cyclone and exhaust stack.", x: 36, y: 46 },
];
dc320.instructorTip = "Any air leak around the rotary airlock valve kills cyclone efficiency immediately by lifting separated dust straight back up through the vortex finder.";

// Batch 7: Roller Milling and Pneumatic Auxiliaries (EP-33 to EP-37)
const dt100 = MACHINES.find((m) => m.code === "SAGMA-DT-100")!;
dt100.name = "Impact Detacher DT-100 (MJZE / MJZF)";
dt100.hasCutaway = true;
dt100.shortSpec = "Pin Rotor | 3 000 rpm | Flake Disintegration";
dt100.description = "High-speed pin-rotor impact detacher breaking up compacted flour flakes formed on smooth reduction rolls before they enter the plansifter, improving flour yield and sifting efficiency.";
dt100.technicalSpecs = {
  "OEM Reference Class": "Buhler MJZE / MJZF Pin-Rotor Detacher",
  "Rotor Speed Class": "Up to 3 000 rpm high-impact",
  "Breakup Mechanism": "Concentric steel impact pins + serrated stator",
  "Mill Flow Position": "Downstream of smooth reduction roller mills",
  "Discharge Product": "Loose, free-flowing flour and middlings",
};
dt100.cardImage = "/assets/impact-detacher-diagrams/w4-dia84-mjze-detacher.png";
dt100.image = "/assets/impact-detacher-diagrams/w4-dia84-mjze-detacher.png";
dt100.posterUrl = "/interactive-poster/impact-detacher/index.html";
dt100.posterTitle = "Impact Detacher (MJZE / MJZF)";
dt100.avatarId = "caleb";
dt100.diagrams = IMPACT_DETACHER_DIAGRAMS;
dt100.hotspots = [
  { n: "01", name: "Top Product Inlet Spout & Feed Cone", fn: "Directs compacted reduction flakes axially onto the spinning pin-rotor eye.", x: 34, y: 20 },
  { n: "02", name: "High-Speed Pin-Disc Impact Rotor", fn: "Vertical stainless disc carrying concentric rings of hardened impact pins.", x: 40, y: 46 },
  { n: "03", name: "Stator Impact Ring & Cutaway Casing", fn: "Stationary housing lined with serrated cast-iron ribs enclosing the breakup zone.", x: 30, y: 38 },
  { n: "04", name: "Direct-Coupled TEFC Drive Motor & Bearing", fn: "Horizontal slate-blue motor on a cast pedestal with coupling guard.", x: 74, y: 46 },
  { n: "05", name: "Disintegrated-Stock Outlet & Pedestal Stand", fn: "Tapered lower discharge hopper releasing loose stock above the floor frame.", x: 48, y: 78 },
];
dt100.instructorTip = "Check the impact pins and stator ribs for wear during scheduled shuts. If compacted flakes reach the plansifter overtails, roll pressure may be too high or pins are worn smooth.";

const et120 = MACHINES.find((m) => m.code === "SAGMA-ET-120")!;
et120.name = "Entoleter ET-120 (Simon / Buhler)";
et120.hasCutaway = true;
et120.shortSpec = "Vertical Pin Rotor | Infestation Control & Impacting";
et120.description = "High-speed vertical centrifugal entoleter steriliser passing finished flour and semolina through concentric spinning pin rings to destroy insect eggs, larvae and fragile flakes.";
et120.technicalSpecs = {
  "OEM Reference Class": "Simon / Buhler Vertical Entoleter",
  "Rotor Assembly": "Dual horizontal plates + concentric impact pegs",
  "Drive Arrangement": "Top vertical direct-drive TEFC motor",
  "Process Action": "High-speed centrifugal impact against volute wall",
  "Quality Benefit": "Insect & egg sterilisation prior to bulk/bagging",
};
et120.cardImage = "/assets/entoleter-diagrams/m4-simon-entoleter.png";
et120.image = "/assets/entoleter-diagrams/m4-simon-entoleter.png";
et120.posterUrl = "/interactive-poster/entoleter/index.html";
et120.posterTitle = "Centrifugal Entoleter (ET-120)";
et120.avatarId = "caleb";
et120.diagrams = ENTOLETER_DIAGRAMS;
et120.hotspots = [
  { n: "01", name: "Central Top Feed Funnel & Distributing Cone", fn: "Guides flour and semolina evenly down onto the internal spreading cone.", x: 34, y: 20 },
  { n: "02", name: "Dual-Plate High-Speed Centrifugal Pin Rotor", fn: "Two stainless discs linked by concentric rings of hardened steel pegs.", x: 56, y: 48 },
  { n: "03", name: "Cast-Iron Volute Impact Chamber & Shell", fn: "Ribbed circular wall absorbing high-speed impact to shatter eggs and flakes.", x: 32, y: 46 },
  { n: "04", name: "Vertical Top-Mounted TEFC Drive Motor", fn: "Finned slate-blue motor mounted directly atop the bearing crown.", x: 56, y: 18 },
  { n: "05", name: "Conical Discharge Hopper & 4-Leg Frame", fn: "Tapered stainless hopper discharging sterilised flour inside a braced stand.", x: 60, y: 76 },
];
et120.instructorTip = "Run the entoleter directly before final flour packing or bulk load-out. Verify rotor balance and bearing temperature regularly because high tip speed leaves little margin for imbalance.";

const bb150 = MACHINES.find((m) => m.code === "SAGMA-BB-150")!;
bb150.name = "Bran Finisher BB-150 (MKLA / MKLD)";
bb150.hasCutaway = true;
bb150.shortSpec = "Polygonal Screen | Pitched Beaters | Flour Recovery";
bb150.description = "Horizontal bran finisher throwing coarse bran flakes against a 12-sided perforated screen basket using angled beater paddles to recover remaining flour endosperm and lift overall extraction.";
bb150.technicalSpecs = {
  "OEM Reference Class": "Buhler MKLA / MKLD Bran Finisher",
  "Screen Basket": "12-sided polygonal perforated stainless mantle",
  "Rotor Design": "6 axial rows of adjustable pitched beater paddles",
  "Drive System": "Side/end TEFC motor + multi-groove V-belts",
  "Discharge Streams": "Recovered fine flour / clean broad bran",
};
bb150.cardImage = "/assets/bran-finisher-diagrams/w4-dia78-bran-finisher.png";
bb150.image = "/assets/bran-finisher-diagrams/w4-dia78-bran-finisher.png";
bb150.posterUrl = "/interactive-poster/bran-finisher/index.html";
bb150.posterTitle = "Bran Finisher (MKLA / MKLD)";
bb150.avatarId = "caleb";
bb150.diagrams = BRAN_FINISHER_DIAGRAMS;
bb150.hotspots = [
  { n: "01", name: "Tangential Bran-Stock Inlet Chute", fn: "Feeds unstripped bran flakes with adhering endosperm into the beating chamber.", x: 24, y: 20 },
  { n: "02", name: "High-Speed Beater Rotor & Paddles", fn: "Horizontal shaft with angled paddles flinging bran outward against the screen.", x: 46, y: 46 },
  { n: "03", name: "Polygonal Perforated Screen Mantle", fn: "12-sided fine perforated basket passing flour while retaining broad bran flakes.", x: 60, y: 36 },
  { n: "04", name: "Slate-Blue Side Drive Motor & V-Belt Guard", fn: "End-mounted TEFC motor on slide rails turning enclosed V-belt transmission.", x: 80, y: 54 },
  { n: "05", name: "Flour Throughs Hopper, Tail Bran & Frame", fn: "Lower flour hopper and tail-end clean bran chute on a bolted floor frame.", x: 48, y: 78 },
];
bb150.instructorTip = "Check the clean bran leaving the tail end by hand: it should feel dry and light without white flour dusting your palm, and without pulverised bran raising flour ash.";

const al310 = MACHINES.find((m) => m.code === "SAGMA-AL-310")!;
al310.name = "Airlock Valve AL-310 (MPSH / MPSJ)";
al310.hasCutaway = true;
al310.shortSpec = "8-Vane Star Rotor | Pneumatic Seal | Blow-Through";
al310.description = "Precision 8-vane rotary airlock seal valve transferring grain and flour between pneumatic lines and cyclones without losing air pressure or drawing false air into aspiration circuits.";
al310.technicalSpecs = {
  "OEM Reference Class": "Buhler MPSH / MPSJ / MPSK Airlock",
  "Rotor Design": "8-vane stainless steel star rotor",
  "Sealing Strips": "Close-clearance replaceable rubber wiper tips",
  "Drive Unit": "Side-mounted helical gearmotor + torque arm",
  "Discharge Style": "Blow-through / fall-through pneumatic shoe",
};
al310.cardImage = "/assets/airlock-valve-diagrams/w4-dia109-fall-through-seal.png";
al310.image = "/assets/airlock-valve-diagrams/w4-dia109-fall-through-seal.png";
al310.posterUrl = "/interactive-poster/airlock-valve/index.html";
al310.posterTitle = "Rotary Airlock Valve (MPSH / MPSJ)";
al310.avatarId = "caleb";
al310.diagrams = AIRLOCK_VALVE_DIAGRAMS;
al310.hotspots = [
  { n: "01", name: "Top Flanged Product Inlet & Sight Collar", fn: "Upper square-to-round inlet with clear sight ring verifying steady stock flow.", x: 46, y: 20 },
  { n: "02", name: "Cast-Iron Stator Housing & Cutaway Cover", fn: "Heavy ribbed body holding close-clearance pressure seal around the rotor.", x: 34, y: 42 },
  { n: "03", name: "8-Vane Stainless Star Rotor & Wiper Tips", fn: "Precision 8-pocket rotor with bevelled wiper strips separating air pressures.", x: 52, y: 48 },
  { n: "04", name: "Side-Mounted Geared Drive Motor", fn: "Compact slate-blue helical gearmotor coupled to the rotor shaft.", x: 74, y: 46 },
  { n: "05", name: "Bottom Pneumatic Discharge & Pedestal Frame", fn: "Lower blow-through shoe with twin air-line stubs on a grounded steel stand.", x: 56, y: 76 },
];
al310.instructorTip = "Inspect rubber wiper tips for edge wear regularly. Even a small clearance gap causes severe blow-back, starving cyclones and reducing pneumatic conveying lift.";

const bf700 = MACHINES.find((m) => m.code === "SAGMA-BF-700")!;
bf700.name = "Bag Filter BF-700 (MVRU / Air-Jet)";
bf700.hasCutaway = true;
bf700.shortSpec = "Pulse-Jet | 99.9% Capture | 12 Tubular Sleeves";
bf700.description = "High-pressure pulse-jet bag filter removing 99.9% of fine grain and flour dust from mill aspiration and pneumatic exhaust air using 12 tubular fabric sleeves cleaned automatically by solenoid compressed-air pulses.";
bf700.technicalSpecs = {
  "OEM Reference Class": "Buhler MVRU / Air-Jet Dust Filter",
  "Capture Efficiency": "99.9% fine flour and grain dust retention",
  "Filter Elements": "12 vertical tubular sleeves over wire cages",
  "Cleaning System": "Automated solenoid pulse-jet blow pipes",
  "Safety Features": "Explosion relief vent + apex rotary airlock",
};
bf700.cardImage = "/assets/bag-filter-diagrams/w4-dia100a-air-jet-filter.png";
bf700.image = "/assets/bag-filter-diagrams/w4-dia100a-air-jet-filter.png";
bf700.posterUrl = "/interactive-poster/bag-filter/index.html";
bf700.posterTitle = "Pulse-Jet Bag Filter (MVRU / Air-Jet)";
bf700.avatarId = "thabo";
bf700.diagrams = BAG_FILTER_DIAGRAMS;
bf700.hotspots = [
  { n: "01", name: "Dirty-Air Inlet & Lower Dust Hopper", fn: "Tapered dust hopper with tangential entry duct and apex rotary airlock seal.", x: 24, y: 68 },
  { n: "02", name: "Vertical Tubular Filter Sleeves & Cages", fn: "12 fabric filter bags over stainless wire cages trapping fine airborne dust.", x: 52, y: 40 },
  { n: "03", name: "Clean-Air Plenum & Pulse-Jet Blow Pipes", fn: "Compressed-air header and solenoid diaphragm valves pulsing bags clean.", x: 74, y: 18 },
  { n: "04", name: "Cutaway Steel Casing & Explosion Vent", fn: "Bolted chamber with stiffener ribs, access door and explosion relief panel.", x: 70, y: 40 },
  { n: "05", name: "Exhaust Duct & 4-Leg Structural Frame", fn: "Top clean-air exhaust stack above four anchored structural steel legs.", x: 66, y: 78 },
];
bf700.instructorTip = "Monitor the differential pressure manometer across the filter daily. Rising pressure drop means either pulse-jet solenoid valves are sticking or bags are blinded by damp air.";

// Batch 8: Storage Silos and Flow Scales (EP-38 to EP-42: 2 Arena bases + 3 $0 variants)
const rs900 = MACHINES.find((m) => m.code === "SAGMA-RS-900")!;
rs900.name = "Raw Grain Silo RS-900";
rs900.hasCutaway = true;
rs900.shortSpec = "2 500 t | Corrugated Steel | Temp Cables & Aeration";
rs900.description = "Corrugated galvanised steel storage silo holding cleaned raw white maize and wheat before conditioning, equipped with roof venting, side aeration blower ducting and suspended temperature-monitoring cables.";
rs900.technicalSpecs = {
  "Nominal Capacity": "2 500 t cleaned raw grain storage",
  "Wall Construction": "Corrugated steel + vertical external stiffeners",
  "Spoilage Monitoring": "3 suspended multi-point temperature cables",
  "Climate Control": "Side aeration fan duct + roof vent filter",
  "Discharge Unit": "Conical stainless hopper + bottom slide gate",
};
rs900.cardImage = "/assets/grain-silo-diagrams/cimbria-silo-hero.jpg";
rs900.image = "/assets/grain-silo-diagrams/cimbria-silo-hero.jpg";
rs900.posterUrl = "/interactive-poster/raw-grain-silo/index.html";
rs900.posterTitle = "Raw Grain Silo (RS-900)";
rs900.avatarId = "thabo";
rs900.diagrams = GRAIN_SILO_DIAGRAMS;
rs900.hotspots = [
  { n: "01", name: "Conical Roof Deck, Top Inlet & Vent Filter", fn: "Standing-seam conical roof with central intake spout and pressure-relief vent filter.", x: 56, y: 18 },
  { n: "02", name: "Corrugated Silo Shell & Vertical Stiffeners", fn: "Galvanised corrugated cylinder braced by vertical external stiffeners.", x: 30, y: 40 },
  { n: "03", name: "Temperature-Monitoring Sensor Cables", fn: "Multi-point suspended cables tracking grain temperature against hotspots.", x: 52, y: 46 },
  { n: "04", name: "Tapered Conical Hopper & Aeration Duct", fn: "Stainless discharge hopper with side aeration blower protecting against condensation.", x: 36, y: 68 },
  { n: "05", name: "Bottom Slide Gate & 6-Leg Support Frame", fn: "Heavy ring beam on six anchored steel legs above the bottom discharge gate.", x: 60, y: 82 },
];
rs900.instructorTip = "Review temperature-cable readings every shift. Even a 2 to 3 deg C localised rise signals moisture migration or early insect activity requiring immediate aeration or turning.";

const tb600 = MACHINES.find((m) => m.code === "SAGMA-TB-600")!;
tb600.name = "Tempering Bin TB-600";
tb600.hasCutaway = true;
tb600.shortSpec = "24 h Rest | 400 t | Smooth FIFO Mass-Flow Bin";
tb600.description = "Smooth-walled conditioning tempering bin giving dampened wheat and white maize uniform rest time with an internal mass-flow FIFO baffle cone preventing bridging and moisture segregation.";
tb600.technicalSpecs = {
  "Nominal Capacity": "400 t conditioned grain rest bin",
  "Conditioning Rest": "Up to 24 h (wheat) / short rest (white maize)",
  "Flow Pattern": "First-in, first-out (FIFO) mass flow",
  "Internal Baffle": "Inverted stainless anti-segregation cone",
  "Wall Construction": "Smooth welded sanitary steel cylinder",
};
tb600.cardImage = "/assets/grain-silo-diagrams/w3-pg43-bin-discharge.png";
tb600.image = "/assets/grain-silo-diagrams/w3-pg43-bin-discharge.png";
tb600.posterUrl = "/interactive-poster/tempering-bin/index.html";
tb600.posterTitle = "Tempering Bin (TB-600)";
tb600.avatarId = "thabo";
tb600.diagrams = TEMPERING_BIN_DIAGRAMS;
tb600.hotspots = [
  { n: "01", name: "Conical Roof, Spreader Cone & Vent Filter", fn: "Sealed sanitary roof with central dampened-grain inlet and breather vent.", x: 56, y: 18 },
  { n: "02", name: "Smooth-Walled Conditioning Bin Shell", fn: "Flush welded cylinder preventing damp kernel hang-up or stale pockets.", x: 30, y: 40 },
  { n: "03", name: "Inverted Mass-Flow FIFO Baffle Cone", fn: "Ensures every kernel receives identical rest time before first break.", x: 52, y: 46 },
  { n: "04", name: "Steep Conical Hopper & Moisture Sensor Box", fn: "Mass-flow hopper paired with inline moisture monitoring before draw-off.", x: 36, y: 68 },
  { n: "05", name: "Discharge Slide Gate & Support Frame", fn: "Anchored 6-leg steel ring frame and regulated bottom discharge gate.", x: 60, y: 82 },
];
tb600.instructorTip = "Rotate tempering bins strictly in sequence (first filled, first drawn) so every batch hits first break at a steady target moisture without over-tempering or dry pockets.";

const bs500 = MACHINES.find((m) => m.code === "SAGMA-BS-500")!;
bs500.name = "Blending Bin BS-500";
bs500.hasCutaway = true;
bs500.shortSpec = "Twin Inlets | Diffuser Cone | Fluidised Discharger";
bs500.description = "Multi-inlet grist and flour blending bin combining incoming streams via twin top spouts and an internal mixing diffuser cone, emptied smoothly using low-pressure fluidised air-pad dischargers.";
bs500.technicalSpecs = {
  "Inlet Configuration": "Twin angled top feed spouts",
  "Mixing Internal": "Conical diffuser dome + central standpipe",
  "Discharge Assist": "Fluidised low-pressure air-pad manifold",
  "Wall Finish": "Smooth welded sanitary steel cylinder",
  "Quality Purpose": "Consistent ash, protein and flour colour",
};
bs500.cardImage = "/assets/grain-silo-diagrams/mw6-dia5a-fluidised-discharger.png";
bs500.image = "/assets/grain-silo-diagrams/mw6-dia5a-fluidised-discharger.png";
bs500.posterUrl = "/interactive-poster/blending-bin/index.html";
bs500.posterTitle = "Blending Bin (BS-500)";
bs500.avatarId = "nadia";
bs500.diagrams = BLENDING_BIN_DIAGRAMS;
bs500.hotspots = [
  { n: "01", name: "Twin-Inlet Roof Deck & Vent Filter", fn: "Sanitary roof accepting dual grist or flour streams via twin top spouts.", x: 56, y: 18 },
  { n: "02", name: "Smooth Welded Blending Bin Shell", fn: "Flush cylinder with inspection hatch engineered for homogeneous blending.", x: 30, y: 40 },
  { n: "03", name: "Twin-Stream Mixing Diffuser & Standpipe", fn: "Folds incoming streams evenly during filling and continuous draw-off.", x: 52, y: 46 },
  { n: "04", name: "Fluidised-Pad Conical Hopper & Manifold", fn: "Air pads fluidise flour and meal to eliminate rat-holing and bridging.", x: 36, y: 68 },
  { n: "05", name: "Discharge Gate & 6-Leg Support Frame", fn: "Six anchored steel legs carrying the ring beam and discharge actuator.", x: 60, y: 82 },
];
bs500.instructorTip = "Confirm fluidising air is dry and oil-free before opening the manifold. Damp compressed air clumps flour across the sintered pads and causes uneven discharge.";

const fs240 = MACHINES.find((m) => m.code === "SAGMA-FS-240")!;
fs240.name = "Flow Balancer FS-240 (MZAL / Rivus)";
fs240.hasCutaway = true;
fs240.shortSpec = "Gravimetric | +/-0.25% | Constant Mass Flow";
fs240.description = "Automatic gravimetric flow balancer holding a constant mass flow rate into the dampener or first break by continuously weighing grain on a suspended baffle pan and modulating the regulating gate.";
fs240.technicalSpecs = {
  "OEM Reference Class": "Buhler MZAL / Rivus Flow Balancer",
  "Accuracy Class": "+/-0.25% gravimetric mass-flow control",
  "Weighing Element": "Suspended baffle pan on 3 load-cell pillars",
  "Control Interface": "Digital HMI setpoint controller (t/h)",
  "Discharge Mode": "Steady continuous ribbon flow",
};
fs240.cardImage = "/assets/flow-scale-diagrams/w3-pg28-flow-balancer.jpg";
fs240.image = "/assets/flow-scale-diagrams/w3-pg28-flow-balancer.jpg";
fs240.posterUrl = "/interactive-poster/flow-balancer/index.html";
fs240.posterTitle = "Flow Balancer (MZAL / Rivus)";
fs240.avatarId = "thabo";
fs240.diagrams = FLOW_BALANCER_DIAGRAMS;
fs240.hotspots = [
  { n: "01", name: "Upper Surge Inlet & Regulating Gate", fn: "Flanged surge hopper with rubber dust seal and motorised regulating gate.", x: 56, y: 18 },
  { n: "02", name: "Suspended Weigh Pan & Load-Cell Pillars", fn: "Impact baffle pan hung on three strain-gauge load cells sensing live t/h.", x: 60, y: 40 },
  { n: "03", name: "Pneumatic Actuator Cylinders & Gate Link", fn: "Dual stainless air cylinders positioning the flow gate smoothly.", x: 64, y: 58 },
  { n: "04", name: "HMI Weighing Controller & Cutaway Doors", fn: "Digital setpoint panel showing live mass flow rate beside cutaway doors.", x: 28, y: 40 },
  { n: "05", name: "Lower Surge Discharge & 4-Leg Frame", fn: "Bottom discharge transition inside a braced four-leg structural frame.", x: 58, y: 78 },
];
fs240.instructorTip = "Zero and span-check the load cells during every major grist change. A steady first-break feed rate is the single easiest way to keep extraction and flour ash stable.";

const fw200 = MACHINES.find((m) => m.code === "SAGMA-FW-200")!;
fw200.name = "Flow Scale FW-200 (MSDT / Akrivis)";
fw200.hasCutaway = true;
fw200.shortSpec = "Batch Weigher | 3 Load Cells | Yield Accounting";
fw200.description = "Continuous throughput batch flow scale measuring cumulative grain, flour and bran weights through automatic fill, net-weigh and pneumatic dump cycles for accurate shift extraction accounting.";
fw200.technicalSpecs = {
  "OEM Reference Class": "Buhler MSDT / Akrivis Batch Scale",
  "Operating Cycle": "Automatic fill / net-weigh / pneumatic dump",
  "Weighing Assembly": "Suspended stainless hopper on 3 load cells",
  "Actuation System": "Dual pneumatic air cylinders on dump gates",
  "QA Role": "Shift extraction & yield loss accounting",
};
fw200.cardImage = "/assets/flow-scale-diagrams/w3-pg34-chronos-weigher.png";
fw200.image = "/assets/flow-scale-diagrams/w3-pg34-chronos-weigher.png";
fw200.posterUrl = "/interactive-poster/flow-scale/index.html";
fw200.posterTitle = "Throughput Flow Scale (MSDT / Akrivis)";
fw200.avatarId = "aisha";
fw200.diagrams = FLOW_SCALE_DIAGRAMS;
fw200.hotspots = [
  { n: "01", name: "Upper Surge Inlet & Dump Gate", fn: "Holds continuous upstream flow while the lower weigh hopper cycles each batch.", x: 56, y: 18 },
  { n: "02", name: "Suspended Batch Weigh Hopper & Load Cells", fn: "Isolated stainless weigh chamber hung on three strain-gauge load cells.", x: 60, y: 40 },
  { n: "03", name: "Pneumatic Cylinders & Lower Dump Gate", fn: "Dual air cylinders opening the rapid dump gate after weight capture.", x: 64, y: 58 },
  { n: "04", name: "HMI Batch Totaliser & Cutaway Cabinet", fn: "Displays kg per batch, live t/h rate and cumulative shift total.", x: 28, y: 40 },
  { n: "05", name: "Lower Surge Discharge & 4-Leg Frame", fn: "Smooths pulsed batch dumps back into a steady downstream mill stream.", x: 58, y: 78 },
];
fw200.instructorTip = "Check the flexible rubber bellows above and below the weigh hopper for stiffness or contact. Any mechanical bridge touching the weigh hopper biases extraction figures silently.";

// Batch 9: QA, Dosing and Bagging Heroes (EP-43 to EP-47)
const bg400 = MACHINES.find((m) => m.code === "SAGMA-BG-400")!;
bg400.name = "Open-Mouth Bagger BG-400 (OML / OMP)";
bg400.hasCutaway = true;
bg400.shortSpec = "Bulk + Dribble | 25/50 kg | Vibrating Table";
bg400.description = "Automated open-mouth bagging station weighing white maize meal and wheat flour via dual-speed bulk and dribble feed gates into clamped 25/50 kg sacks settled on a vibrating compaction deck.";
bg400.technicalSpecs = {
  "OEM Reference Class": "Buhler CHRONOS OML-1060 / OMP-2090",
  "Bag Formats": "25 kg and 50 kg open-mouth woven/kraft sacks",
  "Feed Control": "Dual-speed bulk + dribble weigh gate",
  "Bag Clamping": "Pneumatic rubber jaws + dust extraction collar",
  "Settling & Outfeed": "Vibrating deck + take-away belt conveyor",
};
bg400.cardImage = "/assets/open-mouth-bagger-diagrams/mw6-dia15-single-spout-packer.png";
bg400.image = "/assets/open-mouth-bagger-diagrams/mw6-dia15-single-spout-packer.png";
bg400.posterUrl = "/interactive-poster/open-mouth-bagger/index.html";
bg400.posterTitle = "Open-Mouth Bagger (OML / OMP)";
bg400.avatarId = "aisha";
bg400.diagrams = OPEN_MOUTH_BAGGER_DIAGRAMS;
bg400.hotspots = [
  { n: "01", name: "Upper Weigh Hopper & Dual-Speed Feed Gate", fn: "Net-weigh hopper with bulk and dribble gates for fast, accurate 50 kg doses.", x: 56, y: 18 },
  { n: "02", name: "Pneumatic Bag-Clamping Spout & Dust Collar", fn: "Rubber-lined pneumatic jaws sealing sack mouths beneath an extraction collar.", x: 56, y: 40 },
  { n: "03", name: "Open-Mouth Sack & Vibrating Settling Table", fn: "Spring-mounted deck compacting flour evenly before moving to the stitcher.", x: 56, y: 60 },
  { n: "04", name: "Side HMI Weighing Controller Cabinet", fn: "Tracks live net weight, dribble cut-off and cumulative shift bag count.", x: 26, y: 42 },
  { n: "05", name: "Portal Frame & Take-Away Belt Conveyor", fn: "Heavy bolted portal frame above the driven outfeed belt conveyor.", x: 74, y: 78 },
];
bg400.instructorTip = "Verify check-weight samples at the start of every shift and tune the dribble cut-off for free-flowing wheat flour versus denser white maize meal.";

const bg250 = MACHINES.find((m) => m.code === "SAGMA-BG-250")!;
bg250.name = "Valve Bagger BG-250 (Air-Packer)";
bg250.hasCutaway = true;
bg250.shortSpec = "Impeller Fill | Corner Valve | 25/50 kg";
bg250.description = "Horizontal impeller valve-bag packer fluidising white maize meal and wheat flour inside an overhead surge hopper and discharging through a clamped stainless nozzle into self-closing 50 kg valve sacks.";
bg250.technicalSpecs = {
  "Filling Principle": "Horizontal impeller turbine + fluidised hopper",
  "Nozzle Design": "Stainless tube + pneumatic corner-valve clamp",
  "Weighing Mechanism": "Load-cell fulcrum bag chair + tip-off cradle",
  "Bag Formats": "25 kg and 50 kg self-closing valve sacks",
  "Hygiene Control": "Integrated dust shroud + local extraction",
};
bg250.cardImage = "/assets/valve-bagger-diagrams/mw6-dia12c-bandfeed-weigher.png";
bg250.image = "/assets/valve-bagger-diagrams/mw6-dia12c-bandfeed-weigher.png";
bg250.posterUrl = "/interactive-poster/valve-bagger/index.html";
bg250.posterTitle = "Valve Bagger (BG-250)";
bg250.avatarId = "aisha";
bg250.diagrams = VALVE_BAGGER_DIAGRAMS;
bg250.hotspots = [
  { n: "01", name: "Overhead Surge Hopper & Fluidising Chamber", fn: "Aerates meal with dry air pads so filling flow stays rapid and uniform.", x: 42, y: 20 },
  { n: "02", name: "Horizontal Impeller Turbine & Drive Motor", fn: "Spinning multi-blade wheel driving product smoothly into the horizontal nozzle.", x: 42, y: 46 },
  { n: "03", name: "Pneumatic Valve-Bag Filling Nozzle & Clamp", fn: "Seals inside the corner valve of each 50 kg sack to minimise dusting.", x: 58, y: 46 },
  { n: "04", name: "Weigh-Beam Bag Chair & Tip-Off Cradle", fn: "Weighs each filled sack accurately on load cells before tipping it free.", x: 74, y: 66 },
  { n: "05", name: "Control Panel, Dust Shroud & Support Frame", fn: "Front operator cabinet, dust hood and bolted floor-mounted steel frame.", x: 28, y: 58 },
];
bg250.instructorTip = "Inspect the rubber inflatable nozzle sleeve weekly for cracks. A worn sleeve leaks dust during fill and slows down pack weight settling.";

const pk100 = MACHINES.find((m) => m.code === "SAGMA-PK-100")!;
pk100.name = "Retail Packer PK-100 (VFFS)";
pk100.hasCutaway = true;
pk100.shortSpec = "VFFS | 1 to 5 kg Packs | 45 Packs/min";
pk100.description = "Vertical form-fill-seal (VFFS) retail packing machine shaping flat packaging film over a stainless forming collar into sealed 1 kg to 5 kg retail flour and white maize meal pillow packs.";
pk100.technicalSpecs = {
  "Machine Architecture": "Vertical Form-Fill-Seal (VFFS)",
  "Illustrated Pack Size": "2.5 kg retail pillow pack (1 to 5 kg range)",
  "Cycle Rate Class": "Up to 45 packs/min",
  "Dosing Head": "Overhead vertical precision auger",
  "Sealing System": "Longitudinal seam bar + serrated heat-seal jaws",
};
pk100.cardImage = "/assets/retail-packer-diagrams/mw6-dia21-vffs-machine.png";
pk100.image = "/assets/retail-packer-diagrams/mw6-dia21-vffs-machine.png";
pk100.posterUrl = "/interactive-poster/retail-packer/index.html";
pk100.posterTitle = "Retail VFFS Packer (PK-100)";
pk100.avatarId = "aisha";
pk100.diagrams = RETAIL_PACKER_DIAGRAMS;
pk100.hotspots = [
  { n: "01", name: "Overhead Auger Dosing Head & Surge Hopper", fn: "Meters exact 2.5 kg doses of flour or meal down the vertical filling tube.", x: 48, y: 16 },
  { n: "02", name: "Rear Packaging Film Reel & Dancer Rollers", fn: "Maintains uniform web tension from the unwind roll to the forming shoulder.", x: 34, y: 36 },
  { n: "03", name: "Forming Collar & Vertical Filling Tube", fn: "Shapes flat film seamlessly into a continuous vertical packaging tube.", x: 52, y: 38 },
  { n: "04", name: "Vertical Seam & Horizontal Heat-Seal Jaws", fn: "Seals longitudinal and cross seams cleanly before cutting off each pack.", x: 52, y: 62 },
  { n: "05", name: "HMI Console, Frame & Outfeed Pack Conveyor", fn: "Operator console, cutaway guards and driven outfeed retail pack belt.", x: 30, y: 50 },
];
pk100.instructorTip = "Keep the serrated heat-seal jaws spotless and free of flour buildup. Even a thin dust film causes weak end seals that burst during palletising.";

const fd100 = MACHINES.find((m) => m.code === "SAGMA-FD-100")!;
fd100.name = "Micro-Ingredient Feeder FD-100 (MSDF)";
fd100.hasCutaway = true;
fd100.shortSpec = "Loss-in-Weight | Premix Dosing | Fortification";
fd100.description = "Precision loss-in-weight micro-ingredient dosing feeder metering vitamins, iron, enzymes and bleaching improvers into wheat flour and white maize meal streams using a variable-speed stainless auger.";
fd100.technicalSpecs = {
  "OEM Reference Class": "Buhler MSDF / MZMO / Wallace & Tiernan",
  "Dosing Principle": "Gravimetric loss-in-weight auger dosing",
  "Bridging Prevention": "Internal slow horizontal paddle agitator",
  "Drive & Feedback": "Variable-speed gearmotor + optical encoder",
  "QA Role": "Statutory fortification & premix compliance",
};
fd100.cardImage = "/assets/micro-feeder-diagrams/w5-wallace-tiernan-feeder.png";
fd100.image = "/assets/micro-feeder-diagrams/w5-wallace-tiernan-feeder.png";
fd100.posterUrl = "/interactive-poster/micro-ingredient-feeder/index.html";
fd100.posterTitle = "Micro-Ingredient Feeder (MSDF / MZMO)";
fd100.avatarId = "aisha";
fd100.diagrams = MICRO_FEEDER_DIAGRAMS;
fd100.hotspots = [
  { n: "01", name: "Stainless Micro-Ingredient Hopper & Agitator", fn: "Prevents fine vitamin and enzyme premixes from bridging inside the hopper.", x: 42, y: 24 },
  { n: "02", name: "Precision Metering Auger & Dosing Barrel", fn: "Helical stainless screw metering exact gram-per-minute additive rates.", x: 56, y: 46 },
  { n: "03", name: "Variable-Speed Gearmotor & Encoder", fn: "Regulates screw speed accurately using closed-loop encoder feedback.", x: 24, y: 48 },
  { n: "04", name: "Loss-in-Weight Load-Cell Base & Controller", fn: "Tracks real mass loss continuously to display live g/min fortification rate.", x: 44, y: 66 },
  { n: "05", name: "Sanitary Discharge Spout & Pedestal Stand", fn: "Clamped dosing outlet feeding directly into the main flour stream.", x: 74, y: 62 },
];
fd100.instructorTip = "Never dump damp premix into the feeder hopper. Always record a timed catch-weight verification check whenever changing vitamin premix suppliers.";

const md300 = MACHINES.find((m) => m.code === "SAGMA-MD-300")!;
md300.name = "Metal Detector MD-300 (Transitect 2808)";
md300.hasCutaway = true;
md300.shortSpec = "Balanced 3-Coil | FE / Non-FE / SS | Auto Reject";
md300.description = "Inline balanced-coil conveyor metal detector inspecting sealed retail flour and white maize meal packs for ferrous, non-ferrous and stainless steel fragments, automatically rejecting flagged packs into a lockable bin.";
md300.technicalSpecs = {
  "OEM Reference Class": "Transitect 2808 / Balanced-Coil Detector",
  "Search Head": "1 central transmitter + 2 flanking receiver coils",
  "Target Contaminants": "Ferrous, non-ferrous & stainless steel",
  "Reject Mechanism": "High-speed pneumatic pusher + lockable bin",
  "Sanitary Build": "Washdown stainless aperture + levelling feet",
};
md300.cardImage = "/assets/metal-detector-diagrams/mw6-dia13a-transitect-2808.png";
md300.image = "/assets/metal-detector-diagrams/mw6-dia13a-transitect-2808.png";
md300.posterUrl = "/interactive-poster/metal-detector/index.html";
md300.posterTitle = "Metal Detector (Transitect 2808)";
md300.avatarId = "aisha";
md300.diagrams = METAL_DETECTOR_DIAGRAMS;
md300.hotspots = [
  { n: "01", name: "Infeed Belt Conveyor & Side Guide Rails", fn: "Spaces and guides sealed retail packs steadily through the search aperture.", x: 24, y: 44 },
  { n: "02", name: "Balanced 3-Coil Detection Aperture Head", fn: "Detects tiny magnetic field disturbances caused by metal fragments.", x: 46, y: 36 },
  { n: "03", name: "Digital Control Panel & Status Beacon", fn: "DSP readout tracking FE, NON-FE and SS sensitivity bars and alarms.", x: 46, y: 20 },
  { n: "04", name: "Pneumatic Pusher Arm & Lockable Reject Bin", fn: "Sweeps flagged packs off the belt into a secured QA quarantine bin.", x: 70, y: 58 },
  { n: "05", name: "Sanitary Conveyor Frame, Motor & Feet", fn: "Rigid stainless conveyor deck anchored on adjustable levelling feet.", x: 24, y: 74 },
];
md300.instructorTip = "Run certified FE, non-FE and stainless test pieces through the detector every two hours and verify the pneumatic reject arm actually captures every flagged pack.";

// Batch 10: Sifting, Classification and Blending Heroes (EP-48 to EP-52)
const cs110 = MACHINES.find((m) => m.code === "SAGMA-CS-110")!;
cs110.name = "Check Sifter CS-110 (MKZA / MKZG)";
cs110.hasCutaway = true;
cs110.shortSpec = "Control Sifter | Woven Basket | Final Redress";
cs110.description = "Inline control check sifter positioned directly ahead of bulk load-out and bagging lines, passing clean flour through a removable cylindrical woven sieve basket to trap clumps, bag tags and foreign specks.";
cs110.technicalSpecs = {
  "OEM Reference Class": "Buhler MKZA / MKZG Control Sifter",
  "Screen Element": "Removable cylindrical woven mesh basket",
  "Rotor Design": "Cantilevered angled paddle rotor",
  "Hygiene Access": "Quick-release hinged end door + swing-bolts",
  "Discharge Streams": "Clean flour / oversize tailings reject",
};
cs110.cardImage = "/assets/check-sifter-diagrams/w4-dia71-mkzg-check-sifter.png";
cs110.image = "/assets/check-sifter-diagrams/w4-dia71-mkzg-check-sifter.png";
cs110.posterUrl = "/interactive-poster/check-sifter/index.html";
cs110.posterTitle = "Inline Check Sifter (MKZA / MKZG)";
cs110.avatarId = "nadia";
cs110.diagrams = CHECK_SIFTER_DIAGRAMS;
cs110.hotspots = [
  { n: "01", name: "Flanged Top Inlet & Feed Screw", fn: "Meters incoming flour evenly into the cylindrical security sieve basket.", x: 26, y: 22 },
  { n: "02", name: "Rotating Beater Paddle Rotor", fn: "Projects flour evenly against the fine screen mesh to prevent blinding.", x: 52, y: 42 },
  { n: "03", name: "Cylindrical Fine Sieve Basket", fn: "Traps lumps, string, bag tags and insect fragments ahead of packing.", x: 66, y: 38 },
  { n: "04", name: "Drive Motor, Bearing & Hinged Door", fn: "TEFC drive motor paired with a quick-release end door for rapid inspection.", x: 22, y: 54 },
  { n: "05", name: "Throughs Hopper, Overtails Spout & Frame", fn: "Clean-flour discharge hopper and tailings reject spout on a four-leg stand.", x: 54, y: 74 },
];
cs110.instructorTip = "Inspect the check-sifter tailings drawer every shift. Any sudden jump in clumps or broken mesh strands means stop packing and trace the upstream defect immediately.";

const cs210 = MACHINES.find((m) => m.code === "SAGMA-CS-210")!;
cs210.name = "Centrifugal Sifter CS-210 (MKZ / Turbostar)";
cs210.hasCutaway = true;
cs210.shortSpec = "High-Capacity | Helical Beaters | Woven Drum";
cs210.description = "High-throughput centrifugal sifter using four helical rows of angled beater bars inside a large cylindrical woven sieve drum to redress wheat flour and white maize meal at high tonnage rates.";
cs210.technicalSpecs = {
  "OEM Reference Class": "Buhler MKZ / Turbostar Centrifugal Sifter",
  "Rotor Design": "4 helical rows of angled stainless beaters",
  "Screen Basket": "High-capacity cylindrical woven sieve drum",
  "Drive System": "TEFC motor + multi-groove V-belt transmission",
  "Discharge Streams": "Clean flour / tail bran overtails",
};
cs210.cardImage = "/assets/centrifugal-sifter-diagrams/w4-dia69-mkz-centrifugal.png";
cs210.image = "/assets/centrifugal-sifter-diagrams/w4-dia69-mkz-centrifugal.png";
cs210.posterUrl = "/interactive-poster/centrifugal-sifter/index.html";
cs210.posterTitle = "Centrifugal Sifter (MKZ / Turbostar)";
cs210.avatarId = "nadia";
cs210.diagrams = CENTRIFUGAL_SIFTER_DIAGRAMS;
cs210.hotspots = [
  { n: "01", name: "Twin-Spout Feed Inlet & Distribution Screw", fn: "Feeds ground mill stock evenly into the high-capacity sifting cylinder.", x: 20, y: 20 },
  { n: "02", name: "High-Speed Centrifugal Beater Rotor", fn: "Flings flour radially outward through the fine woven screen mantle.", x: 46, y: 42 },
  { n: "03", name: "Cylindrical Woven Sieve Drum & Frame", fn: "Passes fine flour while conveying broad bran flakes toward the tail chute.", x: 60, y: 34 },
  { n: "04", name: "Slate-Blue Main Motor & V-Belt Drive", fn: "End-mounted TEFC motor on slide rails turning enclosed multi-groove V-belts.", x: 80, y: 56 },
  { n: "05", name: "Lower Flour Hopper, Tail Bran & Frame", fn: "Full-length clean-flour hopper and tail overtails chute on a bolted frame.", x: 52, y: 76 },
];
cs210.instructorTip = "Check the woven sieve drum tension hoops weekly. Loose mesh creases quickly under centrifugal load and tears along the support rings.";

const vs240 = MACHINES.find((m) => m.code === "SAGMA-VS-240")!;
vs240.name = "Vibro Separator VS-240 (MTLC)";
vs240.hasCutaway = true;
vs240.shortSpec = "3 Sandwich Decks | Twin Vibromotors | Grading";
vs240.description = "Multi-deck vibrating grader with three withdrawable stainless sandwich sieve decks driven by dual counter-rotating vibromotors to grade white maize samp, grits and meal or wheat fractions.";
vs240.technicalSpecs = {
  "OEM Reference Class": "Buhler MTLC Vibrograder",
  "Screen Stack": "3 withdrawable perforated sandwich decks",
  "Drive System": "Dual counter-rotating flanged vibromotors",
  "Isolation Mounts": "4 corner hollow rubber oscillation springs",
  "Discharge Fractions": "Oversize / graded middle / fine throughs",
};
vs240.cardImage = "/assets/vibro-separator-diagrams/m4-dia51-mtlc-vibrograder.png";
vs240.image = "/assets/vibro-separator-diagrams/m4-dia51-mtlc-vibrograder.png";
vs240.posterUrl = "/interactive-poster/vibro-separator/index.html";
vs240.posterTitle = "Vibro Separator (Buhler MTLC)";
vs240.avatarId = "nadia";
vs240.diagrams = VIBRO_SEPARATOR_DIAGRAMS;
vs240.hotspots = [
  { n: "01", name: "Top Feed Spreader & Flexible Inlet Sock", fn: "Distributes incoming stock evenly across the full width of the top deck.", x: 24, y: 20 },
  { n: "02", name: "Stacked Withdrawable Sandwich Sieve Decks", fn: "Three inclined perforated screen decks with rubber ball-cleaner trays.", x: 56, y: 48 },
  { n: "03", name: "Dual Counter-Rotating Vibromotors", fn: "Angled side vibromotors producing crisp linear screening oscillation.", x: 54, y: 50 },
  { n: "04", name: "Cutaway Outer Sieve Box & Clamping Bars", fn: "Rigid steel box locked with brass quick-release clamping bars.", x: 68, y: 34 },
  { n: "05", name: "Multi-Fraction Spouts & Spring Base", fn: "Three separated discharge chutes atop four hollow rubber corner springs.", x: 78, y: 66 },
];
vs240.instructorTip = "Verify both vibromotors are counter-rotating and matched to identical eccentric weight settings; mismatched angles twist the box and reduce grading sharpness.";

const as260 = MACHINES.find((m) => m.code === "SAGMA-AS-260")!;
as260.name = "Air Classifier AS-260 (Dynamic)";
as260.hasCutaway = true;
as260.shortSpec = "Protein Shifting | Variable Wheel | Air Cut";
as260.description = "Dynamic centrifugal air classifier separating fine protein-rich wheat flour from heavier starch-rich coarse fractions using a variable-speed bladed turbine wheel inside a guide-vane chamber.";
as260.technicalSpecs = {
  "Classification Method": "Dynamic centrifugal air cut-point separation",
  "Rotor Element": "Variable-speed multi-blade classifier wheel",
  "Airflow Control": "Stationary angled internal guide vanes",
  "Fine Fraction": "Protein-rich flour via top exhaust duct",
  "Coarse Fraction": "Starch-rich stream via bottom cone outlet",
};
as260.cardImage = "/assets/air-classifier-diagrams/w3-pg4-separator-classifier.png";
as260.image = "/assets/air-classifier-diagrams/w3-pg4-separator-classifier.png";
as260.posterUrl = "/interactive-poster/air-classifier/index.html";
as260.posterTitle = "Dynamic Air Classifier (AS-260)";
as260.avatarId = "nadia";
as260.diagrams = AIR_CLASSIFIER_DIAGRAMS;
as260.hotspots = [
  { n: "01", name: "Feed Inlet Chute & Dispersion Plate", fn: "Pours flour onto a spinning dispersion disc entering the air curtain.", x: 24, y: 20 },
  { n: "02", name: "High-Speed Bladed Classifier Wheel", fn: "Rejects heavy starch particles while passing fine protein-rich flour inward.", x: 54, y: 42 },
  { n: "03", name: "Vertical Top Drive Motor & Fine-Air Outlet", fn: "Controls wheel cut-point speed beside the top fine-product exhaust duct.", x: 54, y: 18 },
  { n: "04", name: "Cutaway Cylindrical Chamber & Cone Body", fn: "Stationary angled guide vanes condition upward classifying airflow.", x: 68, y: 40 },
  { n: "05", name: "Coarse Discharge Cone & 4-Leg Frame", fn: "Discharges heavier starch-rich flour inside a braced four-leg stand.", x: 68, y: 74 },
];
as260.instructorTip = "Higher classifier wheel speed produces a finer cut-point with higher protein enrichment in the top stream, so adjust airflow and rpm together.";

const mx250 = MACHINES.find((m) => m.code === "SAGMA-MX-250")!;
mx250.name = "Batch Blender MX-250 (Double Ribbon)";
mx250.hasCutaway = true;
mx250.shortSpec = "Double Helical Ribbon | U-Trough | Bomb-Bay";
mx250.description = "Horizontal stainless U-trough batch blender using counter-wound inner and outer helical ribbons to homogenise wheat flour, white maize meal and fortification premixes rapidly before bomb-bay discharge.";
mx250.technicalSpecs = {
  "Rotor Architecture": "Counter-wound double helical ribbon shaft",
  "Vessel Design": "Brushed stainless horizontal U-trough",
  "Feed Inlets": "Twin top inlets + safety-grate hatch",
  "Discharge Gate": "Full-length pneumatic bomb-bay doors",
  "Drive System": "TEFC motor + cast-iron helical gearbox",
};
mx250.cardImage = "/assets/batch-blender-diagrams/mw6-dia7-mixback-system.png";
mx250.image = "/assets/batch-blender-diagrams/mw6-dia7-mixback-system.png";
mx250.posterUrl = "/interactive-poster/batch-blender/index.html";
mx250.posterTitle = "Batch Ribbon Blender (MX-250)";
mx250.avatarId = "nadia";
mx250.diagrams = BATCH_BLENDER_DIAGRAMS;
mx250.hotspots = [
  { n: "01", name: "Twin Top Inlets & Hinged Inspection Hatch", fn: "Accepts base meal and additive premix above a safety-grate hatch.", x: 34, y: 20 },
  { n: "02", name: "Counter-Wound Double Helical Ribbon Rotor", fn: "Opposing inner and outer ribbons mix stock both ways simultaneously.", x: 46, y: 46 },
  { n: "03", name: "Cutaway Stainless U-Trough Vessel", fn: "Smooth horizontal mixing trough with stiffener ribs and bolted end plates.", x: 24, y: 42 },
  { n: "04", name: "Helical Gearmotor, Gearbox & Control Box", fn: "Turns the ribbon shaft beside the digital batch-time control cabinet.", x: 80, y: 38 },
  { n: "05", name: "Bottom Bomb-Bay Discharge Gate & Frame", fn: "Pneumatic doors dump the entire homogenised batch cleanly in seconds.", x: 48, y: 76 },
];
mx250.instructorTip = "Keep the fill level below the top edge of the outer ribbon so flour folds over freely. Overfilling creates dead zones and lengthens required mix time.";

// Batch 11: Conditioning Controls and Check-Weighing (EP-53 to EP-57)
const ts260 = MACHINES.find((m) => m.code === "SAGMA-TS-260")!;
ts260.name = "Tempered Grain Scale TS-260 (500 kg)";
ts260.hasCutaway = true;
ts260.shortSpec = "500 kg Batch | 3 Load Cells | First-Break Feed";
ts260.description = "Batch net-weighing scale positioned between tempering bins and first-break rolls, recording exact conditioned wheat and white maize tonnage for accurate baseline extraction calculations.";
ts260.technicalSpecs = {
  "Batch Hopper Class": "500 kg suspended stainless net-weigher",
  "Mill Flow Position": "Tempering bin discharge to first break",
  "Load Sensing": "3 precision strain-gauge load-cell pillars",
  "Gate Actuation": "Dual pneumatic air cylinders on dump gate",
  "QA Role": "Baseline extraction yield denominator",
};
ts260.cardImage = "/assets/tempered-grain-scale-diagrams/w4-dia113-granex-mass-meter.png";
ts260.image = "/assets/tempered-grain-scale-diagrams/w4-dia113-granex-mass-meter.png";
ts260.posterUrl = "/interactive-poster/tempered-grain-scale/index.html";
ts260.posterTitle = "Tempered Grain Scale (TS-260)";
ts260.avatarId = "thabo";
ts260.diagrams = TEMPERED_GRAIN_SCALE_DIAGRAMS;
ts260.hotspots = [
  { n: "01", name: "Upper Surge Inlet & Regulating Gate", fn: "Buffers tempered grain entering from the conditioning rest bin.", x: 56, y: 18 },
  { n: "02", name: "Suspended Batch Weigh Hopper & Load Cells", fn: "Isolated stainless hopper recording exact net mass per 500 kg dump.", x: 60, y: 40 },
  { n: "03", name: "Pneumatic Cylinders & Lower Dump Gate", fn: "Rapidly releases each weighed batch into the lower surge chute.", x: 64, y: 58 },
  { n: "04", name: "HMI First-Break Totaliser & Cutaway Doors", fn: "Displays live t/h feed rate and shift cumulative tonnage.", x: 28, y: 40 },
  { n: "05", name: "Lower Surge Discharge & 4-Leg Frame", fn: "Feeds a smooth conditioned-grain ribbon toward first-break rolls.", x: 58, y: 78 },
];
ts260.instructorTip = "Always compare cumulative tempered grain scale tonnage against finished product scales at shift end to spot invisible shrinkage or moisture loss early.";

const cw150 = MACHINES.find((m) => m.code === "SAGMA-CW-150")!;
cw150.name = "Check-Weigher CW-150 (Inline)";
cw150.hasCutaway = true;
cw150.shortSpec = "2 500 g +/-5 g | Isolated Deck | Auto Reject";
cw150.description = "High-speed 3-section inline belt check-weigher verifying every sealed retail flour and white maize meal pack against legal weight tolerances and rejecting off-weight packs automatically.";
cw150.technicalSpecs = {
  "Target Pack Weight": "2 500 g +/-5 g (1 to 5 kg range)",
  "Conveyor Layout": "3-section infeed / weigh / outfeed belts",
  "Weighing Sensor": "Isolated single-point strain-gauge load cell",
  "Reject Mechanism": "Pneumatic diverter + lockable reject bin",
  "Compliance Role": "Trade-metrology pack weight assurance",
};
cw150.cardImage = "/assets/check-weigher-diagrams/adv8-kay-ray-belt-scale.png";
cw150.image = "/assets/check-weigher-diagrams/adv8-kay-ray-belt-scale.png";
cw150.posterUrl = "/interactive-poster/check-weigher/index.html";
cw150.posterTitle = "Inline Check-Weigher (CW-150)";
cw150.avatarId = "aisha";
cw150.diagrams = CHECK_WEIGHER_DIAGRAMS;
cw150.hotspots = [
  { n: "01", name: "Infeed Spacing Belt Conveyor & Guide Rails", fn: "Spaces retail packs cleanly one at a time before entering the weigh deck.", x: 24, y: 42 },
  { n: "02", name: "Isolated Weigh-Belt Deck & Load Cell", fn: "Measures each pack dynamically on a precision strain-gauge cantilever.", x: 48, y: 58 },
  { n: "03", name: "Overhead HMI Console & Tolerance Bar", fn: "Shows live weight readout, pass percentage and under/over alerts.", x: 48, y: 18 },
  { n: "04", name: "Pneumatic Diverter Rejector & Bin", fn: "Sweeps off-weight flagged packs off the belt into a secured QA bin.", x: 74, y: 56 },
  { n: "05", name: "3-Section Sanitary Frame, Motors & Feet", fn: "Rigid stainless chassis anchored on adjustable levelling feet.", x: 24, y: 74 },
];
cw150.instructorTip = "Check the gap between the infeed, weigh and outfeed belts daily so packs never drag across neighbouring belts during weighing.";

const mc220 = MACHINES.find((m) => m.code === "SAGMA-MC-220")!;
mc220.name = "Moisture Controller MC-220 (MYFC / MYFD)";
mc220.hasCutaway = true;
mc220.shortSpec = "Microwave Sensor | Inline | Auto Water Dose";
mc220.description = "Closed-loop inline microwave moisture control unit measuring live kernel moisture, bulk density and temperature in wheat and white maize to regulate conditioning water automatically.";
mc220.technicalSpecs = {
  "OEM Reference Class": "Buhler MYFC / MYFD / MOZG",
  "Measurement Method": "Inline microwave + bulk density + temp",
  "Control Strategy": "Closed-loop proportional water dosing",
  "Dosing Manifold": "Rotameter + brass solenoid & needle valve",
  "Target Uniformity": "+/-0.2% moisture stability",
};
mc220.cardImage = "/assets/moisture-controller-diagrams/w3-pg37-buhler-myfc.jpg";
mc220.image = "/assets/moisture-controller-diagrams/w3-pg37-buhler-myfc.jpg";
mc220.posterUrl = "/interactive-poster/moisture-controller/index.html";
mc220.posterTitle = "Moisture Controller (MYFC / MYFD)";
mc220.avatarId = "thabo";
mc220.diagrams = MOISTURE_CONTROLLER_DIAGRAMS;
mc220.hotspots = [
  { n: "01", name: "Vertical Sampling Chute & Bypass Hopper", fn: "Guides a steady vertical grain column through the measuring chamber.", x: 46, y: 20 },
  { n: "02", name: "Inline Microwave & Temp Sensor Chamber", fn: "PTFE ceramic window measuring kernel moisture and density live.", x: 46, y: 46 },
  { n: "03", name: "Water-Dosing Manifold & Brass Rotameter", fn: "Regulates conditioning water flow accurately from sensor feedback.", x: 70, y: 46 },
  { n: "04", name: "Digital Moisture Controller HMI Cabinet", fn: "Displays incoming moisture, target setpoint and live L/h water rate.", x: 24, y: 38 },
  { n: "05", name: "Structural Pedestal Stand & Discharge", fn: "Lower grain discharge transition inside a bolted four-leg stand.", x: 46, y: 74 },
];
mc220.instructorTip = "Calibrate microwave sensor offsets against oven-dry laboratory moisture tests whenever switching harvest lots or grain varieties.";

const ws130 = MACHINES.find((m) => m.code === "SAGMA-WS-130")!;
ws130.name = "Water Flow Meter WS-130 (0-800 L/h)";
ws130.hasCutaway = true;
ws130.shortSpec = "Electromagnetic | 0 to 800 L/h | Proportional Valve";
ws130.description = "Inline electromagnetic conditioning water flow meter skid combining a sediment Y-strainer, insulated induction sensor spool, modulating proportional control valve and digital flow transmitter.";
ws130.technicalSpecs = {
  "Metering Range": "0 to 800 L/h conditioning water",
  "Sensing Principle": "Electromagnetic induction spool + electrodes",
  "Control Actuator": "Motorised proportional regulating valve",
  "Protection Gear": "Y-strainer + brass pressure gauge + check valve",
  "Transmitter Output": "Live L/h flow rate + cumulative totaliser",
};
ws130.cardImage = "/assets/water-flow-meter-diagrams/w3-pg32-trans-flowmeter.jpg";
ws130.image = "/assets/water-flow-meter-diagrams/w3-pg32-trans-flowmeter.jpg";
ws130.posterUrl = "/interactive-poster/water-flow-meter/index.html";
ws130.posterTitle = "Water Flow Meter (WS-130)";
ws130.avatarId = "thabo";
ws130.diagrams = WATER_FLOW_METER_DIAGRAMS;
ws130.hotspots = [
  { n: "01", name: "Flanged Inlet Pipe, Y-Strainer & Gauge", fn: "Filters line debris and displays supply pressure before the sensor.", x: 22, y: 36 },
  { n: "02", name: "Electromagnetic Sensor Tube & Coils", fn: "External coils and electrodes measure clean water velocity accurately.", x: 46, y: 48 },
  { n: "03", name: "Motorised Proportional Control Valve", fn: "Modulates dosing rate automatically according to moisture demand.", x: 68, y: 38 },
  { n: "04", name: "Digital Flow Transmitter Display", fn: "Shows live conditioning water flow in L/h and shift total volume.", x: 46, y: 18 },
  { n: "05", name: "Sanitary Skid Frame, Header & Feet", fn: "Stainless skid with lower drip tray and four levelling feet.", x: 74, y: 78 },
];
ws130.instructorTip = "Flush the Y-strainer screen regularly if borehole or municipal water carries scale; partial clogging starves the dampener during peak tonnage.";

const sm330 = MACHINES.find((m) => m.code === "SAGMA-SM-330")!;
sm330.name = "Steam Conditioner SM-330 (8 t/h)";
sm330.hasCutaway = true;
sm330.shortSpec = "Low-Pressure Steam | 8 t/h | Paddle Agitator";
sm330.description = "Horizontal insulated low-pressure steam conditioner gently warming and softening white maize and wheat bran prior to degermination or first break using pitched stainless paddles and controlled steam injection.";
sm330.technicalSpecs = {
  "Nominal Throughput": "Up to 8 t/h continuous flow",
  "Steam Hardware": "Pressure-reducing manifold + condensate trap",
  "Mixing Element": "Slow pitched stainless paddle agitator shaft",
  "Pressure Seal": "Inlet rotary air-seal feeder",
  "Milling Benefit": "Pliable bran & cleaner germ separation",
};
sm330.cardImage = "/assets/steam-conditioner-diagrams/adv4-dia1-steam-conditioning.png";
sm330.image = "/assets/steam-conditioner-diagrams/adv4-dia1-steam-conditioning.png";
sm330.posterUrl = "/interactive-poster/steam-conditioner/index.html";
sm330.posterTitle = "Steam Conditioner (SM-330)";
sm330.avatarId = "thabo";
sm330.diagrams = STEAM_CONDITIONER_DIAGRAMS;
sm330.hotspots = [
  { n: "01", name: "Top Grain Inlet & Air-Seal Rotary Feeder", fn: "Prevents low-pressure steam from venting upward into the inlet chute.", x: 24, y: 20 },
  { n: "02", name: "Insulated Cylinder & Steam Jacket", fn: "Maintains even conditioning warmth along the horizontal barrel.", x: 40, y: 42 },
  { n: "03", name: "Pitched Paddle Agitator Shaft & Motor", fn: "Tumbles grain smoothly through steam vapour for uniform absorption.", x: 80, y: 48 },
  { n: "04", name: "Steam Supply Manifold & Condensate Trap", fn: "Controls dry low-pressure steam entry and drains condensate safely.", x: 56, y: 22 },
  { n: "05", name: "Conditioned-Grain Outlet & Pedestal Frame", fn: "Releases softened grain directly to the degerminator or roller mill.", x: 64, y: 74 },
];
sm330.instructorTip = "Drain condensate completely through the steam trap before opening steam to grain. Wet condensate slugs clog downstream chutes and spike maize germ moisture.";

// Batch 12: Pneumatics, Roll Gap Control and Sifting Variants (EP-58 to EP-62)
const pn300 = MACHINES.find((m) => m.code === "SAGMA-PN-300")!;
pn300.name = "Pneumatic Fan PN-300 (High-Pressure)";
pn300.hasCutaway = true;
pn300.shortSpec = "Backward-Curved Impeller | Volute | Belt Drive";
pn300.description = "High-pressure centrifugal pneumatic lift fan generating negative suction across wheat and white maize mill lift lines using a balanced backward-curved vane wheel, welded spiral volute and calibrated inlet damper.";
pn300.technicalSpecs = {
  "OEM Reference Class": "SAGMA W4 Diagrams 97 & 98 (High-Pressure Fan)",
  "Impeller Design": "Backward-curved centrifugal steel vane wheel",
  "Casing Architecture": "Welded spiral volute with top discharge duct",
  "Flow Regulation": "Calibrated axial inlet throttle damper",
  "Drive & Isolation": "TEFC motor, V-belts & vibration-isolated skid",
};
pn300.cardImage = "/assets/pneumatic-fan-diagrams/w4-dia97-centrifugal-fan.png";
pn300.image = "/assets/pneumatic-fan-diagrams/w4-dia97-centrifugal-fan.png";
pn300.posterUrl = "/interactive-poster/pneumatic-fan/index.html";
pn300.posterTitle = "Pneumatic Fan (PN-300)";
pn300.avatarId = "caleb";
pn300.diagrams = PNEUMATIC_FAN_DIAGRAMS;
pn300.hotspots = [
  { n: "01", name: "Axial Suction Inlet Cone & Throttle Damper", fn: "Regulates negative suction air entering the eye of the impeller.", x: 26, y: 46 },
  { n: "02", name: "High-Speed Curved-Blade Centrifugal Impeller", fn: "Accelerates air radially with high static efficiency and low dust build-up.", x: 36, y: 38 },
  { n: "03", name: "Welded Spiral Volute Casing & Discharge", fn: "Converts air velocity into steady lift pressure up the exhaust duct.", x: 52, y: 18 },
  { n: "04", name: "Slate-Blue TEFC Motor, V-Belts & Bearings", fn: "Drives the impeller shaft smoothly through multi-groove V-belts.", x: 76, y: 58 },
  { n: "05", name: "Vibration-Isolated Base Skid & Mounts", fn: "Absorbs fan vibration before it transmits into the mill floor slab.", x: 64, y: 84 },
];
pn300.instructorTip = "Never run a pneumatic fan with the inlet damper wide open during cold start-up. Throttle down to prevent motor overload until air density stabilises.";

const rg100 = MACHINES.find((m) => m.code === "SAGMA-RG-100")!;
rg100.name = "Roll Gap Controller RG-100 (Airtronic)";
rg100.hasCutaway = true;
rg100.shortSpec = "0.14 mm Nip | 0.01 mm Trim | Pneumatic Arms";
rg100.description = "Electro-pneumatic roll gap and parallelism controller regulating grinding nip clearance between paired chilled-iron rolls via double pneumatic cylinders, eccentric arms, micrometre handwheels and load-cell HMI feedback.";
rg100.technicalSpecs = {
  "OEM Reference Class": "Buhler MDDM / MDDO Airtronic / Simon Taper",
  "Nominal Nip Gap": "0.14 mm (0.01 mm micrometre trim increments)",
  "Engagement Action": "Double pneumatic cylinders + eccentric arms",
  "Parallelism Control": "Left / right load-cell monitoring & HMI readout",
  "Safety Interlock": "Auto roll disengagement on low feed level",
};
rg100.cardImage = "/assets/roll-gap-controller-diagrams/w4-dia8b-pneumatic-cylinder.png";
rg100.image = "/assets/roll-gap-controller-diagrams/w4-dia8b-pneumatic-cylinder.png";
rg100.posterUrl = "/interactive-poster/roll-gap-controller/index.html";
rg100.posterTitle = "Roll Gap Controller (RG-100)";
rg100.avatarId = "caleb";
rg100.diagrams = ROLL_GAP_CONTROLLER_DIAGRAMS;
rg100.hotspots = [
  { n: "01", name: "Paired Grinding Roll Cutaway Section", fn: "Chilled-iron fixed and moving rolls forming the precision horizontal nip.", x: 42, y: 38 },
  { n: "02", name: "Eccentric Arms & Pneumatic Cylinders", fn: "Engages and releases the movable roll cleanly under air pressure.", x: 56, y: 52 },
  { n: "03", name: "Micrometre Handwheel & Stepper Adjuster", fn: "Trims left and right roll clearance accurately in 0.01 mm steps.", x: 26, y: 56 },
  { n: "04", name: "Electronic Gap-Control HMI & Load Cell", fn: "Displays live gap setting, engagement status and L/R load balance.", x: 76, y: 20 },
  { n: "05", name: "Heavy Cast End-Frame Pedestal & Base", fn: "Provides rigid structural alignment so the nip stays parallel under load.", x: 48, y: 80 },
];
rg100.instructorTip = "Verify left and right load-cell readings match whenever resetting zero gap. Unbalanced taper overheats one end of the roll and creates uneven flour extraction.";

const bd130 = MACHINES.find((m) => m.code === "SAGMA-BD-130")!;
bd130.name = "Bran Duster BD-130 (MKLA Family)";
bd130.hasCutaway = true;
bd130.shortSpec = "Fine Screen Basket | Gentle Paddles | 0.5-1% Flour";
bd130.description = "Horizontal bran duster gently dislodging the final adhering flour film from broad wheat bran flakes through a fine 12-sided perforated screen basket without pulverising bran specks.";
bd130.technicalSpecs = {
  "OEM Reference Class": "Bran Duster / Buhler MKLA Family",
  "Screen Basket": "12-sided fine perforated stainless mantle",
  "Rotor Action": "Gentle pitched dusting paddles",
  "Extraction Gain": "Recovers final 0.5 to 1.0% fine flour",
  "Discharge Streams": "Dusted flour / clean broad bran",
};
bd130.cardImage = "/assets/bran-finisher-diagrams/w4-dia78-bran-finisher.png";
bd130.image = "/assets/bran-finisher-diagrams/w4-dia78-bran-finisher.png";
bd130.posterUrl = "/interactive-poster/bran-duster/index.html";
bd130.posterTitle = "Bran Duster (BD-130)";
bd130.avatarId = "aisha";
bd130.diagrams = BRAN_FINISHER_DIAGRAMS;
bd130.hotspots = [
  { n: "01", name: "Tangential Bran-Stock Inlet Chute", fn: "Introduces coarse wheat bran flakes smoothly into the dusting chamber.", x: 24, y: 18 },
  { n: "02", name: "Gentle Dusting Beater Rotor & Paddles", fn: "Dislodges fine adhering flour while keeping broad bran flakes intact.", x: 40, y: 46 },
  { n: "03", name: "Fine Polygonal Perforated Screen Basket", fn: "Passes dusted flour through while retaining clean broad bran.", x: 60, y: 42 },
  { n: "04", name: "Slate-Blue Side Drive Motor & V-Belt Guard", fn: "Drives the paddle rotor via enclosed multi-groove V-belts.", x: 82, y: 58 },
  { n: "05", name: "Flour Throughs Hopper, Tail Bran & Frame", fn: "Separates recovered flour throughs from clean tail-end bran discharge.", x: 48, y: 78 },
];
bd130.instructorTip = "Inspect the fine screen basket for pinholes weekly. A torn screen drops dark bran specks directly into your low-grade flour stream.";

const sg180 = MACHINES.find((m) => m.code === "SAGMA-SG-180")!;
sg180.name = "Semolina Grader SG-180 (3-Deck)";
sg180.hasCutaway = true;
sg180.shortSpec = "3 Stacked Decks | 16 Air Gates | Twin Vibromotors";
sg180.description = "Triple-deck oscillating semolina grader classifying wheat semolina into coarse, medium and fine pure streams using 16 balanced upward aspiration gates and counter-rotating 7-degree vibromotors.";
sg180.technicalSpecs = {
  "Curriculum Reference": "SAGMA W4 Diagram 62 Section",
  "Deck Configuration": "3 stacked oscillating grading sieve decks",
  "Aspiration Control": "16 air gates + exhaust throttle valve",
  "Vibromotor Drive": "2 x 0.18 kW @ 590 rpm (7 deg throw)",
  "Suspension": "4 hollow rubber oscillation springs",
};
sg180.cardImage = "/assets/semolina-grader-diagrams/w4-dia62-purifier-section.png";
sg180.image = "/assets/semolina-grader-diagrams/w4-dia62-purifier-section.png";
sg180.posterUrl = "/interactive-poster/semolina-grader/index.html";
sg180.posterTitle = "Semolina Grader (SG-180)";
sg180.avatarId = "nadia";
sg180.diagrams = SEMOLINA_GRADER_DIAGRAMS;
sg180.hotspots = [
  { n: "01", name: "Product Inlet & Feed Spreader Gate", fn: "Spreads wheat semolina evenly across the full width of the top deck.", x: 18, y: 34 },
  { n: "02", name: "Air Hood & 16 Aspiration Gates", fn: "Balances upward air lift across compartments to float light bran specks.", x: 52, y: 26 },
  { n: "03", name: "Triple Oscillating Grading Sieve Decks", fn: "Separates coarse, medium and fine pure semolina fractions cleanly.", x: 50, y: 52 },
  { n: "04", name: "7-Degree Twin Vibromotors & Springs", fn: "Drives smooth linear oscillation on four hollow rubber springs.", x: 20, y: 66 },
  { n: "05", name: "Throughs Hopper & Overtails Box", fn: "Collects graded pure semolina separately from tail-end overtails.", x: 76, y: 68 },
];
sg180.instructorTip = "Check deck cloth tension and brush cleaners across all three layers. Sagging cloth causes semolina to pool along one side and ruins air stratification.";

const gr140 = MACHINES.find((m) => m.code === "SAGMA-GR-140")!;
gr140.name = "Grits Aspirator GR-140 (Maize)";
gr140.hasCutaway = true;
gr140.shortSpec = "Closed-Circuit Air | Quadrant Damper | Maize Grits";
gr140.description = "Closed-circuit air-recycling aspirator cleaning degermed white maize grits by lifting light beeswing and loose hull inside a rising air column before settling them into a bottom auger and airlock.";
gr140.technicalSpecs = {
  "OEM Reference Class": "Closed-Circuit Grits Aspirator (M4 PG78)",
  "Primary Stock": "Degermed white maize grits",
  "Air Circuit": "Internal closed-loop air recycling",
  "Velocity Control": "Calibrated quadrant throttle damper",
  "Light Discharge": "Expansion settling chamber + auger + airlock",
};
gr140.cardImage = "/assets/grits-aspirator-diagrams/m4-pg78-ocrim-turbo-aspirator.png";
gr140.image = "/assets/grits-aspirator-diagrams/m4-pg78-ocrim-turbo-aspirator.png";
gr140.posterUrl = "/interactive-poster/grits-aspirator/index.html";
gr140.posterTitle = "Grits Aspirator (GR-140)";
gr140.avatarId = "thabo";
gr140.diagrams = GRITS_ASPIRATOR_DIAGRAMS;
gr140.hotspots = [
  { n: "01", name: "Feed Hopper & Counterweighted Gate", fn: "Distributes white maize grits into a thin even curtain across the channel.", x: 26, y: 20 },
  { n: "02", name: "Rising Aspiration Channel & Sight Glass", fn: "Shows heavy clean grits falling past lifted beeswing and light hull.", x: 34, y: 48 },
  { n: "03", name: "Air-Velocity Throttle Damper & Hood", fn: "Tunes exact upward air velocity for clean maize beeswing separation.", x: 52, y: 18 },
  { n: "04", name: "Expansion Settling Chamber & Auger", fn: "Drops lifted hull into a bottom screw feeding the rotary airlock.", x: 68, y: 46 },
  { n: "05", name: "Recirculating Blower, Duct & Clean Outlet", fn: "Returns cleaned air beneath the curtain above the pure grits spout.", x: 58, y: 78 },
];
gr140.instructorTip = "Look through the sight glass under full load. You want a crisp curtain where fluffy beeswing floats cleanly upward without carrying bright white grits away.";

// Batch 13: End-of-Line Packing, Cleaners and Flour Collector (EP-63 to EP-66)
const fc200 = MACHINES.find((m) => m.code === "SAGMA-FC-200")!;
fc200.name = "Flour Collector FC-200 (Pneumatic Cyclone)";
fc200.hasCutaway = true;
fc200.shortSpec = "Tangential Cyclone | Throttle Valve | Star Airlock";
fc200.description = "Pneumatic-lift flour collector cyclone recovering conveyed wheat flour and white maize stock from individual mill lift lines using an adjustable top throttle damper and sealed bottom rotary airlock.";
fc200.technicalSpecs = {
  "OEM Reference Class": "SAGMA Adv 7 Diagram 36 Pneumatic Cyclone",
  "Air-Flow Regulation": "Individual lift throttle damper valve",
  "Separation Principle": "High-efficiency centrifugal vortex",
  "Apex Seal": "Motorised multi-vane rotary airlock",
  "Discharge Routing": "Clean air to filter / stock to sifter",
};
fc200.cardImage = "/assets/flour-collector-diagrams/adv7-dia36-pneumatic-cyclone.png";
fc200.image = "/assets/flour-collector-diagrams/adv7-dia36-pneumatic-cyclone.png";
fc200.posterUrl = "/interactive-poster/flour-collector/index.html";
fc200.posterTitle = "Flour Collector (FC-200)";
fc200.avatarId = "nadia";
fc200.diagrams = FLOUR_COLLECTOR_DIAGRAMS;
fc200.hotspots = [
  { n: "01", name: "Pneumatic Lift Tangential Inlet Duct", fn: "Introduces conveyed flour stock tangentially to establish steady vortex swirl.", x: 26, y: 18 },
  { n: "02", name: "Upper Separator Barrel & Throttle Tube", fn: "Houses the central exhaust tube and throttle valve balancing each lift.", x: 64, y: 16 },
  { n: "03", name: "Tapered Conical Flour Collection Body", fn: "Guides separated flour downward cleanly without bridging or hang-up.", x: 58, y: 48 },
  { n: "04", name: "Bottom Rotary Airlock & Flour Spout", fn: "Maintains vacuum seal while discharging collected flour continuously.", x: 56, y: 74 },
  { n: "05", name: "Structural 4-Leg Frame & Exhaust Header", fn: "Supports the collector beneath the top pneumatic exhaust manifold.", x: 28, y: 46 },
];
fc200.instructorTip = "Check the bottom rotary airlock wiper blades regularly. Air leaking upward into the cone destroys vortex separation and pulls good flour into the dust filter.";

const sv300 = MACHINES.find((m) => m.code === "SAGMA-SV-300")!;
sv300.name = "Sieve Cleaner Set SV-300 (Nova)";
sv300.hasCutaway = true;
sv300.shortSpec = "3-Leg Nova Cleaners | Bristles | Rubber Balls";
sv300.description = "Plansifter sieve cleaner assembly mounted on an angled inspection bench, showcasing laminated sieve frames, perforated back-wire grids, gliding three-legged Nova cleaners, bristle pads and bouncing rubber balls.";
sv300.technicalSpecs = {
  "OEM Reference Class": "SAGMA W4 Diagrams 48 & 54 (Nova System)",
  "Mesh Support": "Perforated stainless back-wire cleaner grid",
  "Cleaner Mix": "3-legged Nova, dual bristle pads & rubber balls",
  "Action": "Orbital glide + upward bounce clearing",
  "Maintenance Check": "Inspect bristle wear & cloth tension weekly",
};
sv300.cardImage = "/assets/sieve-cleaner-set-diagrams/w4-dia54-nova-sieve-cleaners.png";
sv300.image = "/assets/sieve-cleaner-set-diagrams/w4-dia54-nova-sieve-cleaners.png";
sv300.posterUrl = "/interactive-poster/sieve-cleaner-set/index.html";
sv300.posterTitle = "Sieve Cleaner Set (SV-300)";
sv300.avatarId = "nadia";
sv300.diagrams = SIEVE_CLEANER_SET_DIAGRAMS;
sv300.hotspots = [
  { n: "01", name: "Laminated Sieve Frame & Tensioned Nylon Mesh", fn: "Rigid cassette carrying taut bolting cloth stretched across internal ribs.", x: 28, y: 36 },
  { n: "02", name: "Perforated Back-Wire Cleaner Grid & Pan", fn: "Stainless support grid carrying cleaners beneath the fine mesh cloth.", x: 34, y: 54 },
  { n: "03", name: "3-Legged Nova Cleaners & Bristle Brushes", fn: "Orbit smoothly across the back-wire grid to keep fine apertures open.", x: 42, y: 26 },
  { n: "04", name: "Captive Rubber Cleaner Balls & Retainers", fn: "Bounce against the mesh underside to dislodge stubborn flour blinding.", x: 70, y: 42 },
  { n: "05", name: "Workshop Inspection Bench & Clamping Frame", fn: "Welded angled frame with latches and levelling feet for QA checks.", x: 54, y: 74 },
];
sv300.instructorTip = "Replace flattened rubber balls and worn Nova legs during every scheduled plansifter repack. Blinded sieves recirculate flour and overload downstream passages.";

const sw220 = MACHINES.find((m) => m.code === "SAGMA-SW-220")!;
sw220.name = "Bag Sewing Unit SW-220 (Auto Station)";
sw220.hasCutaway = true;
sw220.shortSpec = "Fold-Over + Crepe Tape | Pedestal | Stitch HMI";
sw220.description = "Automatic bag closing and sewing station combining an infeed belt conveyor, fold-over bag-top former, crepe-tape dispenser, telescopic height-adjustable pedestal and high-speed chain-stitch sewing head.";
sw220.technicalSpecs = {
  "OEM Reference Class": "Buhler Automatic Bag Closing Station (MW6 Dia 17)",
  "Closure Method": "Fold-over mouth + crepe-tape chain stitch",
  "Height Adjustment": "Telescopic pedestal + lead-screw handwheel",
  "Conveyor Drive": "Textured rubber belt + slate-blue gearmotor",
  "Controls": "Digital stitch-counter HMI cabinet",
};
sw220.cardImage = "/assets/bag-sewing-unit-diagrams/mw6-dia17-bag-closing-station.png";
sw220.image = "/assets/bag-sewing-unit-diagrams/mw6-dia17-bag-closing-station.png";
sw220.posterUrl = "/interactive-poster/bag-sewing-unit/index.html";
sw220.posterTitle = "Bag Sewing Unit (SW-220)";
sw220.avatarId = "aisha";
sw220.diagrams = BAG_SEWING_UNIT_DIAGRAMS;
sw220.hotspots = [
  { n: "01", name: "Belt-Driven Bag-Top Infeed Conveyor & Guide Rails", fn: "Carries filled 25 kg sacks steadily under the closing throat.", x: 24, y: 60 },
  { n: "02", name: "Fold-Over Bag-Top Former & Crepe-Tape Dispenser", fn: "Folds bag mouths neatly with crepe tape prior to stitching.", x: 32, y: 34 },
  { n: "03", name: "High-Speed Industrial Sewing Head & Thread Cone Tree", fn: "Applies a tight dust-free chain stitch across each sack top.", x: 60, y: 26 },
  { n: "04", name: "Telescopic Pedestal Column, Handwheel & Control Box", fn: "Adjusts head height cleanly for 10 kg to 50 kg bag sizes.", x: 74, y: 48 },
  { n: "05", name: "Conveyor Frame, Drive Motor & Levelling Feet", fn: "Rigid tubular floor frame keeping belt tracking aligned.", x: 62, y: 80 },
];
sw220.instructorTip = "Clean flour dust out of the looper and needle plate every shift. Dry lint buildup causes skipped stitches and thread breaks during peak packing runs.";

const pl500 = MACHINES.find((m) => m.code === "SAGMA-PL-500")!;
pl500.name = "Robotic Palletiser PL-500 (4-Axis)";
pl500.hasCutaway = true;
pl500.shortSpec = "4-Axis Parallelogram | Pneumatic Gripper | Block Stack";
pl500.description = "Four-axis articulated robotic bag palletiser transferring flattened 25 kg wheat flour and white maize meal sacks from an infeed roller conveyor onto timber pallets in interlocked block-stacked layers.";
pl500.technicalSpecs = {
  "OEM Reference Class": "OCME PAF/S / 4-Axis Robot (MW6 Dia 22)",
  "Arm Kinematics": "4-axis parallelogram linkage + servo drives",
  "End-Effector": "Pneumatic parallel-finger fork gripper",
  "Stack Pattern": "Interlocked cross-tie block layers",
  "Cell Protection": "Rear/side guard fence + anchored pedestal",
};
pl500.cardImage = "/assets/robotic-palletiser-diagrams/mw6-dia22-ocme-palletiser.png";
pl500.image = "/assets/robotic-palletiser-diagrams/mw6-dia22-ocme-palletiser.png";
pl500.posterUrl = "/interactive-poster/robotic-palletiser/index.html";
pl500.posterTitle = "Robotic Palletiser (PL-500)";
pl500.avatarId = "caleb";
pl500.diagrams = ROBOTIC_PALLETISER_DIAGRAMS;
pl500.hotspots = [
  { n: "01", name: "Bag-Flattening Infeed Roller Conveyor", fn: "Squarely presents flattened 25 kg sacks at the pick-up datum.", x: 22, y: 58 },
  { n: "02", name: "Heavy Cast Pedestal Base & Slewing Turret", fn: "Anchored floor base carrying the rotating waist slewing ring.", x: 42, y: 74 },
  { n: "03", name: "4-Axis Parallelogram Arms & Servo Drives", fn: "Articulates rapid pick-and-place swings while keeping wrist level.", x: 38, y: 26 },
  { n: "04", name: "Pneumatic Parallel-Finger Bag Gripper", fn: "Forks cleanly under and clamps filled sacks without tearing.", x: 56, y: 24 },
  { n: "05", name: "Timber Pallet Stack, Lift Frame & Guard", fn: "Builds stable interlocked block stacks inside the guarded cell.", x: 78, y: 64 },
];
pl500.instructorTip = "Always alternate bag orientation on every layer (cross-tie block stacking). Column-stacked pallets shift quickly during forklift turning and break in transit.";

// Batch 14: Quality Assurance Laboratory Suite (EP-67 to EP-71) - FINAL 5 MACHINES (71/71)
const ni100 = MACHINES.find((m) => m.code === "SAGMA-NI-100")!;
ni100.name = "NIR Analyser NI-100 (Model 860)";
ni100.hasCutaway = true;
ni100.shortSpec = "Near-Infrared | Protein / Moisture / Ash | <45 s";
ni100.description = "Benchtop near-infrared grain and flour analyser using a quartz sample cell, tungsten-halogen monochromator optics and live spectrogram HMI to measure protein, moisture, ash and starch rapidly without chemicals.";
ni100.technicalSpecs = {
  "OEM Reference Class": "Model 860 / Infratec NIR Class (Adv 3)",
  "Optical Mode": "Near-infrared transmission & reflectance",
  "Sample Cuvette": "Gravity-fed quartz measurement cell",
  "Analysis Time": "Under 45 seconds per sample",
  "Parameters": "Moisture, Protein, Ash, Oil & Starch",
};
ni100.cardImage = "/assets/nir-analyser-diagrams/adv3-pg10-nir-model-860.png";
ni100.image = "/assets/nir-analyser-diagrams/adv3-pg10-nir-model-860.png";
ni100.posterUrl = "/interactive-poster/nir-analyser/index.html";
ni100.posterTitle = "NIR Analyser (NI-100)";
ni100.avatarId = "aisha";
ni100.diagrams = NIR_ANALYSER_DIAGRAMS;
ni100.hotspots = [
  { n: "01", name: "Top Grain Sample Funnel & Optical Quartz Cell", fn: "Feeds whole grain or flour uniformly through the optical measurement window.", x: 36, y: 18 },
  { n: "02", name: "Tungsten-Halogen Source & Monochromator Grating", fn: "Internal optical bench scanning near-infrared absorbance wavelengths.", x: 56, y: 38 },
  { n: "03", name: "Sample Drawer, Discharge Tray & Cup", fn: "Collects analysed grain cleanly below the quartz sample cuvette.", x: 36, y: 54 },
  { n: "04", name: "Front Touchscreen Spectrogram & Protein/Moisture HMI", fn: "Displays live NIR absorbance curves and instant composition readouts.", x: 74, y: 42 },
  { n: "05", name: "Rigid Steel Lab Bench, Feet & Power Module", fn: "Anti-vibration bench protecting delicate optical alignment.", x: 24, y: 78 },
];
ni100.instructorTip = "Check NIR moisture and protein bias against oven-dry and reference laboratory tests every week. Always keep the quartz cell window spotless.";

const fn110 = MACHINES.find((m) => m.code === "SAGMA-FN-110")!;
fn110.name = "Falling Number Tester FN-110 (Hagberg)";
fn110.hasCutaway = true;
fn110.shortSpec = "100 C Bath | Twin Viscometer Tubes | Alpha-Amylase";
fn110.description = "Hagberg-Perten falling number instrument evaluating alpha-amylase enzyme activity and sprout damage in wheat by timing weighted stirrer plungers falling through gelatinised flour-water slurry in a boiling water bath.";
fn110.technicalSpecs = {
  "OEM Reference Class": "Hagberg-Perten Falling Number (Adv 3 PG13/15)",
  "Bath Temperature": "100.0 C (altitude-corrected boiling point)",
  "Test Method": "Automated stirring + gravity plunger drop time",
  "Sample Standard": "7.0 g flour corrected to 14% moisture basis",
  "Indicative Result": "FN 312 s (sound milling wheat)",
};
fn110.cardImage = "/assets/falling-number-tester-diagrams/adv3-pg13-hagberg-falling-number.png";
fn110.image = "/assets/falling-number-tester-diagrams/adv3-pg13-hagberg-falling-number.png";
fn110.posterUrl = "/interactive-poster/falling-number-tester/index.html";
fn110.posterTitle = "Falling Number Tester (FN-110)";
fn110.avatarId = "aisha";
fn110.diagrams = FALLING_NUMBER_TESTER_DIAGRAMS;
fn110.hotspots = [
  { n: "01", name: "Precision Boiling Water Bath & Condenser Tower", fn: "Maintains steady boiling temperature with minimal steam loss.", x: 28, y: 52 },
  { n: "02", name: "Twin Glass Viscometer Tubes & Slurry", fn: "Holds duplicate flour-water slurry samples inside the bath.", x: 46, y: 44 },
  { n: "03", name: "Automated Stirrer-Viscometer Plunger Head", fn: "Stirs the slurry cleanly before timing the weighted plunger drop.", x: 46, y: 18 },
  { n: "04", name: "Digital Timer, Temp Controller & HMI", fn: "Reports Falling Number seconds and bath temperature live.", x: 78, y: 46 },
  { n: "05", name: "Stainless Lab Chassis, Tube Rack & Stand", fn: "Supports the boiling bath and cooling tube rack cleanly.", x: 24, y: 78 },
];
fn110.instructorTip = "Always apply altitude correction for Highveld labs (e.g. Johannesburg/Pretoria). Lower boiling points slightly lengthen gelation and skew raw Falling Number readings.";

const gl120 = MACHINES.find((m) => m.code === "SAGMA-GL-120")!;
gl120.name = "Gluten Washer GL-120 (Model 6000 / 2000)";
gl120.hasCutaway = true;
gl120.shortSpec = "88 um Sieve | 2% NaCl Wash | Index Centrifuge";
gl120.description = "Glutomatic wet gluten washer paired with a high-speed Index centrifuge, rinsing starch out of wheat flour dough with buffered 2% NaCl saline before spinning through fine sieve cassettes to quantify gluten strength.";
gl120.technicalSpecs = {
  "OEM Reference Class": "Model 6000 Washer / Model 2000 Centrifuge (Adv 3)",
  "Wash Solution": "Buffered 2.0% NaCl saline",
  "Sieve Mesh": "88-micron polyester sieve cups",
  "Standard Cycle": "20 s mix / 5:00 min automated wash",
  "Strength Readout": "Gluten Index (GI % retained)",
};
gl120.cardImage = "/assets/gluten-washer-diagrams/adv3-pg27-gluten-washer-6000.png";
gl120.image = "/assets/gluten-washer-diagrams/adv3-pg27-gluten-washer-6000.png";
gl120.posterUrl = "/interactive-poster/gluten-washer/index.html";
gl120.posterTitle = "Gluten Washer (GL-120)";
gl120.avatarId = "aisha";
gl120.diagrams = GLUTEN_WASHER_DIAGRAMS;
gl120.hotspots = [
  { n: "01", name: "Twin Wash Chambers & 88-Micron Sieve Cups", fn: "Kneads dough gently while rinsing soluble starch away through fine mesh.", x: 24, y: 44 },
  { n: "02", name: "Overhead Salt-Solution Carboy & Peristaltic Pump", fn: "Meters steady 2% NaCl wash solution directly into both chambers.", x: 26, y: 20 },
  { n: "03", name: "High-Speed Gluten Index Centrifuge & Cassette", fn: "Spins washed wet gluten to measure protein network strength.", x: 74, y: 44 },
  { n: "04", name: "Front Wash-Cycle Control Panel & Timer HMI", fn: "Tracks mix time, wash cycle countdown and GI% results.", x: 30, y: 58 },
  { n: "05", name: "Drain Manifold, Catch Tank & Lab Bench Stand", fn: "Routes milky starch-water cleanly into the under-bench tank.", x: 52, y: 78 },
];
gl120.instructorTip = "Keep saline temperature consistent between 22 C and 24 C. Cold wash water stiffens gluten artificially and distorts both wet gluten yield and Gluten Index.";

const my130 = MACHINES.find((m) => m.code === "SAGMA-MY-130")!;
my130.name = "Mycotoxin Reader MY-130 (Lateral Flow)";
my130.hasCutaway = true;
my130.shortSpec = "Aflatoxin / Fumonisin | UV/LED Scan | ppb Printout";
my130.description = "Rapid lateral-flow mycotoxin optical reader screening intake white maize and wheat extracts for aflatoxin, fumonisin and DON using a UV/LED fluorometric scan head, vortex extraction shaker and quantitative ppb printer.";
my130.technicalSpecs = {
  "Detection Principle": "UV/LED fluorometric lateral-flow reader",
  "Primary Targets": "Aflatoxin (ppb), Fumonisin (ppm), DON",
  "Scan Duration": "3 to 5 minutes post extraction",
  "Sample Prep": "Ground sub-sample + vortex extraction shaker",
  "Compliance Record": "Thermal printed quantitative ticket",
};
my130.cardImage = "/assets/mycotoxin-reader-diagrams/adv3-pg14-haubelt-lab-mill.png";
my130.image = "/assets/mycotoxin-reader-diagrams/adv3-pg14-haubelt-lab-mill.png";
my130.posterUrl = "/interactive-poster/mycotoxin-reader/index.html";
my130.posterTitle = "Mycotoxin Reader (MY-130)";
my130.avatarId = "aisha";
my130.diagrams = MYCOTOXIN_READER_DIAGRAMS;
my130.hotspots = [
  { n: "01", name: "Lateral-Flow Test Strip Carrier & Slot", fn: "Positions immunoassay strip cassettes accurately for optical reading.", x: 32, y: 54 },
  { n: "02", name: "UV/LED Fluorometric Optical Scan Head", fn: "Glides across the strip window quantifying control and test bands.", x: 34, y: 38 },
  { n: "03", name: "Extraction Shaker, Pipette Rack & Vials", fn: "Prepares homogeneous maize or wheat extract dilutions rapidly.", x: 74, y: 42 },
  { n: "04", name: "Quantitative ppb Readout HMI & Printer", fn: "Reports SA regulatory pass/fail limits and prints batch tickets.", x: 38, y: 20 },
  { n: "05", name: "Lab Benchtop Console, Tray & Levelling Feet", fn: "Provides stable spill-contained bench workspace for food-safety tests.", x: 52, y: 78 },
];
my130.instructorTip = "Representative intake sampling matters more than the reader itself. Mycotoxins cluster in hot spots, so grind and riffle the full composite truck probe before extracting.";

const fs140 = MACHINES.find((m) => m.code === "SAGMA-FS-140")!;
fs140.name = "Farinograph FS-140 (Brabender Class)";
fs140.hasCutaway = true;
fs140.shortSpec = "300 g Sigma Bowl | 500 BU Curve | Water Absorption";
fs140.description = "Brabender-class dough rheology farinograph measuring water absorption, dough development time and mixing stability by kneading flour-water dough inside a jacketed 300 g sigma-blade bowl linked to a precision torque dynamometer.";
fs140.technicalSpecs = {
  "OEM Reference Class": "Brabender Farinograph (W5 Diagram 30a)",
  "Mixing Bowl": "300 g stainless jacketed Z-blade sigma trough",
  "Target Peak": "500 BU consistency line",
  "Key Metrics": "Absorption %, Development Time & Stability",
  "Temp Control": "30.0 C circulating water bath",
};
fs140.cardImage = "/assets/farinograph-diagrams/w5-dia30a-brabender-farinograph.png";
fs140.image = "/assets/farinograph-diagrams/w5-dia30a-brabender-farinograph.png";
fs140.posterUrl = "/interactive-poster/farinograph/index.html";
fs140.posterTitle = "Farinograph (FS-140)";
fs140.avatarId = "aisha";
fs140.diagrams = FARINOGRAPH_DIAGRAMS;
fs140.hotspots = [
  { n: "01", name: "300 g Sigma-Blade Mixing Bowl", fn: "Jacketed twin-trough bowl kneading dough with counter-rotating Z-blades.", x: 32, y: 48 },
  { n: "02", name: "Graduated Glass Burette & Titration Stand", fn: "Adds exact distilled water volumes to centre the curve at 500 BU.", x: 24, y: 24 },
  { n: "03", name: "Precision Torque Dynamometer & Drive Motor", fn: "Translates dough mixing resistance directly into Brabender Units.", x: 42, y: 36 },
  { n: "04", name: "Live Farinogram Chart & Torque Console", fn: "Plots the characteristic 500 BU curve and calculates stability.", x: 74, y: 42 },
  { n: "05", name: "Water-Bath Circulator, Base & Lab Stand", fn: "Holds bowl jacket steady at 30.0 C throughout every test run.", x: 52, y: 78 },
];
fs140.instructorTip = "Always allow the water circulator to stabilise at 30.0 C and scrape the bowl walls gently during the first minute so no dry flour pockets distort the peak.";

// Flagships first within the catalogue order shown on the portal
const FLAG_ORDER = ["RM-400", "PS-820", "DG-110", "PF-305", "AS-210", "HM-500"];
const rank = (m: PortalMachine) => { const i = FLAG_ORDER.findIndex((c) => m.code.endsWith(c)); return i < 0 ? 99 : i; };
/** Milling-line order (stage sequence) used for Previous / Next navigation. */
export const LINE_ORDER = [...MACHINES];
MACHINES.sort((a, b) => rank(a) - rank(b) || a.id - b.id);
