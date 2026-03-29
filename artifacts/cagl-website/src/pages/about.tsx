import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { Mail, MessageCircle, Phone, Share2, Facebook, CheckCircle2, Target, Users, Shield, Globe } from "lucide-react";

const PDF_URL = "https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c1974c363404310c04718b.pdf";

export default function About() {
  const [showShare, setShowShare] = useState(false);

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = "Check out CAGL Global's Company Overview";

  const shareOptions = [
    {
      name: "Email",
      icon: Mail,
      color: "bg-blue-600 hover:bg-blue-700",
      onClick: () => {
        window.open(`mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`${shareText}\n\nView the document: ${PDF_URL}`)}`, "_blank");
      },
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      color: "bg-green-500 hover:bg-green-600",
      onClick: () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${PDF_URL}`)}`, "_blank");
      },
    },
    {
      name: "SMS",
      icon: Phone,
      color: "bg-orange-500 hover:bg-orange-600",
      onClick: () => {
        window.open(`sms:?body=${encodeURIComponent(`${shareText} ${PDF_URL}`)}`, "_blank");
      },
    },
    {
      name: "Messenger",
      icon: Facebook,
      color: "bg-[#0084FF] hover:bg-[#006FDB]",
      onClick: () => {
        window.open(`https://www.facebook.com/dialog/send?link=${encodeURIComponent(PDF_URL)}&app_id=966242223397117&redirect_uri=${encodeURIComponent(pageUrl)}`, "_blank");
      },
    },
  ];

  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}images/about-hero.png`}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(145,50%,18%)]/85 via-[hsl(145,50%,18%)]/55 to-[hsl(145,50%,18%)]/25" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Leading the Future of<br />Energy Services</h1>
          <p className="text-white/80 text-lg max-w-2xl mb-4">
            CAGL GLOBAL COMPANY LIMITED is a globally focused company providing comprehensive solutions to the oil and gas industry through innovation, expertise, and unwavering commitment to excellence.
          </p>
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

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary text-center mb-16">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-primary mb-1">Excellence in Execution</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Getting it right the first time and always, delivering value through precision and expertise.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-primary mb-1">Collaborative Innovation</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Working closely with clients and partners to develop fit-for-purpose solutions.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <img
                src="https://assets.cdn.filesafe.space/XPczhqjRvymg1Dn8mG3W/media/69c4301a76c8821a6842b7ad.png"
                alt="CAGL Team at Work"
                className="w-full max-w-sm rounded-lg shadow-lg object-cover"
              />
            </div>

            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-primary mb-1">QHSE Leadership</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Maintaining the highest standards in quality, health, safety, and environmental performance.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-primary mb-1">Local &amp; Global Expertise</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Combining international experience with local knowledge for optimal service delivery.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-8">Why Choose CAGL?</h2>
              <ul className="space-y-4">
                {[
                  "Dynamic and energetic professional team",
                  "Extensive local and international experience",
                  "Proven track record in the oil and gas industry",
                  "Cost-efficient service delivery",
                  "Commitment to developing local competency",
                  "Strong focus on customer satisfaction",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900">Company Overview</h2>
              <p className="text-gray-500 mt-2">View and share our company profile document</p>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowShare(!showShare)}
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 font-bold text-sm uppercase tracking-wider hover:bg-accent transition-colors rounded-sm"
              >
                <Share2 className="w-4 h-4" />
                Share Document
              </button>

              {showShare && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowShare(false)} />
                  <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 z-50 w-64">
                    <p className="text-sm font-semibold text-gray-700 mb-3">Share via</p>
                    <div className="grid grid-cols-2 gap-2">
                      {shareOptions.map((opt) => (
                        <button
                          key={opt.name}
                          onClick={() => { opt.onClick(); setShowShare(false); }}
                          className={`${opt.color} text-white rounded-lg px-3 py-2.5 text-xs font-semibold flex items-center gap-2 transition-colors`}
                        >
                          <opt.icon className="w-4 h-4" />
                          {opt.name}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(PDF_URL);
                        setShowShare(false);
                      }}
                      className="w-full mt-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors text-center"
                    >
                      Copy Link
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
            <iframe
              src={`https://docs.google.com/gview?url=${encodeURIComponent(PDF_URL)}&embedded=true`}
              className="w-full border-0"
              style={{ height: "80vh", minHeight: "600px" }}
              title="CAGL Global Company Overview"
              allow="autoplay"
            />
          </div>

          <div className="mt-4 flex items-center justify-center gap-6">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent font-semibold text-sm transition-colors"
            >
              Open in new tab &rarr;
            </a>
            <a
              href={PDF_URL}
              download
              className="text-primary hover:text-accent font-semibold text-sm transition-colors"
            >
              Download PDF &darr;
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
