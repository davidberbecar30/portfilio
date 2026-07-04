import { SectionHeading } from "@/components/site/section-heading"
import { EDUCATION, EXPERIENCE } from "@/data/content"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading index="02" title="Experience" hint="Where I've worked" />

        <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <article className="border border-border bg-card/70 p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-bold md:text-3xl">
                {EXPERIENCE.company}
              </h3>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                {EXPERIENCE.period}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              {EXPERIENCE.role} — {EXPERIENCE.location}
            </p>

            <ul className="mt-6 space-y-3">
              {EXPERIENCE.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                  <span className="mt-[7px] size-1.5 shrink-0 bg-primary" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          </article>

          <div>
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Education
            </p>
            <div className="space-y-8">
              {EDUCATION.map((entry) => (
                <div key={entry.school} className="border-l-2 border-primary pl-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold">{entry.school}</h4>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{entry.program}</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                    {entry.period}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {entry.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
