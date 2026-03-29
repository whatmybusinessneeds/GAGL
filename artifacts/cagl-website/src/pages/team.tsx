import { useState, useEffect, useCallback } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { X, Linkedin, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TeamMember {
  name: string;
  title: string;
  image: string;
  bio: string;
  linkedin?: string;
  email?: string;
}

const directors: TeamMember[] = [
  {
    name: "Collins Oguike",
    title: "Director",
    image: "collins-oguike.jpg",
    bio: "Collins Oguike brings extensive experience in oil and gas operations, project management, and business development across West Africa and international markets. With a strong background in drilling services and well construction, Collins has been instrumental in driving CAGL Global's growth and establishing key partnerships with major operators and NOCs. His leadership focuses on operational excellence, safety, and delivering innovative solutions that exceed client expectations.",
  },
  {
    name: "Courage Enas",
    title: "Director",
    image: "courage-enas.jpg",
    bio: "Courage Enas is a seasoned professional with deep expertise in energy trading, logistics, and technical project delivery. His strategic vision has helped CAGL Global expand its service offerings and geographic footprint across the African continent and beyond. Courage is committed to developing local competency, fostering innovation, and ensuring that CAGL Global maintains the highest standards of quality, health, safety, and environmental compliance in all operations.",
  },
];

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const closeModal = useCallback(() => setSelectedMember(null), []);

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedMember, closeModal]);

  return (
    <PageLayout>
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/35 z-10" />
        <img
          src={`${import.meta.env.BASE_URL}images/team-boardroom.png`}
          alt="CAGL Global Leadership Team"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 max-w-lg">
            Our Leadership, Your Partners in Success
          </h1>
          <p className="text-white/80 text-lg max-w-md">
            Excellence Through Expert Teams and Innovation
          </p>
          <div className="flex gap-2 text-sm text-white/60 mt-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Team</span>
          </div>
        </div>
      </div>

      <section className="bg-secondary/40 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground text-lg leading-relaxed">
            CAGL Global Company Limited is managed by a dynamic and energetic team of professionals with extensive experience in both local and international oil & gas operations. Our leadership team drives our commitment to excellence in drilling services, well construction, gas solutions, and marine logistics.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-primary text-center mb-16 flex items-center justify-center">
            <span className="w-1.5 h-8 bg-accent mr-4 rounded-full"></span>
            Directors
          </h2>

          <div className="flex flex-wrap justify-center gap-12 md:gap-16">
            {directors.map((member, idx) => (
              <button
                key={idx}
                type="button"
                className="group text-center max-w-[280px] bg-transparent border-none p-0 cursor-pointer"
                onClick={() => setSelectedMember(member)}
                aria-label={`View profile of ${member.name}`}
              >
                <div className="relative w-56 h-64 mx-auto mb-6 overflow-hidden shadow-lg">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${member.image}`}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm font-medium">View Profile</span>
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors">{member.name}</h3>
                <p className="text-muted-foreground text-sm mt-1">{member.title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-extrabold text-gray-900 text-center mb-12">
            Our Leadership Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Integrity", desc: "We conduct all business with the highest standards of professional behavior and ethics." },
              { title: "Innovation", desc: "We embrace new ideas and technologies to deliver cutting-edge solutions for our clients." },
              { title: "Excellence", desc: "We are committed to delivering the best results, exceeding expectations in every engagement." },
            ].map((value, idx) => (
              <div key={idx} className="text-center p-8 bg-white rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-lg">{value.title[0]}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Profile of ${selectedMember.name}`}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white max-w-3xl w-full shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="relative min-h-[300px] md:min-h-full">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${selectedMember.image}`}
                    alt={selectedMember.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-2 p-8 md:p-10 relative">
                  <button
                    onClick={closeModal}
                    aria-label="Close profile"
                    className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <p className="text-accent uppercase tracking-widest font-bold text-xs mb-2">{selectedMember.title}</p>
                  <h3 className="text-2xl md:text-3xl font-display font-extrabold text-primary mb-6">{selectedMember.name}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">{selectedMember.bio}</p>
                  <div className="flex gap-3">
                    {selectedMember.linkedin && (
                      <a href={selectedMember.linkedin} aria-label={`${selectedMember.name} on LinkedIn`} className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                        <Linkedin className="w-5 h-5 text-white" />
                      </a>
                    )}
                    {selectedMember.email && (
                      <a href={`mailto:${selectedMember.email}`} aria-label={`Email ${selectedMember.name}`} className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                        <Mail className="w-5 h-5 text-white" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
