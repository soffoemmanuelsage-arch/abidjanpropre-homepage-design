import { Camera, Send, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    icon: Camera,
    title: 'Snap & Locate',
    description:
      'Take a photo of the waste and pin its location. It only takes a few seconds from your phone.',
  },
  {
    icon: Send,
    title: 'Submit a Report',
    description:
      'Your report is routed to the responsible commune and local sanitation teams instantly.',
  },
  {
    icon: CheckCircle2,
    title: 'Track & Resolve',
    description:
      'Follow the status of your report and get notified once the area has been cleaned up.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            How the platform works
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Three simple steps connect residents with the people who can act on it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-border bg-card p-8 shadow-sm"
            >
              <span className="absolute right-6 top-6 font-heading text-4xl font-bold text-secondary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-heading text-xl font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
