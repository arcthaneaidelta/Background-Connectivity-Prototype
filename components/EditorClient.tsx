"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, RotateCcw, ExternalLink } from "lucide-react";
import { executiveProfile } from "@/lib/data/executive";
import { organisations } from "@/lib/data/organisations";
import { insightArticles } from "@/lib/data/insights";

const sidebarSections = [
  "Overview",
  "Profile",
  "Biography",
  "Organisations",
  "Insights",
  "Press",
  "Contact details",
  "SEO settings",
] as const;

type Section = (typeof sidebarSections)[number];

const initialState = {
  name: executiveProfile.name,
  position: executiveProfile.position,
  shortBio: executiveProfile.shortBio,
  introQuote: executiveProfile.introQuote,
  meridianDesc: organisations[0].description,
  firstArticleTitle: insightArticles[0].title,
  metaTitle: "Adrian Mercer — Founder & Group Chief Executive | Meridian House",
  metaDescription:
    "Illustrative executive digital presence for Adrian Mercer, Founder & Group Chief Executive of Meridian House.",
};

export function EditorClient() {
  const [activeSection, setActiveSection] = useState<Section>("Overview");
  const [state, setState] = useState(initialState);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    setState(initialState);
    setSavedNotice(false);
  };

  return (
    <section className="pt-32 pb-24 bg-ivory text-ink min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone/70 mb-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-2">
              EDITORIAL STUDIO PREVIEW · SIMULATED INTERFACE
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-light">
              Content management preview.
            </h1>
            <p className="text-sm text-ink/75 mt-2 max-w-2xl">
              Production handover can include a client-controlled content
              management system, editable source files, and documented access
              ownership. This preview uses local browser state only.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-stone text-xs tracking-[0.14em] uppercase hover:border-ink transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset demo</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-ivory text-xs tracking-[0.14em] uppercase hover:bg-bronze transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save preview</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-ink/30 text-xs tracking-[0.14em] uppercase hover:bg-paper transition-colors"
            >
              <span>Preview website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {savedNotice && (
          <div className="mb-8 p-4 bg-paper border border-olive/40 text-sm text-ink flex items-center gap-2">
            <Check className="w-4 h-4 text-olive" />
            <span>
              Preview state updated locally. (Simulated CMS — no backend
              database connected.)
            </span>
          </div>
        )}

        {/* Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-paper/70 border border-stone/80 p-4 space-y-1 self-start">
            {sidebarSections.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setActiveSection(sec)}
                className={`w-full text-left px-4 py-2.5 text-xs tracking-[0.14em] uppercase transition-colors ${
                  activeSection === sec
                    ? "bg-ink text-ivory"
                    : "text-ink/75 hover:bg-ivory"
                }`}
              >
                {sec}
              </button>
            ))}
          </aside>

          {/* Main Editor Area */}
          <div className="lg:col-span-9 bg-paper/50 border border-stone/80 p-8 space-y-6">
            <h2 className="font-serif text-2xl font-normal border-b border-stone/60 pb-4">
              {activeSection}
            </h2>

            {(activeSection === "Overview" || activeSection === "Profile") && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                    Executive Name
                  </label>
                  <input
                    type="text"
                    value={state.name}
                    onChange={(e) =>
                      setState({ ...state, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                    Professional Title
                  </label>
                  <input
                    type="text"
                    value={state.position}
                    onChange={(e) =>
                      setState({ ...state, position: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                  />
                </div>
              </div>
            )}

            {(activeSection === "Overview" ||
              activeSection === "Biography") && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                    Profile Introduction Quote
                  </label>
                  <input
                    type="text"
                    value={state.introQuote}
                    onChange={(e) =>
                      setState({ ...state, introQuote: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                    Short Biography
                  </label>
                  <textarea
                    rows={4}
                    value={state.shortBio}
                    onChange={(e) =>
                      setState({ ...state, shortBio: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                  />
                </div>
              </div>
            )}

            {activeSection === "Organisations" && (
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                  Meridian House Description
                </label>
                <textarea
                  rows={4}
                  value={state.meridianDesc}
                  onChange={(e) =>
                    setState({ ...state, meridianDesc: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                />
              </div>
            )}

            {activeSection === "Insights" && (
              <div>
                <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                  Featured Article Title
                </label>
                <input
                  type="text"
                  value={state.firstArticleTitle}
                  onChange={(e) =>
                    setState({ ...state, firstArticleTitle: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                />
              </div>
            )}

            {activeSection === "SEO settings" && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={state.metaTitle}
                    onChange={(e) =>
                      setState({ ...state, metaTitle: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.14em] uppercase text-olive mb-2">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={state.metaDescription}
                    onChange={(e) =>
                      setState({ ...state, metaDescription: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm"
                  />
                </div>
              </div>
            )}

            {(activeSection === "Press" ||
              activeSection === "Contact details") && (
              <p className="text-sm text-ink/75">
                Structured fields for {activeSection.toLowerCase()} are managed
                the same way in the production Sanity CMS studio, with instant
                preview and role-based publishing.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
