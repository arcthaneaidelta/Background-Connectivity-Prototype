import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { insightArticles } from "@/lib/data/insights";
import { executiveProfile } from "@/lib/data/executive";
import { CopyLinkButton } from "@/components/CopyLinkButton";

export function generateStaticParams() {
  return insightArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = insightArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = insightArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = insightArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      "@id": "https://adrianmercer.example.com/#person",
      name: executiveProfile.name,
    },
    description: article.excerpt,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="pt-32 pb-24 bg-ivory text-ink">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-olive hover:text-ink transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Insights</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.16em] uppercase text-olive mb-4">
            <span className="text-bronze">{article.category}</span>
            <span>·</span>
            <span>Published {article.publishedAt}</span>
            <span>·</span>
            <span>Updated {article.updatedAt}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08] text-ink">
            {article.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-stone/70">
            <div>
              <p className="text-sm font-medium text-ink">
                {executiveProfile.name}
              </p>
              <p className="text-xs text-olive">
                {executiveProfile.position}, {executiveProfile.organisation}
              </p>
            </div>
            <CopyLinkButton />
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/9] bg-paper overflow-hidden my-10">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>

          {/* Table of Contents */}
          <div className="p-6 bg-paper/70 border border-stone/70 mb-12">
            <p className="text-xs tracking-[0.18em] uppercase text-olive mb-3">
              In this essay
            </p>
            <ul className="space-y-2">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-sm text-ink hover:text-bronze transition-colors"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="space-y-12">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base md:text-lg text-ink/80 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Author Profile */}
          <div className="mt-16 p-8 bg-paper border border-stone/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs tracking-[0.18em] uppercase text-bronze">
                About the Author
              </p>
              <p className="font-serif text-2xl text-ink">
                {executiveProfile.name}
              </p>
              <p className="text-sm text-ink/75">{executiveProfile.shortBio}</p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-ink border-b border-ink/30 pb-1 hover:text-bronze hover:border-bronze shrink-0"
            >
              <span>Full biography</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Related Articles */}
          <div className="mt-20 pt-12 border-t border-stone/70">
            <p className="text-xs tracking-[0.2em] uppercase text-olive mb-8">
              Continue Reading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  className="group p-6 bg-paper/50 border border-stone/70 hover:border-bronze transition-colors space-y-2"
                >
                  <p className="text-xs tracking-[0.14em] uppercase text-bronze">
                    {rel.category} · {rel.readingTime}
                  </p>
                  <h3 className="font-serif text-2xl text-ink group-hover:text-bronze transition-colors">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
