export interface MachineDiagram {
  id: string;
  title: string;
  url: string;
}

export interface SagmaAvatar {
  id: "nadia" | "aisha" | "caleb" | "thabo";
  name: string;
  role: string;
  image: string;
  characterSheetUrl: string;
  categories: string[];
  greeting: string;
}

const CLOUD_BASE = "https://res.cloudinary.com/ddfuc0ktg/image/upload/f_auto,q_auto";

export const DESTONER_CLOUDINARY_DIAGRAMS: MachineDiagram[] = [
  {
    id: "w3-pg12",
    title: "Vibro Dry-Destoner Cutaway & Zones (W3 PG12)",
    url: `${CLOUD_BASE}/Canva_W3_PG12_Vibro_Dry_Destoner_s8rvd0`,
  },
  {
    id: "m3-pg7",
    title: "Dry Destoner Operating Principle (M3 PG7)",
    url: `${CLOUD_BASE}/Canva_M3_PG7_Dry_Destoner_NoText_wc9vut`,
  },
  {
    id: "air-stream",
    title: "Air Stream & Separating Screen Schematic",
    url: `${CLOUD_BASE}/Canva_Destoner_Air_Stream_Diagram_vesaeg`,
  },
  {
    id: "diagram-59",
    title: "Diagram 59: Vibrating Motor Drive & Adjustable Weights",
    url: "/assets/destoner-diagrams/diagram-59-vibromotor-drive.png",
  },
  {
    id: "diagram-60",
    title: "Diagram 60: 4-Step Motion Sequence with Vibromotor",
    url: "/assets/destoner-diagrams/diagram-60-motion-sequence.png",
  },
  {
    id: "mtsd-studio-ref",
    title: "Buhler MTSD-120/120 4-Angle Assembly Reference",
    url: "/assets/destoner-diagrams/mtsd-studio-4-angle-reference.jpg",
  },
];

export const BUCKET_ELEVATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "be-photoreal-labelled",
    title: "Bucket Elevator Photorealistic Labelled View",
    url: `${CLOUD_BASE},e_trim:10/Bucket_Elevator_-_Photorealistic_with_labeling_yfr7px`,
  },
];

export const CHAIN_CONVEYOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "cc-cutaway-photo",
    title: "Horizontal Chain Conveyor Cutaway (Diagram 90)",
    url: `${CLOUD_BASE}/Chain_Conveyor_lezw9x`,
  },
];

export const PURIFIER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "pf-diagram-56",
    title: "Diagram 56: Purifier Stock Flow (Throughs, Overtails & Aspiration)",
    url: `${CLOUD_BASE}/W4_-_DIAGRAM_56_STOCK_FLOW_vlokff`,
  },
  {
    id: "pf-diagram-58",
    title: "Diagram 58: Feed Unit Arrangement (Robinson VHM 11)",
    url: `${CLOUD_BASE}/W4_-_DIAGRAM_58_-_FEED_UNIT_ARRANGEMENT_laeao7`,
  },
  {
    id: "pf-diagram-59",
    title: "Diagram 59: Air Adjustment on a Two-Deck Purifier",
    url: `${CLOUD_BASE}/W4_-_DIAGRAM_59_-_TWO_DECK_PURIFIER_p4evuk`,
  },
  {
    id: "pf-diagram-62",
    title: "Diagram 62: Semolina Purifier Section & 22-Part Key",
    url: `${CLOUD_BASE}/DIAGRAM_62_SEMOLINA_PURIFIER_LONGITUDINAL_SECTION_oa4p7h`,
  },
  {
    id: "pf-diagram-63-ext",
    title: "Diagram 63: Buhler Puromat MQRF High-Capacity Exterior",
    url: `${CLOUD_BASE}/W4_-_DIAGRAM_63_B%C3%BChler_Puromat_Type_MQRF_dkaasw`,
  },
  {
    id: "pf-diagram-63-drive",
    title: "Diagram 63: Buhler Puromat MQRF Twin Vibromotor Drive",
    url: `${CLOUD_BASE}/W4_-_DIAGRAM_63_B%C3%BChler_Puromat_Type_MQRF_3_jyblap`,
  },
];

export const SCREW_CONVEYOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "wc-diagram-71-annotated",
    title: "Diagram 71: Trough Screw Conveyor Cutaway & 5 Construction Units",
    url: `${CLOUD_BASE},e_trim:10/DIAGRAM_71_oy6ic7`,
  },
  {
    id: "wc-diagram-71a-hand",
    title: "Diagram 71(a): Right-Hand vs Left-Hand Screw Configuration",
    url: `${CLOUD_BASE},e_trim:10/DIAGRAM_71_a_fbyhka`,
  },
  {
    id: "wc-diagram-71a-blades",
    title: "Diagram 71(a): Full Flight, Crescent Segment & Paddle Element Screws",
    url: `${CLOUD_BASE},e_trim:10/DIAGRAM_71_a_3_bxreaq`,
  },
];

