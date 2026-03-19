import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";

export default function Newsroom() {
  const articles = [
    { date: "March 15, 2026", title: "CAGL Global Expands Trading Operations to Southeast Asia Hub", type: "Press Release" },
    { date: "January 22, 2026", title: "Q4 2025 Trading Report Shows Record Volume Growth", type: "Financial" },
    { date: "December 05, 2025", title: "CAGL Global Signs Historic MOU with Leading African NOC", type: "Partnership" },
    { date: "November 10, 2025", title: "Sustainability Targets Met Two Years Ahead of Schedule", type: "ESG" },
    { date: "October 18, 2025", title: "New Storage Terminal Acquisition in Rotterdam Completed", type: "Operations" },
  ];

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
        <div className="flex flex-col gap-6">
          {articles.map((article, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 border border-border hover:border-accent transition-colors bg-white group cursor-pointer">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-sm font-bold text-accent">{article.date}</span>
                  <span className="text-xs bg-secondary px-2 py-1 text-primary rounded-sm font-medium">{article.type}</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-primary group-hover:text-accent transition-colors">{article.title}</h3>
              </div>
              <div className="mt-4 md:mt-0 text-primary font-semibold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                Read More &rarr;
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
