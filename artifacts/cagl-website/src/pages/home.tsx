import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BarChart3, Droplets, ShieldCheck, Globe, Factory, Zap, Shield, FileText, ChevronDown, ChevronRight, CheckCircle, Drill, Wrench, Flame, Truck, Settings } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { api } from "@/lib/api";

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

const highlights = [
  { title: "Global Expertise", icon: Globe, desc: "We work closely with clients and partners worldwide, ensuring that every project is a success through a shared commitment to excellence." },
  { title: "QHSE Excellence", icon: CheckCircle, desc: "Our top priority. We adhere to the highest standards of safety to protect our people, our clients, and the environment." },
];

const stats = [
  { label: "Global Reach", value: "30+", suffix: "Countries" },
  { label: "Experience", value: "20+", suffix: "Years" },
  { label: "Trading Volume", value: "2M+", suffix: "Barrels/Day" },
  { label: "Trusted Partners", value: "500+", suffix: "Worldwide" },
];

const oilfieldServices = [
  { title: "Drilling & Well Services", icon: Drill, desc: "Comprehensive drilling solutions including logging, measurements, and well construction with advanced optimization services." },
  { title: "Completion & Production", icon: Wrench, desc: "Expert well completion services, from sand control and perforation to production enhancement and water treatment." },
  { title: "Gas Solutions", icon: Flame, desc: "Innovative gas processing, compression, and monetization solutions with cutting-edge flare reduction technologies." },
  { title: "Logistics & Infrastructure", icon: Truck, desc: "End-to-end logistics support including land/marine transport, facility maintenance, and pipeline protection." },
  { title: "Technical & Management", icon: Settings, desc: "Specialized procurement, technical designs, and project management services backed by industry expertise." },
];

const staticProjects = [
  { title: "Drilling & Well Services", image: "project-drilling.png" },
  { title: "Completion & Production", image: "project-completion.png" },
  { title: "Gas Solutions", image: "project-gas.png" },
  { title: "Logistics & Infrastructure", image: "project-logistics.png" },
  { title: "Technical & Management", image: "project-technical.png" },
];

interface ProjectData {
  id: number;
  title: string;
  slug: string;
  category: string;
  coverImage: string | null;
}

const defaultPartners = [
  "Renaissance", "SLB", "Seplat Energy", "JWOIL", "Aradel", "NNPC",
  "ACE Energy Group", "Neconde", "Weatherford", "Enerflex", "Aeon",
  "Eroton", "Kladex", "BOAZ", "BESTAR", "Stanbic IBTC", "Sterling",
  "WEMA BANK", "GTCO", "USTDA"
];

interface PartnerData {
  id: number;
  name: string;
  logo: string | null;
  sortOrder: number;
}

const defaultNews = [
  { date: "March 15, 2026", title: "CAGL Global Expands Trading Operations to Southeast Asia Hub" },
  { date: "January 22, 2026", title: "Q4 2025 Trading Report Shows Record Volume Growth Across Assets" },
  { date: "December 05, 2025", title: "CAGL Global Signs Historic MOU with Leading African NOC" },
];

interface ArticleData {
  id: number;
  title: string;
  slug: string;
  date: string;
  type: string;
  image: string | null;
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [partners, setPartners] = useState<PartnerData[]>([]);
  const [partnersLoaded, setPartnersLoaded] = useState(false);
  const [articles, setArticles] = useState<ArticleData[]>([]);
  const [articlesLoaded, setArticlesLoaded] = useState(false);
  const [apiProjects, setApiProjects] = useState<ProjectData[]>([]);

