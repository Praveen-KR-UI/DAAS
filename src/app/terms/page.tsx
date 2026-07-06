import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing the use of AeroServe drone services and this website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      slug="terms"
      title="Terms of Service"
      description="The terms governing use of our drone services and this website."
      sections={[
        {
          heading: "Service Agreements",
          body: "All drone operations are performed under a signed service agreement specifying scope, deliverables, timelines, and pricing. Quotes are valid for 30 days.",
        },
        {
          heading: "Flight Operations & Weather",
          body: "Missions are subject to DGCA regulations, airspace clearances, and weather conditions. Where a mission cannot be safely flown, we reschedule at no additional cost.",
        },
        {
          heading: "Deliverables & Ownership",
          body: "Upon full payment, clients own all commissioned imagery, maps, and analytics. AeroServe retains the right to reference anonymized project outcomes in case studies unless otherwise agreed.",
        },
        {
          heading: "Liability",
          body: "Our operations are fully insured. Liability for any claim is limited to the fees paid for the specific engagement giving rise to the claim.",
        },
      ]}
    />
  );
}
