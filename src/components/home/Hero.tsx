"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Calendar, FileText, Play } from "lucide-react";
import { Particles } from "@/components/ui/Particles";
import { Counter } from "@/components/ui/Counter";

const Drone3D = dynamic(() => import("@/components/three/Drone3D"), {
  ssr: false,
  loading: () => (
    <div className="skeleton h-full w-full rounded-3xl" aria-hidden="true" />
  ),
});

const stats = [
  { value: 1000, suffix: "+", label: "Flights Completed" },
  { value: 250, suffix: "+", label: "Enterprise Clients" },
  { value: 99.9, suffix: "%", label: "Mission Success Rate", decimals: 1 },
];

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const reduce = useReducedMotion();
  const droneWrap = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (reduce || !droneWrap.current) return;
    gsap.to(droneWrap.current, {
      yPercent: 18,
      rotate: 3,
      ease: "none",
      scrollTrigger: {
        trigger: droneWrap.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, [reduce]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <Particles />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-brand"
          >
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-emerald-brand" />
            Drone as a Service Platform
          </motion.p>
          <motion.h1
            id="hero-heading"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Intelligent <span className="gradient-text">Drone as a Service</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg opacity-75"
          >
            Transform Agriculture, Photography and Surveillance with AI Powered
            Drone Solutions.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-cyan-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book Demo
            </Link>
            <Link
              href="/contact"
              className="glass gradient-border inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-105"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Get Quote
            </Link>
            <Link
              href="/demo#videos"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold opacity-80 transition hover:opacity-100"
            >
              <span className="glass rounded-full p-2">
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Watch Video
            </Link>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 grid grid-cols-3 gap-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <dd className="text-2xl font-bold text-electric-400 sm:text-3xl">
                  <Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </dd>
                <dt className="mt-1 text-xs opacity-70">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        <div ref={droneWrap} className="relative h-[320px] sm:h-[420px] lg:h-[540px]">
          <Drone3D className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
