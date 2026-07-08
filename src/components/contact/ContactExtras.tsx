"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { faqs } from "@/lib/faqs";

export function ContactExtras() {
  return (
    <div className="space-y-6">
      <Reveal>
        <div className="glass gradient-border rounded-3xl p-6">
          <h2 className="font-bold">Reach Us Directly</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`https://wa.me/${site.whatsapp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-emerald-brand"
              >
                <MessageCircle className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                WhatsApp: {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 transition hover:text-electric-400"
              >
                <Phone className="h-4 w-4 text-electric-400" aria-hidden="true" />
                Call: {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 transition hover:text-cyan-brand"
              >
                <Mail className="h-4 w-4 text-cyan-brand" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-rose-400" aria-hidden="true" />
              {site.address}
            </li>
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="glass rounded-3xl p-6">
          <h2 className="flex items-center gap-2 font-bold">
            <Clock className="h-4 w-4 text-cyan-brand" aria-hidden="true" />
            Business Hours
          </h2>
          <dl className="mt-4 space-y-2 text-sm opacity-80">
            <div className="flex justify-between">
              <dt>Monday – Friday</dt>
              <dd>9:00 AM – 7:00 PM</dd>
            </div>
            <div className="flex justify-between">
              <dt>Saturday</dt>
              <dd>10:00 AM – 4:00 PM</dd>
            </div>
            <div className="flex justify-between">
              <dt>Sunday</dt>
              <dd>Mission support only</dd>
            </div>
          </dl>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="glass overflow-hidden rounded-3xl">
          <iframe
            title="AeroServe office location on Google Maps"
            src="https://www.google.com/maps?q=Aerospace+Park+Bengaluru&output=embed"
            className="h-56 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="glass rounded-3xl p-6">
          <h2 className="flex items-center gap-2 font-bold">
            <MessageSquare className="h-4 w-4 text-electric-400" aria-hidden="true" />
            Live Chat
          </h2>
          <p className="mt-2 text-sm opacity-60">
            Live chat is coming soon. Meanwhile, WhatsApp gets you the fastest
            response — usually under 15 minutes.
          </p>
        </div>
      </Reveal>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-12 max-w-3xl space-y-3">
      {faqs.map((f, i) => (
        <Reveal key={f.q} delay={i * 0.05}>
          <div className="glass rounded-2xl">
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium"
            >
              {f.q}
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {open === i && (
              <p className="px-6 pb-5 text-sm opacity-70">{f.a}</p>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
