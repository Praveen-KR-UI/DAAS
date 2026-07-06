"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Moon, Rocket, Sun, X } from "lucide-react";
import { navLinks, serviceLinks, site } from "@/lib/site";
import { useTheme } from "@/components/theme/ThemeProvider";

function ThemeToggle() {
  const { resolved, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} mode`}
      onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
      className="glass rounded-full p-2 text-foreground transition hover:scale-105"
    >
      {resolved === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "glass shadow-lg shadow-electric/5" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span className="rounded-xl bg-gradient-to-br from-electric to-cyan-brand p-1.5 text-white">
            <Rocket className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="gradient-text">{site.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) =>
            "mega" in link && link.mega ? (
              <li key={link.href} className="relative" ref={megaRef}>
                <button
                  type="button"
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                  onClick={() => setMegaOpen((v) => !v)}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition hover:text-electric-400 ${
                    isActive(link.href) ? "text-electric-400" : ""
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="glass absolute left-1/2 top-full mt-3 w-[26rem] -translate-x-1/2 rounded-2xl p-3 shadow-2xl"
                    >
                      <Link
                        href="/services"
                        className="block rounded-xl px-4 py-2 text-sm font-semibold text-electric-400 hover:bg-electric/10"
                      >
                        All Services →
                      </Link>
                      {serviceLinks.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className="block rounded-xl px-4 py-3 transition hover:bg-electric/10"
                        >
                          <span className="block text-sm font-semibold">
                            {s.label}
                          </span>
                          <span className="block text-xs opacity-70">
                            {s.description}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition hover:text-electric-400 ${
                    isActive(link.href) ? "text-electric-400" : ""
                  }`}
                >
                  {link.label}
                </Link>
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-electric to-cyan-brand"
                    aria-hidden="true"
                  />
                )}
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/demo"
            className="hidden rounded-full bg-gradient-to-r from-electric to-cyan-brand px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-electric/25 transition hover:scale-105 md:inline-block"
          >
            Book Demo
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="glass rounded-full p-2 md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass overflow-hidden md:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                      isActive(link.href)
                        ? "bg-electric/10 text-electric-400"
                        : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="block rounded-xl px-8 py-2 text-sm opacity-80"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
