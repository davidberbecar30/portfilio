import { ArrowUpRight } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { PixelCanvas } from "@/components/ui/pixel-canvas"
import { FEATURED_PROJECTS, LINKS, MORE_PROJECTS, type Project } from "@/data/content"

const CARD_PIXEL_COLORS = ["#2a1706", "#7a4409", "#cc6a08", "#ff7700"]

function CornerTicks() {
  const base =
    "pointer-events-none absolute size-2.5 border-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
  return (
    <span aria-hidden="true">
      <span className={`${base} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${base} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${base} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${base} bottom-0 right-0 border-b-2 border-r-2`} />
    </span>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden border border-border bg-card/70 ${
        project.wide ? "md:col-span-2" : ""
      }`}
    >
      {/* Amber pixel shimmer that follows the cursor while hovering the card */}
      <PixelCanvas
        listenTarget="parent"
        gap={9}
        speed={0.035}
        colors={CARD_PIXEL_COLORS}
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
      <CornerTicks />

      <div className="relative z-10 flex h-full flex-col gap-4 p-6 md:p-8">
        <div className="flex items-baseline justify-between font-mono text-xs">
          <span className="text-sm text-primary">/{project.index}</span>
          <span className="uppercase tracking-[0.2em] text-muted-foreground">
            {project.period}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            {project.tagline}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-foreground/85"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 bg-primary px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-foreground"
            >
              {project.liveLabel ?? "Live"}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 border border-border px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Repo
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
          {!project.repo && project.sourceNote && (
            <span className="border border-dashed border-border px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {project.sourceNote}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading index="01" title="Selected Work" />

        <div className="grid gap-5 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}
        </div>

        <div className="mt-20">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            More from GitHub
          </p>
          <div className="border-t border-border">
            {MORE_PROJECTS.map((project) => (
              <a
                key={project.name}
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[1fr_auto_auto] items-baseline gap-4 border-b border-border py-4 transition-colors hover:bg-secondary/40 md:grid-cols-[240px_1fr_auto_auto]"
              >
                <span className="font-mono text-sm text-foreground transition-colors group-hover:text-primary">
                  {project.name}
                </span>
                <span className="col-span-3 row-start-2 text-sm text-muted-foreground md:col-span-1 md:col-start-2 md:row-start-1">
                  {project.description}
                </span>
                <span className="border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  {project.lang}
                </span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
          <a
            href={`${LINKS.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-primary transition-colors hover:text-foreground"
          >
            View all on GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
