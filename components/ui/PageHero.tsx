import Container from "@/components/ui/Container";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-hero">
      <Container>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display-title mt-6 max-w-5xl">{title}</h1>
        <p className="body-copy mt-7 max-w-2xl">{description}</p>
      </Container>
    </section>
  );
}
