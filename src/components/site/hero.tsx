import { ArrowDown, ArrowUpRight } from "lucide-react"

import { DotmSquare4 } from "@/components/ui/dotm-square-4"
import { LetterCascade } from "@/components/ui/letter-cascade"
import { LINKS } from "@/data/content"

const BOARD_ROWS = [
  { label: "Currently", value: "Full Stack Engineer at Software Vision" },
  { label: "Studying", value: "B.S. Computer Science — Babeș-Bolyai '27" },
  { label: "Status", value: "Open to junior roles" },
]

const NAME_LETTER_CLASS =
  "font-display font-bold uppercase tracking-[-0.03em] text-foreground"

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-center pt-16">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-20 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary md:text-sm">
              <span className="inline-block size-2 bg-primary" aria-hidden="true" />
              Software Developer — Cluj-Napoca, RO
            </p>

            <h1 className="text-[clamp(3.2rem,11vw,8rem)] leading-[0.92]">
              <LetterCascade
                text="DAVID"
                autoPlay
                autoPlayDelay={400}
                className="block justify-start"
                letterClassName={NAME_LETTER_CLASS}
              />
              <span className="flex items-baseline">
                <LetterCascade
                  text="BERBECAR"
                  autoPlay
                  autoPlayDelay={650}
                  className="block justify-start"
                  letterClassName={NAME_LETTER_CLASS}
                />
                <span
                  className="ml-3 inline-block h-[0.72em] w-[0.38em] animate-blink bg-primary"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              CS student at Babeș-Bolyai University building full-stack systems —
              from a production event-ticketing platform to a Git implementation
              written from scratch. Currently {" "}
              <span className="text-foreground">Full Stack Engineer at Software Vision</span>.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="flex items-center gap-2 bg-primary px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-foreground"
              >
                View Projects
                <ArrowDown className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-border px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 border border-border px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                LinkedIn
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hidden lg:block" aria-hidden="true">
            <DotmSquare4
              color="var(--primary)"
              size={210}
              dotSize={18}
              bloom
              halo={0.35}
              speed={1.1}
            />
          </div>
        </div>

        {/* Departure-board status rows */}
        <div className="mt-16 max-w-2xl border-t border-border">
          {BOARD_ROWS.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline gap-4 border-b border-border py-3 font-mono text-xs md:text-sm"
            >
              <span className="w-24 shrink-0 uppercase tracking-[0.2em] text-primary md:w-28">
                {row.label}
              </span>
              <span className="flex-1 border-b border-dotted border-border/60" aria-hidden="true" />
              <span className="uppercase tracking-wider text-foreground/90">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
