import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BarChart3, Droplets, ShieldCheck, Globe, Factory, Zap, Shield, FileText, ChevronDown, CheckCircle } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";

const slides = [
  {
    image: "hero-1.png",
    title: "Leading with Innovation\nDriven by Quality",
    subtitle: "CAGL, Your Trusted Partner in Oilfield Services"
  },
  {
    image: "hero-2.png",
    title: "Committed to Responsible Trading",
    subtitle: "Integrating environmental stewardship with world-class operational excellence."
  },
  {
    image: "hero-3.png",
    title: "Strategic Global Partnerships",
    subtitle: "Connecting continents through an expansive network of energy professionals."
  }
];

const stats = [
  { label: "Global Reach", value: "30+", suffix: "Countries" },
  { label: "Experience", value: "20+", suffix: "Years" },
  { label: "Trading Volume", value: "2M+", suffix: "Barrels/Day" },
  { label: "Trusted Partners", value: "500+", suffix: "Worldwide" },
];

const capabilities = [
  { title: "Crude Oil Trading", icon: Droplets, desc: "Trading across major global benchmarks including WTI, Brent, and Dubai/Oman with a 24/7 active trading desk." },
  { title: "Refined Products", icon: Factory, desc: "Sourcing and distributing gasoline, diesel, jet fuel, fuel oil, and petrochemicals to global markets." },
  { title: "Storage & Logistics", icon: Globe, desc: "Comprehensive solutions leveraging a vast network of terminals, pipelines, and transportation assets." },
  { title: "Risk Management", icon: Shield, desc: "Sophisticated frameworks to navigate price volatility, counterparty risk, and geopolitical uncertainties." },
  { title: "Market Intelligence", icon: BarChart3, desc: "Proprietary research, analytics, and intelligence empowering clients to make informed decisions." },
  { title: "Structured Finance", icon: Zap, desc: "Innovative financing solutions including pre-payment facilities and credit enhancements for energy transactions." },
];

const highlights = [
  { title: "Global Expertise", icon: Globe, desc: "We work closely with clients and partners worldwide, ensuring that every project is a success through a shared commitment to excellence." },
  { title: "QHSE Excellence", icon: CheckCircle, desc: "Our top priority. We adhere to the highest standards of safety to protect our people, our clients, and the environment." },
];

