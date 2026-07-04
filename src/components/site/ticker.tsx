import { TICKER_ITEMS } from "@/data/content"

export function Ticker() {
  return (
    <div className="overflow-hidden border-y border-border bg-background/70">
      <div className="flex w-max animate-ticker">
        {[0, 1].map((half) => (
          <div key={half} className="flex" aria-hidden={half === 1}>
            {TICKER_ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 whitespace-nowrap py-3 pl-8 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
              >
                {item}
                <span className="inline-block size-1.5 bg-primary" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
