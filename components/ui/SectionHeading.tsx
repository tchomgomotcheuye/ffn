export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`section-title mt-5 ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`body-copy mt-5 max-w-xl ${light ? "text-white/65" : ""}`}>{text}</p>}
    </div>
  );
}
