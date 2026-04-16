"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-foreground">
          Abhinav Sikdar
        </Link>
        <nav className="flex items-center gap-8">
          <Link 
            href="#about" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link 
            href="#projects" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Projects
          </Link>
          <Link 
            href="#skills" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Skills
          </Link>
          <Button 
            asChild 
            variant="outline" 
            className="rounded-full border-foreground text-foreground hover:bg-foreground hover:text-background"
          >
            <Link href="#contact">Contact</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
