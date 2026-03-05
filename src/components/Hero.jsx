import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowDown, Mail } from "lucide-react";
import TypingAnimation from "./ui/TypingAnimation";
import { PROFILE } from "../constants";

const ROLES = ["Backend Engineer", "Product Builder", "System Architect"];

const codeSnippet = `class ProductEngineer:
    def __init__(self):
        self.name = "Aron Shrestha"
        self.stack = ["Python", "Flask", "FastAPI"]
        self.mindset = "product-first"

    def build(self, feature):
        system = self.architect(feature)
        api = self.implement(system)
        return self.ship(api)  # 🚀`;

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 dot-grid opacity-60" />

      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center"
      >
        <div className="space-y-6">
          <motion.p
            variants={item}
            className="text-accent font-mono text-sm tracking-wider uppercase"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.div
            variants={item}
            className="text-xl sm:text-2xl text-text-secondary h-9"
          >
            <TypingAnimation texts={ROLES} />
          </motion.div>

          <motion.p
            variants={item}
            className="text-text-muted text-lg max-w-lg leading-relaxed"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 pt-4">
            <Link
              to="projects"
              smooth
              offset={-64}
              duration={500}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark-base font-semibold rounded-lg hover:bg-accent-dim transition-colors cursor-pointer"
            >
              See My Work
              <ArrowDown size={16} />
            </Link>
            <Link
              to="contact"
              smooth
              offset={-64}
              duration={500}
              className="inline-flex items-center gap-2 px-6 py-3 border border-dark-border text-text-primary rounded-lg hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <Mail size={16} />
              Get in Touch
            </Link>
          </motion.div>
        </div>

        <motion.div variants={item} className="hidden md:block">
          <div className="glass-card overflow-hidden float-animation">
            <div className="flex items-center gap-2 px-4 py-3 bg-dark-surface/60 border-b border-dark-border">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-text-muted font-mono">
                engineer.py
              </span>
            </div>
            <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
              <code>
                {codeSnippet.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    <span className="text-text-muted/40 select-none mr-4 inline-block w-5 text-right">
                      {i + 1}
                    </span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: highlightPython(line),
                      }}
                    />
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link to="about" smooth offset={-64} duration={500} className="cursor-pointer">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="text-text-muted" size={20} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}

function highlightPython(line) {
  return line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(
      /\b(class|def|self|return|True|False|None)\b/g,
      '<span style="color:#c084fc">$1</span>'
    )
    .replace(
      /\b(__init__|__name__)\b/g,
      '<span style="color:#fbbf24">$1</span>'
    )
    .replace(
      /(["'])(.*?)\1/g,
      '<span style="color:#86efac">$1$2$1</span>'
    )
    .replace(/(#.*)$/g, '<span style="color:#6b7280">$1</span>');
}
