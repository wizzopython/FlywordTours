import { Check } from 'lucide-react'
import { DestinationImage } from '../components/DestinationPhoto.jsx'
import ServiceLink from '../components/ServiceLink.jsx'
import { tourPhotos } from '../data/photos.js'
import { tours } from '../data/services.js'
import { links } from '../data/site.js'

const gallerySizes = [
  '(min-width: 80rem) 590px, (min-width: 56rem) 49vw, 94vw',
  '(min-width: 80rem) 590px, (min-width: 56rem) 49vw, (min-width: 39rem) 31vw, 39vw',
  '(min-width: 80rem) 295px, (min-width: 56rem) 24vw, (min-width: 39rem) 31vw, 39vw',
]

export default function Tours() {
  return (
    <section className="section tours" id={links.tours.slice(1)} tabIndex={-1} aria-labelledby="tours-title">
      <div className="wrap">
        <div className="tours-layout">
          <div className="section-intro">
            <h2 id="tours-title">{tours.heading}</h2><p>{tours.description}</p>
          </div>
          <div>
            <ul className="tour-packages">
              {tours.packages.map((name) => <li key={name}><ServiceLink name={name}><span>{name}</span></ServiceLink></li>)}
            </ul>
            <ul className="tour-extras">
              {tours.items.map((name) => <li key={name}><Check size={16} aria-hidden="true" />{name}</li>)}
            </ul>
          </div>
        </div>
        <div className="tour-gallery">
          {tourPhotos.map((photo, index) => (
            <figure key={photo.name} className="tour-photo">
              <div className="tour-photo-frame">
                <DestinationImage photo={photo} sizes={gallerySizes[Math.min(index, 2)]} />
              </div>
              <figcaption>{photo.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
