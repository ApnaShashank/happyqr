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
    recommendedTypes: ["social-media"],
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
    qrBox: { x: 22.8, y: 35.7, w: 54.0, h: 41.6 },
    recommendedTypes: ["upi"],
  },
  {
    id: "poster-menu",
    name: "Restaurant Menu",
    useCase: "Cafés, Bistros & Table Tents",
    file: "/templates/poster-menu.webp",
    qrBox: { x: 23.7, y: 31.3, w: 52.8, h: 41.8 },
    recommendedTypes: ["menu", "pdf"],
  },
  {
    id: "poster-whatsapp",
    name: "WhatsApp Chat",
    useCase: "Direct Orders & Support",
    file: "/templates/poster-whatsapp.webp",
    qrBox: { x: 21.2, y: 25.9, w: 57.7, h: 45.5 },
    recommendedTypes: ["whatsapp"],
  },
  {
    id: "poster-telegram",
    name: "Telegram Channel",
    useCase: "Communities & Broadcasts",
    file: "/templates/poster-telegram.webp",
    qrBox: { x: 21.3, y: 29.7, w: 57.5, h: 45.1 },
    recommendedTypes: ["social-media"],
  },
  {
    id: "poster-website",
    name: "Visit Our Website",
    useCase: "Business Cards & Storefronts",
    file: "/templates/poster-website.webp",
    qrBox: { x: 23.2, y: 29.2, w: 53.8, h: 42.2 },
    recommendedTypes: ["url"],
  },
  {
    id: "poster-youtube",
    name: "YouTube Subscribe",
    useCase: "YouTube Channels & Creators",
    file: "/templates/poster-youtube.webp",
    qrBox: { x: 23.4, y: 29.1, w: 53.3, h: 41.6 },
    recommendedTypes: ["social-media"],
  },
  {
    id: "poster-wifi",
    name: "Connect to Wi-Fi",
    useCase: "Cafés, Hotels & Offices",
    file: "/templates/poster-wifi.webp",
    qrBox: { x: 23.1, y: 28.5, w: 53.9, h: 42.8 },
    recommendedTypes: ["wifi"],
  },
  {
    id: "poster-appointment",
    name: "Book Appointment",
    useCase: "Clinics, Salons & Consultants",
    file: "/templates/poster-appointment.webp",
    qrBox: { x: 23.3, y: 29.0, w: 52.6, h: 41.6 },
    recommendedTypes: ["url", "event"],
  },
  {
    id: "poster-feedback",
    name: "Share Feedback",
    useCase: "Customer Surveys & Reviews",
    file: "/templates/poster-feedback.webp",
    qrBox: { x: 24.0, y: 28.9, w: 51.9, h: 41.9 },
    recommendedTypes: ["google-review", "url"],
  },
  {
    id: "poster-order",
    name: "Order Online",
    useCase: "Restaurants & Online Stores",
    file: "/templates/poster-order.webp",
    qrBox: { x: 23.5, y: 28.7, w: 52.5, h: 41.9 },
    recommendedTypes: ["menu", "url"],
  },
  {
    id: "poster-app",
    name: "Download Our App",
    useCase: "Mobile Apps & SaaS",
    file: "/templates/poster-app.webp",
    qrBox: { x: 23.5, y: 28.7, w: 52.6, h: 42.2 },
    recommendedTypes: ["app"],
  },
  {
    id: "poster-community",
    name: "Join Our Community",
    useCase: "Groups, Clubs & Channels",
    file: "/templates/poster-community.webp",
    qrBox: { x: 23.4, y: 28.5, w: 53.1, h: 42.7 },
    recommendedTypes: ["social-media", "whatsapp"],
  },
  {
    id: "poster-contact",
    name: "Save Our Contact",
    useCase: "Digital Business Cards",
    file: "/templates/poster-contact.webp",
    qrBox: { x: 23.6, y: 28.9, w: 52.5, h: 42.0 },
    recommendedTypes: ["vcard"],
  },
  {
    id: "poster-portfolio",
    name: "View Portfolio",
    useCase: "Designers, Agencies & Freelancers",
    file: "/templates/poster-portfolio.webp",
    qrBox: { x: 23.6, y: 28.5, w: 52.8, h: 42.5 },
    recommendedTypes: ["url"],
  },
  {
    id: "poster-offers",
    name: "Check Our Offers",
    useCase: "Retail Promos & Discounts",
    file: "/templates/poster-offers.webp",
    qrBox: { x: 23.4, y: 28.7, w: 52.6, h: 42.0 },
    recommendedTypes: ["coupon", "url"],
  },
];
