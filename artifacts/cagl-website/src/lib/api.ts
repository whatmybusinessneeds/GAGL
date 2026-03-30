const API_BASE = "/api";

async function fetchApi(path: string, options?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error || "Request failed");
  }
  return res.json();
}

export const api = {
  getProjects: () => fetchApi("/projects"),
  getProject: (slug: string) => fetchApi(`/projects/${slug}`),
  createProject: (data: any) => fetchApi("/projects", { method: "POST", body: JSON.stringify(data) }),
  updateProject: (id: number, data: any) => fetchApi(`/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteProject: (id: number) => fetchApi(`/projects/${id}`, { method: "DELETE" }),
  getProjectMedia: (id: number) => fetchApi(`/projects/${id}/media`),
  addProjectMedia: (id: number, data: any) => fetchApi(`/projects/${id}/media`, { method: "POST", body: JSON.stringify(data) }),
  deleteMedia: (id: number) => fetchApi(`/media/${id}`, { method: "DELETE" }),
  requestUploadUrl: async (file: { name: string; size: number; type: string }) => {
    return fetchApi("/storage/uploads/request-url", {
      method: "POST",
      body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
    });
  },
  getStorageUrl: (objectPath: string) => `${API_BASE}/storage${objectPath}`,
  getPartners: () => fetchApi("/partners"),
  createPartner: (data: any) => fetchApi("/partners", { method: "POST", body: JSON.stringify(data) }),
  updatePartner: (id: number, data: any) => fetchApi(`/partners/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deletePartner: (id: number) => fetchApi(`/partners/${id}`, { method: "DELETE" }),
  getArticles: () => fetchApi("/articles"),
  getArticle: (slug: string) => fetchApi(`/articles/${slug}`),
  createArticle: (data: any) => fetchApi("/articles", { method: "POST", body: JSON.stringify(data) }),
  updateArticle: (id: number, data: any) => fetchApi(`/articles/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteArticle: (id: number) => fetchApi(`/articles/${id}`, { method: "DELETE" }),
  scrapeArticle: (url: string) => fetchApi("/articles/scrape", { method: "POST", body: JSON.stringify({ url }) }),
  getClientProjects: () => fetchApi("/client-projects"),
  getClientProject: (slug: string) => fetchApi(`/client-projects/${slug}`),
  createClientProject: (data: any) => fetchApi("/client-projects", { method: "POST", body: JSON.stringify(data) }),
  updateClientProject: (id: number, data: any) => fetchApi(`/client-projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteClientProject: (id: number) => fetchApi(`/client-projects/${id}`, { method: "DELETE" }),

  adminLogin: (password: string) => fetchApi("/admin/login", { method: "POST", body: JSON.stringify({ password }) }),
  adminChangePassword: (currentPassword: string, newPassword: string) => fetchApi("/admin/change-password", { method: "POST", body: JSON.stringify({ currentPassword, newPassword }) }),

  portalLogin: (data: { email: string; password: string }) => fetchApi("/portal/login", { method: "POST", body: JSON.stringify(data) }),
  portalRegister: (data: { email: string; password: string; name: string; company?: string; role?: string }) => fetchApi("/portal/register", { method: "POST", body: JSON.stringify(data) }),
  getPortalUsers: () => fetchApi("/portal/users"),
  updatePortalUser: (id: number, data: any) => fetchApi(`/portal/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deletePortalUser: (id: number) => fetchApi(`/portal/users/${id}`, { method: "DELETE" }),
  getJobs: () => fetchApi("/jobs"),
  getActiveJobs: () => fetchApi("/jobs/active"),
  getJob: (id: number) => fetchApi(`/jobs/${id}`),
  createJob: (data: any) => fetchApi("/jobs", { method: "POST", body: JSON.stringify(data) }),
  updateJob: (id: number, data: any) => fetchApi(`/jobs/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteJob: (id: number) => fetchApi(`/jobs/${id}`, { method: "DELETE" }),
  getApplications: () => fetchApi("/applications"),
  getJobApplications: (jobId: number) => fetchApi(`/jobs/${jobId}/applications`),
  createApplication: (data: any) => fetchApi("/applications", { method: "POST", body: JSON.stringify(data) }),
  updateApplication: (id: number, data: any) => fetchApi(`/applications/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteApplication: (id: number) => fetchApi(`/applications/${id}`, { method: "DELETE" }),

  getContactMessages: () => fetchApi("/contact-messages"),
  createContactMessage: (data: any) => fetchApi("/contact-messages", { method: "POST", body: JSON.stringify(data) }),
  updateContactMessage: (id: number, data: any) => fetchApi(`/contact-messages/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteContactMessage: (id: number) => fetchApi(`/contact-messages/${id}`, { method: "DELETE" }),

  getGeneralApplications: () => fetchApi("/general-applications"),
  createGeneralApplication: (data: any) => fetchApi("/general-applications", { method: "POST", body: JSON.stringify(data) }),
  updateGeneralApplication: (id: number, data: any) => fetchApi(`/general-applications/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteGeneralApplication: (id: number) => fetchApi(`/general-applications/${id}`, { method: "DELETE" }),

  getPortalContent: () => fetchApi("/portal/content"),
  getPortalContentBySlug: (slug: string) => fetchApi(`/portal/content/${slug}`),
  createPortalContent: (data: any) => fetchApi("/portal/content", { method: "POST", body: JSON.stringify(data) }),
  updatePortalContent: (id: number, data: any) => fetchApi(`/portal/content/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deletePortalContent: (id: number) => fetchApi(`/portal/content/${id}`, { method: "DELETE" }),
};
