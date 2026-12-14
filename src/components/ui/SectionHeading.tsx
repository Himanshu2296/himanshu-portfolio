import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  number: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
};

export default function SectionHeading({
  number,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-xs text-primary">/ {number}</span>
        <span className="section-label">{label}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {description ? (
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