export const ROLLER_MILL_DIAGRAMS: MachineDiagram[] = [
  {
    id: "rm-m4-dia11",
    title: "Diagram 11: Modern Four-Roller Mill Cross-Section",
    url: `${CLOUD_BASE}/M4_DIAGRAM_11_-_Modern_Rollermill_uxkcyu`,
  },
  {
    id: "rm-m4-dia09",
    title: "Diagram 9: Buhler MDDB Diagonal Roller Mill",
    url: `${CLOUD_BASE}/M4_DIAGRAM_9_-_B%C3%BChler_MDDB_Rollermill_hotpa2`,
  },
  {
    id: "rm-m4-dia10",
    title: "Diagram 10: Simon Type H Diagonal Roller Mill",
    url: `${CLOUD_BASE}/M4_DIAGRAM_10_-_SIMON_TYPE_H_DIAGONAL_ROLLERMILL_zpw4ue`,
  },
  {
    id: "rm-diagram-08a",
    title: "Diagram 8(a): Buhler Airtronic MDDK Nip Adjustment Dial",
    url: "/assets/roller-mill-diagrams/diagram-08a-nip-adjustment.png",
  },
  {
    id: "rm-diagram-10",
    title: "Diagram 10 (W4): Buhler MDDK Feed Mechanism & Level Sensor",
    url: "/assets/roller-mill-diagrams/diagram-10-feed-mechanism.png",
  },
  {
    id: "rm-diagram-17",
    title: "Diagram 17: Quick-Change Buhler Roll Pack Assembly",
    url: "/assets/roller-mill-diagrams/diagram-17-roll-pack.png",
  },
  {
    id: "rm-diagram-19",
    title: "Diagram 19: Break Roll Flute Size and Shape Geometry",
    url: "/assets/roller-mill-diagrams/diagram-19-flute-profile.png",
  },
  {
    id: "rm-diagram-20a",
    title: "Diagram 20(a): Break Roll Spiral Flutes (1 in 7 / 14% Angle)",
    url: "/assets/roller-mill-diagrams/diagram-20a-break-roll-spiral.png",
  },
];

export const PLANSIFTER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ps-cutaway",
    title: "Plansifter Technical Cutaway & Compartment View",
    url: `${CLOUD_BASE}/Plansifter_yrvman`,
  },
  {
    id: "ps-w4-dia43",
    title: "Diagram 43: Sifter Flow Scheme of a Drawer-Type Plansifter",
    url: `${CLOUD_BASE}/W4_-_Diagram_43_-_SIFTER_FLOW_SCHEME_OF_A_DRAWER_TYPE_PLANSIFTER_sqyyss`,
  },
  {
    id: "ps-w4-dia37",
    title: "Diagram 37: Plansifter Drive & Suspension Reference",
    url: `${CLOUD_BASE}/W4_-_Diagram_37_uiprb2`,
  },
  {
    id: "ps-w4-dia42",
    title: "Diagram 42: Plansifter Sieve Stack Flow Reference",
    url: `${CLOUD_BASE}/W4_-_Diagram_42_hcgsra`,
  },
  {
    id: "ps-w4-dia41",
    title: "Diagram 41: Configuration of MPAD Plansifters",
    url: `${CLOUD_BASE}/W4_-_DIAGRAM_41_-_CONFIGURATION_OF_MPAD_SIFTERS_xoulrb`,
  },
  {
    id: "ps-diagram-40",
    title: "Diagram 40: Cross-Section of MPAG Drive Frame & Motor",
    url: "/assets/plansifter-diagrams/diagram-40-drive-cross-section.png",
  },
  {
    id: "ps-diagram-51",
    title: "Diagram 51: Plansifter Sieve Frames (Types B, N and S)",
    url: "/assets/plansifter-diagrams/diagram-51-sieve-frames.png",
  },
  {
    id: "ps-diagram-54",
    title: "Diagram 54: Nova System Y-Shaped Sieve Cleaners",
    url: "/assets/plansifter-diagrams/diagram-54-nova-sieve-cleaners.png",
  },
];

export const DEGERMINATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "dg-mhxl-degermer",
    title: "Buhler MHXL Maize Debranner / Degermer Cutaway",
    url: "/assets/degerminator-diagrams/buhler-mhxl-degermer.png",
  },
  {
    id: "dg-mhxk-section",
    title: "Buhler MHXK Type Maize Degerminator Section",
    url: "/assets/degerminator-diagrams/buhler-mhxk-section.png",
  },
  {
    id: "dg-beall-degerminator",
    title: "Beall Cone-Type Maize Degerminator Reference",
    url: "/assets/degerminator-diagrams/beall-degerminator.png",
  },
  {
    id: "dg-mhxl-schematic",
    title: "Buhler MHXL Degerminator Flow Schematic",
    url: "/assets/degerminator-diagrams/buhler-mhxl-schematic.png",
  },
];

export const ASPIRATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "as-diagram-61",
    title: "Diagram 61: Closed-Circuit Air-Recycling Aspirator",
    url: "/assets/aspirator-diagrams/diagram-61-closed-circuit.png",
  },
  {
    id: "as-modern-section",
    title: "Modern Air-Recycling Aspirator Cross-Section",
    url: "/assets/aspirator-diagrams/modern-aspirator-section.png",
  },
  {
    id: "as-single-leg",
    title: "Single-Leg Aspirator Principle (W3 PG16)",
    url: "/assets/aspirator-diagrams/single-leg-aspirator.png",
  },
  {
    id: "as-open-circuit",
    title: "Open-Circuit Free-Standing Aspirator (W3 PG18)",
    url: "/assets/aspirator-diagrams/open-circuit-aspirator.png",
  },
];

