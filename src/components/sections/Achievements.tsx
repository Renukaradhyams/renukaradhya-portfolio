import { Award, Trophy, Medal, GraduationCap, BookOpen, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/ui/motion";
import GlassCard from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import { portfolioData, Education, Achievement, Certification } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy,
  Medal,
};

const Achievements = () => {
  const { education, achievements, certifications } = portfolioData;

  return (
    <section id="education" className="section bg-background relative overflow-hidden py-32">
      {/* Anchor for achievements navigation */}
      <div id="achievements" className="absolute -top-10" />

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-40 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="container-custom relative z-10">
        <FadeIn className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6 mx-auto">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <p className="text-cyan-700 font-medium tracking-wide text-xs uppercase">
              Academic & Professional Milestones
            </p>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-violet-600">Milestones</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Engineering foundation complemented by technical achievements, awards, and cloud certification.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          {/* Education Card (Left - 6 cols) */}
          <div className="lg:col-span-6">
            <FadeIn direction="right" className="h-full">
              <GlassCard className="p-8 h-full border border-slate-900/10 bg-white/70">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                    <GraduationCap className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-foreground">
                      Education
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-0.5">
                      Academic Background
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {education.map((edu: Education, index: number) => (
                    <motion.div
                      key={edu.degree}
                      className="p-5 rounded-2xl border border-slate-900/10 bg-white/80 hover:bg-white transition-all relative overflow-hidden group"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h4 className="font-heading font-bold text-foreground text-base group-hover:text-cyan-800 transition-colors">
                            {edu.degree}
                          </h4>
                          {edu.field && (
                            <p className="text-xs font-semibold text-cyan-700 mt-0.5">
                              {edu.field}
                            </p>
                          )}
                        </div>
                        <span className="text-xs font-bold text-cyan-800 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/25 whitespace-nowrap">
                          {edu.grade}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                        <BookOpen className="h-3.5 w-3.5 flex-shrink-0 text-violet-700" />
                        <span>{edu.institution}</span>
                      </div>
                      <p className="text-[11px] font-medium text-muted-foreground/75 mt-1">
                        {edu.year}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </FadeIn>
          </div>

          {/* Right Column (6 cols): Achievements & Certification */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Achievements Card */}
            <FadeIn direction="left" className="flex-1">
              <GlassCard className="p-8 h-full border border-slate-900/10 bg-white/70">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg relative overflow-hidden">
                    <Trophy className="h-7 w-7 text-white relative z-10" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-foreground">
                      Achievements
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-0.5">
                      Honors & Recognition
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {achievements.map((achievement: Achievement, index: number) => {
                    const IconComponent = iconMap[achievement.iconName] || Trophy;
                    return (
                      <motion.div
                        key={achievement.title + achievement.description}
                        className="p-4 rounded-2xl border border-slate-900/10 bg-violet-600/5 hover:bg-violet-600/10 transition-colors group relative overflow-hidden"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 rounded-full blur-xl group-hover:bg-violet-500/20 transition-colors" />
                        <div className="flex items-start justify-between gap-4 relative z-10">
                          <div className="flex items-start gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center shrink-0 border border-slate-900/10 group-hover:scale-110 transition-transform">
                              <IconComponent className="h-5 w-5 text-cyan-700" />
                            </div>
                            <div>
                              <p className="font-bold text-foreground text-sm group-hover:text-cyan-800 transition-colors">
                                {achievement.title}
                              </p>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {achievement.description}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold text-violet-700 bg-violet-500/10 px-2.5 py-0.5 rounded-full border border-violet-500/20 whitespace-nowrap">
                            {achievement.year}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </GlassCard>
            </FadeIn>

            {/* Certification Card (Kept single Microsoft Azure AI Fundamentals) */}
            <FadeIn direction="left" delay={0.1}>
              <GlassCard className="p-6 border border-cyan-500/20 bg-gradient-to-br from-cyan-200/50 via-background/40 to-violet-200/50 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                        Professional Certification
                      </span>
                      <h4 className="font-heading font-bold text-foreground text-base mt-0.5 group-hover:text-cyan-800 transition-colors">
                        {certifications[0]?.name}
                      </h4>
                      <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <Sparkles className="h-3 w-3 text-cyan-700" />
                        <span>{certifications[0]?.issuer}</span>
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-cyan-800 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 whitespace-nowrap">
                    {certifications[0]?.year}
                  </span>
                </div>
              </GlassCard>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
