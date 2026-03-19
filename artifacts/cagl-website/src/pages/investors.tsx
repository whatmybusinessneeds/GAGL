import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { FileText, Download } from "lucide-react";

export default function Investors() {
  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Investors</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Investors</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Financial Reports & Filings</h2>
          <p className="text-muted-foreground max-w-3xl">Access our latest annual reports, quarterly earnings, and presentations to stay informed on CAGL Global's financial performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[2025, 2024, 2023, 2022].map((year) => (
            <div key={year} className="bg-secondary p-6 flex items-center justify-between border-l-4 border-primary hover:border-accent transition-colors">
              <div className="flex items-center gap-4">
                <FileText className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-bold text-primary text-lg">{year} Annual Report</h3>
                  <p className="text-sm text-muted-foreground">PDF Document (4.2 MB)</p>
                </div>
              </div>
              <button className="p-3 bg-white hover:bg-accent hover:text-white text-primary rounded-full transition-colors shadow-sm">
                <Download className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
