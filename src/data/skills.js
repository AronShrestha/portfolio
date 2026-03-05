import {
  Code2,
  Server,
  Database,
  Cloud,
  Brain,
  Wrench,
} from "lucide-react";

export const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "Java", "SQL"],
  },
  {
    title: "Frameworks",
    icon: Server,
    skills: ["Flask", "FastAPI", "Django", "Celery", "Node.js", "React"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Azure SQL", "Snowflake"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS", "Azure", "Docker", "Git", "Linux", "CI/CD"],
  },
  {
    title: "AI / ML",
    icon: Brain,
    skills: ["LLMs", "TensorFlow", "Keras", "OpenCV", "Pandas"],
  },
  {
    title: "Tools & Infra",
    icon: Wrench,
    skills: ["Redis", "RabbitMQ", "Stripe API", "Postman", "DBeaver"],
  },
];
