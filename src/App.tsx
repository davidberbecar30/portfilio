import { Experience } from "@/components/site/experience"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Nav } from "@/components/site/nav"
import { Projects } from "@/components/site/projects"
import { Skills } from "@/components/site/skills"
import { Ticker } from "@/components/site/ticker"
import { PixelCanvas } from "@/components/ui/pixel-canvas"

const BACKGROUND_PIXEL_COLORS = ["#201104", "#5e3408", "#b45c07", "#ff7700"]

export default function App() {
  return (
    <div className="relative min-h-svh">
      {/* Full-page pixel field — lights up wherever the cursor goes */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <PixelCanvas
          listenTarget="window"
          gap={14}
          speed={0.012}
          colors={BACKGROUND_PIXEL_COLORS}
        />
      </div>

      {/* Subtle film grain on top of everything */}
      <div
        className="bg-noise pointer-events-none fixed inset-0 z-50 opacity-[0.05]"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Ticker />
          <Projects />
          <Experience />
          <Skills />
        </main>
        <Footer />
      </div>
    </div>
  )
}
