import { Link } from "wouter";
import { PageLayout } from "@/components/layout/PageLayout";
import { ChevronRight, Building2, Briefcase, Users, FolderOpen, Newspaper, Shield, FileText, Mail } from "lucide-react";

const siteLinks = [
  {
    category: "Company",
    icon: Building2,
    links: [
      { name: "Home", href: "/" },
      { name: "Company Overview", href: "/about" },
      { name: "Leadership Team", href: "/team" },
      { name: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    category: "Services & Projects",
    icon: Briefcase,
    links: [
      { name: "What We Do", href: "/what-we-do" },
      { name: "Projects", href: "/projects" },
    ],
  },
  {
    category: "Investors & Reports",
    icon: FileText,
    links: [
      { name: "Corporate Governance", href: "/investors" },
      { name: "Annual Reports", href: "/annual-reports" },
    ],
  },
  {
    category: "News & Media",
    icon: Newspaper,
    links: [
      { name: "Newsroom", href: "/newsroom" },
    ],
  },
  {
    category: "Careers & Contact",
    icon: Mail,
    links: [
      { name: "Careers", href: "/careers" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    category: "Stakeholder Portal",
    icon: Shield,
    links: [
      { name: "Portal Login", href: "/portal/login" },
    ],
  },
  {
    category: "Legal",
    icon: FileText,
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Use", href: "/terms" },
      { name: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function Sitemap() {
  return (
    <PageLayout>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4">Sitemap</h1>
          <p className="text-white/70 text-lg">A complete overview of all pages on the CAGL Global website</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteLinks.map((section) => (
              <div key={section.category} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-primary">{section.category}</h2>
                </div>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors group py-1"
                      >
                        <ChevronRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="text-sm font-medium">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
