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
    qrBox: { x: 21.9, y: 32.9, w: 56.3, h: 44.7 },
    recommendedTypes: ["social-media", "url"],
  },
  {
    id: "poster-google-review",
    name: "Google Reviews",
    useCase: "Shops, Cafés & Clinics",
    file: "/templates/poster-google-review.webp",
    qrBox: { x: 23.7, y: 43.8, w: 52.2, h: 41.2 },
    recommendedTypes: ["google-review"],
  },
  {
    id: "poster-maps",
    name: "Find Us / Directions",
    useCase: "Storefronts & Events",
    file: "/templates/poster-maps.webp",
    qrBox: { x: 22.2, y: 38.9, w: 55.5, h: 43.8 },
    recommendedTypes: ["location", "event"],
  },
  {
    id: "poster-upi-pay",
    name: "UPI Payment",
    useCase: "Billing Counters & Merchants",
    file: "/templates/poster-upi-pay.webp",
    qrBox: { x: 22.8, y: 35.7, w: 54, h: 41.6 },
    recommendedTypes: ["upi"],
  },
];
