import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactExtras, Faq } from "@/components/contact/ContactExtras";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Contact Us — Get a Drone Service Quote",
  description:
    "Contact our drone service specialists for agriculture spraying, aerial photography, or industrial surveillance. Get a free consultation and quote within one business day.",
  alternates: { canonical: "/contact" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's Plan Your First Flight"
        description="Tell us about your project and a drone specialist will respond within one business day."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
      />
      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <Suspense
          fallback={<div className="skeleton h-[32rem] rounded-3xl" aria-hidden="true" />}
        >
          <ContactForm />
        </Suspense>
        <ContactExtras />
      </div>
      <Section
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        className="pb-24"
      >
        <Faq />
      </Section>
    </>
  );
}
