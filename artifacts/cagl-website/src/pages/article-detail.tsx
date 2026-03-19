import { useState, useEffect } from "react";
import { Link, useParams } from "wouter";
import { PageLayout } from "@/components/layout/PageLayout";
import { api } from "@/lib/api";
import { ArrowLeft, Calendar, Tag, ExternalLink } from "lucide-react";

interface Article {
  id: number;
  title: string;
  slug: string;
  date: string;
  type: string;
  summary: string | null;
  content: string | null;
  image: string | null;
  sourceUrl: string | null;
}

export default function ArticleDetail() {
  const params = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.slug) {
      api.getArticle(params.slug)
        .then((data: Article) => {
          setArticle(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [params.slug]);

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading article...</div>
        </div>
      </PageLayout>
    );
  }

  if (!article) {
    return (
      <PageLayout>
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <h1 className="text-2xl font-bold text-primary">Article Not Found</h1>
          <Link href="/newsroom" className="text-accent hover:underline">Back to Newsroom</Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="relative">
        {article.image ? (
          <div className="relative h-[400px] md:h-[500px]">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-accent text-white text-xs font-bold uppercase px-3 py-1">{article.type}</span>
                <span className="text-white/80 text-sm flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {article.date}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">{article.title}</h1>
            </div>
          </div>
        ) : (
          <div className="bg-gray-900 py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-accent text-white text-xs font-bold uppercase px-3 py-1">{article.type}</span>
                <span className="text-white/80 text-sm flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {article.date}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">{article.title}</h1>
              <div className="flex gap-2 text-sm text-white/70 mt-6">
                <Link href="/" className="hover:text-white">Home</Link>
                <span>/</span>
                <Link href="/newsroom" className="hover:text-white">Newsroom</Link>
                <span>/</span>
                <span className="text-accent">{article.title}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {article.image && (
          <div className="flex gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link href="/newsroom" className="hover:text-primary">Newsroom</Link>
            <span>/</span>
            <span className="text-accent">{article.title}</span>
          </div>
        )}

        {article.summary && (
          <p className="text-xl text-muted-foreground leading-relaxed mb-8 border-l-4 border-accent pl-6 italic">
            {article.summary}
          </p>
        )}

        {article.content ? (
          <div
            className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-primary prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        ) : (
          <p className="text-muted-foreground text-lg">No content available for this article.</p>
        )}

        {article.sourceUrl && (
          <div className="mt-12 p-6 bg-secondary/50 border border-border rounded">
            <p className="text-sm text-muted-foreground mb-2">Original source:</p>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium flex items-center gap-2"
            >
              {article.sourceUrl} <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-border">
          <Link href="/newsroom" className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Newsroom
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
