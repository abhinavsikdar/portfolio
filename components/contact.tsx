import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mail, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-normal text-foreground mb-6">
          Let&apos;s Connect
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          Interested in collaborating or have a question? Feel free to reach out!
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            asChild
            className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-sm"
          >
            <Link href="mailto:abhinavsikdar09@gmail.com" className="inline-flex items-center gap-3">
              <Mail className="w-5 h-5" />
              abhinavsikdar09@gmail.com
            </Link>
          </Button>
          <Button 
            asChild
            variant="outline"
            className="rounded-full border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-sm"
          >
            <Link href="tel:+919123396740" className="inline-flex items-center gap-3">
              <Phone className="w-5 h-5" />
              +91 9123396740
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
