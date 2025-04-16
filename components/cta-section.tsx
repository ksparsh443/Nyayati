import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container flex flex-col items-center justify-center gap-4 px-4 py-16 text-center md:px-6 md:py-20">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Ready to Transform Your Legal Experience?
          </h2>
          <p className="mx-auto max-w-[700px] text-primary-foreground/90 md:text-xl/relaxed">
            Join thousands of businesses and individuals who trust our AI-powered legal services
          </p>
        </div>
        <div className="flex flex-col gap-2 min-[400px]:flex-row">
          <Button asChild size="lg" variant="secondary" className="gap-2">
            <Link href="/register">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <Link href="/services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

