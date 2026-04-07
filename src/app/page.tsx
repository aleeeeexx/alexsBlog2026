import ArticleCard from "@/components/ArticleCard";
import { getAllArticles } from "@/data/articles";

export default function Home() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <section className="mb-12">
        <h1 className="mb-3 text-3xl font-bold tracking-tight">
          Alex&apos;s Blog
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          关于 AI、编程与技术的思考与分享
        </p>
      </section>
      <section className="flex flex-col gap-4">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </section>
    </div>
  );
}
