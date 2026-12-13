"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Search,
  Globe,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import {
  entityNodes,
  entityEdges,
  schemaSamples,
  crawlabilityChecklist,
  simulatorQAs,
} from "@/lib/data/discovery";

type SchemaTab = keyof typeof schemaSamples;

export function DiscoveryClient() {
  // 16.1 Entity Graph state
  const [selectedNodeId, setSelectedNodeId] = useState<string>("adrian-mercer");
  const selectedNode =
    entityNodes.find((n) => n.id === selectedNodeId) || entityNodes[0];

  // 16.2 JSON-LD Inspector state
  const [activeSchemaTab, setActiveSchemaTab] = useState<SchemaTab>("Person");
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [schemaExpanded, setSchemaExpanded] = useState(true);

  // 16.3 Checklist state
  const [openChecklistId, setOpenChecklistId] = useState<string | null>(
    "public-access"
  );

  // 16.4 AI Discovery Simulator state
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);
  const currentQA = simulatorQAs[selectedQuestionIdx];

  // 16.5 Search Result Preview state
  const [previewTitle, setPreviewTitle] = useState(
    "Adrian Mercer — Founder & Group Chief Executive | Meridian House"
  );
  const [previewDescription, setPreviewDescription] = useState(
    "Executive digital presence for Adrian Mercer, Founder & Group Chief Executive of Meridian House. Strategic investment, responsible innovation, and long-term value creation."
  );

  const handleCopySchema = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(schemaSamples[activeSchemaTab].json, null, 2)
      );
      setCopiedSchema(true);
      setTimeout(() => setCopiedSchema(false), 2000);
    } catch {
      setCopiedSchema(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-ink text-ivory overflow-hidden">
        {/* Subtle SVG Network Background */}
        <svg
          className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
          viewBox="0 0 800 400"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <line x1="120" y1="80" x2="400" y2="200" stroke="#A58C6A" strokeWidth="1" />
          <line x1="680" y1="90" x2="400" y2="200" stroke="#A58C6A" strokeWidth="1" />
          <line x1="200" y1="320" x2="400" y2="200" stroke="#A58C6A" strokeWidth="1" />
          <line x1="620" y1="310" x2="400" y2="200" stroke="#A58C6A" strokeWidth="1" />
          <circle cx="400" cy="200" r="5" fill="#A58C6A" />
          <circle cx="120" cy="80" r="3" fill="#F5F2EB" />
          <circle cx="680" cy="90" r="3" fill="#F5F2EB" />
          <circle cx="200" cy="320" r="3" fill="#F5F2EB" />
          <circle cx="620" cy="310" r="3" fill="#F5F2EB" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 space-y-6">
          <p className="text-xs tracking-[0.24em] uppercase text-bronze">
            THE DISCOVERY LAB · GEO / AEO & TECHNICAL SEO
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] max-w-3xl">
            Beyond being online.
            <br />
            Being understood.
          </h1>
          <p className="text-base md:text-lg text-ivory/80 max-w-2xl leading-relaxed font-light">
            A structured digital identity built to help search engines and
            AI-powered discovery systems understand who an executive is, what
            they do, which organisations they are connected to, and where their
            expertise is documented.
          </p>
        </div>
      </section>

      {/* 16.1 ENTITY RELATIONSHIP EXPLORER */}
      <section className="py-20 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              01 / ENTITY RELATIONSHIP EXPLORER
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Connected identity graph.
            </h2>
            <p className="text-sm text-ink/75 mt-2">
              Click any node to inspect its Schema.org type, relationship, and
              canonical @id reference.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive SVG Graph */}
            <div className="lg:col-span-7 bg-paper border border-stone/80 p-6">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-[320px] sm:h-[380px]"
                role="img"
                aria-label="Entity relationship graph"
              >
                {entityEdges.map((edge) => {
                  const from = entityNodes.find((n) => n.id === edge.from);
                  const to = entityNodes.find((n) => n.id === edge.to);
                  if (!from || !to) return null;
                  const isHighlighted =
                    selectedNodeId === from.id || selectedNodeId === to.id;
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={isHighlighted ? "#A58C6A" : "#D3CCBF"}
                      strokeWidth={isHighlighted ? "0.7" : "0.4"}
                    />
                  );
                })}

                {entityNodes.map((node) => {
                  const active = node.id === selectedNodeId;
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={active ? 4.2 : 3.2}
                        fill={active ? "#A58C6A" : "#222724"}
                        stroke="#F5F2EB"
                        strokeWidth="0.6"
                      />
                      <text
                        x={node.x}
                        y={node.y + 7.5}
                        textAnchor="middle"
                        fontSize="3.1"
                        fill="#222724"
                        fontWeight={active ? "600" : "400"}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Node Detail Panel */}
            <div className="lg:col-span-5 bg-paper/60 border border-stone/80 p-8 space-y-5">
              <div className="flex items-center justify-between text-xs tracking-[0.16em] uppercase">
                <span className="text-bronze font-mono">
                  @type: {selectedNode.type}
                </span>
                <span className="text-olive">Entity Node</span>
              </div>
              <h3 className="font-serif text-3xl font-light text-ink">
                {selectedNode.label}
              </h3>
              <p className="text-xs uppercase tracking-[0.14em] text-olive">
                Relationship: {selectedNode.relationship}
              </p>
              <p className="text-sm text-ink/80 leading-relaxed">
                {selectedNode.description}
              </p>
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-olive mb-2">
                  Connected Routes
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.connectedPages.map((route) => (
                    <Link
                      key={route}
                      href={route}
                      className="px-3 py-1 bg-ivory border border-stone text-xs font-mono text-ink hover:border-bronze"
                    >
                      {route}
                    </Link>
                  ))}
                </div>
              </div>
              <p className="text-xs font-mono text-olive break-all pt-2 border-t border-stone/60">
                @id: {selectedNode.referenceUrl}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 16.2 STRUCTURED DATA INSPECTOR */}
      <section className="py-20 bg-paper text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              02 / STRUCTURED DATA INSPECTOR
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              JSON-LD Schema.org implementation.
            </h2>
          </div>

          <div className="bg-ivory border border-stone/80">
            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone/70 px-6 py-4">
              <div className="flex flex-wrap gap-2">
                {(Object.keys(schemaSamples) as SchemaTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveSchemaTab(tab)}
                    className={`px-4 py-2 text-xs tracking-[0.14em] uppercase border transition-colors ${
                      activeSchemaTab === tab
                        ? "bg-ink text-ivory border-ink"
                        : "bg-transparent text-ink/75 border-stone hover:border-ink"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSchemaExpanded(!schemaExpanded)}
                  className="text-xs tracking-[0.14em] uppercase text-olive hover:text-ink"
                >
                  {schemaExpanded ? "Collapse" : "Expand"}
                </button>
                <button
                  type="button"
                  onClick={handleCopySchema}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-stone text-xs tracking-[0.14em] uppercase hover:border-bronze"
                >
                  {copiedSchema ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-olive" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy JSON-LD</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-ink/80">
                {schemaSamples[activeSchemaTab].explanation}
              </p>

              {schemaExpanded && (
                <pre className="p-6 bg-ink text-ivory/90 font-mono text-xs overflow-x-auto leading-relaxed">
                  {JSON.stringify(schemaSamples[activeSchemaTab].json, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 16.3 CRAWLABILITY & INDEXING CHECKLIST */}
      <section className="py-20 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              03 / TECHNICAL DISCOVERY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Crawlability & indexing checklist.
            </h2>
          </div>

          <div className="divide-y divide-stone/70 border-y border-stone/70">
            {crawlabilityChecklist.map((item) => {
              const isOpen = openChecklistId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenChecklistId(isOpen ? null : item.id)
                    }
                    className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
                  >
                    <span className="font-medium text-base text-ink">
                      {item.title}
                    </span>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] tracking-[0.14em] uppercase px-3 py-1 border ${
                          item.status === "Implemented in demo"
                            ? "border-olive/40 text-olive bg-paper"
                            : "border-bronze/50 text-bronze bg-paper/50"
                        }`}
                      >
                        {item.status}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-olive" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-olive" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-stone/40 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-ink/75">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-olive mb-1">
                          Implementation
                        </p>
                        <p>{item.explanation}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-olive mb-1">
                          Why it matters
                        </p>
                        <p>{item.whyItMatters}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-olive mb-1">
                          Verification
                        </p>
                        <p>{item.verification}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 16.4 AI DISCOVERY SIMULATOR */}
      <section className="py-20 bg-paper text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              04 / AI DISCOVERY SIMULATOR
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              How clearly can the web understand this executive?
            </h2>
            <p className="text-sm text-ink/75 mt-2">
              Clear identity information, accessible content, and consistent
              organisational references make an executive&apos;s presence easier
              to interpret.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              {simulatorQAs.map((qa, idx) => (
                <button
                  key={qa.question}
                  type="button"
                  onClick={() => setSelectedQuestionIdx(idx)}
                  className={`w-full text-left p-4 border transition-colors flex items-center gap-3 ${
                    selectedQuestionIdx === idx
                      ? "bg-ink text-ivory border-ink"
                      : "bg-ivory text-ink border-stone hover:border-bronze"
                  }`}
                >
                  <Search className="w-4 h-4 shrink-0 text-bronze" />
                  <span className="text-sm">{qa.question}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-ivory border border-stone/80 p-8 space-y-6">
              <div className="inline-block px-3 py-1 bg-paper border border-bronze/40 text-[11px] tracking-[0.16em] uppercase text-bronze">
                DEMO SIMULATION — NOT A LIVE AI SEARCH RESULT
              </div>
              <h3 className="font-serif text-2xl text-ink">
                {currentQA.question}
              </h3>
              <p className="text-base text-ink/80 leading-relaxed">
                {currentQA.answer}
              </p>
              <div className="pt-4 border-t border-stone/60">
                <p className="text-xs tracking-[0.16em] uppercase text-olive mb-3">
                  Supporting Website Pages
                </p>
                <div className="flex flex-wrap gap-3">
                  {currentQA.sources.map((src) => (
                    <Link
                      key={src.route}
                      href={src.route}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-paper border border-stone text-xs text-ink hover:border-bronze"
                    >
                      <span>{src.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-bronze" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16.5 SEARCH RESULT PREVIEW */}
      <section className="py-20 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              05 / SEARCH & SOCIAL APPEARANCE PREVIEW
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Live metadata preview (Illustrative).
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <label
                  htmlFor="meta-title"
                  className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                >
                  Page Title
                </label>
                <input
                  id="meta-title"
                  type="text"
                  value={previewTitle}
                  onChange={(e) => setPreviewTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-paper/60 border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                />
              </div>
              <div>
                <label
                  htmlFor="meta-desc"
                  className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                >
                  Meta Description
                </label>
                <textarea
                  id="meta-desc"
                  rows={4}
                  value={previewDescription}
                  onChange={(e) => setPreviewDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-paper/60 border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* Simulated Google Result */}
              <div className="p-6 bg-paper/50 border border-stone/80 space-y-1.5">
                <p className="text-[11px] tracking-[0.14em] uppercase text-olive mb-2">
                  Illustrative Search Snippet
                </p>
                <div className="flex items-center gap-2 text-xs text-ink/70">
                  <Globe className="w-3.5 h-3.5 text-olive" />
                  <span>https://adrianmercer.example.com</span>
                </div>
                <p className="text-lg font-medium text-ink">{previewTitle}</p>
                <p className="text-sm text-ink/75 leading-relaxed">
                  {previewDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 22 PRODUCTION ARCHITECTURE & HANDOVER */}
      <section className="py-20 bg-paper text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              06 / PRODUCTION ARCHITECTURE & HANDOVER
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Client-owned infrastructure.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 bg-ivory border border-stone/80 space-y-3">
              <ShieldCheck className="w-5 h-5 text-bronze" />
              <h3 className="font-serif text-2xl">Recommended Stack</h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Next.js App Router frontend, Sanity CMS for structured editorial
                editing, Vercel hosting, and Google Search Console analytics.
              </p>
            </div>
            <div className="p-7 bg-ivory border border-stone/80 space-y-3">
              <ShieldCheck className="w-5 h-5 text-bronze" />
              <h3 className="font-serif text-2xl">Full Ownership</h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                The client owns the domain registrar account, hosting account,
                CMS workspace, and complete source code repository.
              </p>
            </div>
            <div className="p-7 bg-ivory border border-stone/80 space-y-3">
              <ShieldCheck className="w-5 h-5 text-bronze" />
              <h3 className="font-serif text-2xl">Transparent Vendor Costs</h3>
              <p className="text-sm text-ink/75 leading-relaxed">
                Third-party hosting, domain, and CMS plans are billed directly
                to the client rather than bundled into development fees.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
