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

export const DESTONER_CLOUDINARY_DIAGRAMS = [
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

export const BUCKET_ELEVATOR_DIAGRAMS = [
  {
    id: "be-photoreal-labelled",
    title: "Bucket Elevator Photorealistic Labelled View",
    url: `${CLOUD_BASE},e_trim:10/Bucket_Elevator_-_Photorealistic_with_labeling_yfr7px`,
  },
  {
    id: "be-blueprint",
    title: "Bucket Elevator Technical Specification Blueprint",
    url: `${CLOUD_BASE}/Gemini_Generated_Image_nt9n6fnt9n6fnt9n_ouw3ye`,
  },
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

export function getAvatarForCategory(category?: string): SagmaAvatar {
  if (!category) return SAGMA_AVATARS[0];
  const found = SAGMA_AVATARS.find((a) =>
    a.categories.some((c) => c.toLowerCase() === category.toLowerCase())
  );
  return found ?? SAGMA_AVATARS[3];
}
