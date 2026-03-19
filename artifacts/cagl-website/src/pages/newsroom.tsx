import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { api } from "@/lib/api";
import { Calendar, Tag } from "lucide-react";

interface Article {
  id: number;
  title: string;
  slug: string;
  date: string;
  type: string;
  summary: string | null;
  image: string | null;
}

const defaultArticles = [
  { date: "March 15, 2026", title: "CAGL Global Expands Trading Operations to Southeast Asia Hub", type: "Press Release" },
  { date: "January 22, 2026", title: "Q4 2025 Trading Report Shows Record Volume Growth", type: "Financial" },
  { date: "December 05, 2025", title: "CAGL Global Signs Historic MOU with Leading African NOC", type: "Partnership" },
  { date: "November 10, 2025", title: "Sustainability Targets Met Two Years Ahead of Schedule", type: "ESG" },
  { date: "October 18, 2025", title: "New Storage Terminal Acquisition in Rotterdam Completed", type: "Operations" },
];

export default function Newsroom() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    api.getArticles()
      .then((data: Article[]) => {
        setArticles(data);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  const displayArticles = articles.length > 0
    ? articles
    : (loaded ? [] : defaultArticles.map((a, i) => ({ id: i, slug: "", ...a, summary: null, image: null })));

  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Newsroom</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Newsroom</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {displayArticles.length === 0 && loaded ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-xl">No articles published yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {displayArticles.map((article) => {
              const inner = (
                <div className="flex flex-col md:flex-row gap-6 p-6 border border-border hover:border-accent transition-colors bg-white group cursor-pointer">
                  {article.image && (
                    <div className="md:w-64 h-48 md:h-auto shrink-0 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-sm font-bold text-accent flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {article.date}
                        </span>
                        <span className="text-xs bg-secondary px-2 py-1 text-primary rounded-sm font-medium flex items-center gap-1">
                          <Tag className="w-3 h-3" /> {article.type}
                        </span>
                      </div>
                      <h3 className="text-2xl font-display font-bold text-primary group-hover:text-accent transition-colors mb-2">{article.title}</h3>
                      {article.summary && (
                        <p className="text-muted-foreground line-clamp-2">{article.summary}</p>
                      )}
                    </div>
                    <div className="mt-4 text-primary font-semibold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                      Read More &rarr;
                    </div>
                  </div>
                </div>
              );

              return article.slug ? (
                <Link key={article.id} href={`/newsroom/${article.slug}`} className="block">
                  {inner}
                </Link>
              ) : (
                <div key={article.id}>{inner}</div>
              );
            })}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
