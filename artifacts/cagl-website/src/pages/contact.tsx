import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "wouter";
import { MapPin, Phone, Mail } from "lucide-react";
import { useContactForm } from "@/hooks/use-forms";

export default function Contact() {
  const mutation = useContactForm();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "General Inquiry",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <PageLayout>
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-4">Contact Us</h1>
          <div className="flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-accent">Contact</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          <div className="lg:col-span-1 space-y-10">
            <div>
              <h2 className="text-2xl font-display font-bold text-primary mb-6">Global Offices</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="font-bold text-primary flex items-center mb-2">
                    <MapPin className="w-5 h-5 text-accent mr-2" /> Port-Harcourt (HQ)
                  </h3>
                  <p className="text-muted-foreground text-sm ml-7">
                    128-132, Old Michelin Compound,<br/>Trans Amadi Industrial Layout,<br/>Port-Harcourt, Nigeria
                  </p>
                </div>
                
                <div>
                  <h3 className="font-bold text-primary flex items-center mb-2">
                    <MapPin className="w-5 h-5 text-accent mr-2" /> London
                  </h3>
                  <p className="text-muted-foreground text-sm ml-7">
                    45 Canary Wharf<br/>London, E14 5AB<br/>United Kingdom
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-primary flex items-center mb-2">
                    <MapPin className="w-5 h-5 text-accent mr-2" /> Dubai
                  </h3>
                  <p className="text-muted-foreground text-sm ml-7">
                    DIFC Tower 2<br/>Dubai<br/>United Arab Emirates
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <h2 className="text-xl font-display font-bold text-primary mb-4">Direct Contact</h2>
              <div className="space-y-3 text-sm">
                <p className="flex items-center text-muted-foreground"><Phone className="w-4 h-4 mr-3 text-accent" /> +234 906 4670 459</p>
                <p className="flex items-center text-muted-foreground"><Phone className="w-4 h-4 mr-3 text-accent" /> +234 808 6734 958</p>
                <p className="flex items-center text-muted-foreground"><Mail className="w-4 h-4 mr-3 text-accent" /> info@caglglobal.com</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-secondary p-8 md:p-10 border-t-4 border-accent shadow-sm">
              <h2 className="text-2xl font-display font-bold text-primary mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Company</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="Company Name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Subject</label>
                  <select 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  >
                    <option>General Inquiry</option>
                    <option>Trading Operations</option>
                    <option>Logistics & Storage</option>
                    <option>Careers</option>
                    <option>Media/Press</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Message *</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="bg-primary hover:bg-accent text-white px-8 py-4 font-bold transition-all disabled:opacity-70 flex items-center justify-center w-full md:w-auto min-w-[200px]"
                >
                  {mutation.isPending ? "Sending..." : "Submit Message"}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </PageLayout>
  );
}
