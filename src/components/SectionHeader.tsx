interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

const SectionHeader = ({ eyebrow, title, description, align = "center" }: SectionHeaderProps) => {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center max-w-2xl mx-auto" : ""}`}>
      {eyebrow && (
        <span className="text-xs font-body uppercase tracking-[0.3em] text-primary mb-4 block">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-muted-foreground leading-relaxed text-base lg:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
