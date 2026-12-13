"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { organisations, type Organisation } from "@/lib/data/organisations";

const categories: Organisation["category"][] = [
  "Leadership",
  "Investments",
  "Board & Advisory",
  "Initiatives",
  "Philanthropy",
];

export function WorkClient() {
  const [selectedId, setSelectedId] = useState<string>("meridian-house");
  const selectedOrg =
    organisations.find((o) => o.id === selectedId) || organisations[0];

  const featuredTree = organisations.filter((o) => o.featured);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs tracking-[0.22em] uppercase text-olive mb-4">
            PROFESSIONAL ECOSYSTEM · ILLUSTRATIVE DEMO
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] max-w-3xl">
            Building beyond individual achievements.
          </h1>
          <p className="mt-6 text-base md:text-lg text-ink/75 max-w-2xl leading-relaxed">
            An overview of the organisations, investment platforms, advisory
            boards, and philanthropic initiatives led or supported by Adrian
            Mercer.
          </p>
        </div>
      </section>

      {/* Interactive Relationship Diagram */}
      <section className="py-20 bg-paper text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-12">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              ENTITY RELATIONSHIP MAP
            </p>
            <h2 className="font-serif text-3xl font-light">
              Executive-to-organisation architecture.
            </h2>
            <p className="text-sm text-ink/70 mt-2">
              Select any connected organisation below to inspect its relationship
              and mandate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Lightweight SVG/CSS Relationship Tree */}
            <div className="lg:col-span-6 bg-ivory border border-stone/80 p-8">
              <div className="inline-block px-5 py-3 bg-ink text-ivory text-xs tracking-[0.2em] uppercase font-medium">
                ADRIAN MERCER
              </div>

              <div className="ml-5 pl-6 border-l border-bronze/60 mt-4 space-y-4">
                {featuredTree.map((org) => {
                  const active = org.id === selectedOrg.id;
                  return (
                    <div key={org.id} className="relative">
                      <span
                        className="absolute -left-6 top-6 w-6 h-[1px] bg-bronze/60"
                        aria-hidden="true"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedId(org.id)}
                        className={`w-full text-left p-5 border transition-all duration-200 ${
                          active
                            ? "bg-ink text-ivory border-ink"
                            : "bg-paper/60 text-ink border-stone hover:border-bronze"
                        }`}
                      >
                        <p
                          className={`text-[11px] tracking-[0.18em] uppercase ${
                            active ? "text-bronze" : "text-olive"
                          }`}
                        >
                          {org.relationship}
                        </p>
                        <p className="font-serif text-2xl mt-1">{org.name}</p>
                        <p
                          className={`text-xs mt-1 ${
                            active ? "text-ivory/70" : "text-ink/65"
                          }`}
                        >
                          {org.sector}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected Organisation Detail Panel */}
            <div className="lg:col-span-6 bg-ivory border border-stone/80 p-8 md:p-10 space-y-6">
              <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-olive">
                <span className="text-bronze">{selectedOrg.category}</span>
                <span>Since {selectedOrg.since}</span>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl font-light text-ink">
                {selectedOrg.name}
              </h3>
              <p className="text-xs tracking-[0.14em] uppercase text-ink/70">
                Role: {selectedOrg.role} · {selectedOrg.location}
              </p>
              <p className="text-base text-ink/80 leading-relaxed">
                {selectedOrg.description}
              </p>
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-olive mb-3">
                  Key Initiatives
                </p>
                <ul className="space-y-2 text-sm text-ink/80">
                  {selectedOrg.initiatives.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-bronze mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-stone/60 flex items-center justify-between text-xs text-olive">
                <span>Placeholder URL: {selectedOrg.websitePlaceholder}</span>
                <ArrowUpRight className="w-4 h-4 text-bronze" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categorised Sections A–E */}
      <section className="py-20 md:py-28 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-16">
          {categories.map((cat, idx) => {
            const items = organisations.filter((o) => o.category === cat);
            if (items.length === 0) return null;
            const letter = String.fromCharCode(65 + idx);
            return (
              <div
                key={cat}
                id={cat.toLowerCase().replace(/[^a-z]+/g, "-")}
                className="space-y-6"
              >
                <div className="flex items-baseline gap-4 border-b border-stone pb-3">
                  <span className="font-mono text-xs text-bronze">
                    {letter}.
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-light">
                    {cat}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {items.map((org) => (
                    <div
                      key={org.id}
                      className="p-7 bg-paper/60 border border-stone/70 space-y-4"
                    >
                      <div className="flex items-center justify-between text-xs tracking-[0.14em] uppercase text-olive">
                        <span>{org.sector}</span>
                        <span>{org.location}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-ink">
                        {org.name}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.14em] text-bronze">
                        {org.relationship}
                      </p>
                      <p className="text-sm text-ink/75 leading-relaxed">
                        {org.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