export const HAMMER_MILL_DIAGRAMS: MachineDiagram[] = [
  {
    id: "hm-single-stage",
    title: "Single-Stage Grinder with Free-Swinging Hammers (W3 PG44)",
    url: "/assets/hammer-mill-diagrams/single-stage-hammer-grinder.png",
  },
  {
    id: "hm-multi-stage",
    title: "Multi-Stage Impact Grinder Cutaway (W3 PG45)",
    url: "/assets/hammer-mill-diagrams/multi-stage-impact-grinder.jpg",
  },
];

export const COMBI_SEPARATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sp-granostar-wheat",
    title: "Granostar Grain Separator Cutaway (Wheat 3 PG5)",
    url: "/assets/combi-separator-diagrams/granostar-wheat-separator.png",
  },
  {
    id: "sp-granostar-maize",
    title: "Granostar Grain Separator Cutaway (Maize 3 PG6)",
    url: "/assets/combi-separator-diagrams/granostar-maize-separator.png",
  },
  {
    id: "sp-diagram-78",
    title: "Diagram 78: High-Efficiency Separator Flow",
    url: "/assets/combi-separator-diagrams/diagram-78-high-efficiency.png",
  },
];

export const INDENTED_CYLINDER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ic-principle",
    title: "Indented Cylinder Separator Operating Principle (W3 PG10)",
    url: "/assets/indented-cylinder-diagrams/indented-cylinder-principle.png",
  },
  {
    id: "ic-ultra",
    title: "Ultra Indented Cylinder Length Grader (W3 PG11)",
    url: "/assets/indented-cylinder-diagrams/ultra-indented-cylinder.png",
  },
];

export const INTENSIVE_DAMPENER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "dm-buhler-intensive",
    title: "Buhler Intensive Dampener & Water Dosing Circuit (W3 PG39)",
    url: "/assets/intensive-dampener-diagrams/buhler-intensive-damper.png",
  },
  {
    id: "dm-tri-rotor",
    title: "Buhler Tri-Rotor Dampener Reference (W3 PG40)",
    url: "/assets/intensive-dampener-diagrams/tri-rotor-damper.png",
  },
  {
    id: "dm-simon-technovator",
    title: "Simon Technovator Conditioning Reference (W3 PG38)",
    url: "/assets/intensive-dampener-diagrams/simon-technovator.png",
  },
  {
    id: "dm-water-wheel",
    title: "Buhler Water-Wheel Damper Reference (W3 PG36)",
    url: "/assets/intensive-dampener-diagrams/water-wheel-damper.jpg",
  },
];

export const OPTICAL_SORTER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "os-sea-iq-plus",
    title: "Cimbria SEA.IQ PLUS Multi-Chute Optical Sorter Reference",
    url: "/assets/optical-sorter-diagrams/sea-iq-plus-ref.jpg",
  },
];

export const DRUM_PRE_CLEANER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sc-buhler-drum-sieve",
    title: "Buhler Drum Sieve / Scalperator Reference (W3 PG2)",
    url: "/assets/drum-pre-cleaner-diagrams/w3-buhler-drum-sieve.jpg",
  },
  {
    id: "sc-cimbria-scalper",
    title: "Cimbria Heavy-Duty Drum Scalper Overview",
    url: "/assets/drum-pre-cleaner-diagrams/drum-pre-cleaner-card.jpg",
  },
];

export const SCOURER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sr-horizontal-scourer",
    title: "Horizontal Grain Scourer Reference (W3 PG24)",
    url: "/assets/scourer-diagrams/w3-horizontal-scourer.jpg",
  },
  {
    id: "sr-vertical-scourer",
    title: "Vertical Grain Scourer Reference (W3 PG25)",
    url: "/assets/scourer-diagrams/w3-vertical-scourer.png",
  },
  {
    id: "sr-cimbria-brush",
    title: "Cimbria Brush Machine Overview",
    url: "/assets/scourer-diagrams/scourer-card.jpg",
  },
];

export const MAGNETIC_SEPARATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ms-drum-magnet",
    title: "Drum-Type Self-Cleaning Magnet (W3 PG22)",
    url: "/assets/magnetic-separator-diagrams/w3-drum-magnet.png",
  },
  {
    id: "ms-m3-separator",
    title: "Magnetic Separator Reference (M3 PG14)",
    url: "/assets/magnetic-separator-diagrams/m3-magnetic-separator.png",
  },
  {
    id: "ms-cascade-magnet",
    title: "Non-Self-Cleaning Cascade-Type Magnet (M3 PG15)",
    url: "/assets/magnetic-separator-diagrams/m3-cascade-magnet.png",
  },
  {
    id: "ms-eriez-hump",
    title: "Eriez Magnetic Hump Separator Reference",
    url: "/assets/magnetic-separator-diagrams/eriez-magnetic-hump.png",
  },
];

export const INTAKE_PIT_GRID_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ip-cimbria-hero",
    title: "Industrial Grain Intake Pit & Exhaust System Overview",
    url: "/assets/intake-pit-grid-diagrams/cimbria-intake-hero.jpg",
  },
  {
    id: "ip-adv5-road-rail",
    title: "Diagram 2: Inland Mill Road & Rail Intake Plan (Adv 5)",
    url: "/assets/intake-pit-grid-diagrams/adv5-road-rail-intake.png",
  },
  {
    id: "ip-adv5-road",
    title: "Diagram 3: Inland Mill Road Intake Only Plan (Adv 5)",
    url: "/assets/intake-pit-grid-diagrams/adv5-road-intake.png",
  },
];

