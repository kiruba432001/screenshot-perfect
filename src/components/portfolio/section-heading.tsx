export function SectionHeading({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-3 lg:sticky lg:top-32 lg:self-start">
      <span className="eyebrow text-primary">{number}</span>
      <h2 className="max-w-xs text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {note ? <p className="max-w-xs text-sm leading-6 text-muted-foreground">{note}</p> : null}
    </div>
  );
}