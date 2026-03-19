import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { Truck, Drill, Wrench, Flame, Settings, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Logistics & Support",
    icon: Truck,
    items: [
      "Land/Marine Logistics",
      "Vessels, Barges, Cranes, Trucks",
      "Facility/Assets Maintenance",
      "Site Preparation",
      "Tank Cleaning/Sludge Removal",
    ],
  },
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
      <div className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-1.png`}
            alt=""
            className="w-full h-full object-cover"
          />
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

        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-12">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((svc, idx) => (
            <div
              key={idx}
              className="bg-white p-8 border border-border hover:shadow-xl hover:border-accent transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <svc.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-display font-bold text-primary mb-5">
                {svc.title}
              </h3>
              <ul className="space-y-3">
                {svc.items.map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-3 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-primary p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              Our Commitment
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              At CAGL Global, we believe in our people and our innovative solutions approach. We are committed to:
            </p>
            <ul className="space-y-4">
              {commitments.map((item, idx) => (
                <li key={idx} className="flex items-center text-white">
                  <CheckCircle className="w-5 h-5 text-green-300 mr-3 shrink-0" />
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
