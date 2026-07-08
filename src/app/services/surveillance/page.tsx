import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SurveillanceContent } from "@/components/services/SurveillanceContent";

export const metadata: Metadata = {
  title: "Drone Surveillance & Industrial Inspection — AI-Powered Security",
  description:
    "Industrial drone surveillance and inspection: factory monitoring, solar farm and powerline inspection, pipeline monitoring, mining, oil & gas, border and construction monitoring with AI alerts.",
  alternates: { canonical: "/services/surveillance" },
};

export default function SurveillancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Surveillance & Security"
        title="An AI Eye That Never Blinks"
        description="Autonomous patrols, thermal inspection, and real-time AI alerts for critical infrastructure and industrial sites."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: "/services/surveillance", label: "Surveillance" },
        ]}
      />
      <SurveillanceContent />
    </>
  );
}