export const DUST_CYCLONE_DIAGRAMS: MachineDiagram[] = [
  {
    id: "dc-w3-cutaway",
    title: "Cut-Away Section of a Dust Cyclone (W3 PG10)",
    url: "/assets/dust-cyclone-diagrams/w3-cyclone-cutaway.jpg",
  },
  {
    id: "dc-adv7-dia11",
    title: "Diagram 11: The Industrial Cyclone (Adv 7)",
    url: "/assets/dust-cyclone-diagrams/adv7-diagram-11-cyclone.png",
  },
  {
    id: "dc-adv7-dia26a",
    title: "Diagram 26a: Cyclone-Type Aspirator on Wheat/Maize (Adv 7)",
    url: "/assets/dust-cyclone-diagrams/adv7-diagram-26a-cyclone-aspirator.png",
  },
  {
    id: "dc-adv7-dia36",
    title: "Diagram 36: Pneumatic Cyclone with Throttle Valves (Adv 7)",
    url: "/assets/dust-cyclone-diagrams/adv7-diagram-36-pneumatic-cyclone.png",
  },
];

export const IMPACT_DETACHER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "dt-w4-dia84",
    title: "Diagram 84: Buhler MJZE Impact Detacher (Pin Rotor Type)",
    url: "/assets/impact-detacher-diagrams/w4-dia84-mjze-detacher.png",
  },
  {
    id: "dt-w4-dia85",
    title: "Diagram 85: Buhler MJZF Intensive Impact Detacher",
    url: "/assets/impact-detacher-diagrams/w4-dia85-mjzf-detacher.png",
  },
  {
    id: "dt-w4-dia86",
    title: "Diagram 86: Drum Type Detacher Reference",
    url: "/assets/impact-detacher-diagrams/w4-dia86-drum-detacher.png",
  },
  {
    id: "dt-w4-dia87",
    title: "Diagram 87: Drum Type Detacher Section",
    url: "/assets/impact-detacher-diagrams/w4-dia87-drum-detacher.png",
  },
];

export const ENTOLETER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "et-m4-simon",
    title: "Simon Entoleter Centrifugal Steriliser (M4 PG90)",
    url: "/assets/entoleter-diagrams/m4-simon-entoleter.png",
  },
  {
    id: "et-m4-dia68",
    title: "Diagram 68: Simon Entoleter Cutaway (M4)",
    url: "/assets/entoleter-diagrams/m4-dia68-simon-entoleter.png",
  },
  {
    id: "et-w4-dia82",
    title: "Diagram 82: Earlier Types of Detachers & Impact Units",
    url: "/assets/entoleter-diagrams/w4-dia82-earlier-detachers.png",
  },
];

export const BRAN_FINISHER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "bb-w4-dia78",
    title: "Diagram 78: Horizontal Bran Finisher (W4)",
    url: "/assets/bran-finisher-diagrams/w4-dia78-bran-finisher.png",
  },
  {
    id: "bb-w4-dia80",
    title: "Diagram 80: Bran / Impact Finisher Reference (W4)",
    url: "/assets/bran-finisher-diagrams/w4-dia80-bran-impact-finisher.png",
  },
];

export const AIRLOCK_VALVE_DIAGRAMS: MachineDiagram[] = [
  {
    id: "al-w4-dia109",
    title: "Diagram 109: Fall-Through Rotary Airlock Seal (W4)",
    url: "/assets/airlock-valve-diagrams/w4-dia109-fall-through-seal.png",
  },
  {
    id: "al-w4-dia110",
    title: "Diagram 110: Blow-Through Rotary Airlock Seal (W4)",
    url: "/assets/airlock-valve-diagrams/w4-dia110-blow-through-seal.png",
  },
  {
    id: "al-w4-dia108",
    title: "Diagram 108 (b) & (c): Fall-Through Rotary Seal Arrangements",
    url: "/assets/airlock-valve-diagrams/w4-dia108-fall-through-seal.png",
  },
  {
    id: "al-w2-dia25",
    title: "Diagram 25: Rotary Seals Overview (W2)",
    url: "/assets/airlock-valve-diagrams/w2-dia25-rotary-seals.png",
  },
];

export const BAG_FILTER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "bf-w4-dia100a",
    title: "Diagram 100 (a): Buhler Air-Jet Dust Filter (W4)",
    url: "/assets/bag-filter-diagrams/w4-dia100a-air-jet-filter.png",
  },
  {
    id: "bf-w4-dia100b",
    title: "Diagram 100 (b): Jet Filter with Rinsing Air Blower (W4)",
    url: "/assets/bag-filter-diagrams/w4-dia100b-jet-filter-blower.png",
  },
  {
    id: "bf-w4-dia102",
    title: "Diagram 102: Air-Jet Filter with Manometer Arrangement (W4)",
    url: "/assets/bag-filter-diagrams/w4-dia102-filter-manometer.png",
  },
  {
    id: "bf-adv7-dia13",
    title: "Diagram 13: Working Principle of Air-Jet Filter (Adv 7)",
    url: "/assets/bag-filter-diagrams/adv7-dia13-airjet-principle.png",
  },
];

