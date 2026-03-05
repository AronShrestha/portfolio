import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import SectionHeading from "./ui/SectionHeading";
import { professionalProjects, personalProjects } from "../data/projects";

function ProjectCard({ project, delay, featured = false }) {
  const Icon = project.icon;
  return (
    <GlassCard delay={delay} className={featured ? "md:col-span-1" : ""}>
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{
            backgroundColor: featured
              ? `${project.accent}15`
              : "rgba(0,212,255,0.1)",
          }}
        >
          <Icon
            size={22}
            style={{ color: featured ? project.accent : "#00d4ff" }}
          />
        </div>
        {featured && (
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent bg-accent/10 px-2 py-0.5 rounded">
            Professional
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-text-primary mb-2">
        {project.title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded bg-dark-border/50 text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-dark-surface/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Featured Work"
          subtitle="Products and systems I've built — from payment infrastructure to AI features"
        />

        <div className="mb-8">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-accent uppercase tracking-wider mb-6"
          >
            ▸ Professional — Docsumo
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-6">
            {professionalProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={i * 0.1} featured />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-accent uppercase tracking-wider mb-6"
          >
            ▸ Personal & Academic
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {personalProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
