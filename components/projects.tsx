import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-normal text-foreground mb-12">Projects</h2>
        
        <div className="space-y-16">
          {/* Bingo XYZ Project */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
              <Image
                src="/bingo-preview.png"
                alt="Bingo XYZ - Multiplayer bingo game interface"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-foreground mb-4">Bingo XYZ</h3>
              <p className="text-muted-foreground mb-6">
                A multiplayer bingo game webapp with real-time gameplay, customizable game modes, and interactive features for playing with friends online.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-2 bg-secondary rounded-full text-sm text-muted-foreground">
                  Web Development
                </span>
                <span className="px-4 py-2 bg-secondary rounded-full text-sm text-muted-foreground">
                  Multiplayer
                </span>
                <span className="px-4 py-2 bg-secondary rounded-full text-sm text-muted-foreground">
                  Real-time
                </span>
              </div>
              <Button 
                asChild
                className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-5"
              >
                <Link href="#" className="inline-flex items-center gap-2">
                  View Project
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
