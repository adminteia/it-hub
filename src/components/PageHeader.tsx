export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
  accent?: string;
}) {
  return (
    <div className="mb-8">
      <h1 className="font-heading text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm font-medium text-muted sm:text-base">
        {description}
      </p>
    </div>
  );
}
