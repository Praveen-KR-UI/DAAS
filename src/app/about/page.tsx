import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Us — AI Drone Solutions Company",
  description:
    "Learn about our mission to democratize drone technology. DGCA certified drone service provider with 1000+ flights across agriculture, photography and industrial surveillance in India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Pioneering the Drone-Powered Future"
        description="We started with a single agricultural drone and a belief: aerial intelligence should be accessible to every farm, studio, and factory — without owning a single drone."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About Us" },
        ]}
      />
      <AboutContent />
    </>
  );
}
