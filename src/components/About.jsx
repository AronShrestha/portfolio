import { Server, Lightbulb, Database } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import SectionHeading from "./ui/SectionHeading";
import { PROFILE } from "../constants";

const highlights = [
  {
    icon: Server,
    title: "Backend Architecture",
    description:
      "Designing APIs, microservices, and scalable backend systems that handle production traffic reliably.",
  },
  {
    icon: Lightbulb,
    title: "Product Engineering",
    description:
      "Integrating Stripe payments, LLM features, and client-facing capabilities that drive business outcomes.",
  },
  {
    icon: Database,
    title: "Data Pipelines",
    description:
      "Building ETL pipelines, data warehousing solutions, and cloud infrastructure on AWS and Azure.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Engineering systems with product outcomes in mind"
        />

        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-text-secondary text-lg leading-relaxed text-center">
            {PROFILE.bio}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <GlassCard key={item.title} delay={i * 0.1}>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <item.icon className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
