import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AgricultureContent } from "@/components/services/AgricultureContent";

export const metadata: Metadata = {
  title: "Agriculture Drone Services — Spraying, NDVI Mapping & Crop Monitoring",
  description:
    "Agri drone services in India: pesticide and fertilizer drone spraying, NDVI crop health mapping, AI disease detection, seed broadcasting, water stress analysis and yield prediction.",
  alternates: { canonical: "/services/agriculture" },
};

export default function AgriculturePage() {
  return (
    <>
      <PageHeader
        eyebrow="Agriculture"
        title="Precision Farming from the Sky"
        description="Cut input costs, catch disease early, and lift yields with AI-driven agricultural drone operations."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: "/services/agriculture", label: "Agriculture" },
        ]}
      />
      <AgricultureContent />
    </>
  );
}
