import { motion } from "framer-motion";
import GlassCard from "./ui/GlassCard";
import SectionHeading from "./ui/SectionHeading";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies I use to build reliable, scalable systems"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <GlassCard key={cat.title} delay={i * 0.08}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <cat.icon className="text-accent" size={20} />
                </div>
                <h3 className="text-base font-semibold text-text-primary">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + j * 0.04 }}
                    className="px-3 py-1.5 text-sm rounded-lg bg-dark-border/40 text-text-secondary hover:bg-accent/10 hover:text-accent transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
