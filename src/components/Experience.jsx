import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-dark-surface/30">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey building backend systems and products"
        />

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-dark-border md:-translate-x-px" />

          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`relative mb-12 md:w-1/2 pl-12 md:pl-0 ${
                  isLeft
                    ? "md:pr-12 md:text-right"
                    : "md:ml-auto md:pl-12"
                }`}
              >
                <div
                  className={`absolute top-1 w-8 h-8 rounded-full bg-dark-card border-2 border-accent flex items-center justify-center z-10 left-0 md:left-auto ${
                    isLeft ? "md:-right-4" : "md:-left-4"
                  }`}
                >
                  <Briefcase size={14} className="text-accent" />
                </div>

                <div className="glass-card p-6">
                  <div
                    className={`flex flex-wrap items-center gap-2 mb-1 ${
                      isLeft ? "md:justify-end" : ""
                    }`}
                  >
                    <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded">
                      {exp.type}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-text-primary">
                    {exp.role}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-2">
                    {exp.company}
                  </p>

                  <div
                    className={`flex flex-wrap gap-3 text-xs text-text-muted mb-3 ${
                      isLeft ? "md:justify-end" : ""
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>

                  <ul
                    className={`space-y-1.5 mb-4 ${
                      isLeft ? "md:text-left" : ""
                    }`}
                  >
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-text-secondary text-sm flex gap-2"
                      >
                        <span className="text-accent mt-1 shrink-0">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`flex flex-wrap gap-1.5 ${
                      isLeft ? "md:justify-end" : ""
                    }`}
                  >
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded bg-dark-border/50 text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
