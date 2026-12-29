import { CarFront, Compass, House, PlaneLanding } from 'lucide-react'
import { arrival } from '../data/services.js'
import { links } from '../data/site.js'

const icons = [CarFront, PlaneLanding, Compass, House]

export default function Arrival() {
  return (
    <section className="section arrival" id={links.arrival.slice(1)} aria-labelledby="arrival-title">
      <div className="wrap">
        <div className="section-intro">
          <h2 id="arrival-title">{arrival.heading}</h2>
          <p>{arrival.description}</p>
        </div>
        <ol className="timeline">
          {arrival.items.map(({ name, description }, index) => {
            const Icon = icons[index]
            return (
              <li key={name}>
                <span className="timeline-icon"><Icon size={23} aria-hidden="true" /></span>
                <div><h3>{name}</h3><p>{description}</p></div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
