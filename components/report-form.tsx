'use client'

import { useRef, useState } from 'react'
import {
  Trash2,
  Recycle,
  Droplets,
  Biohazard,
  Construction,
  Package,
  MapPin,
  LocateFixed,
  Upload,
  X,
  Loader2,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const categories = [
  { id: 'household', label: 'Household Waste', icon: Trash2 },
  { id: 'recyclable', label: 'Recyclable', icon: Recycle },
  { id: 'liquid', label: 'Liquid / Sewage', icon: Droplets },
  { id: 'hazardous', label: 'Hazardous', icon: Biohazard },
  { id: 'construction', label: 'Construction Debris', icon: Construction },
  { id: 'bulky', label: 'Bulky Items', icon: Package },
] as const

type Coords = { lat: number; lng: number }

export function ReportForm() {
  const [category, setCategory] = useState<string | null>(null)
  const [coords, setCoords] = useState<Coords | null>(null)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [address, setAddress] = useState('')
  const [description, setDescription] = useState('')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [imageName, setImageName] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function detectLocation() {
    if (!('geolocation' in navigator)) {
      setLocationError('Geolocation is not supported by your browser.')
      return
    }
    setLocating(true)
    setLocationError(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        })
        setLocating(false)
      },
      () => {
        setLocationError('Unable to retrieve your location. Please allow access or enter it manually.')
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (imageUrl) URL.revokeObjectURL(imageUrl)
    setImageUrl(URL.createObjectURL(file))
    setImageName(file.name)
  }

  function removeImage() {
    if (imageUrl) URL.revokeObjectURL(imageUrl)
    setImageUrl(null)
    setImageName(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    // Simulate submission
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  function resetForm() {
    setCategory(null)
    setCoords(null)
    setLocationError(null)
    setAddress('')
    setDescription('')
    removeImage()
    setSubmitted(false)
  }

  const canSubmit = category && (coords || address.trim()) && !submitting

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center md:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
        </div>
        <h2 className="mt-6 font-heading text-2xl font-bold text-foreground">
          Report submitted
        </h2>
        <p className="mx-auto mt-2 max-w-md text-pretty text-muted-foreground">
          Thank you for helping keep Abidjan clean. Your report has been received and
          will be routed to the responsible commune for action.
        </p>
        <Button onClick={resetForm} className="mt-8" size="lg">
          Submit another report
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      {/* Category */}
      <fieldset className="flex flex-col gap-4">
        <legend className="font-heading text-lg font-bold text-foreground">
          1. Select a waste category
        </legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((cat) => {
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                aria-pressed={active}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors',
                  active
                    ? 'border-primary bg-primary/10 text-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground',
                )}
              >
                <cat.icon
                  className={cn('h-6 w-6', active ? 'text-primary' : 'text-muted-foreground')}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium">{cat.label}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* Location */}
      <fieldset className="flex flex-col gap-4">
        <legend className="font-heading text-lg font-bold text-foreground">
          2. Where is it?
        </legend>
        <div className="flex flex-col gap-3">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={detectLocation}
            disabled={locating}
            className="w-full justify-center sm:w-auto"
          >
            {locating ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <LocateFixed className="h-4 w-4" aria-hidden="true" />
            )}
            {locating ? 'Detecting location…' : 'Use my current location (GPS)'}
          </Button>

          {coords && (
            <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Location captured:{' '}
                <span className="font-medium">
                  {coords.lat}, {coords.lng}
                </span>
              </span>
            </div>
          )}

          {locationError && (
            <p className="text-sm text-destructive">{locationError}</p>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="address" className="text-sm font-medium text-foreground">
              Address or nearby landmark
            </label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Rue des Jardins, Cocody"
              className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
          </div>
        </div>
      </fieldset>

      {/* Image upload */}
      <fieldset className="flex flex-col gap-4">
        <legend className="font-heading text-lg font-bold text-foreground">
          3. Add a photo
        </legend>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleImage}
          className="sr-only"
          id="photo"
        />
        {imageUrl ? (
          <div className="relative overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl || '/placeholder.svg'}
              alt={imageName ?? 'Uploaded waste photo'}
              className="h-56 w-full object-cover"
            />
            <button
              type="button"
              onClick={removeImage}
              aria-label="Remove photo"
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-4 py-10 text-center text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <Upload className="h-7 w-7 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium">Tap to upload or take a photo</span>
            <span className="text-xs">PNG or JPG, up to 10MB</span>
          </button>
        )}
      </fieldset>

      {/* Description */}
      <fieldset className="flex flex-col gap-2">
        <legend className="font-heading text-lg font-bold text-foreground">
          4. Description <span className="text-sm font-normal text-muted-foreground">(optional)</span>
        </legend>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          placeholder="Describe the waste, its size, and any details that could help crews respond."
          className="rounded-lg border border-border bg-background p-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </fieldset>

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {!category
            ? 'Select a category to continue.'
            : !coords && !address.trim()
              ? 'Add a location to continue.'
              : 'Ready to submit your report.'}
        </p>
        <Button type="submit" size="lg" disabled={!canSubmit}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            'Submit report'
          )}
        </Button>
      </div>
    </form>
  )
}
