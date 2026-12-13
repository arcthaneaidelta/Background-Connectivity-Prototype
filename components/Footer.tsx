import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Insights" },
  { href: "/press", label: "Press" },
  { href: "/contact", label: "Contact" },
];

const demoTools = [
  { href: "/discovery", label: "Discovery Lab (GEO/AEO)" },
  { href: "/editor-preview", label: "Editorial Studio Preview" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ivory border-t border-stone/15">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-12">
        {/* Top Editorial Closing Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-ivory/15 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs tracking-[0.22em] uppercase text-bronze mb-4">
              ADRIAN MERCER — EXECUTIVE EDITION
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.08] text-ivory">
              Let&apos;s build something meaningful.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-7 py-4 border border-ivory/30 text-ivory text-xs tracking-[0.18em] uppercase hover:bg-ivory hover:text-ink transition-all duration-300"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 py-16 border-b border-ivory/15">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm tracking-[0.22em] uppercase font-medium text-ivory">
              ADRIAN MERCER
            </p>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-xs">
              Building with intention. Leading with perspective.
            </p>
            <p className="text-xs text-ivory/50 leading-relaxed max-w-xs pt-2">
              Illustrative executive digital presence demonstrating editorial
              storytelling, structured entity architecture, and technical SEO/GEO
              readiness.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-bronze">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-bronze">
              Professional & Demo
            </p>
            <ul className="space-y-2.5">
              {demoTools.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="mailto:office@adrianmercer.example.com"
                  className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                >
                  office@adrianmercer.example.com
                </a>
              </li>
              <li>
                <span className="text-sm text-ivory/50">
                  LinkedIn (Illustrative Placeholder)
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-bronze">
              Affiliations
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              <li>
                <Link href="/work" className="hover:text-ivory transition-colors">
                  Meridian House
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-ivory transition-colors">
                  Northline Ventures
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-ivory transition-colors">
                  Civic Futures Foundation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Location */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/50">
          <div className="flex flex-wrap items-center gap-6">
            <span>© 2026 Adrian Mercer (Illustrative Demo)</span>
            <Link href="/discovery" className="hover:text-ivory transition-colors">
              Privacy & Demo Notice
            </Link>
            <Link href="/discovery" className="hover:text-ivory transition-colors">
              Accessibility
            </Link>
          </div>
          <span className="tracking-[0.15em] uppercase">
            London & Zurich
          </span>
        </div>
      </div>
    </footer>
  );
}
