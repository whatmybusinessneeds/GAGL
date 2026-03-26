import { useState } from "react";
import { useLocation } from "wouter";
import { PageLayout } from "@/components/layout/PageLayout";
import { api } from "@/lib/api";
import { Shield, Lock, Eye, EyeOff, ArrowRight, Crown, Building2, TrendingUp, UserPlus } from "lucide-react";

export default function PortalLogin() {
  const [, navigate] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    company: "",
    role: "investor",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isLogin) {
        const res = await api.portalLogin({ email: form.email, password: form.password });
        sessionStorage.setItem("portal_user", JSON.stringify(res.user));
        navigate("/portal");
      } else {
        const res = await api.portalRegister(form);
        setSuccess(res.message);
        setIsLogin(true);
        setForm({ ...form, password: "", name: "", company: "" });
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = [
    { value: "investor", label: "Investor", icon: TrendingUp, desc: "Access financial reports & investment data" },
    { value: "vendor", label: "Vendor / Partner", icon: Building2, desc: "Access procurement & partnership materials" },
    { value: "vip", label: "VIP Client", icon: Crown, desc: "Access exclusive project insights & reports" },
  ];

  return (
    <PageLayout>
      <div className="min-h-[85vh] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-b from-emerald-500/5 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-t from-amber-500/5 to-transparent blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 lg:py-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-full px-5 py-2 mb-6">
              <Shield className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 text-sm font-semibold tracking-wider uppercase">Private Access</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
              Stakeholder Portal
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Exclusive access for investors, partners, and VIP clients to confidential project data, reports, and strategic insights.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="hidden lg:block space-y-8">
              <div className="space-y-6">
                {[
                  { icon: TrendingUp, title: "Investment Intelligence", desc: "Access real-time project financials, performance metrics, and investment opportunity analyses." },
                  { icon: Building2, title: "Partnership Hub", desc: "Procurement documents, vendor qualification reports, and collaboration frameworks." },
                  { icon: Crown, title: "VIP Project Insights", desc: "Exclusive technical reports, project milestones, and confidential briefings." },
                  { icon: Shield, title: "Secure & Confidential", desc: "All data protected with enterprise-grade security. Access controlled and audited." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/20 flex items-center justify-center group-hover:from-emerald-500/30 group-hover:border-emerald-500/30 transition-all">
                      <item.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <Crown className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="text-amber-300 text-sm font-semibold">Members-Only Access</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Access is by invitation or approved request only. All portal users are verified by our governance team before access is granted.
                </p>
              </div>
            </div>

            <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <div className="bg-gradient-to-b from-white/[0.08] to-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/20">
                <div className="flex border-b border-white/10">
                  <button
                    onClick={() => { setIsLogin(true); setError(""); setSuccess(""); }}
                    className={`flex-1 py-4 text-sm font-semibold tracking-wider uppercase transition-all ${isLogin ? "text-white bg-white/5 border-b-2 border-emerald-400" : "text-gray-500 hover:text-gray-300"}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Lock className="w-4 h-4" />
                      Sign In
                    </div>
                  </button>
                  <button
                    onClick={() => { setIsLogin(false); setError(""); setSuccess(""); }}
                    className={`flex-1 py-4 text-sm font-semibold tracking-wider uppercase transition-all ${!isLogin ? "text-white bg-white/5 border-b-2 border-emerald-400" : "text-gray-500 hover:text-gray-300"}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <UserPlus className="w-4 h-4" />
                      Request Access
                    </div>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-5">
                  {error && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-red-300 text-sm">
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-3 text-emerald-300 text-sm">
                      {success}
                    </div>
                  )}

                  {!isLogin && (
                    <>
                      <div>
                        <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Company / Organization</label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                          placeholder="Your company name"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Access Type</label>
                        <div className="space-y-2">
                          {roleOptions.map((opt) => (
                            <label
                              key={opt.value}
                              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                                form.role === opt.value
                                  ? "bg-emerald-500/10 border-emerald-500/30"
                                  : "bg-white/[0.02] border-white/10 hover:border-white/20"
                              }`}
                            >
                              <input
                                type="radio"
                                name="role"
                                value={opt.value}
                                checked={form.role === opt.value}
                                onChange={(e) => setForm({ ...form, role: e.target.value })}
                                className="sr-only"
                              />
                              <opt.icon className={`w-4 h-4 ${form.role === opt.value ? "text-emerald-400" : "text-gray-600"}`} />
                              <div className="flex-1">
                                <span className={`text-sm font-semibold ${form.role === opt.value ? "text-white" : "text-gray-400"}`}>{opt.label}</span>
                                <p className="text-xs text-gray-600">{opt.desc}</p>
                              </div>
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                form.role === opt.value ? "border-emerald-400" : "border-gray-600"
                              }`}>
                                {form.role === opt.value && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 pr-12 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-900/30"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        {isLogin ? "Access Portal" : "Submit Request"}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {isLogin && (
                    <p className="text-center text-gray-600 text-xs mt-4">
                      Don't have access?{" "}
                      <button type="button" onClick={() => setIsLogin(false)} className="text-emerald-400 hover:text-emerald-300 font-semibold">
                        Request an invitation
                      </button>
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
