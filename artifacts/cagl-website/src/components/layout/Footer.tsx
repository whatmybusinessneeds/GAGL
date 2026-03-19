import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Twitter, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="CAGL Global Logo" 
                className="w-10 h-10 object-contain brightness-200 invert"
              />
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tight text-white leading-none">
                  CAGL GLOBAL
                </span>
                <span className="text-[0.6rem] font-medium tracking-widest text-green-300 uppercase">
                  Company Limited
                </span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Connecting Global Energy Markets. CAGL Global specializes in oilfield services, trading, and distribution of crude oil and petroleum products worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white flex items-center">
              <span className="w-4 h-1 bg-accent mr-3"></span> Company
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Company Overview", href: "/about" },
                { name: "Leadership Team", href: "/team" },
                { name: "Annual Reports", href: "/annual-reports" },
                { name: "Corporate Governance", href: "/investors" },
                { name: "Careers", href: "/careers" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/70 hover:text-white flex items-center group transition-colors text-sm">
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 mr-2 transition-all text-accent" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white flex items-center">
              <span className="w-4 h-1 bg-accent mr-3"></span> Services
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Crude Oil Trading", href: "/what-we-do" },
                { name: "Refined Products", href: "/what-we-do" },
                { name: "Storage & Logistics", href: "/what-we-do" },
                { name: "Risk Management", href: "/what-we-do" },
                { name: "Oilfield Services", href: "/what-we-do" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/70 hover:text-white flex items-center group transition-colors text-sm">
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 mr-2 transition-all text-accent" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-white flex items-center">
              <span className="w-4 h-1 bg-accent mr-3"></span> Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-white/70 text-sm">
                  123 Energy Corridor<br />
                  Houston, TX 77079<br />
                  United States
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span className="text-white/70 text-sm">+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span className="text-white/70 text-sm">info@caglglobal.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-left">
            &copy; 2026 CAGL Global Company Limited. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
