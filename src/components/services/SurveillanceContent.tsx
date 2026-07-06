"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Battery,
  Cable,
  Factory,
  Flame,
  HardHat,
  Landmark,
  Mountain,
  Pickaxe,
  Radio,
  Sun,
  Waves,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  { Icon: Factory, title: "Industrial Security", description: "Perimeter patrols with intrusion detection AI." },
  { Icon: Factory, title: "Factory Monitoring", description: "Roof, stack and yard inspection without shutdowns." },
  { Icon: Sun, title: "Solar Farm Inspection", description: "Thermal scans find failing panels in minutes." },
  { Icon: Cable, title: "Powerline Inspection", description: "Corridor surveys, hotspot and vegetation detection." },
  { Icon: Waves, title: "Pipeline Monitoring", description: "Leak detection and encroachment alerts over long routes." },
  { Icon: Pickaxe, title: "Mining", description: "Volumetrics, haul-road safety and blast documentation." },
  { Icon: Flame, title: "Oil & Gas", description: "Flare stack, tank farm and gas-leak (OGI) inspection." },
  { Icon: Landmark, title: "Border Monitoring", description: "Long-endurance patrols with night-vision payloads." },
  { Icon: HardHat, title: "Construction Monitoring", description: "Progress tracking and site-safety compliance." },
];

const initialAlerts = [
  { severity: "high", label: "Thermal anomaly — Solar Array B4", time: "2 min ago" },
  { severity: "medium", label: "Vegetation encroachment — Tower 118", time: "14 min ago" },
  { severity: "low", label: "Patrol completed — Perimeter North", time: "26 min ago" },
];

const droneStatus = [
  { id: "AS-01", zone: "North Perimeter", battery: 84, state: "Patrolling" },
  { id: "AS-02", zone: "Solar Field", battery: 62, state: "Inspecting" },
  { id: "AS-03", zone: "Dock", battery: 100, state: "Standby" },
];

function severityColor(s: string) {
  if (s === "high") return "bg-red-500";
  if (s === "medium") return "bg-yellow-500";
  return "bg-emerald-brand";
}

function Radar() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-xs rounded-full border border-cyan-brand/30"
      role="img"
      aria-label="Animated radar display showing detected objects"
    >
      {[0.75, 0.5, 0.25].map((r) => (
        <div
          key={r}
          className="absolute rounded-full border border-cyan-brand/20"
          style={{ inset: `${(1 - r) * 50}%` }}
        />
      ))}
      <div className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(6,182,212,0.35),transparent_70deg)]" />
      <span className="pulse-dot absolute left-[30%] top-[40%] h-2 w-2 rounded-full bg-red-500" />
      <span className="pulse-dot absolute left-[65%] top-[25%] h-2 w-2 rounded-full bg-yellow-400" />
      <span className="pulse-dot absolute left-[55%] top-[70%] h-2 w-2 rounded-full bg-emerald-brand" />
      <Mountain
        className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-cyan-brand"
        aria-hidden="true"
      />
    </div>
  );
}

export function SurveillanceContent() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <Section eyebrow="Capabilities" title="Nine Missions. One Command Center.">
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <div className="glass h-full rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-electric/10">
                <s.Icon className="h-7 w-7 text-electric-400" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm opacity-70">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Live Operations"
        title="AI Alerts Dashboard"
        description="A preview of the real-time command center your security team gets with every surveillance contract."
      >
        <Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="glass gradient-border rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <AlertTriangle className="h-5 w-5 text-yellow-500" aria-hidden="true" />
                AI Alerts
              </h3>
              <ul className="mt-4 space-y-3" aria-live="polite">
                {initialAlerts.map((a) => (
                  <li key={a.label} className="glass flex items-start gap-3 rounded-2xl p-3">
                    <span
                      className={`pulse-dot mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${severityColor(a.severity)}`}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-medium">{a.label}</span>
                      <span className="block text-xs opacity-60">{a.time}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass gradient-border rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Radio className="h-5 w-5 text-cyan-brand" aria-hidden="true" />
                Live Drone Status
              </h3>
              <ul className="mt-4 space-y-3">
                {droneStatus.map((d, i) => {
                  const battery = Math.max(20, d.battery - ((tick + i) % 5));
                  return (
                    <li key={d.id} className="glass rounded-2xl p-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold">{d.id}</span>
                        <span className="flex items-center gap-1 text-xs opacity-70">
                          <Battery className="h-3.5 w-3.5" aria-hidden="true" />
                          {battery}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs opacity-60">
                        {d.zone} • {d.state}
                      </p>
                      <div
                        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-electric/10"
                        role="progressbar"
                        aria-label={`${d.id} battery`}
                        aria-valuenow={battery}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-electric to-emerald-brand transition-all"
                          style={{ width: `${battery}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="glass gradient-border rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Radio className="h-5 w-5 text-emerald-brand" aria-hidden="true" />
                Perimeter Radar
              </h3>
              <div className="mt-6">
                <Radar />
              </div>
              <p className="mt-4 text-center text-xs opacity-60">
                3 tracked objects • Zone: North Perimeter
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="glass gradient-border rounded-3xl p-10 text-center sm:p-14">
            <h2 className="text-3xl font-bold">Secure Your Site from the Sky</h2>
            <p className="mx-auto mt-3 max-w-lg opacity-70">
              Get a free site assessment and a custom patrol plan within one
              week.
            </p>
            <Link
              href="/contact?service=surveillance"
              className="mt-7 inline-block rounded-full bg-gradient-to-r from-electric to-cyan-brand px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
            >
              Request Site Assessment
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
