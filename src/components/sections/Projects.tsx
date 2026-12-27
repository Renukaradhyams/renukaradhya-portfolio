import { useState } from "react";
import { 
  ExternalLink, 
  Github, 
  Download, 
  Sparkles, 
  Lock, 
  Layers, 
  Users, 
  ShoppingBag, 
  FileText, 
  ShieldCheck,
  Server,
  Database,
  Layout,
  Globe,
  Cloud,
  Code2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/motion";
import GlassCard from "@/components/ui/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, Project } from "@/data/portfolio";

const subProjectIcons = [Users, Users, Users, FileText, ShoppingBag];

const categories = ["All", "Full Stack & SaaS", "E-Commerce & FinTech", "Enterprise & Corporate"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const projects = portfolioData.projects;

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.filterCategory === activeCategory || (p.featured && (activeCategory === "Full Stack & SaaS" || activeCategory === "Enterprise & Corporate")));

  return (
    <section id="projects" className="section bg-background relative overflow-hidden py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[120px]" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <FadeIn className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6 mx-auto">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <p className="text-cyan-700 font-medium tracking-wide text-xs uppercase">
              Featured Work
            </p>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-violet-600">Applications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A showcase of production-ready enterprise systems, full-stack web platforms, and scalable digital solutions.
          </p>
        </FadeIn>

        {/* Categories Tabs Filter */}
        <FadeIn delay={0.1} className="flex justify-center mb-16">
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/70 border border-slate-900/10 backdrop-blur-md">
            {categories.map((category) => (
              <button
                type="button"
                aria-pressed={activeCategory === category}
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all duration-300 ${
                  activeCategory === category
                    ? "text-white"
                    : "text-muted-foreground hover:text-violet-700"
                }`}
              >
                {activeCategory === category && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-gradient-to-r from-violet-600/80 to-cyan-600/80 rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.3)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Projects Grid Container with AnimatePresence */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => {
              if (project.featured && project.subProjects) {
                // Featured Card (spans full width across columns)
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={project.title}
                    className="md:col-span-2 lg:col-span-3"
                  >
                    <GlassCard className="p-6 md:p-10 border border-violet-500/30 bg-gradient-to-br from-violet-200/50 via-background/60 to-cyan-200/50 relative overflow-hidden group hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(124,58,237,0.15)] transition-all duration-500">
                      {/* Decorative ambient gradients */}
                      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

                      <div className="relative z-10">
                        {/* Featured Header */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]">
                              <Sparkles className="w-3.5 h-3.5" />
                              Featured In-House Architecture
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-600/5 border border-slate-900/10 text-cyan-800">
                              <Lock className="w-3 h-3 text-cyan-700" />
                              Private Enterprise System
                            </span>
                          </div>
                          <span className="text-xs font-bold text-cyan-800 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/25 whitespace-nowrap">
                            {project.date}
                          </span>
                        </div>

                        {/* Title & Subtitle */}
                        <div className="mb-6">
                          <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-600 via-fuchsia-600 to-cyan-600 transition-all mb-2">
                            {project.title}
                          </h3>
                          <p className="text-sm md:text-base font-semibold text-muted-foreground">
                            {project.subtitle}
                          </p>
                        </div>

                        {/* High-level Architecture Description */}
                        <ul className="space-y-2 mb-8 max-w-4xl">
                          {project.description.map((bullet, idx) => (
                            <li key={idx} className="flex items-start text-sm text-muted-foreground/90 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 flex-shrink-0 shadow-[0_0_5px_rgba(34,211,238,0.6)]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Sub-projects 5 Cards Grid */}
                        <div className="mb-8">
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-violet-700" />
                            Core Enterprise Modules (5 Systems Built from Scratch)
                          </p>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                            {project.subProjects.map((sub, idx) => (
                              <div
                                key={sub.title}
                                className="p-4 rounded-xl bg-white/80 border border-slate-900/10 hover:border-violet-500/40 hover:bg-white transition-all flex flex-col justify-between group/sub"
                              >
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-heading font-bold text-foreground text-sm group-hover/sub:text-cyan-800 transition-colors">
                                      {sub.title}
                                    </h4>
                                    <span className="text-[9px] font-semibold uppercase px-2 py-0.5 rounded bg-violet-500/10 text-violet-700 border border-violet-500/20">
                                      {sub.tag}
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground/85 leading-relaxed">
                                    {sub.description}
                                  </p>
                                  {sub.link && (
                                    <a
                                      href={sub.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 hover:text-violet-700 transition-colors break-all"
                                    >
                                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                                      {new URL(sub.link).hostname}
                                    </a>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-900/10">
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 bg-violet-600/5 border border-slate-900/10 text-slate-700 text-xs font-semibold tracking-wide rounded-md hover:border-cyan-500/30 hover:text-cyan-800 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground bg-white/80 border border-slate-900/10 px-4 py-2 rounded-xl">
                            <ShieldCheck className="w-4 h-4 text-cyan-700" />
                            <span>Internal Enterprise Architecture (Confidential)</span>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              }

              // Standard Project Card
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={project.title}
                  className="h-full"
                >
                  <motion.div whileHover={{ y: -8 }} className="h-full">
                    <GlassCard 
                      className="h-full flex flex-col p-0 overflow-hidden border border-slate-900/10 bg-white/70 group hover:border-cyan-500/20 hover:shadow-[0_0_30px_rgba(8,145,178,0.05)] transition-all duration-300"
                    >
                      {/* Card Header Image */}
                      <div className="h-48 w-full relative overflow-hidden bg-background/80">
                        {project.image ? (
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-200/50 to-cyan-200/50">
                            <Layers className="w-12 h-12 text-muted-foreground/40" />
                          </div>
                        )}
                        {/* Dark gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" />
                        
                        {/* Floating Icon Over Image */}
                        <div className={`absolute top-4 right-4 w-10 h-10 rounded-xl bg-gradient-to-br ${project.gradient} shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0`}>
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10 bg-background/50 backdrop-blur-sm group-hover:bg-background/80 transition-colors">
                        <div className="mb-4 flex-grow">
                          <div className="flex justify-between items-center gap-2 mb-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                              {project.category}
                            </span>
                            <span className="text-[9px] font-bold text-cyan-800 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/25 whitespace-nowrap">
                              {project.date}
                            </span>
                          </div>
                          <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-cyan-600 transition-all mb-2">
                            {project.title}
                          </h3>
                          <p className="text-xs font-semibold text-muted-foreground leading-relaxed mb-4">
                            {project.subtitle}
                          </p>
                          
                          {/* Detailed Bullet Points */}
                          <ul className="space-y-2 mt-4 mb-6">
                            {project.description.map((bullet, idx) => (
                              <li key={idx} className="flex items-start text-xs text-muted-foreground/90 leading-relaxed">
                                <span className="w-1 h-1 rounded-full bg-cyan-400 mt-1.5 mr-2 flex-shrink-0 shadow-[0_0_4px_rgba(34,211,238,0.5)]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto pt-6 mb-6 border-t border-slate-900/10">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-violet-600/5 border border-slate-900/10 text-slate-700 text-[10px] font-semibold tracking-wide uppercase rounded-md group-hover:border-cyan-500/30 group-hover:text-cyan-800 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3 mt-auto">
                          {project.link ? (
                            <Button variant="default" size="sm" asChild className="w-full bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(8,145,178,0.3)] transition-all">
                              <a href={project.link} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                View Live Demo
                              </a>
                            </Button>
                          ) : (
                            <div className="w-full py-2 px-3 text-center text-xs font-semibold text-muted-foreground bg-violet-600/5 rounded-lg border border-slate-900/10 flex items-center justify-center gap-1.5">
                              <Lock className="w-3.5 h-3.5 text-cyan-700" />
                              <span>Internal System</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Resume Download Highlights Banner */}
        <FadeIn delay={0.2} className="mt-20 max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-slate-900/10 bg-white/70 p-8 md:p-12 text-center group hover:border-cyan-500/30 hover:shadow-[0_0_35px_rgba(8,145,178,0.05)] transition-all duration-500">
            {/* Decorative background gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 via-cyan-500/5 to-violet-600/5 opacity-50 pointer-events-none" />
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-violet-700" />
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-700">Detailed Background</span>
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3 leading-tight">
                  Interested in my detailed <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">Technical Expertise</span>?
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Download my complete, printer-friendly PDF resume to review my professional experience, enterprise software architecture, certifications, and technical stack.
                </p>
              </div>
              
              <div className="flex-shrink-0">
                <Button size="lg" asChild className="group relative bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-bold tracking-wide rounded-full px-8 py-6 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(8,145,178,0.4)] transition-all hover:scale-105 duration-300">
                  <a href={portfolioData.personalInfo.resumeUrl} download>
                    <Download className="mr-2.5 h-5 w-5 transition-transform group-hover:-translate-y-1" />
                    Download Resume PDF
                    <span className="absolute -inset-px rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 opacity-0 group-hover:opacity-100 blur-sm -z-10 transition-opacity duration-300" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.3} className="text-center mt-12">
          <Button size="lg" asChild className="group bg-white text-foreground border border-slate-900/10 hover:bg-violet-50 backdrop-blur-md rounded-full px-8 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            <a
              href={portfolioData.personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground"
            >
              <Github className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              View Full Portfolio on GitHub
            </a>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
};

export default Projects;
