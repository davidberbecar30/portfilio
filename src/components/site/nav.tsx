import { DotmSquare4 } from "@/components/ui/dotm-square-4"
import { LINKS } from "@/data/content"

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <DotmSquare4
            color="var(--primary)"
            size={22}
            dotSize={3}
            hoverAnimated
            ariaLabel="David Berbecar monogram"
          />
          <span className="font-mono text-sm uppercase tracking-[0.2em] text-foreground transition-colors group-hover:text-primary">
            David Berbecar
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={LINKS.resume}
          target="_blank"
          rel="noreferrer"
          className="border border-primary/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Resume
        </a>
      </div>
    </header>
  )
}
