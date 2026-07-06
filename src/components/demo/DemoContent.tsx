"use client";

import { Play, Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { MissionPlanner } from "@/components/demo/MissionPlanner";
import { RoiCalculator } from "@/components/demo/RoiCalculator";

const videos = [
  { title: "AgriHeavy 10L spraying 40 acres in one afternoon", duration: "2:14", gradient: "from-emerald-500/50 to-teal-600/50" },
  { title: "8K wedding film — Udaipur palace flyover", duration: "1:48", gradient: "from-rose-500/50 to-purple-600/50" },
  { title: "Thermal inspection of a 50MW solar farm", duration: "3:05", gradient: "from-blue-500/50 to-indigo-600/50" },
];

const caseStudies = [
  {
    industry: "Agriculture",
    title: "Punjab wheat cooperative saves ₹18L per season",
    result: "35% chemical reduction across 2,400 acres with NDVI-guided variable-rate spraying.",
  },
  {
    industry: "Photography",
    title: "Resort chain lifts bookings 22% with aerial films",
    result: "12-property campaign shot in 3 weeks; films used across web, OTAs and TV.",
  },
  {
    industry: "Surveillance",
    title: "Solar operator cuts inspection time from weeks to hours",
    result: "50MW farm scanned in 4 hours; 61 failing panels found and replaced before monsoon.",
  },
];

const testimonials = [
  {
    quote:
      "The NDVI maps caught a pest outbreak ten days before we would have seen it. That alone paid for the season.",
    name: "Gurpreet Singh",
    role: "Farm Director, Punjab AgriCo-op",
  },
  {
    quote:
      "Broadcast-quality aerials, zero logistics on our side. Our resort films have never looked this good.",
    name: "Meera Krishnan",
    role: "CMO, Azure Bay Resorts",
  },
  {
    quote:
      "Their AI alert dashboard is now the first screen our control room checks every morning.",
    name: "Rajesh Patel",
    role: "Plant Head, SolarOps Energy",
  },
];

export function DemoContent() {
  return (
    <>
      <section aria-label="Mission planner" className="mx-auto max-w-7xl px-4 sm:px-6">
        <MissionPlanner />
      </section>

      <Section
        id="roi"
        eyebrow="ROI Calculator"
        title="What Would Drones Save You?"
        description="Adjust the numbers to match your farm and see the estimated annual benefit."
      >
        <Reveal>
          <RoiCalculator />
        </Reveal>
      </Section>

      <Section
        id="videos"
        eyebrow="Watch"
        title="Missions in Action"
        description="Real footage from recent client deployments."
      >
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {videos.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <button
                type="button"
                aria-label={`Play video: ${v.title}`}
                className={`group relative block aspect-video w-full overflow-hidden rounded-3xl bg-gradient-to-br text-left ${v.gradient}`}
              >
                <span className="absolute inset-0 grid place-items-center">
                  <span className="glass rounded-full p-4 transition group-hover:scale-110">
                    <Play className="h-6 w-6" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <span className="block text-sm font-semibold text-white">{v.title}</span>
                  <span className="text-xs text-white/70">{v.duration}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Case Studies" title="Success Stories">
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="glass gradient-border h-full rounded-3xl p-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-cyan-brand">
                  {c.industry}
                </p>
                <h3 className="mt-3 font-bold">{c.title}</h3>
                <p className="mt-3 text-sm opacity-70">{c.result}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Testimonials" title="What Clients Say" className="pb-24">
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="glass h-full rounded-3xl p-7">
                <Quote className="h-6 w-6 text-electric-400" aria-hidden="true" />
                <blockquote className="mt-4 text-sm leading-relaxed opacity-85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs opacity-60">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
