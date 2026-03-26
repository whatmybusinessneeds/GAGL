import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { PageLayout } from "@/components/layout/PageLayout";
import { api } from "@/lib/api";
import { Shield, Crown, LogOut, Briefcase, FileText, TrendingUp, Building2, Lock, ChevronRight, Eye, Calendar, Star } from "lucide-react";

interface PortalUser {
  id: number;
  email: string;
  name: string;
  company: string | null;
  role: string;
  approved: boolean;
  createdAt: string;
}

interface PortalContentItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string | null;
  content: string | null;
  accessLevel: string;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
}

export default function Portal() {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<PortalUser | null>(null);
  const [content, setContent] = useState<PortalContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortalContentItem | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("portal_user");
    if (!stored) {
      navigate("/portal/login");
      return;
    }
    setUser(JSON.parse(stored));
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const data = await api.getPortalContent();
      setContent(data);
    } catch (err) {
      console.error("Failed to load portal content", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("portal_user");
    navigate("/portal/login");
  };

  if (!user) return null;

  const roleLabel = user.role === "vip" ? "VIP Client" : user.role === "vendor" ? "Vendor / Partner" : "Investor";
  const roleIcon = user.role === "vip" ? Crown : user.role === "vendor" ? Building2 : TrendingUp;
  const RoleIcon = roleIcon;

  const filteredContent = content.filter((item) => {
    const levelMatch = item.accessLevel === "all" || item.accessLevel === user.role;
    const catMatch = selectedCategory === "All" || item.category === selectedCategory;
    return levelMatch && catMatch;
  });

  const featuredItems = filteredContent.filter((c) => c.featured);
  const regularItems = filteredContent.filter((c) => !c.featured);
  const categories = ["All", ...Array.from(new Set(content.map((c) => c.category)))];

  const stats = [
    { label: "Available Reports", value: filteredContent.length, icon: FileText },
    { label: "Featured Briefings", value: featuredItems.length, icon: Star },
    { label: "Access Level", value: roleLabel, icon: Shield },
  ];

  if (selectedItem) {
    return (
      <PageLayout>
        <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
          <div className="max-w-4xl mx-auto px-4 py-12">
            <button
              onClick={() => setSelectedItem(null)}
              className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors mb-8 text-sm font-semibold"
            >
              <ChevronRight className="w-4 h-4 rotate-180" /> Back to Dashboard
            </button>

            {selectedItem.coverImage && (
              <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-8">
                <img src={selectedItem.coverImage} alt={selectedItem.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div className="flex items-center gap-3 mb-4">
              <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold">{selectedItem.category}</span>
              <span className="text-gray-600 text-xs flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(selectedItem.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6">{selectedItem.title}</h1>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">{selectedItem.description}</p>

            {selectedItem.content && (
              <div className="prose prose-invert max-w-none">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {selectedItem.content}
                </div>
              </div>
            )}
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
        <div className="border-b border-white/10 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-emerald-600/10 border border-emerald-500/20 flex items-center justify-center">
                  <RoleIcon className="w-7 h-7 text-emerald-400" />
                </div>
                <div>
                  <h1 className="text-2xl font-display font-bold text-white">Welcome, {user.name.split(" ")[0]}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1 bg-amber-500/20 border border-amber-500/30 text-amber-300 px-2.5 py-0.5 rounded-full text-xs font-semibold">
                      <Shield className="w-3 h-3" /> {roleLabel}
                    </span>
                    {user.company && <span className="text-gray-500 text-sm">• {user.company}</span>}
                  </div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-500 hover:text-red-400 transition-colors text-sm font-semibold"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {stats.map((stat, i) => (
              <div key={i} className="bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
                    <p className="text-white text-xl font-bold">{stat.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "bg-white/5 text-gray-500 border border-white/10 hover:border-white/20 hover:text-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {featuredItems.length > 0 && (
            <div className="mb-10">
              <h2 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400" /> Featured Briefings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {featuredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="group cursor-pointer bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-amber-500/20 rounded-xl overflow-hidden hover:border-amber-500/40 transition-all"
                  >
                    {item.coverImage && (
                      <div className="h-48 overflow-hidden">
                        <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full text-xs font-semibold">{item.category}</span>
                        <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1">
                          <Star className="w-3 h-3" /> Featured
                        </span>
                      </div>
                      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                      <p className="text-gray-500 text-sm line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-1 mt-4 text-emerald-400 text-sm font-semibold">
                        <Eye className="w-4 h-4" /> View Report <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {regularItems.length > 0 && (
            <div>
              <h2 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-emerald-400" /> All Resources
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regularItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="group cursor-pointer bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 rounded-xl overflow-hidden hover:border-emerald-500/30 transition-all"
                  >
                    {item.coverImage && (
                      <div className="h-40 overflow-hidden">
                        <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-5">
                      <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full text-xs font-semibold">{item.category}</span>
                      <h3 className="text-white font-semibold mt-3 mb-2 group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                      <p className="text-gray-500 text-sm line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-1 mt-4 text-emerald-400 text-sm font-semibold">
                        <Eye className="w-4 h-4" /> Read More <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredContent.length === 0 && !loading && (
            <div className="text-center py-20">
              <Lock className="w-12 h-12 text-gray-700 mx-auto mb-4" />
              <h3 className="text-gray-400 font-semibold text-lg mb-2">No content available</h3>
              <p className="text-gray-600 text-sm">There are no resources available in this category for your access level yet.</p>
            </div>
          )}

          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
