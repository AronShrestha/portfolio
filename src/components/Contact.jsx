import { Mail, MapPin, Linkedin, Github, ArrowUpRight } from "lucide-react";
import AnimatedSection from "./ui/AnimatedSection";
import SectionHeading from "./ui/SectionHeading";
import { SOCIAL_LINKS, PROFILE } from "../constants";

const links = [
  {
    label: "Email",
    href: `mailto:${SOCIAL_LINKS.email}`,
    icon: Mail,
    value: SOCIAL_LINKS.email,
  },
  {
    label: "LinkedIn",
    href: SOCIAL_LINKS.linkedin,
    icon: Linkedin,
    value: "Aron Shrestha",
  },
  {
    label: "GitHub",
    href: SOCIAL_LINKS.github,
    icon: Github,
    value: "aron-shrestha",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-dark-surface/30">
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeading
          title="Let's Build Something"
          subtitle="Open to opportunities, collaborations, and interesting conversations about backend systems and product engineering."
        />

        <AnimatedSection delay={0.2}>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-dark-base font-semibold text-lg rounded-xl hover:bg-accent-dim transition-colors mb-12"
          >
            <Mail size={20} />
            Say Hello
            <ArrowUpRight size={18} />
          </a>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-3 glass-card px-5 py-3 hover:border-accent/40 transition-all"
              >
                <link.icon
                  size={18}
                  className="text-accent group-hover:scale-110 transition-transform"
                />
                <div className="text-left">
                  <p className="text-xs text-text-muted">{link.label}</p>
                  <p className="text-sm text-text-primary">{link.value}</p>
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <div className="flex items-center justify-center gap-2 mt-10 text-text-muted text-sm">
            <MapPin size={14} />
            <span>{PROFILE.location}</span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
