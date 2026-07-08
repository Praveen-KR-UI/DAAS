import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, Leaf, Radar } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Drone Services — Agriculture, Photography & Surveillance",
  description:
    "Industrial drone services: agriculture drone spraying and NDVI mapping, professional drone photography and videography, and AI-powered drone surveillance and inspection.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    href: "/services/agriculture",
    Icon: Leaf,
    color: "text-emerald-brand",
    title: "Agriculture",
    description:
      "Precision agriculture drone services: crop monitoring, AI disease detection, NDVI mapping, pesticide and fertilizer spraying, seed broadcasting, water stress analysis and yield prediction.",
    highlights: ["NDVI Mapping", "Drone Spraying", "Yield Prediction"],
  },
  {
    href: "/services/photography",
    Icon: Camera,
    color: "text-cyan-brand",
    title: "Photography & Videography",
    description:
      "Cinematic drone photography for weddings, real estate, resorts, hotels, tourism, events, construction progress and marketing videos — shot in 8K, delivered edit-ready.",
    highlights: ["Weddings", "Real Estate", "Marketing Films"],
  },
  {
    href: "/services/surveillance",
    Icon: Radar,
    color: "text-electric-400",
    title: "Surveillance & Security",
    description:
      "Industrial drone surveillance: factory and solar farm monitoring, powerline and pipeline inspection, mining, oil & gas, border and construction monitoring with AI alert dashboards.",
    highlights: ["AI Alerts", "Thermal Inspection", "24/7 Monitoring"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Drone Services, Delivered as a Service"
        description="Pick an industry. We bring the fleet, the pilots, the compliance, and the AI — you get the insights."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
      />
      <div className="mx-auto mt-14 grid max-w-7xl gap-8 px-4 pb-24 sm:px-6">
        {services.map((s, i) => (
          <Reveal key={s.href} delay={i * 0.08}>
            <Link
              href={s.href}
              className="glass gradient-border group grid gap-6 rounded-3xl p-8 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-electric/10 md:grid-cols-[auto_1fr_auto] md:items-center"
            >
              <span className="inline-block w-fit rounded-3xl bg-gradient-to-br from-electric/15 to-cyan-brand/15 p-5">
                <s.Icon className={`h-10 w-10 ${s.color}`} aria-hidden="true" />
              </span>
              <span>
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-2 max-w-2xl text-sm opacity-70">
                  {s.description}
                </p>
                <span className="mt-4 flex flex-wrap gap-2">
                  {s.highlights.map((h) => (
                    <span
                      key={h}
                      className="glass rounded-full px-3 py-1 text-xs font-medium text-cyan-brand"
                    >
                      {h}
                    </span>
                  ))}
                </span>
              </span>
              <ArrowRight
                className="h-6 w-6 justify-self-end text-electric-400 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
