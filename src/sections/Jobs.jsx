import { BriefcaseBusiness, Check } from 'lucide-react'
import ServiceLink from '../components/ServiceLink.jsx'
import { jobs } from '../data/services.js'
import { links } from '../data/site.js'

export default function Jobs() {
  return (
    <section className="support-panel jobs" id={links.jobs.slice(1)} aria-labelledby="jobs-title">
      <BriefcaseBusiness className="panel-icon" size={24} aria-hidden="true" />
      <h2 id="jobs-title">{jobs.heading}</h2>
      <p>{jobs.description}</p>
      <ul className="checklist">
        {jobs.items.map((item) => (
          <li key={item}><ServiceLink name={item}><Check size={18} aria-hidden="true" /><span>{item}</span></ServiceLink></li>
        ))}
      </ul>
    </section>
  )
}
