import {
  BUCKET_ELEVATOR_DIAGRAMS,
  CHAIN_CONVEYOR_DIAGRAMS,
  DESTONER_CLOUDINARY_DIAGRAMS,
  PLANSIFTER_DIAGRAMS,
  PURIFIER_DIAGRAMS,
  ROLLER_MILL_DIAGRAMS,
  SCREW_CONVEYOR_DIAGRAMS,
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

// Flagships first within the catalogue order shown on the portal
const FLAG_ORDER = ["RM-400", "PS-820", "DG-110", "PF-305", "AS-210", "HM-500"];
const rank = (m: PortalMachine) => { const i = FLAG_ORDER.findIndex((c) => m.code.endsWith(c)); return i < 0 ? 99 : i; };
/** Milling-line order (stage sequence) used for Previous / Next navigation. */
export const LINE_ORDER = [...MACHINES];
MACHINES.sort((a, b) => rank(a) - rank(b) || a.id - b.id);
