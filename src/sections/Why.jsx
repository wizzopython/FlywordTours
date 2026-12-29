import { Check, MapPin } from 'lucide-react'
import { DestinationImage } from '../components/DestinationPhoto.jsx'
import { monasteryPhoto } from '../data/photos.js'
import { why } from '../data/services.js'
import { links, site } from '../data/site.js'

const { office, team, airportPickup } = site.clientPhotos
const photos = [office, team, airportPickup].filter(({ src }) => src)

export default function Why() {
  return (
    <section className="section why" id={links.why.slice(1)} aria-labelledby="why-title">
      <div className="wrap why-layout">
        <figure className="tour-photo why-photo">
          <DestinationImage photo={monasteryPhoto} sizes="(min-width: 80rem) 500px, (min-width: 56rem) 42vw, 94vw" />
          <figcaption><MapPin size={15} aria-hidden="true" />{monasteryPhoto.name}</figcaption>
        </figure>
        <div>
          <h2 id="why-title">{why.heading}</h2>
          <dl>
            {why.items.map(({ name, description }) => (
              <div key={name}>
                <dt><Check size={19} aria-hidden="true" />{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
        {photos.length > 0 && (
          <div className="why-photos">
            {photos.map((photo) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
