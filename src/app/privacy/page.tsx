import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AeroServe collects, uses, and protects your personal data and aerial imagery.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      slug="privacy"
      title="Privacy Policy"
      description="How we collect, use, and protect your personal data and aerial imagery."
      sections={[
        {
          heading: "Data We Collect",
          body: "We collect contact details you submit through forms (name, company, phone, email, location) and operational data generated during contracted drone missions, including aerial imagery, telemetry, and analytics outputs.",
        },
        {
          heading: "How We Use Your Data",
          body: "Contact information is used solely to respond to enquiries and deliver contracted services. Mission data is processed to produce the deliverables you commission and is never sold or shared with third parties without your written consent.",
        },
        {
          heading: "Aerial Imagery & Privacy",
          body: "All flights comply with the Drone Rules 2021 and applicable privacy law. We avoid capturing identifiable imagery of individuals or private property outside the contracted survey area, and we blur incidental captures on request.",
        },
        {
          heading: "Data Retention & Your Rights",
          body: "Mission data is retained for 12 months by default, or per your data policy. You may request access, correction, export, or deletion of your data at any time by emailing our privacy team.",
        },
      ]}
    />
  );
}
