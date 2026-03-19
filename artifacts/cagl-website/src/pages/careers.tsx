import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";

export default function Careers() {
  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src={`${import.meta.env.BASE_URL}images/careers.png`} alt="Careers Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Careers</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Careers</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-6">Drive the Future of Energy</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At CAGL Global, we are always looking for ambitious, driven, and talented individuals. Whether you are an experienced trader, a logistics expert, or a risk management specialist, we offer an environment where you can thrive.
          </p>
        </div>

        <h3 className="text-2xl font-bold text-primary mb-8 border-b border-border pb-4">Open Positions</h3>
        
        <div className="space-y-4">
          {[
            { title: "Senior Crude Oil Trader", location: "London, UK", dept: "Trading" },
            { title: "Risk Analyst", location: "Houston, TX", dept: "Risk Management" },
            { title: "Logistics Coordinator", location: "Singapore", dept: "Operations" },
            { title: "Market Intelligence Associate", location: "Dubai, UAE", dept: "Research" }
          ].map((job, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-border hover:shadow-md transition-shadow">
              <div>
                <h4 className="text-xl font-bold text-primary mb-1">{job.title}</h4>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{job.location}</span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span>{job.dept}</span>
                </div>
              </div>
              <button className="mt-4 md:mt-0 px-6 py-2 bg-primary text-white hover:bg-accent font-bold transition-colors">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
