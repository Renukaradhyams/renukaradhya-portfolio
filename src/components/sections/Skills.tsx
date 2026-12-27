import { 
  Layout, 
  Server, 
  Database, 
  Cloud, 
  Code2, 
  Users, 
  ShieldCheck 
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import GlassCard from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import { portfolioData, SkillCategory } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Users,
  ShieldCheck,
};

const Skills = () => {
  const skillCategories = portfolioData.skills;

  return (
    <section id="skills" className="section bg-background relative overflow-hidden py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[120px]" />
        
        {/* Dynamic Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              radial-gradient(circle at center, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <FadeIn className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6 mx-auto">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <p className="text-cyan-700 font-medium tracking-wide text-xs uppercase">
              Technical Expertise
            </p>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-600">Technologies</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical stack, focusing on scalable full-stack development, database architecture, and software management.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" staggerDelay={0.1}>
          {skillCategories.map((category: SkillCategory) => {
            const IconComponent = iconMap[category.iconName] || Code2;
            return (
              <StaggerItem key={category.title} className="h-full">
                <motion.div whileHover={{ y: -5 }} className="h-full">
                  <GlassCard className={`p-8 h-full border border-slate-900/10 bg-white/70 transition-all duration-500 group relative overflow-hidden flex flex-col ${category.glow} ${category.border}`}>
                    
                    {/* Card specific background glow */}
                    <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${category.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700`} />
                    
                    <div className="flex items-center gap-5 mb-8 relative z-10">
                      <motion.div 
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg relative overflow-hidden`}
                        whileHover={{ scale: 1.1, rotate: 10 }}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <IconComponent className="h-7 w-7 text-white relative z-10 drop-shadow-md" />
                      </motion.div>
                      <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-violet-800 transition-colors">
                        {category.title}
                      </h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-2.5 relative z-10 mt-auto">
                      {category.skills.map((skill, i) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          viewport={{ once: true }}
                          className="px-3.5 py-1.5 bg-violet-600/5 border border-slate-900/10 text-slate-700 text-xs font-semibold tracking-wide rounded-lg group-hover:bg-violet-600/10 group-hover:border-slate-900/20 transition-colors"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default Skills;
