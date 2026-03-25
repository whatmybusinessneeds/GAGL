import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { api } from "@/lib/api";

interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string | null;
  featured: boolean;
}

interface ClientProject {
  id: number;
  client: string;
  title: string;
  slug: string;
  date: string;
  status: string;
  category: string;
  description: string | null;
  coverImage: string | null;
}

const fallbackImages = [
  "project-drilling.png",
  "project-completion.png",
  "project-gas.png",
  "project-logistics.png",
  "project-technical.png",
];

const categories = [
  "All",
  "Drilling & Well Services",
  "Completion & Production",
  "Gas Solutions",
  "Logistics & Infrastructure",
  "Technical & Management",
];

function statusColor(status: string) {
  switch (status) {
    case "Completed": return "bg-green-100 text-green-700";
    case "Ongoing": return "bg-orange-100 text-orange-700";
    case "Awarded": return "bg-emerald-200 text-emerald-800";
    case "Phase 1 Completed": return "bg-yellow-100 text-yellow-700";
    case "Phase 1 & 2 Completed": return "bg-red-100 text-red-700";
    default: return "bg-gray-100 text-gray-600";
  }
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [clientProjects, setClientProjects] = useState<ClientProject[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getProjects(),
      api.getClientProjects(),
    ]).then(([pData, cpData]) => {
      setProjects(pData);
      setClientProjects(cpData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  const filteredClientProjects = selectedCategory === "All"
    ? clientProjects
    : clientProjects.filter((p) => p.category === selectedCategory);

  const enhancedClientProjects = filteredClientProjects.filter(p => p.coverImage && p.description);
  const simpleClientProjects = filteredClientProjects.filter(p => !p.coverImage || !p.description);

  const clientGroups: Record<string, ClientProject[]> = {};
  simpleClientProjects.forEach(p => {
    if (!clientGroups[p.client]) clientGroups[p.client] = [];
    clientGroups[p.client].push(p);
  });

  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={`${import.meta.env.BASE_URL}images/hero-1.png`} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Our Projects</h1>
          <p className="text-white/80 text-lg max-w-2xl mt-4">
            Delivering Excellence Across Continents — Explore our portfolio of innovative oilfield solutions.
          </p>
          <div className="flex gap-2 text-sm text-white/70 mt-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Projects</span>
          </div>
        </div>
      </div>

      <section className="py-8 bg-white border-b border-border sticky top-[72px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 text-sm font-bold transition-colors ${
                  selectedCategory === cat
                    ? "bg-primary text-white"
                    : "bg-secondary text-primary hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20 text-muted-foreground">Loading projects...</div>
          ) : filteredProjects.length === 0 && filteredClientProjects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg mb-4">No projects found in this category.</p>
              <p className="text-muted-foreground">Try selecting a different category above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, idx) => (
                <Link
                  key={`fp-${project.id}`}
                  href={`/projects/${project.slug}`}
                  className="group bg-white shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.coverImage || `${import.meta.env.BASE_URL}images/${fallbackImages[idx % fallbackImages.length]}`}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary/90 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                      {project.description}
                    </p>
                    <span className="inline-flex items-center text-primary font-bold text-sm group-hover:text-accent transition-colors">
                      Read More <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}

              {enhancedClientProjects.map((project) => (
                <Link
                  key={`cp-${project.id}`}
                  href={`/projects/client/${project.slug}`}
                  className="group bg-white shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.coverImage!}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary/90 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-accent font-bold uppercase tracking-wider mb-1">{project.client}</p>
                    <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3">{project.date}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                      {project.description}
                    </p>
                    <span className="inline-flex items-center text-primary font-bold text-sm group-hover:text-accent transition-colors">
                      Read More <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {Object.keys(clientGroups).length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-12 flex items-center">
              <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
              Project Portfolio by Client
            </h2>

            <div className="space-y-10">
              {Object.entries(clientGroups).map(([client, projects], gIdx) => (
                <div key={gIdx} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                  <div className="bg-primary px-6 py-4">
                    <h3 className="text-lg md:text-xl font-display font-bold text-white">
                      CLIENT: <span className="font-extrabold">{client}</span>
                    </h3>
                  </div>

                  <div className="p-6">
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Projects</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                      {projects.map((proj) => (
                        <div key={proj.id} className="border-b border-gray-100 pb-4">
                          <p className="font-semibold text-gray-900 text-sm leading-snug mb-1">{proj.title}</p>
                          <p className="text-xs text-gray-500 mb-2">{proj.date}</p>
                          <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${statusColor(proj.status)}`}>
                            {proj.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  );
}