export const GRAIN_SILO_DIAGRAMS: MachineDiagram[] = [
  {
    id: "rs-cimbria-silo",
    title: "Corrugated Steel Grain Storage Silo & Elevator Complex",
    url: "/assets/grain-silo-diagrams/cimbria-silo-hero.jpg",
  },
  {
    id: "rs-adv7-dia23",
    title: "Diagram 23: Blow-Line Venting on Bins (Common Filter)",
    url: "/assets/grain-silo-diagrams/adv7-dia23-common-bin-filter.png",
  },
  {
    id: "rs-adv7-dia24",
    title: "Diagram 24: Bin Venting with Individual Dust Filters",
    url: "/assets/grain-silo-diagrams/adv7-dia24-individual-bin-filter.png",
  },
];

export const TEMPERING_BIN_DIAGRAMS: MachineDiagram[] = [
  {
    id: "tb-w3-discharge",
    title: "Controlled Bin Discharge & Conditioning Flow (W3 PG43)",
    url: "/assets/grain-silo-diagrams/w3-pg43-bin-discharge.png",
  },
  {
    id: "tb-adv7-dia24",
    title: "Diagram 24: Bin Venting with Individual Dust Filters",
    url: "/assets/grain-silo-diagrams/adv7-dia24-individual-bin-filter.png",
  },
];

export const BLENDING_BIN_DIAGRAMS: MachineDiagram[] = [
  {
    id: "bs-mw6-fluidised",
    title: "Diagram 5(a): Fluidised Bin Discharger (MW6)",
    url: "/assets/grain-silo-diagrams/mw6-dia5a-fluidised-discharger.png",
  },
  {
    id: "bs-w3-discharge",
    title: "Controlled Bin Discharge Reference (W3 PG43)",
    url: "/assets/grain-silo-diagrams/w3-pg43-bin-discharge.png",
  },
  {
    id: "bs-adv7-dia23",
    title: "Diagram 23: Blow-Line Venting on Bins (Common Filter)",
    url: "/assets/grain-silo-diagrams/adv7-dia23-common-bin-filter.png",
  },
];

export const FLOW_BALANCER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "fs-w3-pg28",
    title: "The Automatic Grain Flow Balancer (W3 PG28)",
    url: "/assets/flow-scale-diagrams/w3-pg28-flow-balancer.jpg",
  },
  {
    id: "fs-w3-pg30",
    title: "Flow Balancer Cutaway Section (W3 PG30)",
    url: "/assets/flow-scale-diagrams/w3-pg30-flow-balancer-section.png",
  },
  {
    id: "fs-w3-pg31",
    title: "Flow Balancer Configurations (W3 PG31)",
    url: "/assets/flow-scale-diagrams/w3-pg31-flow-balancers.jpg",
  },
];

export const FLOW_SCALE_DIAGRAMS: MachineDiagram[] = [
  {
    id: "fw-w3-chronos",
    title: "Chronos Richardson Throughput Weigher (W3 PG34)",
    url: "/assets/flow-scale-diagrams/w3-pg34-chronos-weigher.png",
  },
  {
    id: "fw-w2-dia5",
    title: "Diagram 5: Equal-Arm Lever Scale Principle (W2)",
    url: "/assets/flow-scale-diagrams/w2-dia5-lever-scale.png",
  },
  {
    id: "fw-w3-pg28",
    title: "Automatic Flow Balancer Reference (W3 PG28)",
    url: "/assets/flow-scale-diagrams/w3-pg28-flow-balancer.jpg",
  },
];

export const OPEN_MOUTH_BAGGER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "bg4-mw6-dia15",
    title: "Diagram 15: Single-Spout Open-Mouth Packer (MW6)",
    url: "/assets/open-mouth-bagger-diagrams/mw6-dia15-single-spout-packer.png",
  },
  {
    id: "bg4-mw6-dia15a",
    title: "Diagram 15(a): Buhler Carousel Packer (MW6)",
    url: "/assets/open-mouth-bagger-diagrams/mw6-dia15a-carousel-packer.png",
  },
  {
    id: "bg4-mw6-dia16",
    title: "Diagram 16: Lateral Bag Shaker (MW6)",
    url: "/assets/open-mouth-bagger-diagrams/mw6-dia16-bag-shaker.png",
  },
];

export const VALVE_BAGGER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "bg2-mw6-dia12c",
    title: "Diagram 12(c): Bandfeed Weigher & Possing Unit (MW6)",
    url: "/assets/valve-bagger-diagrams/mw6-dia12c-bandfeed-weigher.png",
  },
  {
    id: "bg2-mw6-dia15-alt",
    title: "Diagram 15: Single-Spout Bagging Packer Reference (MW6)",
    url: "/assets/valve-bagger-diagrams/mw6-dia15-packer-alt.png",
  },
];

export const RETAIL_PACKER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "pk1-mw6-dia21",
    title: "Diagram 21: Bag Form, Fill and Seal VFFS Machine (MW6)",
    url: "/assets/retail-packer-diagrams/mw6-dia21-vffs-machine.png",
  },
  {
    id: "pk1-mw6-dia17",
    title: "Diagram 17: Buhler Automatic Bag Closing Station (MW6)",
    url: "/assets/retail-packer-diagrams/mw6-dia17-bag-closing.png",
  },
];

export const MICRO_FEEDER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "fd1-w5-wallace",
    title: "Wallace & Tiernan Volumetric Feeder Type BA-071 (W5)",
    url: "/assets/micro-feeder-diagrams/w5-wallace-tiernan-feeder.png",
  },
  {
    id: "fd1-mw6-dia12b",
    title: "Diagram 12(b): Buhler Double-Screw Feeder Type MWS (MW6)",
    url: "/assets/micro-feeder-diagrams/mw6-dia12b-buhler-double-screw.png",
  },
];

