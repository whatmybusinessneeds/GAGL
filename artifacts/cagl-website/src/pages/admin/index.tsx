import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { api } from "@/lib/api";
import { Plus, Edit, Trash2, Image, Video, Eye, LogOut, LayoutDashboard, FolderOpen, ArrowLeft, Upload, X, GripVertical, Handshake, Newspaper, Globe, Loader2, Briefcase, Shield, Users, CheckCircle, XCircle, Crown, KeyRound, Settings, ClipboardList, FileText, MapPin, Mail, Phone, Send, MessageSquare } from "lucide-react";

interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string | null;
  featured: boolean;
  sortOrder: number;
}

interface MediaItem {
  id: number;
  projectId: number;
  type: "image" | "video";
  url: string;
  caption: string | null;
  sortOrder: number;
}

interface Partner {
  id: number;
  name: string;
  logo: string | null;
  sortOrder: number;
}

interface ArticleItem {
  id: number;
  title: string;
  slug: string;
  date: string;
  type: string;
  summary: string | null;
  content: string | null;
  image: string | null;
  sourceUrl: string | null;
  sortOrder: number;
}

interface ClientProjectItem {
  id: number;
  client: string;
  title: string;
  slug: string;
  date: string;
  status: string;
  category: string;
  description: string | null;
  coverImage: string | null;
  sortOrder: number;
}

