import { useState } from "react";
import { useLocation } from "wouter";
import { PageLayout } from "@/components/layout/PageLayout";
import { api } from "@/lib/api";
import { Shield, Lock, Eye, EyeOff, ArrowRight, Building2, Users, Briefcase, UserPlus, CheckCircle } from "lucide-react";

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
    role: "vendor",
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
    { value: "vendor", label: "Vendor / Supplier", icon: Building2, desc: "Procurement, contracts & vendor documentation" },
    { value: "investor", label: "Partner / Associate", icon: Briefcase, desc: "Partnership materials & collaboration resources" },
    { value: "vip", label: "CAGL Management", icon: Users, desc: "Internal reports, strategic data & operations" },
  ];

  return (
    <PageLayout>
      <div className="min-h-[85vh] relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0a1a14]" />
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 50% at 50% 0%, rgba(30,80,55,0.25) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(30,80,55,0.12) 0%, transparent 50%)
          `
        }} />
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L100 50 L50 100 L0 50Z' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px"
        }} />

        <div className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent" />
        <div className="absolute top-1/3 right-0 w-px h-48 bg-gradient-to-b from-transparent via-emerald-500/15 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 lg:py-20">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2.5 border border-emerald-700/40 rounded-full px-6 py-2.5 mb-8 bg-emerald-950/30 backdrop-blur-sm">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300/90 text-xs font-semibold tracking-[0.2em] uppercase">Authorized Personnel Only</span>
            </div>
            <h1 className="text-4xl lg:text-[3.25rem] font-display font-bold text-white mb-5 tracking-tight leading-tight">
              Executive Portal
            </h1>
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent mx-auto mb-5" />
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Secure access for CAGL management, authorized partners, and approved vendors to confidential project data, operational reports, and strategic resources.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="hidden lg:block space-y-10 pt-4">
              <div className="space-y-1">
                {[
                  { icon: Users, title: "Management Dashboard", desc: "Comprehensive operational oversight, internal KPIs, project status tracking, and confidential strategic briefings for CAGL leadership." },
                  { icon: Briefcase, title: "Partner Resources", desc: "Joint venture documentation, collaboration frameworks, project progress reports, and shared operational materials." },
                  { icon: Building2, title: "Vendor Centre", desc: "Procurement documents, scope of work packages, contract submissions, pre-qualification materials, and compliance records." },
                  { icon: Shield, title: "Enterprise Security", desc: "All data encrypted and access-controlled. Individual user permissions managed by CAGL administration. Full audit trail maintained." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 p-5 rounded-xl group hover:bg-white/[0.02] transition-all duration-300">
                    <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-emerald-900/40 border border-emerald-800/30 flex items-center justify-center group-hover:border-emerald-700/40 transition-all">
                      <item.icon className="w-5 h-5 text-emerald-400/80" />
                    </div>
                    <div>
                      <h3 className="text-white/90 font-semibold text-[15px] mb-1.5">{item.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mx-5">
                <div className="p-5 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-emerald-500/70 mt-0.5 shrink-0" />
                    <p className="text-gray-500 text-sm leading-relaxed">
                      <span className="text-gray-400 font-medium">Access is by authorization only.</span> All portal accounts are provisioned and approved by CAGL Global administration. Unauthorized access attempts are logged and monitored.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full max-w-[420px] mx-auto lg:mx-0 lg:ml-auto">
              <div className="bg-[#0f221a]/80 backdrop-blur-2xl rounded-2xl border border-emerald-900/30 overflow-hidden shadow-2xl shadow-black/40">
                <div className="flex border-b border-white/[0.06]">
                  <button
                    onClick={() => { setIsLogin(true); setError(""); setSuccess(""); }}
                    className={`flex-1 py-4.5 text-xs font-semibold tracking-[0.15em] uppercase transition-all ${isLogin ? "text-white bg-white/[0.04] border-b-2 border-emerald-500" : "text-gray-600 hover:text-gray-400"}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Lock className="w-3.5 h-3.5" />
                      Sign In
                    </div>
                  </button>
                  <button
                    onClick={() => { setIsLogin(false); setError(""); setSuccess(""); }}
                    className={`flex-1 py-4.5 text-xs font-semibold tracking-[0.15em] uppercase transition-all ${!isLogin ? "text-white bg-white/[0.04] border-b-2 border-emerald-500" : "text-gray-600 hover:text-gray-400"}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <UserPlus className="w-3.5 h-3.5" />
                      Request Access
                    </div>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-7 space-y-5">
                  {error && (
                    <div className="bg-red-500/8 border border-red-500/20 rounded-lg px-4 py-3 text-red-300/90 text-sm">
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="bg-emerald-500/8 border border-emerald-500/20 rounded-lg px-4 py-3 text-emerald-300/90 text-sm">
                      {success}
                    </div>
                  )}

                  {!isLogin && (
                    <>
                      <div>
                        <label className="block text-gray-500 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-emerald-600/50 focus:bg-white/[0.06] transition-all text-sm"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-500 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2">Company / Organization</label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-emerald-600/50 focus:bg-white/[0.06] transition-all text-sm"
                          placeholder="Your company name"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-500 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2.5">Access Classification</label>
                        <div className="space-y-2">
                          {roleOptions.map((opt) => (
                            <label
                              key={opt.value}
                              className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-all ${
                                form.role === opt.value
                                  ? "bg-emerald-500/8 border-emerald-600/30"
                                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12]"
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
                              <opt.icon className={`w-4 h-4 shrink-0 ${form.role === opt.value ? "text-emerald-400" : "text-gray-700"}`} />
                              <div className="flex-1 min-w-0">
                                <span className={`text-sm font-semibold block ${form.role === opt.value ? "text-white" : "text-gray-400"}`}>{opt.label}</span>
                                <p className={`text-xs mt-0.5 ${form.role === opt.value ? "text-gray-400" : "text-gray-600"}`}>{opt.desc}</p>
                              </div>
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                form.role === opt.value ? "border-emerald-400" : "border-gray-700"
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
                    <label className="block text-gray-500 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-emerald-600/50 focus:bg-white/[0.06] transition-all text-sm"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 text-[11px] font-semibold uppercase tracking-[0.15em] mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 pr-12 text-white placeholder-gray-700 focus:outline-none focus:border-emerald-600/50 focus:bg-white/[0.06] transition-all text-sm"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-semibold py-3.5 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-sm tracking-wide shadow-lg shadow-emerald-950/40"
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
                    <p className="text-center text-gray-600 text-xs pt-1">
                      Need access?{" "}
                      <button type="button" onClick={() => setIsLogin(false)} className="text-emerald-500/80 hover:text-emerald-400 font-semibold transition-colors">
                        Submit a request
                      </button>
                    </p>
                  )}
                </form>
              </div>

              <p className="text-center text-gray-700 text-[11px] mt-5 tracking-wide">
                Protected by CAGL Global Information Security
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
