import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Search, ChevronRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Company Overview", href: "/about" },
  { name: "Services", href: "/what-we-do" },
  { name: "Team", href: "/team" },
  { name: "Projects", href: "/projects" },
  { name: "News & Articles", href: "/newsroom" },
  { name: "Careers", href: "/careers" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out border-b border-transparent",
          isScrolled ? "bg-white shadow-md border-border py-2" : "bg-white/95 backdrop-blur-sm py-3"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="CAGL Global Logo" 
                className="w-16 h-16 object-contain transition-transform group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="flex flex-col items-center">
                <span className="font-display font-extrabold text-2xl tracking-tight text-primary leading-none">
                  CAGL GLOBAL
                </span>
                <span className="text-[0.7rem] font-medium tracking-widest text-accent uppercase">
                  Company Limited
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-base font-semibold transition-colors duration-200 relative group",
                    location === link.href ? "text-accent" : "text-foreground hover:text-accent"
                  )}
                >
                  {link.name}
                  <span 
                    className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300",
                      location === link.href ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link href="/portal/login" className="flex items-center gap-1.5 text-base font-semibold text-gray-600 hover:text-primary transition-colors px-3 py-2">
                <Lock className="w-4 h-4" />
                PORTAL
              </Link>
              <Link href="/contact" className="bg-primary hover:bg-accent text-white px-6 py-2.5 font-bold text-base transition-all flex items-center gap-1">
                CONTACT US <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <button
              className="lg:hidden p-2 text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 pb-6 px-4 overflow-y-auto lg:hidden"
          >
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-4 text-lg font-bold border-b border-border/50",
                    location === link.href ? "text-accent border-accent" : "text-primary"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/portal/login"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-4 text-lg font-bold border-b border-border/50 text-primary flex items-center gap-2"
              >
                <Lock className="w-4 h-4" /> Stakeholder Portal
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mx-4 mt-4 bg-primary text-white px-6 py-4 font-bold text-center"
              >
                CONTACT US
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
