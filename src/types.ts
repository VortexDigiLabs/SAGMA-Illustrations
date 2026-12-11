export interface Machine {
  id: string;
  name: string;
  code?: string;
  category: string;
  stage?: string;
  aspectRatio: "portrait" | "landscape";
  duration?: string;
  shortNote?: string;
  videoUrl: string;
  thumbnailUrl: string;
  interactiveComponent?: "destoner-mtsd";
}
