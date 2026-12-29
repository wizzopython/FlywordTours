import { BedDouble, House, KeyRound } from 'lucide-react'
import ServiceLink from '../components/ServiceLink.jsx'
import { stay } from '../data/services.js'
import { links, site } from '../data/site.js'

const icons = [BedDouble, BedDouble, House, KeyRound]
const { maleHostel, femaleHostel, coupleAccommodation } = site.clientPhotos
const photos = [maleHostel, femaleHostel, coupleAccommodation]

export default function Stay() {
  return (
    <section id={links.stay.slice(1)} className="section stay" aria-labelledby="stay-title">
      <div className="wrap stay-layout">
        <div className="section-intro">
          <h2 id="stay-title">{stay.heading}</h2>
          <p>{stay.description}</p>
        </div>
        <ul className="stay-list">
          {stay.items.map((item, index) => {
            const Icon = icons[index]
            const photo = photos[index]
            return (
              <li key={item}>
                <ServiceLink name={item}><Icon size={21} aria-hidden="true" /><span>{item}</span></ServiceLink>
                {photo?.src && <img className="stay-image" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