export const METAL_DETECTOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "md3-mw6-dia13a",
    title: "Diagram 13(a): Transitect Metal Detector Type 2808 (MW6)",
    url: "/assets/metal-detector-diagrams/mw6-dia13a-transitect-2808.png",
  },
  {
    id: "md3-mw6-alt",
    title: "Transitect Metal Detector Type 2808 Arrangement (MW6)",
    url: "/assets/metal-detector-diagrams/mw6-transitect-2808-alt.png",
  },
];

export const CHECK_SIFTER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "cs1-w4-dia71",
    title: "Diagram 71: Buhler Blow-Through MKZG TurboStar Check Sifter (W4)",
    url: "/assets/check-sifter-diagrams/w4-dia71-mkzg-check-sifter.png",
  },
  {
    id: "cs1-w4-dia74",
    title: "Diagram 74: Sifter Type MKZA Control Reference (W4)",
    url: "/assets/check-sifter-diagrams/w4-dia74-mkza-sifter.png",
  },
];

export const CENTRIFUGAL_SIFTER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "cs2-w4-dia69",
    title: "Diagram 69: Centrifugal Sifter Type MKZ (W4)",
    url: "/assets/centrifugal-sifter-diagrams/w4-dia69-mkz-centrifugal.png",
  },
  {
    id: "cs2-w4-dia70a",
    title: "Diagram 70(a): Centrifugal Sifter TurboStar (W4)",
    url: "/assets/centrifugal-sifter-diagrams/w4-dia70a-turbostar.png",
  },
];

export const VIBRO_SEPARATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "vs2-m4-dia51",
    title: "Diagram 51: Buhler Vibrograder Type MTLC (M4)",
    url: "/assets/vibro-separator-diagrams/m4-dia51-mtlc-vibrograder.png",
  },
  {
    id: "vs2-m4-dia51a",
    title: "Diagram 51(a): MTLC Withdrawable Sandwich Decks (M4)",
    url: "/assets/vibro-separator-diagrams/m4-dia51a-mtlc-sandwich.png",
  },
  {
    id: "vs2-w4-dia67",
    title: "Diagram 67: Fitment of Vibromotors & Running Direction (W4)",
    url: "/assets/vibro-separator-diagrams/w4-dia67-vibro-motors.png",
  },
];

export const AIR_CLASSIFIER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "as2-w3-classifier",
    title: "Cross-Section of the Separator Classifier (W3 PG4)",
    url: "/assets/air-classifier-diagrams/w3-pg4-separator-classifier.png",
  },
  {
    id: "as2-w4-dia99",
    title: "Diagram 99: High-Efficiency Separator (W4)",
    url: "/assets/air-classifier-diagrams/w4-dia99-high-efficiency-separator.png",
  },
];

export const BATCH_BLENDER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "mx2-mw6-dia7",
    title: "Diagram 7: Basic Mixback Blending System (MW6)",
    url: "/assets/batch-blender-diagrams/mw6-dia7-mixback-system.png",
  },
  {
    id: "mx2-mw6-vertical",
    title: "Vertical Mixer Stock Movement Schematic (MW6)",
    url: "/assets/batch-blender-diagrams/mw6-vertical-mixer-flow.png",
  },
  {
    id: "mx2-mw8-dia27b",
    title: "Diagram 27(b): Cam-Operated Shoe Mixer (MW8)",
    url: "/assets/batch-blender-diagrams/mw8-dia27b-shoe-mixer.png",
  },
];

export const TEMPERED_GRAIN_SCALE_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ts2-w4-dia113",
    title: "Diagram 113: Buhler Granex (Tubex) Mass Meter (W4)",
    url: "/assets/tempered-grain-scale-diagrams/w4-dia113-granex-mass-meter.png",
  },
  {
    id: "ts2-w4-dia112",
    title: "Diagram 112: On-Stream Electronic Mass Meter (W4)",
    url: "/assets/tempered-grain-scale-diagrams/w4-dia112-electronic-mass-meter.png",
  },
];

export const CHECK_WEIGHER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "cw1-adv8-kayray",
    title: "Continuous Conveyor Belt Scale Reference (Adv 8)",
    url: "/assets/check-weigher-diagrams/adv8-kay-ray-belt-scale.png",
  },
];

export const MOISTURE_CONTROLLER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "mc2-w3-myfc",
    title: "Buhler MYFC Moisture Control Unit (W3 PG37)",
    url: "/assets/moisture-controller-diagrams/w3-pg37-buhler-myfc.jpg",
  },
  {
    id: "mc2-adv8-microwave",
    title: "Inline Microwave Moisture Measurement Principle (Adv 8)",
    url: "/assets/moisture-controller-diagrams/adv8-microwave-moisture.png",
  },
];

export const WATER_FLOW_METER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ws1-w3-flowmeter",
    title: "Trans-Flowmeter Conditioning Water Control (W3 PG32)",
    url: "/assets/water-flow-meter-diagrams/w3-pg32-trans-flowmeter.jpg",
  },
  {
    id: "ws1-adv8-coriolis",
    title: "Coriolis Inline Mass Flowmeter Principle (Adv 8)",
    url: "/assets/water-flow-meter-diagrams/adv8-coriolis-flowmeter.png",
  },
];

