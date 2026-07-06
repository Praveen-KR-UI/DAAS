"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Route, Sparkles } from "lucide-react";

const industries = ["Agriculture", "Photography", "Surveillance"] as const;
const drones = [
  { id: "scout-x4", name: "Scout X4", role: "Survey & mapping" },
  { id: "agri-heavy", name: "AgriHeavy 10L", role: "Spraying payloads" },
  { id: "cine-8k", name: "CineAir 8K", role: "Cinema camera rig" },
  { id: "sentinel", name: "Sentinel IR", role: "Thermal night patrol" },
] as const;
const weathers = ["Clear", "Cloudy", "Windy", "Light Rain"] as const;

interface Mission {
  path: string;
  waypoints: { x: number; y: number }[];
  eta: number;
  coverage: number;
}

function generateMission(seedString: string, battery: number, altitude: number): Mission {
  let seed = 0;
  for (const ch of seedString) seed = (seed * 31 + ch.charCodeAt(0)) % 100000;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const n = 5 + Math.floor(rand() * 3);
  const waypoints = Array.from({ length: n }, (_, i) => ({
    x: 40 + (i * (320 / (n - 1))) + (rand() - 0.5) * 24,
    y: 50 + rand() * 100,
  }));
  const path = waypoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const eta = Math.round(8 + (100 - battery) * 0.1 + altitude / 20 + rand() * 6);
  const coverage = Math.round(20 + battery * 0.35 + rand() * 10);
  return { path, waypoints, eta, coverage };
}

export function MissionPlanner() {
  const reduce = useReducedMotion();
  const [industry, setIndustry] = useState<(typeof industries)[number]>("Agriculture");
  const [drone, setDrone] = useState<string>(drones[0].id);
  const [weather, setWeather] = useState<(typeof weathers)[number]>("Clear");
  const [battery, setBattery] = useState(85);
  const [altitude, setAltitude] = useState(60);
  const [camera, setCamera] = useState(45);
  const [mission, setMission] = useState<Mission | null>(null);

  const canFly = useMemo(
    () => battery >= 25 && weather !== "Light Rain",
    [battery, weather],
  );

  const generate = () => {
    setMission(
      generateMission(`${industry}-${drone}-${weather}-${camera}`, battery, altitude),
    );
  };

  return (
    <div className="glass gradient-border mt-12 grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1fr_1.3fr]">
      <form
        aria-label="Mission planner configuration"
        onSubmit={(e) => {
          e.preventDefault();
          generate();
        }}
        className="space-y-5"
      >
        <fieldset>
          <legend className="text-sm font-semibold">Select Industry</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                aria-pressed={industry === ind}
                onClick={() => setIndustry(ind)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  industry === ind
                    ? "bg-gradient-to-r from-electric to-cyan-brand text-white"
                    : "glass hover:scale-105"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="drone-select" className="text-sm font-semibold">
            Choose Drone
          </label>
          <select
            id="drone-select"
            value={drone}
            onChange={(e) => setDrone(e.target.value)}
            className="glass mt-2 w-full rounded-2xl px-4 py-2.5 text-sm"
          >
            {drones.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.role}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="weather-select" className="text-sm font-semibold">
            Weather Conditions
          </label>
          <select
            id="weather-select"
            value={weather}
            onChange={(e) => setWeather(e.target.value as (typeof weathers)[number])}
            className="glass mt-2 w-full rounded-2xl px-4 py-2.5 text-sm"
          >
            {weathers.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="battery-range" className="flex justify-between text-sm font-semibold">
            Battery <span className="text-cyan-brand">{battery}%</span>
          </label>
          <input
            id="battery-range"
            type="range"
            min={10}
            max={100}
            value={battery}
            onChange={(e) => setBattery(Number(e.target.value))}
            className="mt-2 w-full accent-cyan-500"
          />
        </div>

        <div>
          <label htmlFor="altitude-range" className="flex justify-between text-sm font-semibold">
            Altitude <span className="text-cyan-brand">{altitude} m</span>
          </label>
          <input
            id="altitude-range"
            type="range"
            min={20}
            max={120}
            value={altitude}
            onChange={(e) => setAltitude(Number(e.target.value))}
            className="mt-2 w-full accent-cyan-500"
          />
        </div>

        <div>
          <label htmlFor="camera-range" className="flex justify-between text-sm font-semibold">
            Camera Angle <span className="text-cyan-brand">{camera}°</span>
          </label>
          <input
            id="camera-range"
            type="range"
            min={0}
            max={90}
            value={camera}
            onChange={(e) => setCamera(Number(e.target.value))}
            className="mt-2 w-full accent-cyan-500"
          />
        </div>

        <button
          type="submit"
          disabled={!canFly}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-cyan-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Generate Mission
        </button>
        {!canFly && (
          <p role="alert" className="text-xs text-yellow-500">
            {battery < 25
              ? "Battery below safe minimum (25%). Charge before flight."
              : "Flight restricted in rain. Choose different weather."}
          </p>
        )}
      </form>

      <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <Route className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
          AI Generated Flight Path
        </h3>
        <div className="glass relative mt-3 overflow-hidden rounded-2xl">
          <svg
            viewBox="0 0 400 200"
            role="img"
            aria-label={
              mission
                ? `Flight path with ${mission.waypoints.length} waypoints over a virtual ${industry.toLowerCase()} site`
                : "Empty mission map. Generate a mission to see the flight path."
            }
            className="h-auto w-full"
          >
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(6,182,212,0.12)"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="400" height="200" fill="url(#grid)" />
            {mission && (
              <>
                <motion.path
                  d={mission.path}
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  initial={reduce ? undefined : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                {mission.waypoints.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r="4" fill="#2563eb" stroke="#fff" strokeWidth="1" />
                ))}
              </>
            )}
            {!mission && (
              <text
                x="200"
                y="105"
                textAnchor="middle"
                fill="currentColor"
                opacity="0.4"
                fontSize="12"
              >
                Configure and generate a mission to preview the flight path
              </text>
            )}
          </svg>
        </div>
        {mission && (
          <dl
            className="mt-4 grid grid-cols-3 gap-3 text-center"
            aria-live="polite"
          >
            <div className="glass rounded-2xl p-3">
              <dd className="text-lg font-bold text-cyan-brand">{mission.waypoints.length}</dd>
              <dt className="text-xs opacity-60">Waypoints</dt>
            </div>
            <div className="glass rounded-2xl p-3">
              <dd className="text-lg font-bold text-cyan-brand">{mission.eta} min</dd>
              <dt className="text-xs opacity-60">Est. Duration</dt>
            </div>
            <div className="glass rounded-2xl p-3">
              <dd className="text-lg font-bold text-cyan-brand">{mission.coverage} acres</dd>
              <dt className="text-xs opacity-60">Coverage</dt>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
