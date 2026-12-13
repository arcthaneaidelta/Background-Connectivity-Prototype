import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { executiveProfile, careerTimeline } from "@/lib/data/executive";
import { schemaSamples } from "@/lib/data/discovery";

export const metadata: Metadata = {
  title: "About — Executive Biography",
  description:
    "Executive biography, leadership philosophy, career timeline, and areas of expertise for Adrian Mercer (Illustrative Demo).",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaSamples.ProfilePage.json),
        }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-ivory text-ink border-b border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-olive">
              EXECUTIVE BIOGRAPHY · ILLUSTRATIVE DEMO
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08]">
              The person behind the perspective.
            </h1>
            <p className="text-base md:text-lg text-ink/75 leading-relaxed max-w-2xl">
              {executiveProfile.shortBio}
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs tracking-[0.16em] uppercase text-bronze">
              <span>{executiveProfile.position}</span>
              <span>·</span>
              <span>{executiveProfile.location}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] bg-paper overflow-hidden">
              <Image
                src="/images/adrian-mercer-portrait.jpg"
                alt="Adrian Mercer — Executive Portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Biography & Philosophy */}
      <section className="py-20 md:py-28 bg-paper text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
              01 / BIOGRAPHY
            </p>
            <h2 className="font-serif text-3xl font-light">
              Stewardship over spectacle.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-base md:text-lg text-ink/80 leading-relaxed">
            {executiveProfile.fullBio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <blockquote className="border-l-2 border-bronze pl-6 py-2 my-8 font-serif italic text-2xl text-ink">
              &ldquo;{executiveProfile.philosophy}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-20 md:py-28 bg-ivory text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-14">
            <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
              02 / CAREER JOURNEY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Selected milestones & appointments.
            </h2>
          </div>

          <div className="border-l border-stone ml-2 md:ml-4 space-y-12 pl-8 md:pl-12">
            {careerTimeline.map((entry) => (
              <div key={entry.year + entry.organisation} className="relative">
                <span className="absolute -left-[37px] md:-left-[53px] top-1.5 w-2.5 h-2.5 bg-bronze" />
                <p className="font-mono text-xs tracking-widest text-olive uppercase mb-1">
                  {entry.year}
                </p>
                <h3 className="font-serif text-2xl font-normal text-ink">
                  {entry.position}
                </h3>
                <p className="text-sm font-medium text-bronze mt-0.5 mb-2">
                  {entry.organisation}
                </p>
                <p className="text-sm md:text-base text-ink/75 max-w-2xl leading-relaxed">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise & Values */}
      <section id="expertise" className="py-20 md:py-28 bg-paper text-ink border-t border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
                03 / AREAS OF EXPERTISE
              </p>
              <h2 className="font-serif text-3xl font-light">
                Core strategic disciplines.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {executiveProfile.expertise.map((item, idx) => (
                <div
                  key={item}
                  className="p-5 bg-ivory border border-stone/70 flex items-baseline gap-3"
                >
                  <span className="font-mono text-xs text-bronze">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-ink">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-olive mb-3">
                04 / EDUCATION & VALUES
              </p>
              <h2 className="font-serif text-3xl font-light">
                Foundations & principles.
              </h2>
            </div>
            <div className="space-y-4">
              {executiveProfile.education.map((edu) => (
                <div key={edu.degree} className="pb-4 border-b border-stone/70">
                  <p className="text-sm font-medium text-ink">{edu.degree}</p>
                  <p className="text-xs text-olive mt-1">
                    {edu.institution} · {edu.year}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-2">
              {executiveProfile.values.map((val) => (
                <div key={val.title}>
                  <h3 className="font-serif text-xl text-ink">{val.title}</h3>
                  <p className="text-sm text-ink/75 mt-1">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-ivory text-ink border-t border-stone/60">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl font-light">
              Explore the organisations & initiatives.
            </h2>
            <p className="text-sm text-ink/70 mt-1">
              See how Meridian House, Northline Ventures, and Civic Futures connect.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-ink text-ivory text-xs tracking-[0.18em] uppercase hover:bg-bronze transition-colors"
            >
              <span>View Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-ink/30 text-ink text-xs tracking-[0.18em] uppercase hover:bg-ink hover:text-ivory transition-colors"
            >
              <span>Get in touch</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
