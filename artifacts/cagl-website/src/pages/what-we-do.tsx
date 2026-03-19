import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { Droplets, Factory, Globe, Shield, BarChart3, Zap } from "lucide-react";

export default function WhatWeDo() {
  const services = [
    { title: "Crude Oil Trading", icon: Droplets, desc: "We trade crude oil across major global benchmarks including WTI, Brent, and Dubai/Oman. Our trading desk operates around the clock to capture opportunities in volatile markets." },
    { title: "Refined Products", icon: Factory, desc: "We source, trade, and distribute refined petroleum products including gasoline, diesel, jet fuel, fuel oil, and petrochemicals to markets worldwide." },
    { title: "Storage & Logistics", icon: Globe, desc: "We provide comprehensive storage and logistics solutions, leveraging a global network of terminals, pipelines, and transportation assets." },
    { title: "Risk Management", icon: Shield, desc: "Our sophisticated risk management framework helps clients navigate price volatility, counterparty risk, and geopolitical uncertainties." },
    { title: "Market Intelligence", icon: BarChart3, desc: "We provide proprietary market research, analytics, and intelligence to help clients make informed trading decisions." },
    { title: "Structured Finance", icon: Zap, desc: "We offer innovative financing solutions including pre-payment facilities, structured trade finance, and credit enhancement for energy transactions." },
  ];

  return (
    <PageLayout>
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">What We Do</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">What We Do</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <div key={idx} className="bg-white p-8 border border-border rounded-sm hover:shadow-lg hover:border-accent transition-all duration-300">
              <svc.icon className="w-10 h-10 text-accent mb-6" />
              <h3 className="text-2xl font-display font-bold text-primary mb-4">{svc.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
