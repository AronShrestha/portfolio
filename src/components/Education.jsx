import { GraduationCap, BookOpen } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import SectionHeading from "./ui/SectionHeading";

const courses = [
  "Data Structures & Algorithms",
  "Databases",
  "Operating Systems",
  "Networking & Communication",
  "Object Oriented Programming",
  "Machine Learning",
  "Software Engineering",
  "Statistics & Probability",
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Education" />

        <GlassCard delay={0.1} className="max-w-2xl mx-auto">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <GraduationCap className="text-accent" size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-text-primary">
                B.E. Computer Engineering
              </h3>
              <p className="text-accent font-medium">Kathmandu University</p>
              <p className="text-text-muted text-sm mt-1">
                2018 – 2023 &nbsp;·&nbsp; CGPA: 3.73
              </p>

              <div className="mt-5">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={14} className="text-text-muted" />
                  <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                    Key Coursework
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {courses.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-2.5 py-1 rounded-lg bg-dark-border/40 text-text-secondary"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
