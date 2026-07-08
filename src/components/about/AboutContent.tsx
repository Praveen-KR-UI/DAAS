"use client";

import {
  Award,
  Compass,
  Eye,
  Handshake,
  HeartHandshake,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Target,
  Trophy,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

const timeline = [
  {
    year: "2019",
    title: "Founded in Bengaluru",
    description: "Two engineers, one agri-drone, and 40 acres of pilot farmland.",
  },
  {
    year: "2020",
    title: "AI Crop Analytics",
    description: "Launched NDVI mapping and disease-detection models for 12 crop types.",
  },
  {
    year: "2021",
    title: "DGCA Certification",
    description: "Fully certified operations; expanded to aerial photography and events.",
  },
  {
    year: "2022",
    title: "Industrial Division",
    description: "Solar farm, powerline and pipeline inspection contracts across 6 states.",
  },
  {
    year: "2024",
    title: "1000th Mission",
    description: "Crossed 1000 flights with a 99.9% mission success rate.",
  },
  {
    year: "2026",
    title: "Autonomous Fleet",
    description: "AI mission planning and BVLOS-ready fleet operations at national scale.",
  },
];

const values = [
  { Icon: ShieldCheck, title: "Safety First", description: "Every flight follows a 32-point pre-flight protocol." },
  { Icon: Lightbulb, title: "Innovation", description: "We ship new AI capabilities to the fleet every quarter." },
  { Icon: HeartHandshake, title: "Customer Obsession", description: "Insights delivered in 24 hours, support always on." },
  { Icon: Leaf, title: "Sustainability", description: "Precision operations cut chemical use by up to 35%." },
];

const achievements = [
  { value: 1000, suffix: "+", label: "Missions Flown" },
  { value: 250, suffix: "+", label: "Clients Served" },
  { value: 18, suffix: "", label: "States Covered" },
  { value: 40, suffix: "+", label: "Certified Pilots" },
];

const certifications = [
  { Icon: Award, title: "DGCA Remote Pilot Certificates", description: "All pilots licensed under Drone Rules 2021." },
  { Icon: ShieldCheck, title: "Type-Certified Fleet", description: "Every airframe is DGCA type-certified and insured." },
  { Icon: Trophy, title: "ISO 9001:2015", description: "Certified quality management for flight operations." },
];

const partnerships = [
  "AgriTech India Alliance",
  "Drone Federation of India",
  "SkyGrid Analytics",
  "SolarOps Energy",
  "National Horticulture Board",
  "CineAir Studios",
];

export function AboutContent() {
  return (
    <>
      <section
        aria-label="Mission and vision"
        className="mx-auto mt-14 grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2"
      >
        <Reveal>
          <div className="glass gradient-border h-full rounded-3xl p-8">
            <Target className="h-9 w-9 text-electric-400" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">Our Mission</h2>
            <p className="mt-3 opacity-75">
              Make enterprise-grade aerial intelligence as easy to buy as a cab
              ride — for every farmer, creator, and plant manager in India.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass gradient-border h-full rounded-3xl p-8">
            <Eye className="h-9 w-9 text-cyan-brand" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold">Our Vision</h2>
            <p className="mt-3 opacity-75">
              A sky where autonomous drones continuously protect crops, capture
              stories, and safeguard infrastructure — orchestrated by AI,
              trusted by people.
            </p>
          </div>
        </Reveal>
      </section>

      <Section eyebrow="Our Journey" title="From One Drone to a National Fleet">
        <ol className="relative mx-auto mt-12 max-w-3xl border-l border-electric/30 pl-8">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.06}>
              <li className="relative pb-10 last:pb-0">
                <span
                  className="absolute -left-[2.45rem] top-1 h-4 w-4 rounded-full border-2 border-cyan-brand bg-background"
                  aria-hidden="true"
                />
                <p className="text-sm font-bold text-cyan-brand">{t.year}</p>
                <h3 className="mt-1 font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm opacity-70">{t.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Company Values" title="What Guides Every Flight">
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="glass h-full rounded-3xl p-6 text-center">
                <v.Icon
                  className="mx-auto h-8 w-8 text-emerald-brand"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm opacity-70">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow="Achievements" title="The Numbers Behind the Missions">
        <Reveal>
          <dl className="glass mt-12 grid grid-cols-2 gap-8 rounded-3xl p-10 text-center lg:grid-cols-4">
            {achievements.map((a) => (
              <div key={a.label}>
                <dd className="text-4xl font-bold gradient-text">
                  <Counter to={a.value} suffix={a.suffix} />
                </dd>
                <dt className="mt-2 text-xs uppercase tracking-wider opacity-60">
                  {a.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <Section eyebrow="Certifications" title="Certified. Insured. Compliant.">
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="glass gradient-border h-full rounded-3xl p-7">
                <c.Icon className="h-8 w-8 text-electric-400" aria-hidden="true" />
                <h3 className="mt-4 font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm opacity-70">{c.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Partnerships"
        title="Trusted Across the Ecosystem"
        className="pb-24"
      >
        <Reveal>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {partnerships.map((p) => (
              <li
                key={p}
                className="glass flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <Handshake className="h-4 w-4 text-cyan-brand" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-xl text-center text-sm opacity-60">
            <Compass className="mr-1 inline h-4 w-4" aria-hidden="true" />
            Headquartered in Bengaluru with regional operations hubs in Pune,
            Hyderabad, and Chandigarh.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
