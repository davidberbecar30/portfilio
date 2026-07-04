import { ArrowUpRight } from "lucide-react"

import { DotmSquare4 } from "@/components/ui/dotm-square-4"
import { LetterCascade } from "@/components/ui/letter-cascade"
import { LINKS } from "@/data/content"

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <p className="mb-6 flex items-center gap-4 font-mono text-sm text-primary">
          /04
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Contact
          </span>
        </p>

        <h2 className="text-[clamp(2rem,6vw,4.5rem)] leading-[1.05]">
          <LetterCascade
            text="LET'S BUILD SOMETHING"
            className="block justify-start text-left"
            letterClassName="font-display font-bold uppercase tracking-[-0.02em]"
            staggerDuration={0.02}
          />
        </h2>

        <a
          href={`mailto:${LINKS.email}`}
          className="mt-8 inline-block break-all font-mono text-lg text-muted-foreground underline decoration-border underline-offset-8 transition-colors hover:text-primary hover:decoration-primary md:text-2xl"
        >
          {LINKS.email}
        </a>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-border px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary"
          >
            GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-border px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary"
          >
            LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-primary/60 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Resume <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:flex-row md:items-center">
          <span>© 2026 David Berbecar — Cluj-Napoca, RO</span>
          <DotmSquare4 color="var(--primary)" size={16} dotSize={2} hoverAnimated ariaLabel="" />
          <span>Designed & built by me — React + Vite + Tailwind</span>
        </div>
      </div>
    </footer>
  )
}
