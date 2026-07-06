"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export function RoiCalculator() {
  const [acres, setAcres] = useState(100);
  const [sprayCostPerAcre, setSprayCostPerAcre] = useState(600);
  const [cropValuePerAcre, setCropValuePerAcre] = useState(40000);

  const result = useMemo(() => {
    const droneCostPerAcre = 350;
    const sprayingSavings = acres * Math.max(0, sprayCostPerAcre - droneCostPerAcre);
    const yieldGain = acres * cropValuePerAcre * 0.08;
    const chemicalSavings = acres * sprayCostPerAcre * 0.3;
    const total = sprayingSavings + yieldGain + chemicalSavings;
    const serviceCost = acres * droneCostPerAcre * 6;
    const roi = serviceCost > 0 ? ((total - serviceCost) / serviceCost) * 100 : 0;
    return { total: Math.round(total), roi: Math.round(roi) };
  }, [acres, sprayCostPerAcre, cropValuePerAcre]);

  const fields = [
    {
      id: "acres",
      label: "Farm size (acres)",
      value: acres,
      set: setAcres,
      min: 1,
      max: 5000,
    },
    {
      id: "spray-cost",
      label: "Current spraying cost (₹/acre)",
      value: sprayCostPerAcre,
      set: setSprayCostPerAcre,
      min: 100,
      max: 5000,
    },
    {
      id: "crop-value",
      label: "Crop value (₹/acre/season)",
      value: cropValuePerAcre,
      set: setCropValuePerAcre,
      min: 5000,
      max: 500000,
    },
  ];

  return (
    <div className="glass gradient-border mt-12 grid gap-8 rounded-3xl p-6 sm:p-8 md:grid-cols-2">
      <form aria-label="ROI calculator inputs" className="space-y-5">
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="text-sm font-semibold">
              {f.label}
            </label>
            <input
              id={f.id}
              type="number"
              min={f.min}
              max={f.max}
              value={f.value}
              onChange={(e) => f.set(Number(e.target.value))}
              className="glass mt-2 w-full rounded-2xl px-4 py-2.5 text-sm"
            />
          </div>
        ))}
        <p className="text-xs opacity-60">
          Estimates based on averages across 250+ client deployments: 8% yield
          uplift, 30% chemical savings, ₹350/acre drone service cost.
        </p>
      </form>
      <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-electric/10 to-emerald-brand/10 p-8 text-center">
        <Calculator className="h-8 w-8 text-emerald-brand" aria-hidden="true" />
        <p className="mt-4 text-sm uppercase tracking-wider opacity-60">
          Estimated Annual Benefit
        </p>
        <p className="mt-2 text-4xl font-bold gradient-text" aria-live="polite">
          ₹{result.total.toLocaleString("en-IN")}
        </p>
        <p className="mt-4 text-sm uppercase tracking-wider opacity-60">
          Return on Investment
        </p>
        <p className="mt-1 text-3xl font-bold text-emerald-brand" aria-live="polite">
          {result.roi}%
        </p>
      </div>
    </div>
  );
}
