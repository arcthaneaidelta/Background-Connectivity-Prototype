"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import {
  executiveProfile,
  fiveDimensions,
  impactMetrics,
} from "@/lib/data/executive";
import { organisations } from "@/lib/data/organisations";
import { insightArticles } from "@/lib/data/insights";
import { pressItems } from "@/lib/data/press";
import { LoadingSequence } from "@/components/LoadingSequence";
import { CountUp } from "@/components/CountUp";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HomeClient() {
  const [selectedOrgId, setSelectedOrgId] = useState<string>("meridian-house");
  const featuredOrgs = organisations.filter((o) => o.featured);
  const selectedOrg =
    featuredOrgs.find((o) => o.id === selectedOrgId) || featuredOrgs[0];
  const featuredInsights = insightArticles.slice(0, 3);
  const featuredPress = pressItems.slice(0, 3);

  return (
    <>
      <LoadingSequence />

      {/* 10.1 & 10.2 CINEMATIC HERO */}
      <section className="relative min-h-screen flex items-end pb-16 md:pb-24 pt-32 overflow-hidden bg-ink text-ivory">
        {/* Background Video + Optimised Poster Fallback + Subtle Slow Pan */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="w-full h-full bg-cover bg-center animate-slow-pan"
            style={{ backgroundImage: "url('/images/hero-architecture.jpg')" }}
            aria-hidden="true"
          />
          <video
            className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-80"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero-architecture.jpg"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/35" />
        </div>

        {/* Top-Right Location & Descriptor */}
        <div className="hidden md:block absolute top-28 right-10 z-10 text-right">
          <p className="text-[11px] tracking-[0.22em] uppercase text-ivory/75">
            {executiveProfile.location}
          </p>
          <p className="text-[11px] tracking-[0.18em] uppercase text-bronze mt-1">
            {executiveProfile.descriptor}
          </p>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs tracking-[0.25em] uppercase text-bronze mb-5">
              {executiveProfile.position}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.04] text-ivory whitespace-pre-line">
              {executiveProfile.headline}
            </h1>
            <p className="mt-6 text-base md:text-lg text-ivory/80 leading-relaxed max-w-xl font-light">
              {executiveProfile.subheadline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 px-7 py-4 bg-ivory text-ink text-xs tracking-[0.18em] uppercase font-medium hover:bg-paper transition-colors duration-300"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 px-7 py-4 border border-ivory/35 text-ivory text-xs tracking-[0.18em] uppercase hover:bg-ivory/10 transition-colors duration-300"
              >
                <span>Discover my story</span>
              </Link>
            </div>
          </motion.div>

          {/* Bottom Scroll Indicator */}
          <div className="hidden sm:flex items-center gap-4 mt-16 text-ivory/60">
            <span className="w-12 h-[1px] bg-ivory/40 relative overflow-hidden">
              <span className="absolute inset-y-0 left-0 w-1/2 bg-bronze animate-pulse" />
            </span>
            <span className="text-[11px] tracking-[0.22em] uppercase">
              Scroll to explore
            </span>
          </div>
        </div>
      </section>

      {/* 10.3 EXECUTIVE INTRODUCTION */}
      <section className="py-24 md:py-32 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            <div className="lg:col-span-7 space-y-8">
              <p className="text-xs tracking-[0.22em] uppercase text-olive">
                01 / THE PERSON
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-[1.15] text-ink">
                {executiveProfile.introQuote}
              </h2>
              <p className="text-base md:text-lg text-ink/75 leading-relaxed max-w-2xl">
                {executiveProfile.introBody}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase font-medium text-ink border-b border-ink/30 pb-1.5 hover:border-bronze hover:text-bronze transition-colors"
                >
                  <span>Discover the full story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <span className="text-xs text-olive">
                  {executiveProfile.demoNotice.split("—")[0].trim()}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper group">
                <Image
                  src="/images/adrian-mercer-portrait.jpg"
                  alt="Adrian Mercer — Illustrative Executive Portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10.4 PROFESSIONAL IDENTITY — FIVE DIMENSIONS */}
      <section className="py-24 md:py-28 bg-paper text-ink border-y border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
                02 / FIVE DIMENSIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light">
                A multifaceted mandate.
              </h2>
            </div>
            <p className="text-sm text-ink/70 max-w-md">
              How capital stewardship, governance, and strategic counsel
              intersect across organisations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 border-t border-l border-stone/80">
            {fiveDimensions.map((dim) => (
              <Link
                key={dim.number}
                href={dim.href}
                className="group p-7 md:p-8 border-r border-b border-stone/80 bg-paper hover:bg-ivory transition-colors duration-300 flex flex-col justify-between min-h-[260px]"
              >
                <div>
                  <span className="font-mono text-xs text-bronze tracking-widest">
                    {dim.number}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-normal mt-4 mb-3 text-ink">
                    {dim.title}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {dim.summary}
                  </p>
                </div>

                <div className="pt-6 flex items-center justify-between text-xs tracking-[0.16em] uppercase text-olive group-hover:text-ink transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10.5 SELECTED IMPACT */}
      <section className="py-24 md:py-28 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
                03 / SELECTED IMPACT
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                Measured in decades.
              </h2>
            </div>
            <span className="text-xs tracking-[0.14em] uppercase text-olive border border-stone px-3 py-1.5 self-start sm:self-auto">
              Illustrative Demo Figures
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 border-t border-stone/70 pt-12">
            {impactMetrics.map((metric) => (
              <div key={metric.label} className="space-y-2">
                <p className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-ink tracking-tight">
                  <CountUp
                    target={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="text-sm font-medium text-ink">{metric.label}</p>
                <p className="text-xs text-olive">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10.6 ORGANISATIONS AND VENTURES */}
      <section className="py-24 md:py-32 bg-ink text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-bronze mb-3">
                04 / ORGANISATIONS & VENTURES
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light">
                A portfolio of conviction.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-ivory/80 hover:text-ivory border-b border-ivory/30 pb-1.5 self-start md:self-auto"
            >
              <span>View full ecosystem</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Selector List */}
            <div className="lg:col-span-5 divide-y divide-ivory/15 border-y border-ivory/15">
              {featuredOrgs.map((org) => {
                const active = org.id === selectedOrg.id;
                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => setSelectedOrgId(org.id)}
                    className={`w-full text-left py-6 px-4 transition-colors duration-300 flex items-center justify-between ${
                      active ? "bg-ivory/10" : "hover:bg-ivory/5"
                    }`}
                  >
                    <div>
                      <p className="text-xs tracking-[0.18em] uppercase text-bronze mb-1">
                        {org.sector}
                      </p>
                      <h3 className="font-serif text-2xl font-normal text-ivory">
                        {org.name}
                      </h3>
                      <p className="text-xs text-ivory/65 mt-1">
                        {org.relationship}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        active ? "text-bronze translate-x-1" : "text-ivory/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Detail Panel */}
            <div className="lg:col-span-7 bg-ivory/5 border border-ivory/15 p-8 md:p-10 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs tracking-[0.2em] uppercase text-bronze">
                    {selectedOrg.category} · Since {selectedOrg.since}
                  </span>
                  <span className="text-xs text-ivory/60">
                    {selectedOrg.location}
                  </span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl font-light text-ivory">
                  {selectedOrg.name}
                </h3>
                <p className="text-sm uppercase tracking-[0.14em] text-ivory/70">
                  Relationship: {selectedOrg.relationship}
                </p>
                <p className="text-base text-ivory/80 leading-relaxed">
                  {selectedOrg.description}
                </p>
                <div className="pt-2">
                  <p className="text-xs tracking-[0.16em] uppercase text-bronze mb-3">
                    Key Initiatives
                  </p>
                  <ul className="space-y-2 text-sm text-ivory/75">
                    {selectedOrg.initiatives.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 bg-bronze mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-ivory/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-ivory/50">
                  Illustrative organisation profile
                </span>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-ivory hover:text-bronze transition-colors"
                >
                  <span>Explore organisation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10.7 FEATURED THINKING */}
      <section className="py-24 md:py-32 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
                05 / FEATURED THINKING
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light">
                Ideas worth exploring.
              </h2>
            </div>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-ink border-b border-ink/30 pb-1.5 hover:text-bronze hover:border-bronze transition-colors self-start md:self-auto"
            >
              <span>All essays</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredInsights.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col justify-between border-b border-stone/70 pb-8"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-paper mb-6">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-olive mb-3">
                    <span className="text-bronze">{article.category}</span>
                    <span>·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-normal leading-snug text-ink group-hover:text-bronze transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-ink/70 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-ink group-hover:text-bronze transition-colors">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DISCOVERY LAB CALLOUT (THE SECOND EXPERIENCE) */}
      <section className="py-16 bg-paper border-y border-stone/70 text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-bronze">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technical & AI Discovery Architecture</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-light">
              Beyond being online. Being understood.
            </h2>
            <p className="text-sm text-ink/75 leading-relaxed">
              Explore our interactive Discovery Lab to inspect the live JSON-LD
              structured data, entity relationship graph, crawlability
              checklist, and simulated AI discovery behaviour.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/discovery"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-ink text-ivory text-xs tracking-[0.18em] uppercase hover:bg-bronze transition-colors"
            >
              <span>Open Discovery Lab</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/editor-preview"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-ink/30 text-ink text-xs tracking-[0.18em] uppercase hover:bg-ink hover:text-ivory transition-colors"
            >
              <span>Editorial Studio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10.8 PRESS AND RECOGNITION */}
      <section className="py-24 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
                06 / PRESS & RECOGNITION
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                Selected commentary & appearances.
              </h2>
            </div>
            <Link
              href="/press"
              className="group inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-ink border-b border-ink/30 pb-1.5 hover:text-bronze hover:border-bronze transition-colors self-start md:self-auto"
            >
              <span>Full press archive</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="divide-y divide-stone/70 border-y border-stone/70">
            {featuredPress.map((item) => (
              <Link
                key={item.id}
                href="/press"
                className="group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-paper/60 px-2 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-olive">
                    <span className="font-medium text-ink">{item.source}</span>
                    <span>—</span>
                    <span className="text-bronze">{item.sampleLabel}</span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-normal text-ink group-hover:text-bronze transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-olive shrink-0">
                  <span>{item.date}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink/50 group-hover:text-bronze transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10.9 FINAL HOMEPAGE CTA */}
      <section className="relative py-32 md:py-40 bg-ink text-ivory overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/images/closing-architecture.jpg')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center space-y-6">
          <p className="text-xs tracking-[0.24em] uppercase text-bronze">
            07 / CORRESPONDENCE
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.1]">
            Every meaningful conversation begins somewhere.
          </h2>
          <p className="text-base md:text-lg text-ivory/75 max-w-xl mx-auto font-light">
            For strategic conversations, speaking engagements, media enquiries
            and professional introductions.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-ivory text-ink text-xs tracking-[0.2em] uppercase font-medium hover:bg-paper transition-colors"
            >
              <span>Start a conversation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
