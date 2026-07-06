import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { PhotographyContent } from "@/components/services/PhotographyContent";

export const metadata: Metadata = {
  title: "Drone Photography & Videography — Weddings, Real Estate & Events",
  description:
    "Professional drone photography and videography services: weddings, real estate, resorts, hotels, tourism, events, construction progress and cinematic marketing videos in 8K.",
  alternates: { canonical: "/services/photography" },
};

export default function PhotographyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Photography & Videography"
        title="Cinematic Stories from Above"
        description="8K aerial cinematography, licensed pilots, and edit-ready delivery — for moments and properties that deserve the full picture."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: "/services/photography", label: "Photography" },
        ]}
      />
      <PhotographyContent />
    </>
  );
}
