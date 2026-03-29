import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { Truck, Drill, Wrench, Flame, Settings, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Drilling & Well Services",
    icon: Drill,
    items: [
      "Drilling, Logging, Measurements and Optimization",
      "Drilling Efficiency Solutions",
      "Well Construction",
      "Geological and Well Site Services",
      "Drilling Tangibles and Services",
    ],
  },
  {
    title: "Completion & Intervention",
    icon: Wrench,
    items: [
      "Completions Products and Services",
      "Sand Control & Pumping",
      "Perforation Services",
      "Well Intervention and CT Services",
      "Production Services",
    ],
  },
  {
    title: "Gas Solutions",
    icon: Flame,
    items: [
      "Gas Compression and Processing",
      "Novel Flare Destruction Technologies",
      "Gas Monetization Solutions",
      "Removal Incinerator Technologies",
    ],
  },
  {
    title: "Technical Solutions",
    icon: Settings,
    items: [
      "Specialized Procurement Services",
      "Technical Designs and Concepts",
      "Project Management and Financing",
      "Discipline/Technical Solutions",
    ],
  },
];

const commitments = [
  "Developing local competency",
  "Increasing profitability for our clients",
  "Maintaining the highest QHSE standards",
  "Delivering excellence in execution",
  "Providing cost-efficient, fit-for-purpose solutions",
];

export default function WhatWeDo() {
  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}images/services-hero.png`}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(145,50%,18%)]/90 via-[hsl(145,50%,18%)]/60 to-[hsl(145,50%,18%)]/30" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">
            Comprehensive <br />Oilfield Solutions
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mt-4">
            Innovative Solutions for the Oil and Gas Industry
          </p>
          <div className="flex gap-2 text-sm text-white/70 mt-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-green-300">Services</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-16">
          <p className="text-muted-foreground text-lg leading-relaxed">
            CAGL Global Company Limited delivers comprehensive solutions across the oil and gas value chain, combining technical expertise with innovative approaches to maximize efficiency and value for our clients.
          </p>
        </div>

        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-12 flex items-center">
          <span className="w-1 h-8 bg-accent mr-4 rounded-full"></span>
          Our Services
        </h2>

        {/* First service - full width with image */}
        <div className="bg-secondary/60 border border-border rounded-sm mb-8 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="relative min-h-[300px]">
              <img
                src="https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c42d8905117b1694504563.png"
                alt="Logistics & Support"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary">
                  Logistics & Support
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Land/Marine Logistics",
                  "Vessels, Barges, Cranes, Trucks",
                  "Facility/Assets Maintenance",
                  "Site Preparation",
                  "Tank Cleaning/Sludge Removal",
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 shrink-0" />
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Remaining services - 2 column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {services.map((svc, idx) => (
            <div
              key={idx}
              className="bg-secondary/60 border border-border rounded-sm p-8 md:p-10 hover:shadow-lg hover:border-accent/40 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <svc.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-primary">
                  {svc.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {svc.items.map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-4 flex items-center">
          <span className="w-1 h-8 bg-accent mr-4 rounded-full"></span>
          Our Commitment
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-2xl">
          At CAGL Global, we believe in our people and our innovative solutions approach. We are committed to:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="relative min-h-[350px] rounded-sm overflow-hidden">
            <img
              src="https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c4301a76c8821a6842b7ad.png"
              alt="CAGL Team at Work"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div>
            <ul className="space-y-4">
              {commitments.map((item, idx) => (
                <li key={idx} className="flex items-start text-foreground">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 shrink-0" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
