import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link, useParams } from "wouter";
import { ChevronLeft, ChevronRight, X, Play, Image as ImageIcon, Video } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";

interface MediaItem {
  id: number;
  type: "image" | "video";
  url: string;
  caption: string | null;
  sortOrder: number;
}

interface ProjectDetail {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  coverImage: string | null;
  media: MediaItem[];
}

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");

  useEffect(() => {
    if (params.slug) {
      api.getProject(params.slug).then((data) => {
        setProject(data);
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [params.slug]);

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Loading project...</p>
        </div>
      </PageLayout>
    );
  }

  if (!project) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-display font-bold text-primary mb-4">Project Not Found</h2>
            <Link href="/projects" className="text-accent font-bold hover:underline">Back to Projects</Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const filteredMedia = project.media.filter((m) => filter === "all" || m.type === filter);
  const imageCount = project.media.filter((m) => m.type === "image").length;
  const videoCount = project.media.filter((m) => m.type === "video").length;

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const nextItem = () => {
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex + 1) % filteredMedia.length);
  };
  const prevItem = () => {
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex - 1 + filteredMedia.length) % filteredMedia.length);
  };

  return (
    <PageLayout>
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30 z-10" />
        <img
          src={project.coverImage || `${import.meta.env.BASE_URL}images/hero-1.png`}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
          <span className="bg-accent text-white text-xs font-bold px-3 py-1 uppercase tracking-wider inline-block w-fit mb-4">
            {project.category}
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">
            {project.title}
          </h1>
          <div className="flex gap-2 text-sm text-white/60 mt-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-white">Projects</Link>
            <span>/</span>
            <span className="text-accent">{project.title}</span>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-primary mb-6 flex items-center">
            <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
            Project Overview
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
            {project.description}
          </div>
        </div>
      </section>

      {project.media.length > 0 && (
        <section className="py-16 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <h2 className="text-3xl font-display font-bold text-primary flex items-center">
                <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
                Project Gallery
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 text-sm font-bold transition-colors ${filter === "all" ? "bg-primary text-white" : "bg-white text-primary border border-border hover:bg-primary/5"}`}
                >
                  All ({project.media.length})
                </button>
                {imageCount > 0 && (
                  <button
                    onClick={() => setFilter("image")}
                    className={`px-4 py-2 text-sm font-bold transition-colors flex items-center gap-1 ${filter === "image" ? "bg-primary text-white" : "bg-white text-primary border border-border hover:bg-primary/5"}`}
                  >
                    <ImageIcon className="w-4 h-4" /> Photos ({imageCount})
                  </button>
                )}
                {videoCount > 0 && (
                  <button
                    onClick={() => setFilter("video")}
                    className={`px-4 py-2 text-sm font-bold transition-colors flex items-center gap-1 ${filter === "video" ? "bg-primary text-white" : "bg-white text-primary border border-border hover:bg-primary/5"}`}
                  >
                    <Video className="w-4 h-4" /> Videos ({videoCount})
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredMedia.map((item, idx) => (
                <div
                  key={item.id}
                  className="relative group cursor-pointer overflow-hidden aspect-square bg-gray-200"
                  onClick={() => openLightbox(idx)}
                >
                  {item.type === "image" ? (
                    <img
                      src={item.url}
                      alt={item.caption || project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <video src={item.url} className="w-full h-full object-cover" muted />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                          <Play className="w-6 h-6 text-primary group-hover:text-white ml-1" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  {item.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-sm">{item.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/projects" className="inline-flex items-center border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 font-bold transition-all gap-2 uppercase text-sm tracking-wider">
            <ChevronLeft className="w-4 h-4" /> Back to All Projects
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredMedia[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              className="absolute top-6 right-6 text-white/80 hover:text-white z-10"
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>

            {filteredMedia.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevItem(); }}
                  className="absolute left-4 md:left-8 text-white/80 hover:text-white z-10 p-2"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-10 h-10" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextItem(); }}
                  className="absolute right-4 md:right-8 text-white/80 hover:text-white z-10 p-2"
                  aria-label="Next"
                >
                  <ChevronRight className="w-10 h-10" />
                </button>
              </>
            )}

            <div className="max-w-5xl max-h-[85vh] w-full mx-4" onClick={(e) => e.stopPropagation()}>
              {filteredMedia[lightboxIndex].type === "image" ? (
                <img
                  src={filteredMedia[lightboxIndex].url}
                  alt={filteredMedia[lightboxIndex].caption || ""}
                  className="max-w-full max-h-[85vh] object-contain mx-auto"
                />
              ) : (
                <video
                  src={filteredMedia[lightboxIndex].url}
                  controls
                  autoPlay
                  className="max-w-full max-h-[85vh] mx-auto"
                />
              )}
              {filteredMedia[lightboxIndex].caption && (
                <p className="text-white/80 text-center mt-4">{filteredMedia[lightboxIndex].caption}</p>
              )}
              <p className="text-white/50 text-center text-sm mt-2">
                {lightboxIndex + 1} / {filteredMedia.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
