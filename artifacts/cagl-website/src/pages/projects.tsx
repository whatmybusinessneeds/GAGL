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

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filtered = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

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
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg mb-4">No projects found.</p>
              <p className="text-muted-foreground">Check back soon for updates on our latest work.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((project, idx) => (
                <Link
                  key={project.id}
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
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
