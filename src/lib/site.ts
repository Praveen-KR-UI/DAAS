export const site = {
  name: "AeroServe",
  tagline: "Intelligent Drone as a Service",
  description:
    "AI-powered Drone as a Service (DaaS) for agriculture, aerial photography, and industrial surveillance. Crop monitoring, drone spraying, NDVI mapping, drone photography, and industrial drone inspection across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aeroserve.example.com",
  email: "hello@aeroserve.example.com",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  address: "Aerospace Park, Bengaluru, Karnataka, India",
  social: {
    twitter: "https://twitter.com/aeroserve",
    linkedin: "https://linkedin.com/company/aeroserve",
    instagram: "https://instagram.com/aeroserve",
    youtube: "https://youtube.com/@aeroserve",
  },
  keywords: [
    "Drone as a Service",
    "Agriculture Drone",
    "Drone Spraying",
    "Drone Photography",
    "Drone Surveillance",
    "Industrial Drone Services",
    "AI Drone Solutions",
    "Drone Inspection",
    "Agri Drone India",
    "Drone Mapping",
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", mega: true },
  { href: "/demo", label: "Demo" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceLinks = [
  {
    href: "/services/agriculture",
    label: "Agriculture",
    description: "Crop monitoring, NDVI mapping, precision spraying & yield prediction.",
  },
  {
    href: "/services/photography",
    label: "Photography & Videography",
    description: "Weddings, real estate, resorts, tourism, events & marketing films.",
  },
  {
    href: "/services/surveillance",
    label: "Surveillance & Security",
    description: "Industrial security, inspections, pipelines, mining & AI alerts.",
  },
] as const;
