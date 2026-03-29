import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { ArrowRight, X, Upload, CheckCircle, MapPin, Building2, Clock, FileText, Send, Briefcase, User } from "lucide-react";
import { api } from "@/lib/api";

interface Job {
  id: number;
  title: string;
  location: string;
  department: string;
  type: string;
  description: string | null;
  requirements: string | null;
  active: boolean;
}

const AREAS_OF_INTEREST = [
  "Marine & Offshore Operations",
  "Oil & Gas Engineering",
  "Pipeline Construction & Installation",
  "Subsea Operations & Diving",
  "Vessel Chartering & Management",
  "Project Management",
  "Logistics & Supply Chain",
  "Procurement & Contracts",
  "Health, Safety & Environment (HSE)",
  "Mechanical / Electrical Engineering",
  "Civil / Structural Engineering",
  "Welding & Fabrication",
  "Information Technology",
  "Finance & Accounting",
  "Human Resources",
  "Administration & Corporate Services",
  "Other",
];

const EXPERIENCE_LEVELS = [
  "Entry Level (0-2 years)",
  "Mid Level (3-5 years)",
  "Senior Level (6-10 years)",
  "Expert (10+ years)",
];

export default function Careers() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [applyingJob, setApplyingJob] = useState<Job | null>(null);
  const [viewingJob, setViewingJob] = useState<Job | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [appForm, setAppForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: "",
    resumeUrl: "",
    resumeName: "",
  });

  const [showGeneralForm, setShowGeneralForm] = useState(false);
  const [generalSubmitting, setGeneralSubmitting] = useState(false);
  const [generalSubmitted, setGeneralSubmitted] = useState(false);
  const [generalUploadingResume, setGeneralUploadingResume] = useState(false);
  const [generalForm, setGeneralForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    areaOfInterest: "",
    yearsExperience: "",
    currentRole: "",
    coverLetter: "",
    resumeUrl: "",
    resumeName: "",
  });

  useEffect(() => {
    api.getActiveJobs().then(setJobs).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("File must be under 10MB");
      return;
    }
    setUploadingResume(true);
    try {
      const { uploadURL, objectPath } = await api.requestUploadUrl({ name: file.name, size: file.size, type: file.type });
      await fetch(uploadURL, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      setAppForm(f => ({ ...f, resumeUrl: objectPath, resumeName: file.name }));
    } catch {
      alert("Failed to upload resume. Please try again.");
    } finally {
      setUploadingResume(false);
    }
  };

  const handleGeneralResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("File must be under 10MB");
      return;
    }
    setGeneralUploadingResume(true);
    try {
      const { uploadURL, objectPath } = await api.requestUploadUrl({ name: file.name, size: file.size, type: file.type });
      await fetch(uploadURL, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      setGeneralForm(f => ({ ...f, resumeUrl: objectPath, resumeName: file.name }));
    } catch {
      alert("Failed to upload resume. Please try again.");
    } finally {
      setGeneralUploadingResume(false);
    }
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJob) return;
    setSubmitting(true);
    try {
      await api.createApplication({
        jobId: applyingJob.id,
        fullName: appForm.fullName,
        email: appForm.email,
        phone: appForm.phone || null,
        coverLetter: appForm.coverLetter || null,
        resumeUrl: appForm.resumeUrl || null,
      });
      setSubmitted(true);
    } catch {
      alert("Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGeneralApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralSubmitting(true);
    try {
      await api.createGeneralApplication({
        fullName: generalForm.fullName,
        email: generalForm.email,
        phone: generalForm.phone || null,
        areaOfInterest: generalForm.areaOfInterest,
        yearsExperience: generalForm.yearsExperience || null,
        currentRole: generalForm.currentRole || null,
        coverLetter: generalForm.coverLetter || null,
        resumeUrl: generalForm.resumeUrl || null,
      });
      setGeneralSubmitted(true);
    } catch {
      alert("Failed to submit application. Please try again.");
    } finally {
      setGeneralSubmitting(false);
    }
  };

  const closeModal = () => {
    setApplyingJob(null);
    setSubmitted(false);
    setAppForm({ fullName: "", email: "", phone: "", coverLetter: "", resumeUrl: "", resumeName: "" });
  };

  const resetGeneralForm = () => {
    setShowGeneralForm(false);
    setGeneralSubmitted(false);
    setGeneralForm({ fullName: "", email: "", phone: "", areaOfInterest: "", yearsExperience: "", currentRole: "", coverLetter: "", resumeUrl: "", resumeName: "" });
  };

  return (
    <PageLayout>
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex gap-2 text-sm text-muted-foreground mb-6">
                <Link href="/" className="hover:text-primary">Home</Link>
                <span>/</span>
                <span className="text-accent font-medium">Careers</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-primary mb-6 leading-tight">
                Find the Career<br />of Your Dreams
              </h1>
              <p className="text-xl text-muted-foreground font-medium mb-4">
                We're more than just a workplace. We're a family.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We know that finding a meaningful and rewarding job can be a long journey. Our goal is to make that process as easy as possible for you, and to create a work environment that's satisfying — one where you'll look forward to coming to every day. Start your journey with us by browsing available jobs.
              </p>
              <a href="#openings" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-white font-bold px-8 py-4 transition-colors text-sm tracking-wide">
                View Openings
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={`${import.meta.env.BASE_URL}images/careers-hero.png`}
                  alt="CAGL Global employee at work"
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>

      <div id="openings" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h3 className="text-2xl font-bold text-primary mb-8 border-b border-border pb-4">Open Positions</h3>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Loading positions...</div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">No open positions at this time.</p>
            <p className="text-sm text-gray-400 mt-2">Don't see a role that fits? Submit a general application below — we'd love to hear from you.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-border hover:shadow-md transition-shadow">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-primary mb-1">{job.title}</h4>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> {job.department}</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {job.type}</span>
                  </div>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                  {(job.description || job.requirements) && (
                    <button
                      onClick={() => setViewingJob(job)}
                      className="px-5 py-2 border border-primary text-primary hover:bg-primary/5 font-bold transition-colors text-sm"
                    >
                      Details
                    </button>
                  )}
                  <button
                    onClick={() => setApplyingJob(job)}
                    className="px-6 py-2 bg-primary text-white hover:bg-accent font-bold transition-colors text-sm"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/20 flex items-center justify-center rounded">
                  <Send className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">General Application</span>
              </div>
              <h3 className="text-3xl font-display font-extrabold text-white mb-4">
                Don't See the Right Role?
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                We're always looking for talented professionals to join our team across marine operations, oil & gas engineering, pipeline construction, logistics, and corporate services. Submit your resume and tell us about your expertise — when the right opportunity comes up, we'll reach out.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-gray-300 text-sm">We recruit for marine & offshore ops, engineering, HSE, logistics, procurement, IT, and more</p>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-gray-300 text-sm">Your application is kept on file and reviewed for future openings</p>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-gray-300 text-sm">Upload your resume in PDF format for priority review</p>
                </div>
              </div>
              {!showGeneralForm && (
                <button
                  onClick={() => setShowGeneralForm(true)}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-white font-bold px-8 py-4 transition-colors text-sm tracking-wide"
                >
                  Submit Your Resume <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div>
              {generalSubmitted ? (
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-10 text-center">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">Application Received!</h4>
                  <p className="text-gray-400 mb-6">Thank you for your interest in CAGL Global. We've received your resume and will keep it on file. Our recruitment team will contact you when a matching position becomes available.</p>
                  <button onClick={resetGeneralForm} className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors text-sm">
                    Submit Another
                  </button>
                </div>
              ) : showGeneralForm ? (
                <form onSubmit={handleGeneralApply} className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 space-y-4">
                  <h4 className="font-bold text-white text-lg mb-2">General Application</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={generalForm.fullName}
                        onChange={e => setGeneralForm(f => ({ ...f, fullName: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm placeholder:text-gray-500"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={generalForm.email}
                        onChange={e => setGeneralForm(f => ({ ...f, email: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm placeholder:text-gray-500"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={generalForm.phone}
                        onChange={e => setGeneralForm(f => ({ ...f, phone: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm placeholder:text-gray-500"
                        placeholder="+234 ..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1">Current Role / Title</label>
                      <input
                        type="text"
                        value={generalForm.currentRole}
                        onChange={e => setGeneralForm(f => ({ ...f, currentRole: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm placeholder:text-gray-500"
                        placeholder="e.g. Drilling Supervisor"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1">Area of Interest *</label>
                      <select
                        required
                        value={generalForm.areaOfInterest}
                        onChange={e => setGeneralForm(f => ({ ...f, areaOfInterest: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm"
                      >
                        <option value="" className="text-gray-900">Select area...</option>
                        {AREAS_OF_INTEREST.map(a => <option key={a} value={a} className="text-gray-900">{a}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1">Years of Experience</label>
                      <select
                        value={generalForm.yearsExperience}
                        onChange={e => setGeneralForm(f => ({ ...f, yearsExperience: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm"
                      >
                        <option value="" className="text-gray-900">Select experience...</option>
                        {EXPERIENCE_LEVELS.map(l => <option key={l} value={l} className="text-gray-900">{l}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-1">Resume (PDF) *</label>
                    <div className="border-2 border-dashed border-white/20 rounded-lg p-4 text-center hover:border-primary transition-colors">
                      {generalForm.resumeName ? (
                        <div className="flex items-center justify-center gap-2 text-sm text-primary font-medium">
                          <FileText className="w-4 h-4" />
                          {generalForm.resumeName}
                          <button type="button" onClick={() => setGeneralForm(f => ({ ...f, resumeUrl: "", resumeName: "" }))} className="text-red-400 hover:text-red-300"><X className="w-4 h-4" /></button>
                        </div>
                      ) : generalUploadingResume ? (
                        <p className="text-sm text-gray-400">Uploading...</p>
                      ) : (
                        <label className="cursor-pointer">
                          <Upload className="w-6 h-6 text-gray-500 mx-auto mb-2" />
                          <p className="text-sm text-gray-400">Click to upload your resume</p>
                          <p className="text-xs text-gray-500 mt-1">PDF only, max 10MB</p>
                          <input type="file" accept=".pdf,application/pdf" onChange={handleGeneralResumeUpload} className="hidden" />
                        </label>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-1">Cover Letter / Additional Info</label>
                    <textarea
                      value={generalForm.coverLetter}
                      onChange={e => setGeneralForm(f => ({ ...f, coverLetter: e.target.value }))}
                      rows={3}
                      className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm resize-none placeholder:text-gray-500"
                      placeholder="Tell us about your skills, certifications, and what type of role you're looking for..."
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={generalSubmitting || !generalForm.resumeUrl}
                      className="flex-1 bg-primary hover:bg-accent text-white font-bold py-3 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                    >
                      {generalSubmitting ? "Submitting..." : "Submit Application"}
                      {!generalSubmitting && <Send className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={resetGeneralForm}
                      className="px-6 py-3 border border-white/20 text-gray-400 hover:text-white hover:border-white/40 font-bold transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-primary/20 flex items-center justify-center rounded-full mx-auto mb-4">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">Ready to Join CAGL Global?</h4>
                  <p className="text-gray-400 text-sm mb-6">Click the button to fill out a quick form and attach your resume. It only takes a few minutes.</p>
                  <button
                    onClick={() => setShowGeneralForm(true)}
                    className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-white font-bold px-8 py-3 transition-colors text-sm"
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {viewingJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setViewingJob(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-primary">{viewingJob.title}</h2>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-2">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {viewingJob.location}</span>
                  <span>•</span>
                  <span>{viewingJob.department}</span>
                  <span>•</span>
                  <span>{viewingJob.type}</span>
                </div>
              </div>
              <button onClick={() => setViewingJob(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-6">
              {viewingJob.description && (
                <div>
                  <h3 className="font-bold text-primary mb-2">Job Description</h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{viewingJob.description}</div>
                </div>
              )}
              {viewingJob.requirements && (
                <div>
                  <h3 className="font-bold text-primary mb-2">Requirements</h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{viewingJob.requirements}</div>
                </div>
              )}
              <button
                onClick={() => { setViewingJob(null); setApplyingJob(viewingJob); }}
                className="w-full bg-primary hover:bg-accent text-white font-bold py-3 transition-colors flex items-center justify-center gap-2"
              >
                Apply for This Position <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {applyingJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-primary">Apply: {applyingJob.title}</h2>
                <p className="text-sm text-muted-foreground mt-1">{applyingJob.location} • {applyingJob.department}</p>
              </div>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>

            {submitted ? (
              <div className="p-10 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">Application Submitted!</h3>
                <p className="text-muted-foreground mb-6">Thank you for your interest. Our team will review your application and contact you if you're a match.</p>
                <button onClick={closeModal} className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={appForm.fullName}
                    onChange={e => setAppForm(f => ({ ...f, fullName: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={appForm.email}
                    onChange={e => setAppForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={appForm.phone}
                    onChange={e => setAppForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm"
                    placeholder="+234 ..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Resume (PDF) *</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary transition-colors">
                    {appForm.resumeName ? (
                      <div className="flex items-center justify-center gap-2 text-sm text-primary font-medium">
                        <FileText className="w-4 h-4" />
                        {appForm.resumeName}
                        <button type="button" onClick={() => setAppForm(f => ({ ...f, resumeUrl: "", resumeName: "" }))} className="text-red-500 hover:text-red-700"><X className="w-4 h-4" /></button>
                      </div>
                    ) : uploadingResume ? (
                      <p className="text-sm text-muted-foreground">Uploading...</p>
                    ) : (
                      <label className="cursor-pointer">
                        <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Click to upload your resume</p>
                        <p className="text-xs text-gray-400 mt-1">PDF only, max 10MB</p>
                        <input type="file" accept=".pdf,application/pdf" onChange={handleResumeUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Cover Letter</label>
                  <textarea
                    value={appForm.coverLetter}
                    onChange={e => setAppForm(f => ({ ...f, coverLetter: e.target.value }))}
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary text-sm resize-none"
                    placeholder="Tell us why you're interested in this role..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting || !appForm.resumeUrl}
                  className="w-full bg-primary hover:bg-accent text-white font-bold py-3 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                  {!submitting && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  );
}