  useEffect(() => {
    api.getPartners()
      .then((data: PartnerData[]) => {
        setPartners(data);
        setPartnersLoaded(true);
      })
      .catch(() => {
        setPartners(defaultPartners.map((name, i) => ({ id: i, name, logo: null, sortOrder: i })));
        setPartnersLoaded(true);
      });
    api.getArticles()
      .then((data: ArticleData[]) => {
        setArticles(data.slice(0, 3));
        setArticlesLoaded(true);
      })
      .catch(() => setArticlesLoaded(true));
    api.getProjects()
      .then((data: ProjectData[]) => setApiProjects(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageLayout>
      {/* HERO SECTION */}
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
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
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
              className={`w-12 h-1.5 transition-all duration-300 ${currentSlide === idx ? "bg-accent" : "bg-white/30 hover:bg-white/50"}`}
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

      {/* STATS BAR */}
      <section className="bg-primary border-t border-white/10 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center px-4">
                <p className="text-green-300 font-display font-bold text-4xl lg:text-5xl mb-1">{stat.value}</p>
                <h3 className="text-white font-semibold text-sm lg:text-base uppercase tracking-wider">{stat.label}</h3>
                <p className="text-white/60 text-xs mt-1">{stat.suffix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEYOND BOUNDARIES SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary text-center mb-16 flex items-center justify-center">
            <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
            Beyond Boundaries, Beyond Expectations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-12">
            {/* Top-left: Text card */}
            <div className="bg-secondary/60 p-10 md:p-12 flex flex-col justify-center">
              <p className="text-accent uppercase tracking-widest font-bold text-xs mb-3">Our Promise</p>
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Excellence in Every Delivery</h3>
              <p className="text-muted-foreground leading-relaxed">
                Guided by our commitment to "Getting it right the first time and always," we set new benchmarks for safety, quality, and reliability, earning our reputation as a leader in the industry.
              </p>
            </div>
            {/* Top-right: Image */}
            <div className="relative min-h-[280px]">
              <img
                src={`${import.meta.env.BASE_URL}images/excellence-delivery.png`}
                alt="Excellence in Delivery"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            {/* Bottom-left: Image */}
            <div className="relative min-h-[280px]">
              <img
                src={`${import.meta.env.BASE_URL}images/value-driven.png`}
                alt="Value Driven"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            {/* Bottom-right: Text card */}
            <div className="bg-secondary/60 p-10 md:p-12 flex flex-col justify-center">
              <p className="text-accent uppercase tracking-widest font-bold text-xs mb-3">Our Impact</p>
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Value-Driven, Downtime-Reduced</h3>
              <p className="text-muted-foreground leading-relaxed">
                Focused on reducing non-productive time (NPT) and increasing profitability, we deliver results that consistently exceed expectations, building lasting partnerships across the globe.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/about" className="inline-flex items-center border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 font-bold transition-all gap-2 uppercase text-sm tracking-wider">
              Learn More <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE OILFIELD SOLUTIONS */}
      <section className="py-24 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-6 flex items-center">
                <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
                Comprehensive Oilfield Solutions
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                Delivering excellence across the oil and gas value chain with innovative technical solutions and world-class service quality.
              </p>

              <div className="space-y-8">
                {oilfieldServices.map((svc, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shrink-0">
                      <svc.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-primary mb-1">{svc.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{svc.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <img
                src={`${import.meta.env.BASE_URL}images/oilfield-vertical.png`}
                alt="Oilfield Equipment"
                className="w-full h-auto object-cover rounded-sm shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERING EXCELLENCE ACROSS CONTINENTS - Projects */}
      <section className="bg-primary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6 flex items-center justify-center">
              <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
              Delivering Excellence Across Continents
            </h2>
            <p className="text-white/70 max-w-3xl mx-auto leading-relaxed">
              From pioneering well construction projects to innovative gas monetization solutions, our portfolio showcases CAGL's commitment to technical excellence and sustainable energy development. Each project reflects our dedication to precision, safety, and exceptional client outcomes across the global oil and gas sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            {staticProjects.slice(0, 3).map((sp, idx) => {
              const match = apiProjects.find(p => p.category === sp.title);
              const href = match ? `/projects/${match.slug}` : "/projects";
              return (
                <Link key={idx} href={href} className="relative group overflow-hidden aspect-[4/3] block">
                  <img
                    src={match?.coverImage || `${import.meta.env.BASE_URL}images/${sp.image}`}
                    alt={sp.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-white text-sm font-medium">{sp.title}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex items-center bg-white/90 text-primary px-4 py-2 text-xs font-bold uppercase tracking-wider group-hover:bg-white transition-colors gap-1">
                      View Project <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {staticProjects.slice(3).map((sp, idx) => {
              const match = apiProjects.find(p => p.category === sp.title);
              const href = match ? `/projects/${match.slug}` : "/projects";
              return (
                <Link key={idx} href={href} className="relative group overflow-hidden aspect-[4/3] block">
                  <img
                    src={match?.coverImage || `${import.meta.env.BASE_URL}images/${sp.image}`}
                    alt={sp.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-white text-sm font-medium">{sp.title}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-flex items-center bg-white/90 text-primary px-4 py-2 text-xs font-bold uppercase tracking-wider group-hover:bg-white transition-colors gap-1">
                      View Project <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
            <div className="hidden md:block" />
          </div>

          <div className="text-center mt-12">
            <Link href="/projects" className="inline-flex items-center border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3 font-bold transition-all gap-2 uppercase text-sm tracking-wider">
              Explore Our Projects <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TRUSTED BY INDUSTRY LEADERS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-4 flex items-center">
            <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl">
            We collaborate with major operators and service companies across the global oil and gas sector.
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-6">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-secondary/50 border border-border rounded-sm px-4 py-5 flex flex-col items-center justify-center hover:shadow-md hover:border-accent/30 transition-all duration-300 min-h-[80px]"
              >
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.name} className="max-h-10 max-w-full object-contain mb-1" />
                ) : null}
                <span className="font-display font-bold text-sm text-primary/70 text-center leading-tight">{partner.name}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/what-we-do" className="inline-flex items-center border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 font-bold transition-all gap-2 uppercase text-sm tracking-wider">
              Explore Our Expertise <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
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
              At CAGL Global, we recognize our responsibility to operate sustainably. We integrate environmental, social, and governance (ESG) considerations into our business strategy and daily operations.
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

      {/* NEWS & INSIGHTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-primary">
              News & Insights
            </h2>
            <Link href="/newsroom" className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
              View All News <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(articles.length > 0 ? articles : (!articlesLoaded ? defaultNews.map((n, i) => ({ id: i, slug: "", title: n.title, date: n.date, type: "Press Release", image: null })) : [])).map((item, idx) => {
              const inner = (
                <div className="group cursor-pointer">
                  <div className="h-48 bg-secondary mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors z-10" />
                    <img
                      src={item.image || `${import.meta.env.BASE_URL}images/hero-${(idx % 3) + 1}.png`}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white px-3 py-1 z-20">
                      <span className="text-xs font-bold text-primary uppercase flex items-center">
                        <FileText className="w-3 h-3 mr-1 text-accent" /> {item.type}
                      </span>
                    </div>
                  </div>
                  <p className="text-accent text-sm font-bold tracking-widest uppercase mb-3">{item.date}</p>
                  <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              );
              return item.slug ? (
                <Link key={item.id} href={`/newsroom/${item.slug}`} className="block">{inner}</Link>
              ) : (
                <div key={item.id}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREERS */}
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
              CAGL Global offers exciting career opportunities for talented professionals who are passionate about energy markets. We foster a culture of excellence, innovation, and integrity.
            </p>
            <div>
              <Link href="/careers" className="border-2 border-accent text-white hover:bg-accent px-8 py-4 font-bold transition-all inline-flex items-center">
                Explore Careers <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
