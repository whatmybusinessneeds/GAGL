import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";

export default function About() {
  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">About Us</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">About</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-display font-bold text-primary mb-6">Our History</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Founded over two decades ago, CAGL Global has grown from a regional trading desk into a powerhouse in the international energy markets. Our journey is marked by strategic foresight, operational agility, and an unwavering commitment to our partners.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we are recognized for our robust logistics networks and our capacity to navigate the complexities of global supply and demand. Our footprint spans across continents, enabling us to deliver energy securely and efficiently.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold text-primary mb-6">Corporate Governance</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Integrity and transparency are the bedrocks of CAGL Global. We adhere to the highest international standards of corporate governance and compliance.
            </p>
            <ul className="space-y-4 mt-6">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent mt-2 mr-3 shrink-0 rounded-full" />
                <span className="text-foreground font-medium">Strict Anti-Bribery and Corruption Policies</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent mt-2 mr-3 shrink-0 rounded-full" />
                <span className="text-foreground font-medium">Comprehensive Risk Management Frameworks</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-accent mt-2 mr-3 shrink-0 rounded-full" />
                <span className="text-foreground font-medium">Independent Audits and Transparent Reporting</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
