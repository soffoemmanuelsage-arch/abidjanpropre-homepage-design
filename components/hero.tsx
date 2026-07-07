import { MapPin, Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Civic action for a cleaner city
          </span>
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-foreground md:text-6xl">
            Keep Abidjan Clean Together
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            Spot waste in your neighborhood? Report it in seconds and help local
            teams respond faster. Every report builds a cleaner, healthier Abidjan.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="gap-2"
              nativeButton={false}
              render={
                <a href="/report">
                  <Camera className="h-5 w-5" aria-hidden="true" />
                  Report Waste
                </a>
              }
            />
            <Button size="lg" variant="outline" className="gap-2">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              View Map
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <img
              src="/clean-street-in-abidjan-with-green-trees-and-peopl.png"
              alt="Volunteers cleaning a street in Abidjan"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-card p-4 shadow-md sm:block">
            <p className="font-heading text-2xl font-bold text-primary">98%</p>
            <p className="text-xs text-muted-foreground">Reports resolved</p>
          </div>
        </div>
      </div>
    </section>
  )
}
