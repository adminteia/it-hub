import { Squiggle } from "@/components/Doodles";

export default function PageHeader({
  title,
  description,
  accent = "var(--blue)",
}: {
  title: string;
  description: string;
  accent?: string;
}) {
  return (
    <div className="relative mb-10">
      <Squiggle
        color={accent}
        className="absolute -top-6 left-40 hidden h-8 w-24 sm:block"
      />
      <div
        className="doodle-card inline-block px-5 py-3"
        style={{ background: accent }}
      >
        <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
      </div>
      <p className="mt-4 max-w-2xl font-medium text-muted">{description}</p>
    </div>
  );
}
