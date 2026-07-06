"use client";

import Link from "next/link";
import {
  Bug,
  CloudRain,
  Droplets,
  Leaf,
  Map,
  Sprout,
  TrendingUp,
  Wheat,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { BeforeAfter } from "@/components/ui/BeforeAfter";

const services = [
  { Icon: Leaf, title: "Crop Monitoring", description: "Weekly multispectral scans track crop health across every acre." },
  { Icon: Bug, title: "AI Disease Detection", description: "Computer vision spots blight, rust and pest damage before it spreads." },
  { Icon: Map, title: "NDVI Mapping", description: "Vegetation-index maps reveal stress zones invisible to the eye." },
  { Icon: Droplets, title: "Pesticide Spraying", description: "Targeted spraying cuts chemical usage by up to 35%." },
  { Icon: Sprout, title: "Fertilizer Spraying", description: "Variable-rate application matched to soil and crop needs." },
  { Icon: Wheat, title: "Seed Broadcasting", description: "Rapid aerial seeding for rice, cover crops and reforestation." },
  { Icon: CloudRain, title: "Water Stress Analysis", description: "Thermal imaging pinpoints irrigation gaps and leaks." },
  { Icon: TrendingUp, title: "Yield Prediction", description: "Season-long data models forecast yield within ±5%." },
];

const benefits = [
  { value: 35, suffix: "%", label: "Less Chemical Usage" },
  { value: 20, suffix: "%", label: "Average Yield Increase" },
  { value: 90, suffix: "%", label: "Faster Field Scouting" },
  { value: 50, suffix: "x", label: "Faster than Manual Spraying" },
];

function FieldIllustration({ healthy }: { healthy: boolean }) {
  const rows = 6;
  const cols = 12;
  return (
    <div
      className={`grid h-full w-full ${healthy ? "bg-emerald-950" : "bg-yellow-950"}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
      }}
    >
      {Array.from({ length: rows * cols }, (_, i) => {
        const stressed = (i * 7919) % 13 < 4;
        return (
          <div
            key={i}
            className={
              healthy
                ? "m-[10%] rounded-sm bg-emerald-500/80"
                : stressed
                  ? "m-[10%] rounded-sm bg-red-500/70"
                  : "m-[10%] rounded-sm bg-yellow-500/60"
            }
          />
        );
      })}
    </div>
  );
}

export function AgricultureContent() {
  const reduce = useReducedMotion();

  return (
    <>
      <section
        aria-label="Drone over farm animation"
        className="relative mx-auto mt-14 max-w-7xl overflow-hidden px-4 sm:px-6"
      >
        <div className="glass gradient-border relative h-48 overflow-hidden rounded-3xl sm:h-64">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-emerald-brand/30 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-8 text-4xl sm:text-5xl"
            animate={
              reduce
                ? undefined
                : { x: ["0%", "80%", "0%"], y: [0, 14, 0] }
            }
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "20%" }}
          >
            🛸
          </motion.div>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-sm font-medium opacity-70">
            Autonomous survey drone scanning 30 acres per flight
          </p>
        </div>
      </section>

      <Section
        eyebrow="Capabilities"
        title="Eight Services. One Field Visit."
      >
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="glass h-full rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-brand/10">
                <s.Icon className="h-7 w-7 text-emerald-brand" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm opacity-70">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="See the Difference"
        title="NDVI Reveals What Eyes Can't"
        description="Drag the slider to compare a standard aerial view with the NDVI stress map of the same field."
      >
        <Reveal>
          <div className="mx-auto mt-12 max-w-3xl">
            <BeforeAfter
              beforeLabel="RGB View"
              afterLabel="NDVI Stress Map"
              title="Interactive comparison: 22% of this field showed water stress invisible in the RGB view."
              before={<FieldIllustration healthy />}
              after={<FieldIllustration healthy={false} />}
            />
          </div>
        </Reveal>
      </Section>

      <Section eyebrow="Benefits" title="Measured on Real Farms">
        <Reveal>
          <dl className="glass mt-12 grid grid-cols-2 gap-8 rounded-3xl p-10 text-center lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.label}>
                <dd className="text-4xl font-bold text-emerald-brand">
                  <Counter to={b.value} suffix={b.suffix} />
                </dd>
                <dt className="mt-2 text-xs uppercase tracking-wider opacity-60">
                  {b.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="glass gradient-border rounded-3xl p-10 text-center sm:p-14">
            <h2 className="text-3xl font-bold">Book a Field Survey</h2>
            <p className="mx-auto mt-3 max-w-lg opacity-70">
              Get an NDVI health map of your farm within 48 hours. Pricing
              starts at ₹299 per acre.
            </p>
            <Link
              href="/contact?service=agriculture"
              className="mt-7 inline-block rounded-full bg-gradient-to-r from-emerald-brand to-cyan-brand px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-brand/30 transition hover:scale-105"
            >
              Book Agriculture Service
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
