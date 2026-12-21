import {
  ASPIRATOR_DIAGRAMS,
  BUCKET_ELEVATOR_DIAGRAMS,
  CHAIN_CONVEYOR_DIAGRAMS,
  COMBI_SEPARATOR_DIAGRAMS,
  DEGERMINATOR_DIAGRAMS,
  DESTONER_CLOUDINARY_DIAGRAMS,
  HAMMER_MILL_DIAGRAMS,
  INDENTED_CYLINDER_DIAGRAMS,
  INTENSIVE_DAMPENER_DIAGRAMS,
  OPTICAL_SORTER_DIAGRAMS,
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

// Flagships first within the catalogue order shown on the portal
const FLAG_ORDER = ["RM-400", "PS-820", "DG-110", "PF-305", "AS-210", "HM-500"];
const rank = (m: PortalMachine) => { const i = FLAG_ORDER.findIndex((c) => m.code.endsWith(c)); return i < 0 ? 99 : i; };
/** Milling-line order (stage sequence) used for Previous / Next navigation. */
export const LINE_ORDER = [...MACHINES];
MACHINES.sort((a, b) => rank(a) - rank(b) || a.id - b.id);
