"use client";

import { useId, useState } from "react";

interface BeforeAfterProps {
  beforeLabel: string;
  afterLabel: string;
  before: React.ReactNode;
  after: React.ReactNode;
  title: string;
}

export function BeforeAfter({
  beforeLabel,
  afterLabel,
  before,
  after,
  title,
}: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure className="glass gradient-border overflow-hidden rounded-3xl p-4">
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <div className="absolute inset-0">{after}</div>
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          {before}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-white shadow-lg"
          style={{ left: `${pos}%` }}
        />
        <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold">
          {beforeLabel}
        </span>
        <span className="glass absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold">
          {afterLabel}
        </span>
      </div>
      <label htmlFor={id} className="sr-only">
        Compare {beforeLabel} and {afterLabel}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="mt-4 w-full accent-cyan-500"
      />
      <figcaption className="mt-2 text-center text-xs opacity-60">
        {title}
      </figcaption>
    </figure>
  );
}
