"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Building2,
  Camera,
  Clapperboard,
  Heart,
  Hotel,
  MapPin,
  PartyPopper,
  Play,
  TreePalm,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfter } from "@/components/ui/BeforeAfter";

const services = [
  { Icon: Heart, title: "Wedding Photography", description: "Sweeping aerials of venues, baraats and couple shoots." },
  { Icon: Building2, title: "Real Estate", description: "Property flyovers that sell listings 3x faster." },
  { Icon: TreePalm, title: "Resorts", description: "Showcase pools, beaches and landscapes in golden light." },
  { Icon: Hotel, title: "Hotels", description: "Signature establishing shots for brand campaigns." },
  { Icon: MapPin, title: "Tourism", description: "Destination films for boards, operators and creators." },
  { Icon: PartyPopper, title: "Events", description: "Concerts, festivals and corporate events from every angle." },
  { Icon: Camera, title: "Construction Progress", description: "Monthly time-lapse documentation for stakeholders." },
  { Icon: Clapperboard, title: "Marketing Videos", description: "Full production: script, shoot, edit, color, sound." },
];

const gallery = [
  { label: "Coastal Resort — Golden Hour", gradient: "from-orange-400/60 via-rose-500/50 to-purple-600/60" },
  { label: "Hillside Wedding Venue", gradient: "from-emerald-400/60 via-teal-500/50 to-cyan-600/60" },
  { label: "Skyline Real Estate", gradient: "from-blue-400/60 via-indigo-500/50 to-violet-600/60" },
  { label: "Desert Tourism Film", gradient: "from-amber-400/60 via-orange-500/50 to-red-600/60" },
  { label: "Music Festival Aerial", gradient: "from-fuchsia-400/60 via-purple-500/50 to-blue-600/60" },
  { label: "Metro Construction Site", gradient: "from-slate-400/60 via-cyan-500/50 to-blue-600/60" },
];

const pricing = [
  {
    name: "Essential",
    price: "₹24,999",
    unit: "per shoot day",
    features: ["4K aerial photography", "30 edited photos", "Single location", "48-hour delivery"],
    featured: false,
  },
  {
    name: "Signature",
    price: "₹59,999",
    unit: "per shoot day",
    features: ["8K video + photography", "2-minute edited film", "Two locations", "Drone + ground crew", "Color grading"],
    featured: true,
  },
  {
    name: "Production",
    price: "Custom",
    unit: "multi-day projects",
    features: ["Full creative direction", "Multi-drone coverage", "Licensed FPV pilots", "Broadcast-ready delivery"],
    featured: false,
  },
];

export function PhotographyContent() {
  const [active, setActive] = useState(0);

  return (
    <>
      <Section eyebrow="What We Shoot" title="Eight Specialities, One Crew">
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="glass h-full rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-brand/10">
                <s.Icon className="h-7 w-7 text-cyan-brand" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm opacity-70">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Gallery"
        title="Recent Work"
        description="A selection of aerial frames from recent productions."
      >
        <Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="relative aspect-video overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`absolute inset-0 bg-gradient-to-br ${gallery[active].gradient}`}
                >
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
                    {gallery[active].label}
                  </span>
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="glass rounded-full p-5">
                      <Play className="h-8 w-8" aria-hidden="true" />
                    </span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
            <ul
              className="grid grid-cols-3 gap-3 lg:grid-cols-1"
              aria-label="Gallery thumbnails"
            >
              {gallery.map((g, i) => (
                <li key={g.label}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    aria-label={`View ${g.label}`}
                    className={`block h-14 w-full rounded-xl bg-gradient-to-br transition lg:h-[3.35rem] ${g.gradient} ${
                      active === i
                        ? "ring-2 ring-cyan-brand ring-offset-2 ring-offset-background"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      <Section
        eyebrow="Post-Production"
        title="Before & After the Grade"
        description="Drag to compare raw drone footage with our final color-graded delivery."
      >
        <Reveal>
          <div className="mx-auto mt-12 max-w-3xl">
            <BeforeAfter
              beforeLabel="Raw Footage"
              afterLabel="Final Grade"
              title="Cinematic color grading is included in every Signature package."
              before={
                <div className="h-full w-full bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600" />
              }
              after={
                <div className="h-full w-full bg-gradient-to-br from-orange-400 via-rose-500 to-indigo-600" />
              }
            />
          </div>
        </Reveal>
      </Section>

      <Section eyebrow="Pricing" title="Transparent Packages" className="pb-24">
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`glass h-full rounded-3xl p-8 ${
                  p.featured
                    ? "gradient-border shadow-2xl shadow-cyan-brand/15"
                    : ""
                }`}
              >
                {p.featured && (
                  <span className="rounded-full bg-gradient-to-r from-electric to-cyan-brand px-3 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="mt-3 text-xl font-bold">{p.name}</h3>
                <p className="mt-2 text-3xl font-bold gradient-text">{p.price}</p>
                <p className="text-xs opacity-60">{p.unit}</p>
                <ul className="mt-5 space-y-2 text-sm opacity-80">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-brand" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact?service=photography"
                  className={`mt-7 block rounded-full py-2.5 text-center text-sm font-semibold transition hover:scale-105 ${
                    p.featured
                      ? "bg-gradient-to-r from-electric to-cyan-brand text-white"
                      : "glass"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
