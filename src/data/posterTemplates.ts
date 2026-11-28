export interface PosterTemplate {
  id: string;
  name: string;
  useCase: string;
  file: string;
  qrBox: {
    x: number; // % of image width
    y: number; // % of image height
    w: number; // % of image width
    h: number; // % of image height
  };
  recommendedTypes: string[];
}

export const POSTER_TEMPLATES: PosterTemplate[] = [
  {
    id: "poster-instagram",
    name: "Instagram Followers",
    useCase: "Social Media & Creators",
    file: "/templates/poster-instagram.webp",
    qrBox: { x: 19, y: 33.5, w: 62, h: 47.5 },
    recommendedTypes: ["social-media", "url"],
  },
  {
    id: "poster-google-review",
    name: "Google Reviews",
    useCase: "Shops, Cafés & Clinics",
    file: "/templates/poster-google-review.webp",
    qrBox: { x: 19, y: 39, w: 62, h: 48.5 },
    recommendedTypes: ["google-review"],
  },
  {
    id: "poster-maps",
    name: "Find Us / Directions",
    useCase: "Storefronts & Events",
    file: "/templates/poster-maps.webp",
    qrBox: { x: 17.5, y: 31, w: 65, h: 52.5 },
    recommendedTypes: ["location", "event"],
  },
  {
    id: "poster-upi-pay",
    name: "UPI Payment",
    useCase: "Billing Counters & Merchants",
    file: "/templates/poster-upi-pay.webp",
    qrBox: { x: 23, y: 36, w: 54, h: 42.5 },
    recommendedTypes: ["upi"],
  },
];
