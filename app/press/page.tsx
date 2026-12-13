import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { pressItems } from "@/lib/data/press";

export const metadata: Metadata = {
  title: "Press & Recognition",
  description:
    "Illustrative archive of media appearances, interviews, speaking engagements, and publications for Adrian Mercer.",
  alternates: { canonical: "/press" },
};

export default function PressPage() {
  const featured = pressItems.find((p) => p.featured) || pressItems[0];
  const rest = pressItems.filter((p) => p.id !== featured.id);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs tracking-[0.22em] uppercase text-olive mb-4">
            PRESS & RECOGNITION · ILLUSTRATIVE SAMPLE ARCHIVE
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] max-w-3xl">
            Media, interviews & public dialogue.
          </h1>
          <p className="mt-5 text-base text-ink/75 max-w-2xl">
            All entries below are illustrative sample items demonstrating how
            executive media appearances, speaking engagements, and publications
            are structured.
          </p>
        </div>
      </section>

      {/* Featured Media Appearance */}
      <section className="py-16 bg-paper text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="p-8 md:p-12 bg-ivory border border-stone/80 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs tracking-[0.16em] uppercase text-olive">
              <span className="text-bronze">
                Featured · {featured.category}
              </span>
              <span>
                {featured.source} · {featured.date}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-ink">
              {featured.title}
            </h2>
            <p className="text-base text-ink/75 max-w-3xl leading-relaxed">
              {featured.summary}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs text-olive">
              <span className="uppercase tracking-[0.14em] text-bronze">
                {featured.sampleLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-ink/70">
                <span>Sample destination</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Archive List */}
      <section className="py-20 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="divide-y divide-stone/70 border-y border-stone/70">
            {rest.map((item) => (
              <div
                key={item.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 space-y-1">
                  <p className="text-xs tracking-[0.16em] uppercase text-bronze">
                    {item.category}
                  </p>
                  <p className="text-sm font-medium text-ink">{item.source}</p>
                  <p className="text-xs text-olive">{item.date}</p>
                </div>

                <div className="lg:col-span-7 space-y-2">
                  <h3 className="font-serif text-2xl font-normal text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <span className="inline-block text-[11px] tracking-[0.14em] uppercase text-olive border border-stone px-3 py-1">
                    {item.sampleLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
