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
