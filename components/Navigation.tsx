"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Insights" },
  { href: "/press", label: "Press" },
  { href: "/discovery", label: "Discovery Lab" },
  { href: "/editor-preview", label: "Editor" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const useLightText = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-stone/60 py-4"
            : isHome
            ? "bg-transparent py-6"
            : "bg-ivory/95 backdrop-blur-md border-b border-stone/40 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Left Wordmark */}
          <Link
            href="/"
            className={`group flex items-center gap-3 tracking-[0.22em] text-xs md:text-sm font-medium uppercase transition-colors duration-300 ${
              useLightText ? "text-ivory" : "text-ink"
            }`}
          >
            <span className="inline-block w-2 h-2 bg-bronze transition-transform duration-300 group-hover:rotate-45" />
            <span>ADRIAN MERCER</span>
          </Link>

          {/* Centre Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-xs tracking-[0.14em] uppercase transition-colors duration-300 ${
                    useLightText
                      ? isActive
                        ? "text-ivory font-medium"
                        : "text-ivory/80 hover:text-ivory"
                      : isActive
                      ? "text-ink font-medium"
                      : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1px] bg-bronze transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className={`group inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.16em] uppercase border transition-all duration-300 ${
                useLightText
                  ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-ink"
                  : "border-ink/25 text-ink hover:bg-ink hover:text-ivory"
              }`}
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 -mr-2 transition-colors duration-300 ${
              useLightText ? "text-ivory" : "text-ink"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-ivory text-ink pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {navLinks.map((link, index) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3.5 border-b border-stone/60 flex items-baseline justify-between font-serif text-3xl transition-colors ${
                      isActive ? "text-bronze" : "text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs tracking-widest text-olive">
                      0{index + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-8 space-y-6">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-between px-6 py-4 bg-ink text-ivory text-xs tracking-[0.18em] uppercase"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center justify-between text-xs text-olive tracking-wider uppercase">
                <span>London & Zurich</span>
                <span>Illustrative Demo</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
