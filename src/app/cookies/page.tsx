import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How AeroServe uses cookies and similar technologies on this website.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage
      slug="cookies"
      title="Cookie Policy"
      description="How this website uses cookies and similar technologies."
      sections={[
        {
          heading: "Essential Storage",
          body: "We use local storage to remember your theme preference (light or dark mode). This is strictly functional and contains no personal data.",
        },
        {
          heading: "Analytics",
          body: "If analytics are enabled, we use privacy-friendly, cookie-less measurement to understand aggregate page usage. No cross-site tracking is performed.",
        },
        {
          heading: "Third-Party Embeds",
          body: "Pages embedding Google Maps may set cookies governed by Google's own privacy policy. These load lazily and only on the contact page.",
        },
        {
          heading: "Managing Preferences",
          body: "You can clear locally stored preferences at any time through your browser settings without affecting your ability to use this website.",
        },
      ]}
    />
  );
}
