import { Leaf, Mail, Phone, MapPin, Globe, MessageCircle, AtSign } from 'lucide-react'

const socials = [
  { icon: Globe, label: 'Facebook', href: '#' },
  { icon: AtSign, label: 'Twitter', href: '#' },
  { icon: MessageCircle, label: 'Instagram', href: '#' },
]

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-bold text-foreground">
                AbidjanPropre
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A civic platform helping residents and communes work together for a
              cleaner Abidjan.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="mailto:contact@abidjanpropre.ci" className="hover:text-foreground">
                  contact@abidjanpropre.ci
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="tel:+2252700000000" className="hover:text-foreground">
                  +225 27 00 00 00 00
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                Plateau, Abidjan, Côte d&apos;Ivoire
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
              Follow us
            </h3>
            <div className="mt-4 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AbidjanPropre. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
