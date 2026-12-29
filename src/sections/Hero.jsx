import { ArrowDown, BedDouble, BriefcaseBusiness, CarFront, FileText, MapPin, Mountain, Plane, Stamp } from 'lucide-react'
import Button, { WhatsAppButton } from '../components/Button.jsx'
import { DestinationImage } from '../components/DestinationPhoto.jsx'
import { heroPhoto } from '../data/photos.js'
import { copy, links, quickServices } from '../data/site.js'

const icons = { visa: Stamp, arrival: CarFront, stay: BedDouble, jobs: BriefcaseBusiness, documents: FileText, tours: Mountain }

export default function Hero() {
  const { hero } = copy
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-content">
          <div className="route" aria-label={hero.routeLabel}>
            <span><span className="route-origin" aria-hidden="true" />{hero.origins}</span>
            <span className="route-line" aria-hidden="true"><Plane size={15} /></span>
            <span>{hero.destination}</span>
          </div>
          <h1 id="hero-title">{hero.heading.split(hero.accent)[0]}<em>{hero.accent}</em></h1>
          <p>{hero.description}</p>
          <div className="hero-actions">
            <WhatsAppButton />
            <Button variant="light" href={links.services}>{hero.services}<ArrowDown size={17} aria-hidden="true" /></Button>
          </div>
        </div>
        <figure className="hero-art">
          <div className="hero-photo">
            <DestinationImage photo={heroPhoto} sizes="100vw" eager />
          </div>
          <figcaption className="destination">
            <MapPin size={17} aria-hidden="true" />
            <span>{hero.destination}</span>
          </figcaption>
        </figure>
      </div>
      <nav className="wrap quick-services" aria-label={copy.quickServices}>
        {quickServices.map(({ label, href, icon }) => {
          const Icon = icons[icon]
          return <a key={href} href={href}><Icon size={26} strokeWidth={1.75} aria-hidden="true" /><span>{label}</span></a>
        })}
      </nav>
    </section>
  )
}
