import AnimatedSection from "./AnimatedSection";

export default function SectionHeading({ title, subtitle }) {
  return (
    <AnimatedSection className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
      <div className="mt-4 mx-auto w-20 h-1 bg-gradient-to-r from-transparent via-accent to-transparent rounded-full" />
    </AnimatedSection>
  );
}
