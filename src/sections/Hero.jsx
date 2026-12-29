import { ArrowDown, MapPin, Plane } from 'lucide-react'
import Button, { WhatsAppButton } from '../components/Button.jsx'
import { DestinationImage } from '../components/DestinationPhoto.jsx'
import { heroPhoto } from '../data/photos.js'
import { copy, links } from '../data/site.js'

export default function Hero() {
  const { hero } = copy
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid">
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
            <DestinationImage photo={heroPhoto} sizes="(min-width: 56rem) 57vw, 100vw" eager />
          </div>
          <figcaption className="destination">
            <MapPin size={17} aria-hidden="true" />
            <span>{hero.destination}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
