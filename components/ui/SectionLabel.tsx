interface SectionLabelProps {
  index: string;      // e.g. "01"
  title: string;      // e.g. "THE DEVELOPER"
  subtitle?: string;  // e.g. "A CONNECTED PERSPECTIVE"
}

export default function SectionLabel({
  index,
  title,
  subtitle,
}: SectionLabelProps) {
  return (
    <div className="section-label">
      <span>
        {index} / {title}
      </span>
      {subtitle && <span>{subtitle}</span>}
    </div>
  );
}
