import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";

export default function Sustainability() {
  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src={`${import.meta.env.BASE_URL}images/hero-2.png`} alt="Sustainability Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Sustainability</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Sustainability</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-6">Building a Resilient Future</h2>
          <p className="text-xl text-muted-foreground">
            We are dedicated to advancing the energy transition while ensuring reliable supply to global markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 bg-secondary border-t-4 border-primary">
            <h3 className="text-xl font-bold text-primary mb-4">Environmental Stewardship</h3>
            <p className="text-muted-foreground">Focusing on emission reductions, investing in clean tech, and ensuring operational compliance with global environmental standards.</p>
          </div>
          <div className="p-8 bg-secondary border-t-4 border-accent">
            <h3 className="text-xl font-bold text-primary mb-4">Social Responsibility</h3>
            <p className="text-muted-foreground">Creating positive impacts in the communities where we operate through job creation, education initiatives, and ethical labor practices.</p>
          </div>
          <div className="p-8 bg-secondary border-t-4 border-primary">
            <h3 className="text-xl font-bold text-primary mb-4">Economic Viability</h3>
            <p className="text-muted-foreground">Ensuring long-term sustainability by maintaining strong financial discipline while transitioning portfolio assets.</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