interface PortalUserItem {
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

interface JobItem {
  id: number;
  title: string;
  location: string;
  department: string;
  type: string;
  description: string | null;
  requirements: string | null;
  active: boolean;
  sortOrder: number;
  createdAt: string;
}

interface ApplicationItem {
  id: number;
  jobId: number;
  fullName: string;
  email: string;
  phone: string | null;
  coverLetter: string | null;
  resumeUrl: string | null;
  status: string;
  createdAt: string;
}

interface GeneralApplicationItem {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  areaOfInterest: string;
  yearsExperience: string | null;
  currentRole: string | null;
  coverLetter: string | null;
  resumeUrl: string | null;
  status: string;
  createdAt: string;
}

interface ContactMessageItem {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

const CONTACT_MESSAGE_STATUSES = ["New", "Read", "Replied", "Archived"];

const JOB_DEPARTMENTS = [
  "Engineering",
  "Operations",
  "Drilling",
  "Trading",
  "Risk Management",
  "Research",
  "Logistics",
  "Finance",
  "Human Resources",
  "IT",
  "Management",
];

const JOB_TYPES = ["Full-Time", "Part-Time", "Contract", "Internship"];

const APPLICATION_STATUSES = ["New", "Reviewing", "Shortlisted", "Interview", "Offered", "Hired", "Rejected"];

const PROJECT_CATEGORIES = [
  "Drilling & Well Services",
  "Completion & Production",
  "Gas Solutions",
  "Logistics & Infrastructure",
  "Technical & Management",
];

const STATUS_OPTIONS = [
  "Completed",
  "Ongoing",
  "Awarded",
  "Phase 1 Completed",
  "Phase 1 & 2 Completed",
];

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "clientProjects" | "partners" | "articles" | "portalContent" | "portalUsers" | "jobs" | "generalApps" | "messages">("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [mediaProject, setMediaProject] = useState<Project | null>(null);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    description: "",
    coverImage: "",
    featured: false,
    sortOrder: 0,
  });
  const [partners, setPartners] = useState<Partner[]>([]);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [partnerForm, setPartnerForm] = useState({ name: "", logo: "", sortOrder: 0 });
  const [articlesList, setArticlesList] = useState<ArticleItem[]>([]);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [showArticleForm, setShowArticleForm] = useState(false);
  const [scrapeUrl, setScrapeUrl] = useState("");
  const [scraping, setScraping] = useState(false);
  const [articleForm, setArticleForm] = useState({
    title: "", slug: "", date: "", type: "Press Release", summary: "", content: "", image: "", sourceUrl: "", sortOrder: 0,
  });
  const [clientProjectsList, setClientProjectsList] = useState<ClientProjectItem[]>([]);
  const [editingClientProject, setEditingClientProject] = useState<ClientProjectItem | null>(null);
  const [showClientProjectForm, setShowClientProjectForm] = useState(false);
  const [clientProjectForm, setClientProjectForm] = useState({
    client: "", title: "", slug: "", date: "", status: "Completed", category: "Drilling & Well Services",
    description: "", coverImage: "", sortOrder: 0,
  });
  const [portalUsers, setPortalUsers] = useState<PortalUserItem[]>([]);
  const [portalContentList, setPortalContentList] = useState<PortalContentItem[]>([]);
  const [editingPortalContent, setEditingPortalContent] = useState<PortalContentItem | null>(null);
  const [showPortalContentForm, setShowPortalContentForm] = useState(false);
  const [portalContentForm, setPortalContentForm] = useState({
    title: "", slug: "", category: "General", description: "", coverImage: "", content: "",
    accessLevel: "all", featured: false, sortOrder: 0,
  });
  const [jobsList, setJobsList] = useState<JobItem[]>([]);
  const [editingJob, setEditingJob] = useState<JobItem | null>(null);
  const [showJobForm, setShowJobForm] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: "", location: "", department: "Engineering", type: "Full-Time",
    description: "", requirements: "", active: true, sortOrder: 0,
  });
  const [applicationsList, setApplicationsList] = useState<ApplicationItem[]>([]);
  const [viewingJobApps, setViewingJobApps] = useState<JobItem | null>(null);
  const [viewingApplication, setViewingApplication] = useState<ApplicationItem | null>(null);
  const [generalApplicationsList, setGeneralApplicationsList] = useState<GeneralApplicationItem[]>([]);
  const [viewingGeneralApp, setViewingGeneralApp] = useState<GeneralApplicationItem | null>(null);
  const [contactMessages, setContactMessages] = useState<ContactMessageItem[]>([]);
  const [viewingMessage, setViewingMessage] = useState<ContactMessageItem | null>(null);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: "", new: "", confirm: "" });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("admin_auth");
    if (saved === "true") setAuthenticated(true);
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadProjects();
      loadPartners();
      loadArticles();
      loadClientProjects();
      loadPortalUsers();
      loadPortalContent();
      loadJobs();
      loadGeneralApplications();
      loadContactMessages();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setError("");
    try {
      await api.adminLogin(password);
      setAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      sessionStorage.setItem("admin_pw", password);
    } catch (err: any) {
      setError(err.message || "Invalid password");
    }
    setLoginLoading(false);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");
    if (passwordForm.new !== passwordForm.confirm) {
      setPasswordError("New passwords do not match");
      return;
    }
    if (passwordForm.new.length < 4) {
      setPasswordError("New password must be at least 4 characters");
      return;
    }
    try {
      await api.adminChangePassword(passwordForm.current, passwordForm.new);
      setPasswordSuccess("Password changed successfully!");
      sessionStorage.setItem("admin_pw", passwordForm.new);
      setPasswordForm({ current: "", new: "", confirm: "" });
      setTimeout(() => { setShowPasswordChange(false); setPasswordSuccess(""); }, 2000);
    } catch (err: any) {
      setPasswordError(err.message || "Failed to change password");
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    sessionStorage.removeItem("admin_auth");
  };

  const loadProjects = async () => {
    const data = await api.getProjects();
    setProjects(data);
  };

  const loadMedia = async (project: Project) => {
    setMediaProject(project);
    const data = await api.getProjectMedia(project.id);
    setMedia(data);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProject) {
      await api.updateProject(editingProject.id, form);
    } else {
      await api.createProject(form);
    }
    setShowForm(false);
    setEditingProject(null);
    setForm({ title: "", slug: "", category: "", description: "", coverImage: "", featured: false, sortOrder: 0 });
    loadProjects();
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setForm({
      title: project.title,
      slug: project.slug,
      category: project.category,
      description: project.description,
      coverImage: project.coverImage || "",
      featured: project.featured,
      sortOrder: project.sortOrder,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    await api.deleteProject(id);
    loadProjects();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "cover" | "media" | "clientCover") => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { uploadURL, objectPath } = await api.requestUploadUrl({
        name: file.name,
        size: file.size,
        type: file.type,
      });

      await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });

      const servingUrl = api.getStorageUrl(objectPath);

      if (type === "cover") {
        setForm((prev) => ({ ...prev, coverImage: servingUrl }));
      } else if (type === "clientCover") {
        setClientProjectForm((prev) => ({ ...prev, coverImage: servingUrl }));
      } else if (mediaProject) {
        const mediaType = file.type.startsWith("video/") ? "video" : "image";
        await api.addProjectMedia(mediaProject.id, {
          type: mediaType,
          url: servingUrl,
          caption: "",
          sortOrder: media.length,
        });
        loadMedia(mediaProject);
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed. Please try again.");
    }
    setUploading(false);
    e.target.value = "";
  };

  const handleDeleteMedia = async (mediaId: number) => {
    if (!confirm("Delete this media item?")) return;
    await api.deleteMedia(mediaId);
    if (mediaProject) loadMedia(mediaProject);
  };

  const handleAddMediaUrl = async (type: "image" | "video") => {
    const url = prompt(`Enter ${type} URL:`);
    if (!url || !mediaProject) return;
    await api.addProjectMedia(mediaProject.id, {
      type,
      url,
      caption: "",
      sortOrder: media.length,
    });
    loadMedia(mediaProject);
  };

  const loadPartners = async () => {
    const data = await api.getPartners();
    setPartners(data);
  };

  const handlePartnerSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPartner) {
      await api.updatePartner(editingPartner.id, partnerForm);
    } else {
      await api.createPartner(partnerForm);
    }
    setShowPartnerForm(false);
    setEditingPartner(null);
    setPartnerForm({ name: "", logo: "", sortOrder: 0 });
    loadPartners();
  };

  const handlePartnerEdit = (partner: Partner) => {
    setEditingPartner(partner);
    setPartnerForm({ name: partner.name, logo: partner.logo || "", sortOrder: partner.sortOrder });
    setShowPartnerForm(true);
  };

  const handlePartnerDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this partner?")) return;
    await api.deletePartner(id);
    loadPartners();
  };

  const handlePartnerLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { uploadURL, objectPath } = await api.requestUploadUrl({
        name: file.name,
        size: file.size,
        type: file.type,
      });
      await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });
      const servingUrl = api.getStorageUrl(objectPath);
      setPartnerForm((prev) => ({ ...prev, logo: servingUrl }));
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed. Please try again.");
    }
    setUploading(false);
    e.target.value = "";
  };

  const loadArticles = async () => {
    const data = await api.getArticles();
    setArticlesList(data);
  };

  const handleArticleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingArticle) {
      await api.updateArticle(editingArticle.id, articleForm);
    } else {
      await api.createArticle(articleForm);
    }
    setShowArticleForm(false);
    setEditingArticle(null);
    setArticleForm({ title: "", slug: "", date: "", type: "Press Release", summary: "", content: "", image: "", sourceUrl: "", sortOrder: 0 });
    loadArticles();
  };

  const handleArticleEdit = (article: ArticleItem) => {
    setEditingArticle(article);
    setArticleForm({
      title: article.title,
      slug: article.slug,
      date: article.date,
      type: article.type,
      summary: article.summary || "",
      content: article.content || "",
      image: article.image || "",
      sourceUrl: article.sourceUrl || "",
      sortOrder: article.sortOrder,
    });
    setShowArticleForm(true);
  };

  const handleArticleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this article?")) return;
    await api.deleteArticle(id);
    loadArticles();
  };

  const handleScrapeUrl = async () => {
    if (!scrapeUrl) return;
    setScraping(true);
    try {
      const data = await api.scrapeArticle(scrapeUrl);
      setArticleForm({
        title: data.title || "",
        slug: "",
        date: data.date || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "2-digit" }),
        type: "Press Release",
        summary: data.summary || "",
        content: data.content || "",
        image: data.image || "",
        sourceUrl: data.sourceUrl || scrapeUrl,
        sortOrder: 0,
      });
      setEditingArticle(null);
      setShowArticleForm(true);
      setScrapeUrl("");
    } catch (err: any) {
      alert(`Failed to import article: ${err.message}`);
    }
    setScraping(false);
  };

  const handleArticleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { uploadURL, objectPath } = await api.requestUploadUrl({
        name: file.name,
        size: file.size,
        type: file.type,
      });
      await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });
      const servingUrl = api.getStorageUrl(objectPath);
      setArticleForm((prev) => ({ ...prev, image: servingUrl }));
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed. Please try again.");
    }
    setUploading(false);
    e.target.value = "";
  };

  const loadClientProjects = async () => {
    const data = await api.getClientProjects();
    setClientProjectsList(data);
  };

  const handleClientProjectSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...clientProjectForm,
      description: clientProjectForm.description || null,
      coverImage: clientProjectForm.coverImage || null,
    };
    if (editingClientProject) {
      await api.updateClientProject(editingClientProject.id, payload);
    } else {
      await api.createClientProject(payload);
    }
    setShowClientProjectForm(false);
    setEditingClientProject(null);
    setClientProjectForm({ client: "", title: "", slug: "", date: "", status: "Completed", category: "Drilling & Well Services", description: "", coverImage: "", sortOrder: 0 });
    loadClientProjects();
  };

  const handleClientProjectEdit = (cp: ClientProjectItem) => {
    setEditingClientProject(cp);
    setClientProjectForm({
      client: cp.client,
      title: cp.title,
      slug: cp.slug,
      date: cp.date,
      status: cp.status,
      category: cp.category,
      description: cp.description || "",
      coverImage: cp.coverImage || "",
      sortOrder: cp.sortOrder,
    });
    setShowClientProjectForm(true);
  };

  const handleClientProjectDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this client project?")) return;
    await api.deleteClientProject(id);
    loadClientProjects();
  };

  const loadPortalUsers = async () => {
    try { const data = await api.getPortalUsers(); setPortalUsers(data); } catch {}
  };

  const loadPortalContent = async () => {
    try { const data = await api.getPortalContent(); setPortalContentList(data); } catch {}
  };

  const handleApproveUser = async (user: PortalUserItem) => {
    await api.updatePortalUser(user.id, { approved: !user.approved, role: user.role });
    loadPortalUsers();
  };

  const handleDeletePortalUser = async (id: number) => {
    if (!confirm("Delete this portal user?")) return;
    await api.deletePortalUser(id);
    loadPortalUsers();
  };

  const handlePortalContentSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...portalContentForm, coverImage: portalContentForm.coverImage || null, content: portalContentForm.content || null };
    if (editingPortalContent) {
      await api.updatePortalContent(editingPortalContent.id, payload);
    } else {
      await api.createPortalContent(payload);
    }
    setShowPortalContentForm(false);
    setEditingPortalContent(null);
    setPortalContentForm({ title: "", slug: "", category: "General", description: "", coverImage: "", content: "", accessLevel: "all", featured: false, sortOrder: 0 });
    loadPortalContent();
  };

  const handlePortalContentEdit = (item: PortalContentItem) => {
    setEditingPortalContent(item);
    setPortalContentForm({
      title: item.title, slug: item.slug, category: item.category, description: item.description,
      coverImage: item.coverImage || "", content: item.content || "", accessLevel: item.accessLevel,
      featured: item.featured, sortOrder: item.sortOrder,
    });
    setShowPortalContentForm(true);
  };

  const handlePortalContentDelete = async (id: number) => {
    if (!confirm("Delete this portal content?")) return;
    await api.deletePortalContent(id);
    loadPortalContent();
  };

  const handlePortalContentImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { uploadURL, objectPath } = await api.requestUploadUrl({ name: file.name, size: file.size, type: file.type });
      await fetch(uploadURL, { method: "PUT", body: file, headers: { "Content-Type": file.type } });
      const servingUrl = api.getStorageUrl(objectPath);
      setPortalContentForm((prev) => ({ ...prev, coverImage: servingUrl }));
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed.");
    }
    setUploading(false);
    e.target.value = "";
  };

  const loadJobs = async () => {
    try { const data = await api.getJobs(); setJobsList(data); } catch {}
  };

  const loadGeneralApplications = async () => {
    try { const data = await api.getGeneralApplications(); setGeneralApplicationsList(data); } catch {}
  };

  const loadContactMessages = async () => {
    try { const data = await api.getContactMessages(); setContactMessages(data); } catch {}
  };

  const handleUpdateMessageStatus = async (id: number, status: string) => {
    await api.updateContactMessage(id, { status });
    await loadContactMessages();
    if (viewingMessage && viewingMessage.id === id) {
      setViewingMessage({ ...viewingMessage, status });
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!confirm("Delete this message?")) return;
    await api.deleteContactMessage(id);
    setViewingMessage(null);
    await loadContactMessages();
  };

  const loadApplications = async (jobId?: number) => {
    try {
      const data = jobId ? await api.getJobApplications(jobId) : await api.getApplications();
      setApplicationsList(data);
    } catch {}
  };

  const handleJobSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...jobForm,
      description: jobForm.description || null,
      requirements: jobForm.requirements || null,
    };
    if (editingJob) {
      await api.updateJob(editingJob.id, payload);
    } else {
      await api.createJob(payload);
    }
    setShowJobForm(false);
    setEditingJob(null);
    setJobForm({ title: "", location: "", department: "Engineering", type: "Full-Time", description: "", requirements: "", active: true, sortOrder: 0 });
    loadJobs();
  };

  const handleJobEdit = (job: JobItem) => {
    setEditingJob(job);
    setJobForm({
      title: job.title, location: job.location, department: job.department, type: job.type,
      description: job.description || "", requirements: job.requirements || "",
      active: job.active, sortOrder: job.sortOrder,
    });
    setShowJobForm(true);
  };

  const handleJobDelete = async (id: number) => {
    if (!confirm("Delete this job posting and all its applications?")) return;
    await api.deleteJob(id);
    loadJobs();
  };

  const handleViewApplications = async (job: JobItem) => {
    setViewingJobApps(job);
    await loadApplications(job.id);
  };

  const handleUpdateApplicationStatus = async (appId: number, status: string) => {
    await api.updateApplication(appId, { status });
    if (viewingJobApps) await loadApplications(viewingJobApps.id);
  };

  const handleDeleteApplication = async (id: number) => {
    if (!confirm("Delete this application?")) return;
    await api.deleteApplication(id);
    if (viewingJobApps) await loadApplications(viewingJobApps.id);
  };

  const handleUpdateGeneralAppStatus = async (id: number, status: string) => {
    await api.updateGeneralApplication(id, { status });
    await loadGeneralApplications();
  };

  const handleDeleteGeneralApp = async (id: number) => {
    if (!confirm("Delete this general application?")) return;
    await api.deleteGeneralApplication(id);
    setViewingGeneralApp(null);
    await loadGeneralApplications();
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 shadow-lg max-w-md w-full">
          <div className="flex items-center gap-3 mb-8">
            <LayoutDashboard className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-display font-bold text-primary">Admin Login</h1>
              <p className="text-sm text-muted-foreground">CAGL Global Website</p>
            </div>
          </div>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full border border-gray-300 px-4 py-3 mb-4 focus:outline-none focus:border-primary"
            />
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button type="submit" disabled={loginLoading} className="w-full bg-primary text-white py-3 font-bold hover:bg-accent transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {loginLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Logging in...</> : "Login"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (mediaProject) {
    return (
      <div className="min-h-screen bg-gray-100">
        <header className="bg-primary text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setMediaProject(null)} className="flex items-center gap-2 text-white/80 hover:text-white">
              <ArrowLeft className="w-5 h-5" /> Back
            </button>
            <h1 className="text-xl font-display font-bold">Media Gallery: {mediaProject.title}</h1>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-6">
          <div className="bg-white p-6 shadow-sm mb-6">
            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5" /> Add Media
            </h2>
            <div className="flex flex-wrap gap-4">
              <label className="cursor-pointer bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2">
                <Image className="w-4 h-4" /> Upload Image
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "media")} disabled={uploading} />
              </label>
              <label className="cursor-pointer bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2">
                <Video className="w-4 h-4" /> Upload Video
                <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileUpload(e, "media")} disabled={uploading} />
              </label>
              <button onClick={() => handleAddMediaUrl("image")} className="border-2 border-primary text-primary px-6 py-3 font-bold text-sm hover:bg-primary hover:text-white transition-colors">
                Add Image URL
              </button>
              <button onClick={() => handleAddMediaUrl("video")} className="border-2 border-primary text-primary px-6 py-3 font-bold text-sm hover:bg-primary hover:text-white transition-colors">
                Add Video URL
              </button>
            </div>
            {uploading && <p className="mt-3 text-sm text-accent font-medium">Uploading...</p>}
          </div>

          {media.length === 0 ? (
            <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
              No media yet. Upload images or videos above.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {media.map((item) => (
                <div key={item.id} className="bg-white shadow-sm overflow-hidden group relative">
                  {item.type === "image" ? (
                    <img src={item.url} alt={item.caption || ""} className="w-full h-48 object-cover" />
                  ) : (
                    <video src={item.url} className="w-full h-48 object-cover" controls />
                  )}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleDeleteMedia(item.id)}
                      className="bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3">
                    <span className={`text-xs font-bold uppercase px-2 py-1 ${item.type === "video" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>
                      {item.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-primary text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="w-6 h-6" />
          <h1 className="text-xl font-display font-bold">CAGL Admin Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => { setShowPasswordChange(true); setPasswordError(""); setPasswordSuccess(""); setPasswordForm({ current: "", new: "", confirm: "" }); }} className="text-white/80 hover:text-white text-sm flex items-center gap-1">
            <KeyRound className="w-4 h-4" /> Change Password
          </button>
          <Link href="/" className="text-white/80 hover:text-white text-sm flex items-center gap-1">
            <Eye className="w-4 h-4" /> View Site
          </Link>
          <button onClick={handleLogout} className="text-white/80 hover:text-white text-sm flex items-center gap-1">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </header>

      {showPasswordChange && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-display font-bold text-primary flex items-center gap-2">
                <KeyRound className="w-5 h-5" /> Change Admin Password
              </h2>
              <button onClick={() => setShowPasswordChange(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Current Password</label>
                <input
                  type="password"
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">New Password</label>
                <input
                  type="password"
                  value={passwordForm.new}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirm}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary rounded"
                  required
                />
              </div>
              {passwordError && <p className="text-red-500 text-sm">{passwordError}</p>}
              {passwordSuccess && <p className="text-green-600 text-sm font-semibold">{passwordSuccess}</p>}
              <div className="flex gap-3">
                <button type="submit" className="bg-primary text-white px-6 py-3 font-bold hover:bg-accent transition-colors rounded">
                  Update Password
                </button>
                <button type="button" onClick={() => setShowPasswordChange(false)} className="border border-gray-300 px-6 py-3 text-gray-600 hover:bg-gray-50 rounded">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto p-6">
        <div className="flex gap-4 mb-6 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setActiveTab("projects")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "projects" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <FolderOpen className="w-5 h-5" /> Featured Projects
          </button>
          <button
            onClick={() => setActiveTab("clientProjects")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "clientProjects" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Briefcase className="w-5 h-5" /> Client Projects
          </button>
          <button
            onClick={() => setActiveTab("partners")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "partners" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Handshake className="w-5 h-5" /> Industry Partners
          </button>
          <button
            onClick={() => setActiveTab("articles")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "articles" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Newspaper className="w-5 h-5" /> News & Articles
          </button>
          <button
            onClick={() => setActiveTab("portalContent")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "portalContent" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Shield className="w-5 h-5" /> Portal Content
          </button>
          <button
            onClick={() => setActiveTab("portalUsers")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "portalUsers" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Users className="w-5 h-5" /> Portal Users
            {portalUsers.filter(u => !u.approved).length > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{portalUsers.filter(u => !u.approved).length}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("jobs")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "jobs" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <ClipboardList className="w-5 h-5" /> Job Openings
          </button>
          <button
            onClick={() => setActiveTab("generalApps")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "generalApps" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Send className="w-5 h-5" /> General Apps
            {generalApplicationsList.filter(a => a.status === "New").length > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{generalApplicationsList.filter(a => a.status === "New").length}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`pb-3 px-2 font-bold text-sm flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === "messages" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <MessageSquare className="w-5 h-5" /> Messages
            {contactMessages.filter(m => m.status === "New").length > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{contactMessages.filter(m => m.status === "New").length}</span>
            )}
          </button>
        </div>

        {activeTab === "partners" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <Handshake className="w-6 h-6" /> Trusted Industry Leaders
              </h2>
              <button
                onClick={() => {
                  setEditingPartner(null);
                  setPartnerForm({ name: "", logo: "", sortOrder: 0 });
                  setShowPartnerForm(true);
                }}
                className="bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> New Partner
              </button>
            </div>

            {showPartnerForm && (
              <div className="bg-white p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-primary">{editingPartner ? "Edit Partner" : "New Partner"}</h3>
                  <button onClick={() => { setShowPartnerForm(false); setEditingPartner(null); }} className="text-muted-foreground hover:text-primary">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handlePartnerSave} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Company Name</label>
                      <input
                        type="text"
                        value={partnerForm.name}
                        onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Sort Order</label>
                      <input
                        type="number"
                        value={partnerForm.sortOrder}
                        onChange={(e) => setPartnerForm({ ...partnerForm, sortOrder: parseInt(e.target.value) || 0 })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Company Logo</label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={partnerForm.logo}
                        onChange={(e) => setPartnerForm({ ...partnerForm, logo: e.target.value })}
                        placeholder="URL or upload"
                        className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                      <label className="cursor-pointer bg-gray-200 text-gray-700 px-4 py-2 text-sm font-bold hover:bg-gray-300 transition-colors">
                        Upload
                        <input type="file" accept="image/*" className="hidden" onChange={handlePartnerLogoUpload} disabled={uploading} />
                      </label>
                    </div>
                    {partnerForm.logo && (
                      <img src={partnerForm.logo} alt="Logo preview" className="mt-3 h-16 object-contain rounded bg-gray-50 p-2 border" />
                    )}
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors">
                      {editingPartner ? "Update" : "Add"} Partner
                    </button>
                    <button type="button" onClick={() => { setShowPartnerForm(false); setEditingPartner(null); }} className="border border-gray-300 px-6 py-3 text-gray-600 hover:bg-gray-50">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {partners.length === 0 ? (
              <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
                No partners yet. Add your first industry partner above.
              </div>
            ) : (
              <div className="space-y-3">
                {partners.map((partner) => (
                  <div key={partner.id} className="bg-white shadow-sm p-4 flex items-center gap-4">
                    {partner.logo ? (
                      <img src={partner.logo} alt={partner.name} className="w-16 h-12 object-contain rounded bg-gray-50 p-1 border shrink-0" />
                    ) : (
                      <div className="w-16 h-12 bg-gray-100 flex items-center justify-center shrink-0 rounded border">
                        <Handshake className="w-5 h-5 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-primary">{partner.name}</h3>
                      <p className="text-xs text-muted-foreground">Order: {partner.sortOrder}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => handlePartnerEdit(partner)} className="p-2 text-gray-600 hover:bg-gray-50 rounded" title="Edit">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button onClick={() => handlePartnerDelete(partner.id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "articles" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <Newspaper className="w-6 h-6" /> News & Articles
              </h2>
              <button
                onClick={() => {
                  setEditingArticle(null);
                  setArticleForm({ title: "", slug: "", date: "", type: "Press Release", summary: "", content: "", image: "", sourceUrl: "", sortOrder: 0 });
                  setShowArticleForm(true);
                }}
                className="bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> New Article
              </button>
            </div>

            <div className="bg-white p-6 shadow-sm mb-6">
              <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
                <Globe className="w-5 h-5" /> Import Article from URL
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Paste a link to an article and we'll automatically pull in the title, summary, image, and content.
              </p>
              <div className="flex gap-3">
                <input
                  type="url"
                  value={scrapeUrl}
                  onChange={(e) => setScrapeUrl(e.target.value)}
                  placeholder="https://example.com/article..."
                  className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                  onKeyDown={(e) => e.key === "Enter" && handleScrapeUrl()}
                />
                <button
                  onClick={handleScrapeUrl}
                  disabled={scraping || !scrapeUrl}
                  className="bg-accent text-white px-6 py-2 font-bold text-sm hover:bg-primary transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {scraping ? <><Loader2 className="w-4 h-4 animate-spin" /> Importing...</> : <><Globe className="w-4 h-4" /> Import</>}
                </button>
              </div>
            </div>

            {showArticleForm && (
              <div className="bg-white p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-primary">{editingArticle ? "Edit Article" : "New Article"}</h3>
                  <button onClick={() => { setShowArticleForm(false); setEditingArticle(null); }} className="text-muted-foreground hover:text-primary">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleArticleSave} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={articleForm.title}
                        onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Slug</label>
                      <input
                        type="text"
                        value={articleForm.slug}
                        onChange={(e) => setArticleForm({ ...articleForm, slug: e.target.value })}
                        placeholder="auto-generated from title"
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Date</label>
                      <input
                        type="text"
                        value={articleForm.date}
                        onChange={(e) => setArticleForm({ ...articleForm, date: e.target.value })}
                        placeholder="March 15, 2026"
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Type</label>
                      <select
                        value={articleForm.type}
                        onChange={(e) => setArticleForm({ ...articleForm, type: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      >
                        <option value="Press Release">Press Release</option>
                        <option value="Financial">Financial</option>
                        <option value="Partnership">Partnership</option>
                        <option value="ESG">ESG</option>
                        <option value="Operations">Operations</option>
                        <option value="Industry News">Industry News</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Summary</label>
                    <textarea
                      value={articleForm.summary}
                      onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
                      rows={2}
                      className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      placeholder="Brief description shown in listing..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Content (HTML)</label>
                    <textarea
                      value={articleForm.content}
                      onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                      rows={10}
                      className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary font-mono text-sm"
                      placeholder="Article content in HTML..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Cover Image</label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={articleForm.image}
                        onChange={(e) => setArticleForm({ ...articleForm, image: e.target.value })}
                        placeholder="URL or upload"
                        className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                      <label className="cursor-pointer bg-gray-200 text-gray-700 px-4 py-2 text-sm font-bold hover:bg-gray-300 transition-colors">
                        Upload
                        <input type="file" accept="image/*" className="hidden" onChange={handleArticleImageUpload} disabled={uploading} />
                      </label>
                    </div>
                    {articleForm.image && (
                      <img src={articleForm.image} alt="Cover preview" className="mt-3 h-32 object-cover rounded" />
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Source URL</label>
                    <input
                      type="url"
                      value={articleForm.sourceUrl}
                      onChange={(e) => setArticleForm({ ...articleForm, sourceUrl: e.target.value })}
                      placeholder="Original article URL (optional)"
                      className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors">
                      {editingArticle ? "Update" : "Publish"} Article
                    </button>
                    <button type="button" onClick={() => { setShowArticleForm(false); setEditingArticle(null); }} className="border border-gray-300 px-6 py-3 text-gray-600 hover:bg-gray-50">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {articlesList.length === 0 ? (
              <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
                No articles yet. Import from a URL or create manually above.
              </div>
            ) : (
              <div className="space-y-3">
                {articlesList.map((article) => (
                  <div key={article.id} className="bg-white shadow-sm p-4 flex items-center gap-4">
                    {article.image ? (
                      <img src={article.image} alt={article.title} className="w-20 h-14 object-cover rounded shrink-0" />
                    ) : (
                      <div className="w-20 h-14 bg-gray-200 flex items-center justify-center shrink-0 rounded">
                        <Newspaper className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-primary truncate">{article.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{article.date}</span>
                        <span className="text-xs bg-secondary px-2 py-0.5 rounded">{article.type}</span>
                        {article.sourceUrl && <span className="text-xs text-blue-500">imported</span>}
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => handleArticleEdit(article)} className="p-2 text-gray-600 hover:bg-gray-50 rounded" title="Edit">
                        <Edit className="w-5 h-5" />
                      </button>
                      <Link href={`/newsroom/${article.slug}`} className="p-2 text-green-600 hover:bg-green-50 rounded" title="View">
                        <Eye className="w-5 h-5" />
                      </Link>
                      <button onClick={() => handleArticleDelete(article.id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "projects" && (
        <>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
            <FolderOpen className="w-6 h-6" /> Featured Projects
          </h2>
          <button
            onClick={() => {
              setEditingProject(null);
              setForm({ title: "", slug: "", category: "", description: "", coverImage: "", featured: false, sortOrder: 0 });
              setShowForm(true);
            }}
            className="bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> New Project
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 shadow-sm mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-primary">{editingProject ? "Edit Project" : "New Project"}</h3>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Slug</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="auto-generated from title"
                    className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                    required
                  >
                    <option value="">Select category</option>
                    {PROJECT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Sort Order</label>
                  <input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) => setForm({ ...form, sortOrder: parseInt(e.target.value) || 0 })}
                    className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={5}
                  className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Cover Image</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                    placeholder="URL or upload"
                    className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                  />
                  <label className="cursor-pointer bg-gray-200 text-gray-700 px-4 py-2 text-sm font-bold hover:bg-gray-300 transition-colors">
                    Upload
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "cover")} disabled={uploading} />
                  </label>
                </div>
                {form.coverImage && (
                  <img src={form.coverImage} alt="Cover preview" className="mt-3 h-32 object-cover rounded" />
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                <label htmlFor="featured" className="text-sm font-bold text-gray-700">Featured project</label>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors">
                  {editingProject ? "Update" : "Create"} Project
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="border border-gray-300 px-6 py-3 text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {projects.length === 0 ? (
          <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
            No projects yet. Create your first project above.
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="bg-white shadow-sm p-4 flex items-center gap-4">
                {project.coverImage ? (
                  <img src={project.coverImage} alt={project.title} className="w-20 h-14 object-cover rounded shrink-0" />
                ) : (
                  <div className="w-20 h-14 bg-gray-200 flex items-center justify-center shrink-0 rounded">
                    <Image className="w-6 h-6 text-gray-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-primary truncate">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.category}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => loadMedia(project)} className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="Manage gallery">
                    <Image className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleEdit(project)} className="p-2 text-gray-600 hover:bg-gray-50 rounded" title="Edit">
                    <Edit className="w-5 h-5" />
                  </button>
                  <Link href={`/projects/${project.slug}`} className="p-2 text-green-600 hover:bg-green-50 rounded" title="View">
                    <Eye className="w-5 h-5" />
                  </Link>
                  <button onClick={() => handleDelete(project.id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        </>
        )}

        {activeTab === "clientProjects" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <Briefcase className="w-6 h-6" /> Client Projects
              </h2>
              <button
                onClick={() => {
                  setEditingClientProject(null);
                  setClientProjectForm({ client: "", title: "", slug: "", date: "", status: "Completed", category: "Drilling & Well Services", description: "", coverImage: "", sortOrder: 0 });
                  setShowClientProjectForm(true);
                }}
                className="bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> New Client Project
              </button>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded mb-6">
              <p className="text-sm text-yellow-800">
                <strong>Tip:</strong> Add a cover image and description to any client project to make it display as a full card with "Read More" on the projects page, just like the featured projects.
              </p>
            </div>

            {showClientProjectForm && (
              <div className="bg-white p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-primary">{editingClientProject ? "Edit Client Project" : "New Client Project"}</h3>
                  <button onClick={() => { setShowClientProjectForm(false); setEditingClientProject(null); }} className="text-muted-foreground hover:text-primary">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleClientProjectSave} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Client Name</label>
                      <input
                        type="text"
                        value={clientProjectForm.client}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, client: e.target.value })}
                        placeholder="e.g., NPDC/OML 34 AMT"
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Project Title</label>
                      <input
                        type="text"
                        value={clientProjectForm.title}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, title: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Slug</label>
                      <input
                        type="text"
                        value={clientProjectForm.slug}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, slug: e.target.value })}
                        placeholder="auto-generated from client + title"
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Date</label>
                      <input
                        type="text"
                        value={clientProjectForm.date}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, date: e.target.value })}
                        placeholder="e.g., May 2018"
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Status</label>
                      <select
                        value={clientProjectForm.status}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, status: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                      <select
                        value={clientProjectForm.category}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, category: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      >
                        {PROJECT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Sort Order</label>
                      <input
                        type="number"
                        value={clientProjectForm.sortOrder}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, sortOrder: parseInt(e.target.value) || 0 })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Description <span className="font-normal text-gray-500">(optional - adds "Read More" card display)</span></label>
                    <textarea
                      value={clientProjectForm.description}
                      onChange={(e) => setClientProjectForm({ ...clientProjectForm, description: e.target.value })}
                      rows={4}
                      className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      placeholder="Add a description to display this project as a full card with image..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Cover Image <span className="font-normal text-gray-500">(optional - adds image card display)</span></label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={clientProjectForm.coverImage}
                        onChange={(e) => setClientProjectForm({ ...clientProjectForm, coverImage: e.target.value })}
                        placeholder="URL or upload"
                        className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                      <label className="cursor-pointer bg-gray-200 text-gray-700 px-4 py-2 text-sm font-bold hover:bg-gray-300 transition-colors">
                        Upload
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "clientCover")} disabled={uploading} />
                      </label>
                    </div>
                    {clientProjectForm.coverImage && (
                      <img src={clientProjectForm.coverImage} alt="Cover preview" className="mt-3 h-32 object-cover rounded" />
                    )}
                  </div>
                  {uploading && <p className="text-sm text-accent font-medium">Uploading...</p>}
                  <div className="flex gap-3">
                    <button type="submit" className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors">
                      {editingClientProject ? "Update" : "Create"} Client Project
                    </button>
                    <button type="button" onClick={() => { setShowClientProjectForm(false); setEditingClientProject(null); }} className="border border-gray-300 px-6 py-3 text-gray-600 hover:bg-gray-50">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {clientProjectsList.length === 0 ? (
              <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
                No client projects yet. Create your first client project above.
              </div>
            ) : (
              <div className="space-y-3">
                {clientProjectsList.map((cp) => (
                  <div key={cp.id} className="bg-white shadow-sm p-4 flex items-center gap-4">
                    {cp.coverImage ? (
                      <img src={cp.coverImage} alt={cp.title} className="w-20 h-14 object-cover rounded shrink-0" />
                    ) : (
                      <div className="w-20 h-14 bg-gray-200 flex items-center justify-center shrink-0 rounded">
                        <Briefcase className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-primary truncate">{cp.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="font-semibold text-gray-700">{cp.client}</span>
                        <span>{cp.date}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          cp.status === "Completed" ? "bg-green-100 text-green-700" :
                          cp.status === "Ongoing" ? "bg-orange-100 text-orange-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>{cp.status}</span>
                        <span className="text-xs bg-secondary px-2 py-0.5 rounded">{cp.category}</span>
                        {cp.coverImage && cp.description && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Card View</span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => handleClientProjectEdit(cp)} className="p-2 text-gray-600 hover:bg-gray-50 rounded" title="Edit">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button onClick={() => handleClientProjectDelete(cp.id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "portalContent" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <Shield className="w-6 h-6" /> Portal Content
              </h2>
              <button
                onClick={() => {
                  setEditingPortalContent(null);
                  setPortalContentForm({ title: "", slug: "", category: "General", description: "", coverImage: "", content: "", accessLevel: "all", featured: false, sortOrder: 0 });
                  setShowPortalContentForm(true);
                }}
                className="bg-primary text-white px-6 py-3 font-bold text-sm hover:bg-accent transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> New Content
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded mb-6">
              <p className="text-sm text-blue-800">
                <strong>Portal Content</strong> is only visible to approved portal users. Set the <strong>Access Level</strong> to control which user type (Investor, Vendor, VIP, or All) can view each item.
              </p>
            </div>

            {showPortalContentForm && (
              <div className="bg-white p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-primary">{editingPortalContent ? "Edit Content" : "New Portal Content"}</h3>
                  <button onClick={() => { setShowPortalContentForm(false); setEditingPortalContent(null); }} className="text-muted-foreground hover:text-primary">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handlePortalContentSave} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={portalContentForm.title}
                        onChange={(e) => setPortalContentForm({ ...portalContentForm, title: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Slug</label>
                      <input
                        type="text"
                        value={portalContentForm.slug}
                        onChange={(e) => setPortalContentForm({ ...portalContentForm, slug: e.target.value })}
                        placeholder="auto-generated from title"
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                      <select
                        value={portalContentForm.category}
                        onChange={(e) => setPortalContentForm({ ...portalContentForm, category: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      >
                        <option value="General">General</option>
                        <option value="Financial Reports">Financial Reports</option>
                        <option value="Project Updates">Project Updates</option>
                        <option value="Technical Reports">Technical Reports</option>
                        <option value="Procurement">Procurement</option>
                        <option value="Strategic Insights">Strategic Insights</option>
                        <option value="Quarterly Reviews">Quarterly Reviews</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Access Level</label>
                      <select
                        value={portalContentForm.accessLevel}
                        onChange={(e) => setPortalContentForm({ ...portalContentForm, accessLevel: e.target.value })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      >
                        <option value="all">All Portal Users</option>
                        <option value="investor">Investors Only</option>
                        <option value="vendor">Vendors Only</option>
                        <option value="vip">VIP Clients Only</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Sort Order</label>
                      <input
                        type="number"
                        value={portalContentForm.sortOrder}
                        onChange={(e) => setPortalContentForm({ ...portalContentForm, sortOrder: parseInt(e.target.value) || 0 })}
                        className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                    <textarea
                      value={portalContentForm.description}
                      onChange={(e) => setPortalContentForm({ ...portalContentForm, description: e.target.value })}
                      rows={3}
                      className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Full Content <span className="font-normal text-gray-500">(optional - shown on detail view)</span></label>
                    <textarea
                      value={portalContentForm.content}
                      onChange={(e) => setPortalContentForm({ ...portalContentForm, content: e.target.value })}
                      rows={6}
                      className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      placeholder="Detailed content that portal users will see when they click..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Cover Image</label>
                    <div className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={portalContentForm.coverImage}
                        onChange={(e) => setPortalContentForm({ ...portalContentForm, coverImage: e.target.value })}
                        placeholder="URL or upload"
                        className="flex-1 border border-gray-300 px-4 py-2 focus:outline-none focus:border-primary"
                      />
                      <label className="cursor-pointer bg-gray-200 text-gray-700 px-4 py-2 text-sm font-bold hover:bg-gray-300 transition-colors">
                        Upload
                        <input type="file" accept="image/*" className="hidden" onChange={handlePortalContentImageUpload} disabled={uploading} />
                      </label>
                    </div>
                    {portalContentForm.coverImage && (
                      <img src={portalContentForm.coverImage} alt="Cover preview" className="mt-3 h-32 object-cover rounded" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="portalFeatured"
                      checked={portalContentForm.featured}
                      onChange={(e) => setPortalContentForm({ ...portalContentForm, featured: e.target.checked })}
                    />
                    <label htmlFor="portalFeatured" className="text-sm font-bold text-gray-700">Featured (highlighted in dashboard)</label>
                  </div>
                  {uploading && <p className="text-sm text-accent font-medium">Uploading...</p>}
                  <div className="flex gap-3">
                    <button type="submit" className="bg-primary text-white px-8 py-3 font-bold hover:bg-accent transition-colors">
                      {editingPortalContent ? "Update" : "Create"} Content
                    </button>
                    <button type="button" onClick={() => { setShowPortalContentForm(false); setEditingPortalContent(null); }} className="border border-gray-300 px-6 py-3 text-gray-600 hover:bg-gray-50">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {portalContentList.length === 0 ? (
              <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
                No portal content yet. Create your first item above.
              </div>
            ) : (
              <div className="space-y-3">
                {portalContentList.map((item) => (
                  <div key={item.id} className="bg-white shadow-sm p-4 flex items-center gap-4">
                    {item.coverImage ? (
                      <img src={item.coverImage} alt={item.title} className="w-20 h-14 object-cover rounded shrink-0" />
                    ) : (
                      <div className="w-20 h-14 bg-gray-200 flex items-center justify-center shrink-0 rounded">
                        <Shield className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-primary truncate">{item.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                        <span className="text-xs bg-secondary px-2 py-0.5 rounded">{item.category}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          item.accessLevel === "all" ? "bg-green-100 text-green-700" :
                          item.accessLevel === "investor" ? "bg-blue-100 text-blue-700" :
                          item.accessLevel === "vendor" ? "bg-purple-100 text-purple-700" :
                          "bg-amber-100 text-amber-700"
                        }`}>
                          {item.accessLevel === "all" ? "All Users" : item.accessLevel === "investor" ? "Investors" : item.accessLevel === "vendor" ? "Vendors" : "VIP"}
                        </span>
                        {item.featured && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-semibold">Featured</span>}
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => handlePortalContentEdit(item)} className="p-2 text-gray-600 hover:bg-gray-50 rounded" title="Edit">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button onClick={() => handlePortalContentDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "portalUsers" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <Users className="w-6 h-6" /> Portal Users
              </h2>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded mb-6">
              <p className="text-sm text-yellow-800">
                <strong>Approval Required:</strong> New users who register for the portal must be approved here before they can access content. Toggle the approval status to grant or revoke access.
              </p>
            </div>

            {portalUsers.length === 0 ? (
              <div className="bg-white p-12 shadow-sm text-center text-muted-foreground">
                No portal users yet. Users will appear here when they register at the portal login page.
              </div>
            ) : (
              <div className="space-y-3">
                {portalUsers.map((user) => (
                  <div key={user.id} className="bg-white shadow-sm p-4 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${user.approved ? "bg-green-100" : "bg-red-100"}`}>
                      {user.role === "vip" ? <Crown className="w-6 h-6 text-amber-600" /> : <Users className="w-6 h-6 text-gray-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-primary">{user.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                        <span>{user.email}</span>
                        {user.company && <span className="font-semibold text-gray-700">{user.company}</span>}
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          user.role === "investor" ? "bg-blue-100 text-blue-700" :
                          user.role === "vendor" ? "bg-purple-100 text-purple-700" :
                          "bg-amber-100 text-amber-700"
                        }`}>
                          {user.role === "investor" ? "Investor" : user.role === "vendor" ? "Vendor" : "VIP Client"}
                        </span>
                        <span className="text-xs text-gray-500">
                          Joined {new Date(user.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0 items-center">
                      <button
                        onClick={() => handleApproveUser(user)}
                        className={`flex items-center gap-1 px-4 py-2 rounded text-sm font-bold transition-colors ${
                          user.approved
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        {user.approved ? <><CheckCircle className="w-4 h-4" /> Approved</> : <><XCircle className="w-4 h-4" /> Pending</>}
                      </button>
                      <button onClick={() => handleDeletePortalUser(user.id)} className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete user">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "jobs" && !viewingJobApps && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <ClipboardList className="w-6 h-6" /> Job Openings
              </h2>
              <button
                onClick={() => { setEditingJob(null); setJobForm({ title: "", location: "", department: "Engineering", type: "Full-Time", description: "", requirements: "", active: true, sortOrder: 0 }); setShowJobForm(true); }}
                className="bg-primary text-white px-4 py-2 font-bold flex items-center gap-2 hover:bg-accent transition-colors text-sm"
              >
                <Plus className="w-5 h-5" /> New Job Posting
              </button>
            </div>

            {showJobForm && (
              <div className="bg-gray-50 border border-border p-6 mb-6">
                <h3 className="font-bold text-primary mb-4">{editingJob ? "Edit Job Posting" : "Create Job Posting"}</h3>
                <form onSubmit={handleJobSave} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Job Title *</label>
                      <input value={jobForm.title} onChange={e => setJobForm(f => ({ ...f, title: e.target.value }))} required className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary" placeholder="e.g. Senior Drilling Engineer" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Location *</label>
                      <input value={jobForm.location} onChange={e => setJobForm(f => ({ ...f, location: e.target.value }))} required className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary" placeholder="e.g. Lagos, Nigeria" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Department *</label>
                      <select value={jobForm.department} onChange={e => setJobForm(f => ({ ...f, department: e.target.value }))} className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary">
                        {JOB_DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Job Type</label>
                      <select value={jobForm.type} onChange={e => setJobForm(f => ({ ...f, type: e.target.value }))} className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary">
                        {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Job Description</label>
                    <textarea value={jobForm.description} onChange={e => setJobForm(f => ({ ...f, description: e.target.value }))} rows={4} className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary resize-none" placeholder="Describe the role, responsibilities..." />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Requirements</label>
                    <textarea value={jobForm.requirements} onChange={e => setJobForm(f => ({ ...f, requirements: e.target.value }))} rows={4} className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary resize-none" placeholder="List qualifications, skills, experience..." />
                  </div>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={jobForm.active} onChange={e => setJobForm(f => ({ ...f, active: e.target.checked }))} className="w-4 h-4" />
                      <span className="text-sm font-semibold text-gray-700">Active (visible on careers page)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <label className="text-sm font-semibold text-gray-700">Sort Order</label>
                      <input type="number" value={jobForm.sortOrder} onChange={e => setJobForm(f => ({ ...f, sortOrder: Number(e.target.value) }))} className="w-20 border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="bg-primary text-white px-6 py-2 font-bold hover:bg-accent transition-colors text-sm">
                      {editingJob ? "Update" : "Create"} Job
                    </button>
                    <button type="button" onClick={() => { setShowJobForm(false); setEditingJob(null); }} className="border border-gray-300 px-6 py-2 font-bold text-gray-600 hover:bg-gray-50 transition-colors text-sm">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {jobsList.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No job postings yet. Create your first one above.</p>
            ) : (
              <div className="space-y-3">
                {jobsList.map((job) => (
                  <div key={job.id} className={`flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border ${job.active ? "border-border" : "border-red-200 bg-red-50/30"}`}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-primary">{job.title}</h4>
                        {!job.active && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-semibold">Inactive</span>}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                        <span>•</span>
                        <span>{job.department}</span>
                        <span>•</span>
                        <span>{job.type}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3 md:mt-0 shrink-0">
                      <button onClick={() => handleViewApplications(job)} className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-sm rounded transition-colors">
                        <FileText className="w-4 h-4" /> Applications
                      </button>
                      <button onClick={() => handleJobEdit(job)} className="p-2 text-gray-500 hover:bg-gray-100 rounded"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleJobDelete(job.id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "jobs" && viewingJobApps && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => { setViewingJobApps(null); setViewingApplication(null); }} className="text-gray-500 hover:text-primary">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-xl font-display font-bold text-primary">Applications: {viewingJobApps.title}</h2>
                <p className="text-sm text-muted-foreground">{viewingJobApps.location} • {viewingJobApps.department}</p>
              </div>
            </div>

            {viewingApplication ? (
              <div className="bg-white border border-border p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-primary">{viewingApplication.fullName}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {viewingApplication.email}</span>
                      {viewingApplication.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {viewingApplication.phone}</span>}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Applied: {new Date(viewingApplication.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => setViewingApplication(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                    <select
                      value={viewingApplication.status}
                      onChange={e => { handleUpdateApplicationStatus(viewingApplication.id, e.target.value); setViewingApplication({ ...viewingApplication, status: e.target.value }); }}
                      className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary"
                    >
                      {APPLICATION_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  {viewingApplication.resumeUrl && (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Resume</label>
                      <a
                        href={viewingApplication.resumeUrl.startsWith("/api") ? viewingApplication.resumeUrl : `/api/storage${viewingApplication.resumeUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 font-semibold text-sm hover:bg-accent transition-colors"
                      >
                        <FileText className="w-4 h-4" /> View Resume (PDF)
                      </a>
                    </div>
                  )}
                </div>

                {viewingApplication.coverLetter && (
                  <div className="mt-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Letter</label>
                    <div className="bg-gray-50 border border-gray-200 p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{viewingApplication.coverLetter}</div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {applicationsList.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No applications received for this position yet.</p>
                ) : (
                  <div className="space-y-3">
                    {applicationsList.map((app) => (
                      <div key={app.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-border hover:shadow-sm transition-shadow">
                        <div className="flex-1 cursor-pointer" onClick={() => setViewingApplication(app)}>
                          <h4 className="font-bold text-primary">{app.fullName}</h4>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-1">
                            <span>{app.email}</span>
                            <span>•</span>
                            <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mt-3 md:mt-0 shrink-0">
                          <span className={`text-xs font-bold px-3 py-1 rounded ${
                            app.status === "New" ? "bg-blue-100 text-blue-700" :
                            app.status === "Reviewing" ? "bg-yellow-100 text-yellow-700" :
                            app.status === "Shortlisted" ? "bg-green-100 text-green-700" :
                            app.status === "Interview" ? "bg-purple-100 text-purple-700" :
                            app.status === "Offered" ? "bg-emerald-100 text-emerald-700" :
                            app.status === "Hired" ? "bg-green-200 text-green-800" :
                            app.status === "Rejected" ? "bg-red-100 text-red-700" :
                            "bg-gray-100 text-gray-700"
                          }`}>{app.status}</span>
                          {app.resumeUrl && <FileText className="w-4 h-4 text-primary" title="Has resume" />}
                          <button onClick={() => setViewingApplication(app)} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded"><Eye className="w-4 h-4" /></button>
                          <button onClick={() => handleDeleteApplication(app.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {activeTab === "generalApps" && !viewingGeneralApp && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-display font-bold text-primary flex items-center gap-2">
                <Send className="w-6 h-6" /> General Applications
              </h2>
              <p className="text-sm text-muted-foreground">
                {generalApplicationsList.length} total &middot; {generalApplicationsList.filter(a => a.status === "New").length} new
              </p>
            </div>

            {generalApplicationsList.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No general applications received yet.</p>
            ) : (
              <div className="space-y-3">
                {generalApplicationsList.map((app) => (
                  <div key={app.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-border hover:shadow-sm transition-shadow cursor-pointer" onClick={() => setViewingGeneralApp(app)}>
                    <div className="flex-1">
                      <h4 className="font-bold text-primary">{app.fullName}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-1">
                        <span>{app.email}</span>
                        <span>•</span>
                        <span className="font-medium text-gray-600">{app.areaOfInterest}</span>
                        {app.yearsExperience && <><span>•</span><span>{app.yearsExperience}</span></>}
                        <span>•</span>
                        <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-3 md:mt-0 shrink-0">
                      <span className={`text-xs font-bold px-3 py-1 rounded ${
                        app.status === "New" ? "bg-blue-100 text-blue-700" :
                        app.status === "Reviewing" ? "bg-yellow-100 text-yellow-700" :
                        app.status === "Shortlisted" ? "bg-green-100 text-green-700" :
                        app.status === "Interview" ? "bg-purple-100 text-purple-700" :
                        app.status === "Offered" ? "bg-emerald-100 text-emerald-700" :
                        app.status === "Hired" ? "bg-green-200 text-green-800" :
                        app.status === "Rejected" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>{app.status}</span>
                      {app.resumeUrl && <FileText className="w-4 h-4 text-primary" title="Has resume" />}
                      <button onClick={(e) => { e.stopPropagation(); setViewingGeneralApp(app); }} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded"><Eye className="w-4 h-4" /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteGeneralApp(app.id); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "generalApps" && viewingGeneralApp && (
          <div className="bg-white border border-border p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <button onClick={() => setViewingGeneralApp(null)} className="text-gray-500 hover:text-primary">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h3 className="text-lg font-bold text-primary">{viewingGeneralApp.fullName}</h3>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-1">
                    <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {viewingGeneralApp.email}</span>
                    {viewingGeneralApp.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {viewingGeneralApp.phone}</span>}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Submitted: {new Date(viewingGeneralApp.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <button onClick={() => setViewingGeneralApp(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Area of Interest</label>
                <p className="text-sm bg-gray-50 px-3 py-2 border border-gray-200">{viewingGeneralApp.areaOfInterest}</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Experience Level</label>
                <p className="text-sm bg-gray-50 px-3 py-2 border border-gray-200">{viewingGeneralApp.yearsExperience || "Not specified"}</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Role</label>
                <p className="text-sm bg-gray-50 px-3 py-2 border border-gray-200">{viewingGeneralApp.currentRole || "Not specified"}</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  value={viewingGeneralApp.status}
                  onChange={e => { handleUpdateGeneralAppStatus(viewingGeneralApp.id, e.target.value); setViewingGeneralApp({ ...viewingGeneralApp, status: e.target.value }); }}
                  className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-primary"
                >
                  {APPLICATION_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {viewingGeneralApp.resumeUrl && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Resume</label>
                <a
                  href={viewingGeneralApp.resumeUrl.startsWith("/api") ? viewingGeneralApp.resumeUrl : `/api/storage${viewingGeneralApp.resumeUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 font-semibold text-sm hover:bg-accent transition-colors"
                >
                  <FileText className="w-4 h-4" /> View Resume (PDF)
                </a>
              </div>
            )}

            {viewingGeneralApp.coverLetter && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Letter / Additional Info</label>
                <div className="bg-gray-50 border border-gray-200 p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{viewingGeneralApp.coverLetter}</div>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-border">
              <button onClick={() => setViewingGeneralApp(null)} className="px-6 py-2 border border-gray-300 text-gray-600 font-bold text-sm hover:bg-gray-50 transition-colors">
                Back to List
              </button>
              <button onClick={() => handleDeleteGeneralApp(viewingGeneralApp.id)} className="px-6 py-2 bg-red-50 text-red-600 font-bold text-sm hover:bg-red-100 transition-colors">
                Delete Application
              </button>
            </div>
          </div>
        )}

        {activeTab === "messages" && !viewingMessage && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Contact Messages ({contactMessages.length})</h2>
            </div>
            {contactMessages.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-semibold">No messages yet</p>
                <p className="text-sm mt-1">Messages from the contact form will appear here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {contactMessages.map((msg) => (
                  <div key={msg.id} className={`border p-4 hover:shadow-md transition-shadow cursor-pointer ${msg.status === "New" ? "border-l-4 border-l-primary bg-green-50/30" : "border-gray-200"}`} onClick={() => { const updated = msg.status === "New" ? { ...msg, status: "Read" } : msg; setViewingMessage(updated); if (msg.status === "New") handleUpdateMessageStatus(msg.id, "Read"); }}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-gray-900">{msg.name}</h3>
                          <span className={`text-xs px-2 py-0.5 font-semibold rounded-full ${msg.status === "New" ? "bg-green-100 text-green-800" : msg.status === "Read" ? "bg-blue-100 text-blue-800" : msg.status === "Replied" ? "bg-purple-100 text-purple-800" : "bg-gray-100 text-gray-600"}`}>{msg.status}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-1">{msg.email}{msg.company ? ` · ${msg.company}` : ""}</p>
                        <p className="text-sm font-medium text-primary mb-1">{msg.subject}</p>
                        <p className="text-sm text-gray-600 line-clamp-2">{msg.message}</p>
                      </div>
                      <div className="text-right ml-4 shrink-0">
                        <p className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleDateString()}</p>
                        <p className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "messages" && viewingMessage && (
          <div className="max-w-3xl">
            <button onClick={() => setViewingMessage(null)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 font-semibold text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to Messages
            </button>

            <div className="bg-white border border-gray-200 p-6 mb-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">{viewingMessage.subject}</h2>
                  <p className="text-sm text-gray-500">Received {new Date(viewingMessage.createdAt).toLocaleDateString()} at {new Date(viewingMessage.createdAt).toLocaleTimeString()}</p>
                </div>
                <select
                  value={viewingMessage.status}
                  onChange={(e) => handleUpdateMessageStatus(viewingMessage.id, e.target.value)}
                  className="border border-gray-300 px-3 py-1.5 text-sm font-semibold focus:outline-none focus:border-primary"
                >
                  {CONTACT_MESSAGE_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 border border-gray-100">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Name</label>
                  <p className="text-sm font-medium text-gray-900">{viewingMessage.name}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Email</label>
                  <a href={`mailto:${viewingMessage.email}`} className="text-sm font-medium text-primary hover:underline">{viewingMessage.email}</a>
                </div>
                {viewingMessage.phone && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Phone</label>
                    <p className="text-sm font-medium text-gray-900">{viewingMessage.phone}</p>
                  </div>
                )}
                {viewingMessage.company && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Company</label>
                    <p className="text-sm font-medium text-gray-900">{viewingMessage.company}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <div className="bg-gray-50 border border-gray-200 p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{viewingMessage.message}</div>
              </div>
            </div>

            <div className="flex gap-3">
              <a href={`mailto:${viewingMessage.email}?subject=Re: ${viewingMessage.subject}`} className="px-6 py-2 bg-primary text-white font-bold text-sm hover:bg-accent transition-colors inline-flex items-center gap-2">
                <Mail className="w-4 h-4" /> Reply via Email
              </a>
              <button onClick={() => setViewingMessage(null)} className="px-6 py-2 border border-gray-300 text-gray-600 font-bold text-sm hover:bg-gray-50 transition-colors">
                Back to List
              </button>
              <button onClick={() => handleDeleteMessage(viewingMessage.id)} className="px-6 py-2 bg-red-50 text-red-600 font-bold text-sm hover:bg-red-100 transition-colors">
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
