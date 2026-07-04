interface SectionHeadingProps {
  index: string
  title: string
  hint?: string
}

export function SectionHeading({ index, title, hint }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-end gap-4 md:mb-14">
      <span className="font-mono text-sm text-primary">/{index}</span>
      <h2 className="font-display text-3xl font-bold uppercase leading-none tracking-tight md:text-5xl">
        {title}
      </h2>
      <div className="mb-1.5 flex-1 border-b border-dashed border-border" />
      {hint && (
        <span className="mb-1 hidden font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground md:block">
          {hint}
        </span>
      )}
    </div>
  )
}
