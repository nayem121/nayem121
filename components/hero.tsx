import { Button } from "@/components/ui/button"
import { ArrowDown, Linkedin, Twitter, Youtube, Music, Github } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-space-grotesk)] text-balance">
            Hi, I'm <span className="text-primary">Nayem</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-[family-name:var(--font-dm-sans)] text-balance">
            Tech Entrepreneur & Full-Stack Developer
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Founder of Tech For Tomorrow, specializing in web development, mobile apps, IT support, and digital
            marketing solutions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="font-medium">
            <Link href="#contact">Get In Touch</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="font-medium bg-transparent">
            <Link href="#portfolio">View My Work</Link>
          </Button>
        </div>

        <div className="flex justify-center gap-6 pt-8">
          <Link
            href="https://github.com/nayem121"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="w-6 h-6" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://x.com/nayem121"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Twitter className="w-6 h-6" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link
            href="https://linkedin.com/in/nayembd121"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="w-6 h-6" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link
            href="https://www.youtube.com/@nayem121"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Youtube className="w-6 h-6" />
            <span className="sr-only">YouTube</span>
          </Link>
          <Link
            href="https://www.tiktok.com/@nayem121"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Music className="w-6 h-6" />
            <span className="sr-only">TikTok</span>
          </Link>
          <Link
            href="https://facebook.com/nayem121"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="sr-only">Facebook</span>
          </Link>
        </div>

        <div className="pt-12">
          <Link
            href="#about"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowDown className="w-5 h-5 animate-bounce" />
            <span className="sr-only">Scroll to about section</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
