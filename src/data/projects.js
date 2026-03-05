import {
  FileText,
  CreditCard,
  Brain,
  Boxes,
  ScanSearch,
  GitBranch,
  Users,
} from "lucide-react";

export const professionalProjects = [
  {
    title: "Bank Statement API",
    description:
      "Built an intelligent document parsing API serving US and global markets. Designed a categorization engine that classifies financial transactions at scale, directly enabling client onboarding and product growth.",
    tags: ["Python", "Flask", "PostgreSQL", "AWS", "Celery"],
    icon: FileText,
    accent: "#00d4ff",
  },
  {
    title: "Stripe Payment Integration",
    description:
      "Engineered end-to-end billing infrastructure for a SaaS platform — subscription management, invoicing, and payment webhooks. This system directly powers recurring revenue.",
    tags: ["Python", "Stripe API", "FastAPI", "PostgreSQL"],
    icon: CreditCard,
    accent: "#635bff",
  },
  {
    title: "LLM Feature Integration",
    description:
      "Integrated large language models into production product features for intelligent document understanding, enabling smarter extraction and user-facing AI capabilities.",
    tags: ["Python", "LLMs", "FastAPI", "Docker", "AWS"],
    icon: Brain,
    accent: "#10b981",
  },
];

export const personalProjects = [
  {
    title: "Microservice Architecture",
    description:
      "Producer-consumer pattern with Django (admin) and Flask (products), using RabbitMQ for messaging and Redis for caching. Fully dockerized for deployment.",
    tags: ["Django", "Flask", "RabbitMQ", "Redis", "Docker", "React"],
    icon: Boxes,
  },
  {
    title: "Image Similarity Analysis",
    description:
      "CNN-based animal image classification system for educational use. Built the full stack — TensorFlow model, Django API, and React frontend.",
    tags: ["TensorFlow", "OpenCV", "Django", "React", "PostgreSQL"],
    icon: ScanSearch,
  },
  {
    title: "ETL Pipeline",
    description:
      "End-to-end data pipeline ingesting files from diverse sources into Snowflake, with staging tables, schema evolution handling, and audit columns.",
    tags: ["Python", "Snowflake", "Pandas", "Azure"],
    icon: GitBranch,
  },
  {
    title: "Social Media App",
    description:
      "Full-stack Django application with authentication, feeds, comments, replies, profiles, and a ML-powered matching algorithm.",
    tags: ["Django", "DRF", "JWT", "SQLite"],
    icon: Users,
  },
];
