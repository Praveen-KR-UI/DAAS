"use client";

import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Cpu,
  Leaf,
  Radar,
  ShieldCheck,
  Timer,
  Zap,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

const services = [
  {
    href: "/services/agriculture",
    Icon: Leaf,
    color: "text-emerald-brand",
    title: "Agriculture",
    description:
      "Crop monitoring, AI disease detection, NDVI mapping, precision spraying and yield prediction for smarter farming.",
  },
  {
    href: "/services/photography",
    Icon: Camera,
    color: "text-cyan-brand",
    title: "Photography & Videography",
    description:
      "Cinematic aerial coverage for weddings, real estate, resorts, tourism, events and marketing campaigns.",
  },
  {
    href: "/services/surveillance",
    Icon: Radar,
    color: "text-electric-400",
    title: "Surveillance & Security",
    description:
      "Industrial security, infrastructure inspection, pipeline monitoring and AI-powered alert dashboards.",
  },
];

const whyUs = [
  {
    Icon: Cpu,
    title: "AI-First Platform",
    description: "Computer vision models tuned per industry deliver actionable insights, not just footage.",
  },
  {
    Icon: ShieldCheck,
    title: "DGCA Certified",
    description: "Licensed pilots, insured fleet, and fully compliant flight operations.",
  },
  {
    Icon: Timer,
    title: "Rapid Deployment",
    description: "On-site within 48 hours anywhere in India with mission-ready drone fleets.",
  },
  {
    Icon: Zap,
    title: "99.9% Success Rate",
    description: "Redundant systems and rigorous pre-flight checks across 1000+ missions.",
  },
];

const metrics = [
  { value: 12000, suffix: "+", label: "Acres Mapped" },
  { value: 480, suffix: "+", label: "Inspections Delivered" },
  { value: 35, suffix: "%", label: "Avg. Input Cost Savings" },
  { value: 24, suffix: "/7", label: "Mission Support" },
];

export function HomeSections() {
  return (
    <>
      <Section
        eyebrow="What We Do"
        title="One Platform. Three Industries."
        description="Enterprise-grade drone operations delivered as a service — no hardware, no pilots, no compliance overhead on your side."
      >
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.href} delay={i * 0.1}>
              <Link
                href={s.href}
                className="glass gradient-border group block h-full rounded-3xl p-8 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-electric/10"
              >
                <s.Icon className={`h-10 w-10 ${s.color}`} aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-70">
                  {s.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric-400">
                  Explore
                  <ArrowRight
                    className="h-4 w-4 transition group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Why Choose Us"
        title="Built for Mission-Critical Operations"
      >
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08}>
              <div className="glass h-full rounded-3xl p-6">
                <span className="inline-block rounded-2xl bg-gradient-to-br from-electric/15 to-cyan-brand/15 p-3">
                  <w.Icon className="h-6 w-6 text-cyan-brand" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm opacity-70">{w.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <dl className="glass mt-12 grid grid-cols-2 gap-6 rounded-3xl p-8 text-center lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label}>
                <dd className="text-3xl font-bold text-emerald-brand">
                  <Counter to={m.value} suffix={m.suffix} />
                </dd>
                <dt className="mt-1 text-xs uppercase tracking-wider opacity-60">
                  {m.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="glass gradient-border relative overflow-hidden rounded-3xl p-10 text-center sm:p-16">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to put drones to work?
            </h2>
            <p className="mx-auto mt-4 max-w-xl opacity-70">
              Plan a virtual mission in our interactive demo or talk to our
              specialists about your use case.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/demo"
                className="rounded-full bg-gradient-to-r from-electric to-cyan-brand px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
              >
                Try the Demo
              </Link>
              <Link
                href="/contact"
                className="glass rounded-full px-7 py-3 text-sm font-semibold transition hover:scale-105"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
