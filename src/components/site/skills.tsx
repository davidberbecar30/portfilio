import { SectionHeading } from "@/components/site/section-heading"
import { SKILLS } from "@/data/content"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading index="03" title="Toolkit" hint="What I work with" />

        <div className="border-t border-border">
          {SKILLS.map((group) => (
            <div
              key={group.label}
              className="grid gap-4 border-b border-border py-7 md:grid-cols-[200px_1fr] md:gap-8"
            >
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
                {group.label}
              </span>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-foreground/85 transition-colors hover:border-primary hover:text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