const news = [
  { date: "March 15, 2026", title: "CAGL Global Expands Trading Operations to Southeast Asia Hub" },
  { date: "January 22, 2026", title: "Q4 2025 Trading Report Shows Record Volume Growth Across Assets" },
  { date: "December 05, 2025", title: "CAGL Global Signs Historic MOU with Leading African NOC" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageLayout>
      {/* 1. HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-primary">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/50 to-accent/30 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent z-10" />
            <img 
              src={`${import.meta.env.BASE_URL}images/${slides[currentSlide].image}`}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <motion.div
            key={`text-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-white leading-tight mb-6 whitespace-pre-line">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl font-light">
              {slides[currentSlide].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/what-we-do" className="bg-white/10 backdrop-blur-md border-2 border-white/30 hover:bg-white hover:text-primary text-white px-8 py-4 font-bold transition-all flex items-center gap-2">
                EXPLORE <ChevronDown className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-12 h-1.5 transition-all duration-300 ${
                currentSlide === idx ? "bg-accent" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS BAR */}
      <section className="bg-white py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-5">
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-primary mb-2 italic">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-primary border-t border-white/10 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center px-4">
                <p className="text-accent font-display font-bold text-4xl lg:text-5xl mb-1">{stat.value}</p>
                <h3 className="text-white font-semibold text-sm lg:text-base uppercase tracking-wider">{stat.label}</h3>
                <p className="text-white/60 text-xs mt-1">{stat.suffix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary transform -skew-y-2 z-0" />
              <img 
                src={`${import.meta.env.BASE_URL}images/who-we-are.png`}
                alt="Corporate Team" 
                className="relative z-10 w-full h-auto shadow-2xl rounded-sm object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary p-6 z-20 shadow-xl hidden md:block">
                <p className="text-white font-display font-bold text-xl">Delivering Value</p>
                <p className="text-green-300 font-medium mt-1">Across global markets</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="w-12 h-1 bg-accent"></span>
                <span className="text-accent uppercase tracking-widest font-bold text-sm">Company Overview</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-primary">
                Who We Are
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                CAGL Global Company Limited is a leading international crude oil and refined petroleum products trading company. We specialize in the procurement, trading, and distribution of crude oil and petroleum products across global markets.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our experienced team of trading professionals leverages deep market knowledge and strategic relationships to deliver value to our clients and partners worldwide. We operate with integrity, agility, and a commitment to excellence.
              </p>
              <div className="pt-4">
                <Link href="/about" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors group text-lg">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-primary mb-6">
              What We Do
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive energy solutions covering the entire spectrum of global commodity trading and oilfield services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="bg-white p-8 group hover:-translate-y-2 transition-all duration-300 shadow-md hover:shadow-xl border-t-4 border-transparent hover:border-accent">
                <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6 rounded-full group-hover:bg-primary transition-colors duration-300">
                  <cap.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-display font-bold text-primary mb-3">{cap.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SUSTAINABILITY */}
      <section className="relative py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={`${import.meta.env.BASE_URL}images/hero-2.png`} alt="Sustainability" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-1 bg-accent"></span>
              <span className="text-green-300 uppercase tracking-widest font-bold text-sm">ESG Focus</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">
              Our Commitment to Sustainability
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              At CAGL Global, we recognize our responsibility to operate sustainably. We integrate environmental, social, and governance (ESG) considerations into our business strategy and daily operations. We are committed to reducing our carbon footprint, supporting local communities, and maintaining the highest standards of corporate governance.
            </p>
            
            <div className="grid grid-cols-3 gap-6 mb-10 border-t border-white/20 pt-8">
              <div>
                <ShieldCheck className="w-8 h-8 text-green-300 mb-3" />
                <h4 className="text-white font-bold text-sm uppercase">Ethical Governance</h4>
              </div>
              <div>
                <Globe className="w-8 h-8 text-green-300 mb-3" />
                <h4 className="text-white font-bold text-sm uppercase">Carbon Neutral Goals</h4>
              </div>
              <div>
                <BarChart3 className="w-8 h-8 text-green-300 mb-3" />
                <h4 className="text-white font-bold text-sm uppercase">Community Investment</h4>
              </div>
            </div>

            <Link href="/sustainability" className="bg-white text-primary hover:bg-accent hover:text-white px-8 py-4 font-bold transition-all shadow-lg inline-flex items-center">
              Our Sustainability Journey
            </Link>
          </div>
        </div>
      </section>

      {/* 6. NEWS & INSIGHTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-extrabold text-primary">
                News & Insights
              </h2>
            </div>
            <Link href="/newsroom" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
              View All News <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="h-48 bg-secondary mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={`${import.meta.env.BASE_URL}images/hero-${idx + 1}.png`} 
                    alt="News" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 z-20">
                    <span className="text-xs font-bold text-primary uppercase flex items-center">
                      <FileText className="w-3 h-3 mr-1 text-accent"/> Press Release
                    </span>
                  </div>
                </div>
                <p className="text-accent text-sm font-bold tracking-widest uppercase mb-3">{item.date}</p>
                <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CAREERS */}
      <section className="bg-primary relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[400px] lg:min-h-full h-full">
            <img 
              src={`${import.meta.env.BASE_URL}images/careers.png`} 
              alt="Trading Floor" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="px-6 py-20 lg:py-32 lg:px-20 flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">
              Join Our Global Team
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-lg">
              CAGL Global offers exciting career opportunities for talented professionals who are passionate about energy markets. We foster a culture of excellence, innovation, and integrity. Join our team and be part of shaping the future of global energy trading.
            </p>
            <div>
              <Link href="/careers" className="border-2 border-accent text-white hover:bg-accent px-8 py-4 font-bold transition-all inline-flex items-center">
                Explore Careers <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PARTNERS & CERTIFICATIONS */}
      <section className="py-16 bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-10">
            Trusted by Leading Organizations Worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {["ISO 9001 Certified", "EITI Member", "OPEC Partner", "Global Banking Partners"].map((partner, idx) => (
              <div key={idx} className="flex items-center">
                <span className="font-display font-extrabold text-xl text-primary">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </PageLayout>
  );
}
