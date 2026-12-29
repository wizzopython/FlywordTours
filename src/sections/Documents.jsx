import { ClipboardCheck, SquareCheck } from 'lucide-react'
import ServiceLink from '../components/ServiceLink.jsx'
import { documents } from '../data/services.js'
import { links } from '../data/site.js'

export default function Documents() {
  return (
    <section className="support-panel documents" id={links.documents.slice(1)} aria-labelledby="documents-title">
      <ClipboardCheck className="panel-icon" size={24} aria-hidden="true" />
      <h2 id="documents-title">{documents.heading}</h2>
      <p>{documents.description}</p>
      <ul className="checklist">
        {documents.items.map((item) => (
          <li key={item}><ServiceLink name={item}><SquareCheck size={18} aria-hidden="true" /><span>{item}</span></ServiceLink></li>
        ))}
      </ul>
    </section>
  )
}
