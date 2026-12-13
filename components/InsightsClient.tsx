"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { insightArticles } from "@/lib/data/insights";

const categories = [
  "All",
  "Leadership",
  "Investment",
  "Innovation",
  "Strategy",
  "Governance",
] as const;

export function InsightsClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const featured = insightArticles.find((a) => a.featured) || insightArticles[0];

  const filteredArticles = useMemo(() => {
    return insightArticles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs tracking-[0.22em] uppercase text-olive mb-4">
            EXECUTIVE JOURNAL · ILLUSTRATIVE DEMO
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] max-w-3xl">
            Ideas, observations and perspectives.
          </h1>
          <p className="mt-5 text-base md:text-lg text-ink/75 max-w-2xl">
            Essays on institutional longevity, patient capital, governance, and
            responsible innovation.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-paper text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <Link
            href={`/insights/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-stone/30">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                priority
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3 text-xs tracking-[0.16em] uppercase text-olive">
                <span className="text-bronze">Featured · {featured.category}</span>
                <span>·</span>
                <span>{featured.readingTime}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light group-hover:text-bronze transition-colors">
                {featured.title}
              </h2>
              <p className="text-sm md:text-base text-ink/75 leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="pt-2 inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-ink group-hover:text-bronze transition-colors">
                <span>Read featured essay</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Filter & Search Bar + Grid */}
      <section className="py-20 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-stone/70 mb-12">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs tracking-[0.14em] uppercase border transition-colors ${
                      active
                        ? "bg-ink text-ivory border-ink"
                        : "bg-transparent text-ink/75 border-stone hover:border-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-olive absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays..."
                aria-label="Search essays"
                className="w-full pl-10 pr-4 py-2.5 bg-paper/60 border border-stone text-sm text-ink placeholder:text-olive/70 focus:outline-none focus:border-bronze"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-serif text-2xl text-ink">
                No matching essays found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="text-xs tracking-[0.16em] uppercase text-bronze underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group flex flex-col justify-between border-b border-stone/70 pb-8"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-paper mb-5">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-olive mb-2.5">
                      <span className="text-bronze">{article.category}</span>
                      <span>·</span>
                      <span>{article.publishedAt}</span>
                      <span>·</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-ink group-hover:text-bronze transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-ink/75 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-ink group-hover:text-bronze transition-colors">
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
