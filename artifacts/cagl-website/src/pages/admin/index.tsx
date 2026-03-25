import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { api } from "@/lib/api";
import { Plus, Edit, Trash2, Image, Video, Eye, LogOut, LayoutDashboard, FolderOpen, ArrowLeft, Upload, X, GripVertical, Handshake, Newspaper, Globe, Loader2, Briefcase } from "lucide-react";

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

const ADMIN_PASSWORD = "cagl2026";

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
  const [activeTab, setActiveTab] = useState<"projects" | "clientProjects" | "partners" | "articles">("projects");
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
    }
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      setError("");
    } else {
      setError("Invalid password");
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
            <button type="submit" className="w-full bg-primary text-white py-3 font-bold hover:bg-accent transition-colors">
              Login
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
          <Link href="/" className="text-white/80 hover:text-white text-sm flex items-center gap-1">
            <Eye className="w-4 h-4" /> View Site
          </Link>
          <button onClick={handleLogout} className="text-white/80 hover:text-white text-sm flex items-center gap-1">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </header>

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
      </div>
    </div>
  );
}
