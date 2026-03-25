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

interface ClientProject {
  title: string;
  date: string;
  status: "Completed" | "Ongoing" | "Awarded" | "Phase 1 Completed" | "Phase 1 & 2 Completed";
}

interface ClientGroup {
  client: string;
  projects: ClientProject[];
}

const clientProjects: ClientGroup[] = [
  {
    client: "NPDC/OML 34 AMT",
    projects: [
      { title: "Provision of Downhole Tools and Equipment Rentals", date: "May 2018", status: "Completed" },
      { title: "Provision of Downhole Tools and Equipment Rentals", date: "May 2018", status: "Completed" },
      { title: "Provision of Wellbore Cleanup tools", date: "Sept – Nov 2018", status: "Completed" },
      { title: "Supply of 7\" Whipstock and Installation for Ughe 38", date: "Nov 2019", status: "Completed" },
      { title: "Supply of 5\" Whipstock and Installation for Ughe 38", date: "Dec 2019", status: "Completed" },
    ],
  },
  {
    client: "NPDC/OML 42 AMT",
    projects: [
      { title: "Supply of Complete Marine Spread for Odidi Intervention Campaign (Catering and fuelling inclusive)", date: "February, 2018", status: "Completed" },
      { title: "Supply of Complete Marine Spread for Jones Creek Intervention Campaign (Catering and fuelling inclusive)", date: "March, 2018", status: "Completed" },
      { title: "Saturation Logging Service and Interpretation", date: "November, 2018", status: "Phase 1 Completed" },
      { title: "Supply of Complete Marine Spread for Odidi Intervention Campaign (Catering and fuelling inclusive)", date: "February, 2019", status: "Completed" },
      { title: "Jones Creek Gas Lift Valves Supply and Installation and its Marine Spread", date: "January, 2019", status: "Phase 1 Completed" },
    ],
  },
  {
    client: "Niger Delta Petroleum Resources (NDPR)",
    projects: [
      { title: "Provision of Drilling Tool Rentals Services – Junk Mills, Cutter, Jars for the Ogbele wells campaign", date: "June 2018", status: "Completed" },
      { title: "Deployment and Installation of 7\" Liner Hanger systems for Ogbele 11", date: "Oct – Dec., 2018", status: "Completed" },
      { title: "Deployment and installation of 7\" Liner Hanger systems for Ogbele 10", date: "July 2019", status: "Completed" },
      { title: "Deployment and Installation of 7\" Liner Hanger systems for Oma-3", date: "Jan 2019", status: "Completed" },
      { title: "Supply of 7\" Whipstock and Installation for Ogbele 11", date: "April 2019", status: "Completed" },
      { title: "Supply of 7\" Whipstock and Installation for Ogbele 10", date: "March 2019", status: "Completed" },
      { title: "Supply of 7\" Whipstock and Installation for Oma 3", date: "November 2018", status: "Completed" },
      { title: "Abandonment/Fishing Job for Oma 3", date: "April 2019", status: "Completed" },
      { title: "Welding of Pad Eyes & Accessories for Oma 3", date: "October 2018", status: "Completed" },
      { title: "Provision of Complete 30\" Hammer and Piling services", date: "Dec 2018 – Jan 2019", status: "Completed" },
      { title: "Provision & Deployment of Wellbore clean-up tools on Ogbele 10", date: "Oct 2018", status: "Completed" },
      { title: "Provision of Well Test (SWT, DST, TCP) Services for Omerelu 2", date: "August – Oct 2019", status: "Completed" },
      { title: "Provision of Well Test (SWT, DST/TCP/ITCP) Services for Ogbele 01 ST", date: "March 2020", status: "Completed" },
      { title: "Deployment and Installation of 7\" Liner Hanger systems for Ogbele 01 ST", date: "Feb – March 2020", status: "Completed" },
      { title: "Completions Services (onshore Operations)", date: "August 2020", status: "Completed" },
    ],
  },
  {
    client: "Eroton/Tectonic",
    projects: [
      { title: "Provision and Installation of Gaslift Retrofit", date: "June 2018", status: "Phase 1 & 2 Completed" },
      { title: "Provision of 2 3/8\" – 3 ½\" Tubing Punchers", date: "August 2018", status: "Completed" },
    ],
  },
  {
    client: "Dorman Long/SNEPCo",
    projects: [
      { title: "Methanol Pump refurbishment & Replacement", date: "September, 2018", status: "Completed" },
    ],
  },
  {
    client: "Equity Petroleum/SPDC",
    projects: [
      { title: "Provision of Cross-Overs and drilling rental tools", date: "July 2018", status: "Completed" },
    ],
  },
  {
    client: "Pillar Oil Limited",
    projects: [
      { title: "Provision of 13 3/8\" casing", date: "Jan 2020", status: "Completed" },
      { title: "Provision of 9 5/8\" casing", date: "Jan 2020", status: "Completed" },
      { title: "Provision of Well Test (TCP/DST/SWT) Services for Igbuku 1 well", date: "April 2022", status: "Awarded" },
    ],
  },
  {
    client: "Nigdel United Oil Company Ltd",
    projects: [
      { title: "Provision of 9 5/8\", 13 3/8\", 20\" casing", date: "Jan 2022", status: "Completed" },
      { title: "Provision of 30\", 24\" x56 Marine Conductors", date: "Jan 2022", status: "Completed" },
      { title: "Provision of 2 7/8\" and 2 3/8\" Tubing and Pup Joints", date: "Jan 2022", status: "Completed" },
      { title: "Provision of Wireline, CBL+VDL Services for Olobia well", date: "Jan 2022", status: "Completed" },
      { title: "Provision of Well Test (TCP-DST) Services for Olobia well", date: "Jan 2022", status: "Completed" },
      { title: "Provision of Gravel Pack and Pumping Services for Olobia well", date: "Jan 2022", status: "Completed" },
      { title: "Provision of Upper and Lower Completion Equipment and Services", date: "Jan 2022", status: "Completed" },
      { title: "Provision and Installation of Permanent Downhole Gauge", date: "Jan 2022", status: "Completed" },
      { title: "Provision of Pressure and Fluid Sampling Services", date: "Jan 2022", status: "Completed" },
    ],
  },
  {
    client: "Seplat",
    projects: [
      { title: "Procurement of 6\" SCH 160 Coated Line Pipes for 2023 NAG Flowlines Construction", date: "Oct 2022", status: "Completed" },
    ],
  },
  {
    client: "Dubri/Boaz",
    projects: [
      { title: "OML 96 Gas Development and Monetization Consultancy", date: "Oct 2021", status: "Completed" },
    ],
  },
  {
    client: "SPDC",
    projects: [
      { title: "Provision of Completion Equipment and Services", date: "Feb 2023", status: "Ongoing" },
      { title: "Provision of Smart Completions Equipment and Services", date: "Feb 2023", status: "Ongoing" },
      { title: "Provision of Pumping and Simulation Services", date: "Feb 2023", status: "Ongoing" },
    ],
  },
  {
    client: "Aradel",
    projects: [
      { title: "Provision of Well Completion Services for Omerelu and Ogbele", date: "Oct 2023", status: "Ongoing" },
      { title: "Provision of Fishing Equipment and Services", date: "Sept 2023", status: "Ongoing" },
    ],
  },
  {
    client: "OML 24",
    projects: [
      { title: "Provision of Downhole Tools", date: "Oct 2018", status: "Ongoing" },
    ],
  },
  {
    client: "OML 26",
    projects: [
      { title: "Supply and Installation of Whipstocks", date: "Sept 2019", status: "Ongoing" },
    ],
  },
  {
    client: "ACE Energy Group",
    projects: [
      { title: "Well Delivery Consultancy for Ace FLNG Project", date: "Oct 2023", status: "Ongoing" },
    ],
  },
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

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary mb-12 flex items-center">
            <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
            Project Portfolio by Client
          </h2>

          <div className="space-y-10">
            {clientProjects.map((group, gIdx) => (
              <div key={gIdx} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-primary px-6 py-4">
                  <h3 className="text-lg md:text-xl font-display font-bold text-white">
                    CLIENT: <span className="font-extrabold">{group.client}</span>
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Projects</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                    {group.projects.map((proj, pIdx) => (
                      <div key={pIdx} className="border-b border-gray-100 pb-4">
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
    </PageLayout>
  );
}
