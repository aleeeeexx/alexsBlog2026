import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ArticleContent from "@/components/ArticleContent";
import { articles, getArticleBySlug } from "@/data/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div>
      <div className="mx-auto max-w-3xl px-6 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          <span>&larr;</span>
          <span>返回文章列表</span>
        </Link>
      </div>
      <ArticleContent article={article} />
    </div>
  );
}
