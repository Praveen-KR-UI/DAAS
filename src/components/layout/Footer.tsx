"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Rocket } from "lucide-react";
import { serviceLinks, site } from "@/lib/site";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/demo", label: "Book a Demo" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
];

type IconProps = { className?: string };

function TwitterIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z" />
    </svg>
  );
}

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const socials = [
  { href: site.social.twitter, label: "Twitter", Icon: TwitterIcon },
  { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="glass mt-24 border-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="rounded-xl bg-gradient-to-br from-electric to-cyan-brand p-1.5 text-white">
              <Rocket className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="gradient-text">{site.name}</span>
          </Link>
          <p className="mt-4 text-sm opacity-70">
            AI-powered drone services for agriculture, aerial photography, and
            industrial surveillance.
          </p>
          <ul className="mt-4 flex gap-3" aria-label="Social media">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass block rounded-full p-2 transition hover:scale-110 hover:text-electric-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-semibold uppercase tracking-wider opacity-60">
            Services
          </h2>
          <ul className="mt-4 space-y-2">
            {serviceLinks.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="text-sm opacity-80 transition hover:text-electric-400 hover:opacity-100"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-semibold uppercase tracking-wider opacity-60">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2">
            {[...quickLinks, ...legalLinks].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm opacity-80 transition hover:text-electric-400 hover:opacity-100"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider opacity-60">
            Newsletter
          </h2>
          <p className="mt-4 text-sm opacity-70">
            Monthly insights on drone technology and industry use cases.
          </p>
          {subscribed ? (
            <p role="status" className="mt-4 text-sm font-medium text-emerald-brand">
              Thanks for subscribing!
            </p>
          ) : (
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setSubscribed(true);
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="glass w-full rounded-full px-4 py-2 text-sm placeholder:opacity-50"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="rounded-full bg-gradient-to-r from-electric to-cyan-brand p-2.5 text-white transition hover:scale-105"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-border-glass py-5 text-center text-xs opacity-60">
        © {new Date().getFullYear()} {site.name}. All rights reserved. DGCA
        certified drone operations.
      </div>
    </footer>
  );
}
