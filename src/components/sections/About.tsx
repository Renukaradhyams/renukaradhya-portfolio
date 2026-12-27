import { 
  Code2, 
  Server, 
  Layout, 
  Cloud, 
  Briefcase, 
  Building2, 
  Globe, 
  Users, 
  ShieldCheck, 
  Layers 
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Server,
  Layout,
  Cloud,
  Briefcase,
  Building2,
  Globe,
  Users,
  ShieldCheck,
  Layers,
};

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="section bg-background/50 relative overflow-hidden py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <FadeIn direction="right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <p className="text-cyan-700 font-medium tracking-wide text-xs uppercase">
                About Me
              </p>
            </div>
            
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Engineering <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-cyan-600">
                Digital Excellence
              </span>
            </h2>
            
            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
              {about.stats.map((stat, index) => {
                const IconComponent = iconMap[stat.iconName] || Briefcase;
                return (
                  <motion.div 
                    key={stat.label} 
                    className="flex flex-col gap-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-violet-600/5 border border-slate-900/10 flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-cyan-700" />
                    </div>
                    <div>
                      {stat.isText ? (
                        <p className="font-heading text-lg font-bold text-foreground text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 leading-tight">
                          {stat.value}
                        </p>
                      ) : (
                        <p className="font-heading text-3xl font-bold text-foreground">
                          <AnimatedCounter end={Number(stat.value)} suffix={stat.suffix} />
                        </p>
                      )}
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1 leading-snug">{stat.label}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </FadeIn>

          {/* Highlights Grid */}
          <StaggerContainer className="grid sm:grid-cols-2 gap-4 lg:pl-10" staggerDelay={0.1}>
            {about.highlights.map((item, index) => {
              const IconComponent = iconMap[item.iconName] || Code2;
              return (
                <StaggerItem key={item.title} className={index === 4 ? "sm:col-span-2" : ""}>
                  <GlassCard className="p-6 h-full border border-slate-900/10 bg-white/70 hover:bg-white transition-colors group">
                    <motion.div 
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="h-6 w-6 text-white" />
                    </motion.div>
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-cyan-800 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </GlassCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default About;
