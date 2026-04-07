import Link from "next/link";
import type { Article } from "@/data/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group">
      <Link href={`/blog/${article.slug}`} className="block">
        <div className="rounded-lg border border-gray-200 p-6 transition-all hover:border-gray-300 hover:shadow-sm dark:border-gray-800 dark:hover:border-gray-700">
          <div className="mb-3 flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString("zh-CN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="text-gray-300 dark:text-gray-700">|</span>
            <div className="flex gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <h2 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-blue-600 dark:text-gray-100 dark:group-hover:text-blue-400">
            {article.title}
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {article.summary}
          </p>
        </div>
      </Link>
    </article>
  );
}
