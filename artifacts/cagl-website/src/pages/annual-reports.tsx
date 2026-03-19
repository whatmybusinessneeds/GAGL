import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { FileText, Download, Calendar } from "lucide-react";

const reports = [
  { year: 2025, title: "2025 Annual Report", size: "4.8 MB", description: "Comprehensive overview of CAGL Global's operations, financial performance, and strategic initiatives for fiscal year 2025." },
  { year: 2024, title: "2024 Annual Report", size: "4.2 MB", description: "Detailed report covering our expansion into new markets, key project milestones, and sustainability progress." },
  { year: 2023, title: "2023 Annual Report", size: "3.9 MB", description: "Year-in-review highlighting our growth in drilling services, gas solutions, and partnership development." },
  { year: 2022, title: "2022 Annual Report", size: "3.6 MB", description: "Overview of foundational achievements, operational excellence, and our commitment to industry standards." },
];

export default function AnnualReports() {
  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={`${import.meta.env.BASE_URL}images/hero-3.png`} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Annual Reports</h1>
          <p className="text-white/80 text-lg max-w-2xl mt-4">
            Financial Reports, Investor Presentations & Corporate Filings
          </p>
          <div className="flex gap-2 text-sm text-white/70 mt-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Annual Reports</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Financial Reports & Filings</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Access our latest annual reports, quarterly earnings, and presentations to stay informed on CAGL Global's financial performance and strategic direction.
          </p>
        </div>

        <div className="space-y-6">
          {reports.map((report) => (
            <div key={report.year} className="bg-white border border-border hover:border-accent/40 hover:shadow-lg transition-all duration-300 p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="w-16 h-16 bg-primary rounded-sm flex items-center justify-center shrink-0">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-xl text-primary mb-1">{report.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-2">{report.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> FY {report.year}</span>
                    <span>PDF Document ({report.size})</span>
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-primary hover:bg-accent text-white px-6 py-3 font-bold text-sm transition-all shrink-0">
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-secondary/60 border border-border p-8 md:p-12">
          <h3 className="text-2xl font-display font-bold text-primary mb-4">Need More Information?</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            For additional financial information, investor inquiries, or to request printed copies of our annual reports, please contact our investor relations team.
          </p>
          <Link href="/contact" className="inline-flex items-center bg-primary hover:bg-accent text-white px-8 py-3 font-bold transition-all text-sm">
            Contact Investor Relations
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
