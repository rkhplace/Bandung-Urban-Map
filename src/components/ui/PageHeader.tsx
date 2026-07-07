export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.26em] text-zinc-500">{eyebrow}</p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950">{title}</h1>
      <p className="mt-1 max-w-3xl text-sm leading-6 text-zinc-500">{description}</p>
    </div>
  );
}
