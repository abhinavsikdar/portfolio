import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-foreground mb-6">
          Abhinav Sikdar
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10">
          Student focused on building practical skills and solving real-world problems
        </p>
        <div className="flex items-center gap-4">
          <Button 
            asChild
            className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 py-6 text-sm"
          >
            <Link href="#projects">Explore My Work</Link>
          </Button>
          <Button 
            asChild
            variant="outline"
            className="rounded-full border-foreground text-foreground hover:bg-foreground hover:text-background px-6 py-6 text-sm"
          >
            <Link href="#contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
      <div className="flex justify-center mt-20">
        <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
          <ChevronDown className="w-6 h-6" />
        </Link>
      </div>
    </section>
  )
}
