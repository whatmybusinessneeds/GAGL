import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Careers() {
  return (
    <PageLayout>
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-primary">Home</Link>
                <span>/</span>
                <span className="text-accent font-medium">Careers</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-primary mb-6 leading-tight">
                Find the Career<br />of Your Dreams
              </h1>
              <p className="text-xl text-muted-foreground font-medium mb-4">
                We're more than just a workplace. We're a family.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We know that finding a meaningful and rewarding job can be a long journey. Our goal is to make that process as easy as possible for you, and to create a work environment that's satisfying — one where you'll look forward to coming to every day. Start your journey with us by browsing available jobs.
              </p>
              <a href="#openings" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-white font-bold px-8 py-4 transition-colors text-sm tracking-wide">
                View Openings
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={`${import.meta.env.BASE_URL}images/careers-hero.png`}
                  alt="CAGL Global employee at work"
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>

      <div id="openings" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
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