export const STEAM_CONDITIONER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sm3-adv4-dia1",
    title: "Diagram 1: Short-Time Steam Conditioning Flow (Adv 4)",
    url: "/assets/steam-conditioner-diagrams/adv4-dia1-steam-conditioning.png",
  },
  {
    id: "sm3-adv4-dia4",
    title: "Diagram 4: Steam Fittings & Condensate Control (Adv 4)",
    url: "/assets/steam-conditioner-diagrams/adv4-dia4-steam-fittings.png",
  },
];

export const PNEUMATIC_FAN_DIAGRAMS: MachineDiagram[] = [
  {
    id: "pn3-w4-dia97",
    title: "Diagram 97: High-Pressure Centrifugal Fan (W4)",
    url: "/assets/pneumatic-fan-diagrams/w4-dia97-centrifugal-fan.png",
  },
  {
    id: "pn3-w4-dia98",
    title: "Diagram 98: Vane Wheel of High-Pressure Centrifugal Fan (W4)",
    url: "/assets/pneumatic-fan-diagrams/w4-dia98-vane-wheel.png",
  },
  {
    id: "pn3-w4-dia96",
    title: "Diagram 96: Complete Mill Pneumatic System (W4)",
    url: "/assets/pneumatic-fan-diagrams/w4-dia96-pneumatic-system.png",
  },
];

export const ROLL_GAP_CONTROLLER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "rg1-w4-dia8b",
    title: "Diagram 8(b): Roller Package with Double Pneumatic Cylinder (W4)",
    url: "/assets/roll-gap-controller-diagrams/w4-dia8b-pneumatic-cylinder.png",
  },
  {
    id: "rg1-w4-dia22a",
    title: "Diagram 22(a): Simon Roll Taper & Parallelism Adjustment (W4)",
    url: "/assets/roll-gap-controller-diagrams/w4-dia22a-roll-taper.png",
  },
  {
    id: "rg1-w4-dia14",
    title: "Diagram 14: Buhler MDDM / MDDO Airtronic Roller Mills (W4)",
    url: "/assets/roll-gap-controller-diagrams/w4-dia14-airtronic-rolls.png",
  },
];

export const SEMOLINA_GRADER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sg1-w4-dia62",
    title: "Diagram 62: Semolina Purifier Longitudinal Section (W4)",
    url: "/assets/semolina-grader-diagrams/w4-dia62-purifier-section.png",
  },
];

export const GRITS_ASPIRATOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "gr1-m4-ocrim",
    title: "Ocrim TTC Conical Turbo-Aspirator for Maize Grits (M4 PG78)",
    url: "/assets/grits-aspirator-diagrams/m4-pg78-ocrim-turbo-aspirator.png",
  },
  {
    id: "gr1-m4-standard",
    title: "Standard Leg Aspirator Reference (M4 PG76)",
    url: "/assets/grits-aspirator-diagrams/m4-pg76-standard-leg-aspirator.png",
  },
];

export const FLOUR_COLLECTOR_DIAGRAMS: MachineDiagram[] = [
  {
    id: "fc2-adv7-dia36",
    title: "Diagram 36: Pneumatic Cyclone with Lift Throttle Valves (Adv 7)",
    url: "/assets/flour-collector-diagrams/adv7-dia36-pneumatic-cyclone.png",
  },
  {
    id: "fc2-w3-pg10",
    title: "Cut-Away Section of a Cyclone (W3 PG10)",
    url: "/assets/flour-collector-diagrams/w3-pg10-cyclone-cutaway.jpg",
  },
];

export const SIEVE_CLEANER_SET_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sv3-w4-dia48",
    title: "Diagram 48: Plansifter Sieve Cleaners (W4)",
    url: "/assets/sieve-cleaner-set-diagrams/w4-dia48-sieve-cleaners.png",
  },
  {
    id: "sv3-w4-dia54",
    title: "Diagram 54: Nova System Sieve Cleaners (Buhler W4)",
    url: "/assets/sieve-cleaner-set-diagrams/w4-dia54-nova-sieve-cleaners.png",
  },
];

export const BAG_SEWING_UNIT_DIAGRAMS: MachineDiagram[] = [
  {
    id: "sw2-mw6-dia17",
    title: "Diagram 17: Buhler Automatic Bag Closing Station (MW6)",
    url: "/assets/bag-sewing-unit-diagrams/mw6-dia17-bag-closing-station.png",
  },
  {
    id: "sw2-mw6-dia17b",
    title: "Diagram 17: Bag Closing Station Detail (MW6)",
    url: "/assets/bag-sewing-unit-diagrams/mw6-dia17-bag-closing-detail.png",
  },
];

export const ROBOTIC_PALLETISER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "pl5-mw6-dia22",
    title: "Diagram 22: OCME Automatic Palletiser Type PAF/S (MW6)",
    url: "/assets/robotic-palletiser-diagrams/mw6-dia22-ocme-palletiser.png",
  },
  {
    id: "pl5-mw6-dia22b",
    title: "Diagram 22: Automatic Palletiser Overview (MW6)",
    url: "/assets/robotic-palletiser-diagrams/mw6-dia22-automatic-palletiser.png",
  },
  {
    id: "pl5-mw6-dia25",
    title: "Diagram 25: Good vs Bad Block Stacking Example (MW6)",
    url: "/assets/robotic-palletiser-diagrams/mw6-dia25-block-stacking.png",
  },
];

