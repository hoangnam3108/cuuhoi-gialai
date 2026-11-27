import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, ArrowLeft, CheckCircle2 } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Cẩm nang ắc quy" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedProducts = article.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/cam-nang" className="hover:text-navy">
          Cẩm nang ắc quy
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="line-clamp-1 font-semibold text-slate-800">
          {article.title}
        </span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <span className="inline-block rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800">
            {article.category}
          </span>

          <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-3xl">
            {article.title}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.publishedAt} · {article.readTime}
            </span>
            <span>·</span>
            <span>Biên soạn theo tài liệu kỹ thuật Cửu Hội</span>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.thumbnail}
              alt={article.title}
              className="max-h-[420px] w-full object-cover"
            />
          </div>

          <p className="mt-6 rounded-xl border-l-4 border-passion bg-lime-50/70 p-4 text-sm font-medium leading-relaxed text-slate-800">
            {article.excerpt}
          </p>

          <div className="mt-6 space-y-6">
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-lg font-extrabold text-navy sm:text-xl">
                  {sec.heading}
                </h2>
                <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-slate-700">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-3 space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-700">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-passion" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <Link
              href="/cam-nang"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B3B70] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại danh sách Cẩm nang
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-navy">
              Bài viết liên quan
            </h3>
            <div className="mt-4 space-y-4">
              {otherArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/cam-nang/${other.slug}`}
                  className="group flex gap-3"
                >
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={other.thumbnail}
                      alt={other.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="line-clamp-2 text-xs font-bold leading-snug text-slate-900 group-hover:text-[#0B3B70]">
                      {other.title}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      {other.publishedAt}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-extrabold text-navy">
            Sản phẩm được nhắc đến trong bài viết
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
