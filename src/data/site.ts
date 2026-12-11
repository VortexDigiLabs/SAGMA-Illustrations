// Site-wide settings. Swap the hero video / poster for your own Cloudinary URLs.
export const SITE = {
  eyebrow: "SAGMA Visual Learning",
  headline: "SAGMA Illustration Library",
  subtitle: "Tap any machine to see how it works in seconds.",
  cta: "Machine Library",
  // Landscape, muted, looping background clip (Cloudinary, with f_auto,q_auto).
  heroVideoUrl:
    "https://res.cloudinary.com/demo/video/upload/c_fill,w_1280,ar_16:9,f_auto,q_auto/elephants.mp4",
  heroPosterUrl:
    "https://res.cloudinary.com/demo/video/upload/c_fill,w_1280,ar_16:9,so_1,f_auto,q_auto/elephants.jpg",
  // Horizontal logo (drop your PNG here). A built-in lockup is shown if the file is missing.
  logoUrl: "/assets/sagma-logo.png",
  iconUrl: "/assets/sagma-icon.svg",
} as const;

export const OFFLINE_CACHE_NAME = "sagma-offline-videos";
