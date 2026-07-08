import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { DemoContent } from "@/components/demo/DemoContent";

export const metadata: Metadata = {
  title: "Interactive Drone Demo — Mission Planner & ROI Calculator",
  description:
    "Plan a virtual drone mission: choose your industry, drone, weather and altitude, then watch our AI generate a flight path. Explore case studies, testimonials and calculate your ROI.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Interactive Demo"
        title="Plan a Mission. Watch AI Fly It."
        description="Configure a virtual mission below and our planner will generate an optimized flight path — the same engine that powers real operations."
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/demo", label: "Demo" },
        ]}
      />
      <DemoContent />
    </>
  );
}