export const NIR_ANALYSER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "ni1-adv3-pg10",
    title: "NIR Apparatus Tester Model 860 (Adv 3 PG10)",
    url: "/assets/nir-analyser-diagrams/adv3-pg10-nir-model-860.png",
  },
  {
    id: "ni1-adv8-ir",
    title: "Infrared Optical Measurement System (Adv 8)",
    url: "/assets/nir-analyser-diagrams/adv8-infrared-system.png",
  },
];

export const FALLING_NUMBER_TESTER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "fn1-adv3-pg13",
    title: "Hagberg Falling Number Principle (Adv 3 PG13)",
    url: "/assets/falling-number-tester-diagrams/adv3-pg13-hagberg-falling-number.png",
  },
  {
    id: "fn1-adv3-pg15",
    title: "The Hagberg Falling Number Test Procedure (Adv 3 PG15)",
    url: "/assets/falling-number-tester-diagrams/adv3-pg15-falling-number-test.png",
  },
  {
    id: "fn1-w3-pg49",
    title: "Hagberg Falling Number Machine (W3 PG49)",
    url: "/assets/falling-number-tester-diagrams/w3-pg49-hagberg-machine.png",
  },
];

export const GLUTEN_WASHER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "gl1-adv3-pg27",
    title: "The Gluten Washer Model 6000 (Adv 3 PG27)",
    url: "/assets/gluten-washer-diagrams/adv3-pg27-gluten-washer-6000.png",
  },
  {
    id: "gl1-adv3-pg28",
    title: "Gluten Index Method Workflow (Adv 3 PG28)",
    url: "/assets/gluten-washer-diagrams/adv3-pg28-gluten-index-method.png",
  },
  {
    id: "gl1-adv3-pg29",
    title: "The Gluten Index Model 2000 Centrifuge (Adv 3 PG29)",
    url: "/assets/gluten-washer-diagrams/adv3-pg29-gluten-index-2000.png",
  },
];

export const MYCOTOXIN_READER_DIAGRAMS: MachineDiagram[] = [
  {
    id: "my1-w5-mycotoxin",
    title: "Mycotoxin & Contaminant Reduction Reference (W5)",
    url: "/assets/mycotoxin-reader-diagrams/w5-mycotoxin-reduction-ref.png",
  },
  {
    id: "my1-adv3-pg14",
    title: "Haubelt M3 Laboratory Sample Mill (Adv 3 PG14)",
    url: "/assets/mycotoxin-reader-diagrams/adv3-pg14-haubelt-lab-mill.png",
  },
];

export const FARINOGRAPH_DIAGRAMS: MachineDiagram[] = [
  {
    id: "fs1-w5-dia30a",
    title: "Diagram 30(a): Brabender Farinograph (W5)",
    url: "/assets/farinograph-diagrams/w5-dia30a-brabender-farinograph.png",
  },
  {
    id: "fs1-w5-dia30a-detail",
    title: "Diagram 30(a): Brabender Farinograph Detail (W5)",
    url: "/assets/farinograph-diagrams/w5-dia30a-farinograph-detail.png",
  },
];

export const SAGMA_AVATARS: SagmaAvatar[] = [
  {
    id: "nadia",
    name: "Nadia Branwell",
    role: "Separation & Sifting Instructor",
    image: "/assets/avatars/nadia.png",
    characterSheetUrl: `${CLOUD_BASE}/Nadia_Branwell_Character_Sheet_ps8hvo`,
    categories: ["Cleaning"],
    greeting:
      "Hi! I'm Nadia. I'll guide you through Cleaning, Destoning, and Separation. Let's see how air and gravity keep every grain pure.",
  },
  {
    id: "aisha",
    name: "Aisha Wheatley",
    role: "Quality Assurance Specialist",
    image: "/assets/avatars/aisha.png",
    characterSheetUrl: `${CLOUD_BASE}/Aisha_Wheatley_Character_Sheet_sowncs`,
    categories: ["Wheat"],
    greeting:
      "Welcome! I'm Aisha. Together we'll explore Wheat debranning, semolina purification, and quality assurance.",
  },
  {
    id: "caleb",
    name: "Caleb Millstone",
    role: "Mechanical Milling Specialist",
    image: "/assets/avatars/caleb.png",
    characterSheetUrl: `${CLOUD_BASE}/Caleb_Millstone_Character_Sheet_sq8blq`,
    categories: ["Conveying"],
    greeting:
      "Hey there! I'm Caleb. I look after Conveying, Elevators, and Pneumatic systems that move grain safely through the mill.",
  },
  {
    id: "thabo",
    name: "Thabo Maizewell",
    role: "Senior Milling Instructor",
    image: "/assets/avatars/thabo.png",
    characterSheetUrl: `${CLOUD_BASE}/Thabo_Maizewell_Character_Sheet_itqahb`,
    categories: ["Maize", "Milling & Conditioning"],
    greeting:
      "Welcome to the mill! I'm Thabo. I'll walk you through Maize degerming, Conditioning, and Milling from intake to packing.",
  },
];

export function getAvatarById(id?: SagmaAvatar["id"]): SagmaAvatar {
  return SAGMA_AVATARS.find((a) => a.id === id) ?? SAGMA_AVATARS[0];
}

export function getAvatarForCategory(category?: string): SagmaAvatar {
  if (!category) return SAGMA_AVATARS[0];
  const found = SAGMA_AVATARS.find((a) =>
    a.categories.some((c) => c.toLowerCase() === category.toLowerCase())
  );
  return found ?? SAGMA_AVATARS[3];
}
