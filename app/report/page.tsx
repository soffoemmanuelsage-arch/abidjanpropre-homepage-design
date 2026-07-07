import type { Metadata } from 'next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ReportForm } from '@/components/report-form'

export const metadata: Metadata = {
  title: 'Report Waste — AbidjanPropre',
  description:
    'Report waste in your neighborhood with GPS location, a category, and a photo to help keep Abidjan clean.',
}

export default function ReportPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-3xl px-4 py-12 text-center md:px-6 md:py-16">
            <h1 className="text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Report waste in your neighborhood
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Spotted illegal dumping or an overflowing bin? Share the location, category,
              and a photo so the right commune can respond quickly.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
          <ReportForm />
        </section>
      </main>
      <Footer />
    </div>
  )
}
